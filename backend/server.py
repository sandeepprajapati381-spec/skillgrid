from fastapi import FastAPI, APIRouter, HTTPException, Header, Cookie, Response
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
from emergentintegrations.llm.chat import LlmChat, UserMessage
import random

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# LLM API Key
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# =========================
# MODELS
# =========================

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    name: str
    picture: Optional[str] = None
    role: Optional[str] = None  # student, parent, teacher, admin
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserSession(BaseModel):
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StudentProfile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    avatar: Optional[str] = None
    grade: Optional[int] = None
    xp: int = 0
    level: int = 1
    streak: int = 0
    last_activity: Optional[datetime] = None
    badges: List[str] = []
    
class GameSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    subject: str
    topic: str
    level: int
    score: int
    time_taken: int  # seconds
    xp_earned: int
    completed_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AITutorMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    session_id: str
    role: str  # user or assistant
    content: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ParentChildLink(BaseModel):
    model_config = ConfigDict(extra="ignore")
    parent_id: str
    child_id: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TeacherClass(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    teacher_id: str
    name: str
    description: Optional[str] = None
    join_code: str
    students: List[str] = []  # user_ids
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Contest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    teacher_id: str
    class_id: str
    title: str
    subject: str
    topic: str
    level: int
    start_time: datetime
    end_time: datetime
    participants: List[str] = []
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class QuestionSet(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    subject: str
    topic: str
    level: int
    questions: List[Dict[str, str]]  # [{problem: str, solution: str}]
    created_by: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# =========================
# AUTH HELPER
# =========================

async def get_current_user(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)) -> Optional[User]:
    token = None
    if session_token:
        token = session_token
    elif authorization and authorization.startswith("Bearer "):
        token = authorization.replace("Bearer ", "")
    
    if not token:
        return None
    
    session = await db.user_sessions.find_one({"session_token": token})
    if not session:
        return None
    
    # Handle expires_at which could be string or datetime
    expires_at = session['expires_at']
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    elif expires_at.tzinfo is None:
        # Make timezone aware if naive
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    
    if expires_at < datetime.now(timezone.utc):
        return None
    
    user_doc = await db.users.find_one({"id": session["user_id"]}, {"_id": 0})
    if not user_doc:
        return None
    
    # Handle created_at which could be string or datetime
    if isinstance(user_doc.get('created_at'), str):
        user_doc['created_at'] = datetime.fromisoformat(user_doc['created_at'])
    elif not isinstance(user_doc.get('created_at'), datetime):
        user_doc['created_at'] = datetime.now(timezone.utc)
    
    return User(**user_doc)

# =========================
# AUTH ENDPOINTS
# =========================

@api_router.post("/auth/session")
async def create_session(x_session_id: str = Header(...)):
    """Process session_id from Emergent Auth and create user session"""
    import aiohttp
    
    async with aiohttp.ClientSession() as session:
        async with session.get(
            'https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data',
            headers={'X-Session-ID': x_session_id}
        ) as response:
            if response.status != 200:
                raise HTTPException(status_code=401, detail="Invalid session ID")
            
            data = await response.json()
    
    # Check if user exists
    user_doc = await db.users.find_one({"email": data['email']}, {"_id": 0})
    
    if not user_doc:
        # Create new user without role (will be set during onboarding)
        user = User(
            id=data['id'],
            email=data['email'],
            name=data['name'],
            picture=data.get('picture'),
            role=None
        )
        user_dict = user.model_dump()
        user_dict['created_at'] = user_dict['created_at'].isoformat()
        await db.users.insert_one(user_dict)
    else:
        user = User(**user_doc)
    
    # Create session
    session_token = data['session_token']
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    
    user_session = UserSession(
        user_id=user.id,
        session_token=session_token,
        expires_at=expires_at
    )
    
    session_dict = user_session.model_dump()
    session_dict['expires_at'] = session_dict['expires_at'].isoformat()
    session_dict['created_at'] = session_dict['created_at'].isoformat()
    await db.user_sessions.insert_one(session_dict)
    
    user_dict = user.model_dump()
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    
    response = JSONResponse({"user": user_dict, "session_token": session_token})
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        max_age=7*24*60*60,
        path="/"
    )
    
    return response

@api_router.get("/auth/me")
async def get_me(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get current user"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    user_dict = user.model_dump()
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    return user_dict

@api_router.post("/auth/logout")
async def logout(response: Response, authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Logout user"""
    token = session_token or (authorization.replace("Bearer ", "") if authorization else None)
    if token:
        await db.user_sessions.delete_one({"session_token": token})
    
    response.delete_cookie(key="session_token", path="/")
    return {"message": "Logged out successfully"}

@api_router.post("/auth/update-role")
async def update_role(data: Dict[str, str], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Update user role"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    role = data.get('role')
    if role not in ['student', 'parent', 'teacher', 'admin']:
        raise HTTPException(status_code=400, detail="Invalid role")
    
    await db.users.update_one(
        {"id": user.id},
        {"$set": {"role": role}}
    )
    
    # Create profile based on role
    if role == 'student':
        profile_exists = await db.student_profiles.find_one({"user_id": user.id})
        if not profile_exists:
            profile = StudentProfile(user_id=user.id)
            await db.student_profiles.insert_one(profile.model_dump())
    
    return {"message": "Role updated successfully", "role": role}

@api_router.post("/auth/complete-onboarding")
async def complete_onboarding(data: Dict[str, Any], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Complete user onboarding with profile details"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    role = data.get('role')
    profile_data = data.get('profile', {})
    
    # Update user role
    await db.users.update_one(
        {"id": user.id},
        {"$set": {"role": role}}
    )
    
    # Update or create student profile with onboarding data
    if role == 'student':
        await db.student_profiles.update_one(
            {"user_id": user.id},
            {
                "$set": {
                    "grade": profile_data.get('grade'),
                    "avatar": profile_data.get('avatar'),
                    "age_group": profile_data.get('age'),
                    "interests": profile_data.get('interests', [])
                }
            },
            upsert=True
        )
    
    return {"message": "Onboarding completed successfully"}


# =========================
# STUDENT ENDPOINTS
# =========================

@api_router.get("/student/profile")
async def get_student_profile(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get student profile"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    profile = await db.student_profiles.find_one({"user_id": user.id}, {"_id": 0})
    if not profile:
        # Create default profile
        profile = StudentProfile(user_id=user.id)
        await db.student_profiles.insert_one(profile.model_dump())
        profile = profile.model_dump()
    
    return profile

@api_router.put("/student/profile")
async def update_student_profile(data: Dict[str, Any], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Update student profile"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    await db.student_profiles.update_one(
        {"user_id": user.id},
        {"$set": data}
    )
    
    return {"message": "Profile updated"}

@api_router.get("/subjects")
async def get_subjects():
    """Get all subjects"""
    return [
        {"id": "maths", "name": "Maths", "icon": "Calculator", "color": "#3A82F7"},
        {"id": "english", "name": "English", "icon": "BookOpen", "color": "#A6E22E"},
        {"id": "science", "name": "Science", "icon": "Atom", "color": "#FFAA78"},
        {"id": "sst", "name": "SST", "icon": "Globe", "color": "#FF6B9D"},
        {"id": "coding", "name": "Coding", "icon": "Code", "color": "#9D4EDD"}
    ]

@api_router.get("/subjects/{subject_id}/topics")
async def get_topics(subject_id: str):
    """Get topics for a subject"""
    topics_map = {
        "maths": ["Addition", "Subtraction", "Multiplication", "Division", "Fractions", "Decimals", "Geometry", "Algebra"],
        "english": ["Grammar", "Vocabulary", "Reading Comprehension", "Writing", "Spelling", "Punctuation"],
        "science": ["Physics", "Chemistry", "Biology", "Earth Science", "Space"],
        "sst": ["History", "Geography", "Civics", "Economics"],
        "coding": ["HTML/CSS", "JavaScript", "Python Basics", "Logic Building", "Problem Solving"]
    }
    
    topics = topics_map.get(subject_id, [])
    return [{"id": t.lower().replace(" ", "-"), "name": t} for t in topics]

@api_router.get("/game/questions/{subject}/{topic}/{level}")
async def get_game_questions(subject: str, topic: str, level: int):
    """Get game questions - generates 4x4 grid"""
    
    # Check if questions exist in DB
    existing = await db.question_sets.find_one({
        "subject": subject,
        "topic": topic,
        "level": level
    }, {"_id": 0})
    
    if existing and existing.get('questions'):
        questions = existing['questions']
    else:
        # Generate using AI
        try:
            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=f"qgen-{uuid.uuid4()}",
                system_message=f"You are an educational content generator. Generate EXACTLY 16 {subject} questions on topic '{topic}' for level {level} (difficulty 1-10). Return ONLY a JSON array with objects containing 'problem' and 'solution' keys. No explanations."
            ).with_model("openai", "gpt-5")
            
            response = await chat.send_message(UserMessage(
                text=f"Generate 16 {subject} questions on '{topic}' at difficulty level {level}. Format: [{{'problem': '2+2', 'solution': '4'}}, ...]. Return ONLY the JSON array."
            ))
            
            import json
            questions = json.loads(response)
            
            # Save to DB
            question_set = QuestionSet(
                subject=subject,
                topic=topic,
                level=level,
                questions=questions
            )
            await db.question_sets.insert_one(question_set.model_dump())
            
        except Exception as e:
            # Fallback: generate simple questions
            questions = []
            for i in range(16):
                if subject == "maths":
                    a, b = random.randint(1, 10*level), random.randint(1, 10*level)
                    questions.append({"problem": f"{a} + {b}", "solution": str(a+b)})
                else:
                    questions.append({"problem": f"Question {i+1}", "solution": f"Answer {i+1}"})
    
    # Shuffle and return
    random.shuffle(questions)
    return {"questions": questions[:16]}

@api_router.post("/game/submit")
async def submit_game_result(data: Dict[str, Any], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Submit game result and update XP"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Calculate XP based on score and time
    score = data.get('score', 0)
    time_taken = data.get('time_taken', 0)
    xp_earned = score * 10 + max(0, 100 - time_taken)  # Bonus for speed
    
    # Save game session
    game_session = GameSession(
        user_id=user.id,
        subject=data.get('subject', ''),
        topic=data.get('topic', ''),
        level=data.get('level', 1),
        score=score,
        time_taken=time_taken,
        xp_earned=xp_earned
    )
    
    session_dict = game_session.model_dump()
    session_dict['completed_at'] = session_dict['completed_at'].isoformat()
    await db.game_sessions.insert_one(session_dict)
    
    # Update student profile
    await db.student_profiles.update_one(
        {"user_id": user.id},
        {
            "$inc": {"xp": xp_earned},
            "$set": {"last_activity": datetime.now(timezone.utc).isoformat()}
        }
    )
    
    # Check for level up
    profile = await db.student_profiles.find_one({"user_id": user.id})
    new_level = (profile['xp'] // 1000) + 1
    if new_level > profile.get('level', 1):
        await db.student_profiles.update_one(
            {"user_id": user.id},
            {"$set": {"level": new_level}}
        )
    
    return {"xp_earned": xp_earned, "total_xp": profile['xp'] + xp_earned, "level": new_level}

@api_router.get("/leaderboard")
async def get_leaderboard(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get global leaderboard"""
    user = await get_current_user(authorization, session_token)
    
    profiles = await db.student_profiles.find({}, {"_id": 0}).sort("xp", -1).limit(100).to_list(100)
    
    leaderboard = []
    for profile in profiles:
        user_data = await db.users.find_one({"id": profile['user_id']}, {"_id": 0})
        if user_data:
            leaderboard.append({
                "rank": len(leaderboard) + 1,
                "name": user_data['name'],
                "picture": user_data.get('picture'),
                "xp": profile['xp'],
                "level": profile.get('level', 1),
                "is_current_user": user and user.id == profile['user_id']
            })
    
    return leaderboard

@api_router.post("/ai-tutor/chat")
async def ai_tutor_chat(data: Dict[str, Any], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Chat with AI tutor"""
    user = await get_current_user(authorization, session_token)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    session_id = data.get('session_id', str(uuid.uuid4()))

# =========================
# FAMILY TREE ENDPOINTS
# =========================

@api_router.post("/student/add-friend")
async def add_friend(data: Dict[str, str], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Add a friend by email or code"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'student':
        raise HTTPException(status_code=403, detail="Only students can add friends")
    
    friend_identifier = data.get('friend_identifier')
    
    # Find friend by email or friend code
    friend = await db.users.find_one({
        "$or": [
            {"email": friend_identifier},
            {"id": friend_identifier}
        ],
        "role": "student"
    }, {"_id": 0})
    
    if not friend:
        raise HTTPException(status_code=404, detail="Student not found")
    
    if friend['id'] == user.id:
        raise HTTPException(status_code=400, detail="Cannot add yourself as friend")
    
    # Check if already friends
    existing = await db.friendships.find_one({
        "$or": [
            {"user1_id": user.id, "user2_id": friend['id']},
            {"user1_id": friend['id'], "user2_id": user.id}
        ]
    })
    
    if existing:
        raise HTTPException(status_code=400, detail="Already friends")
    
    # Create friendship
    await db.friendships.insert_one({
        "user1_id": user.id,
        "user2_id": friend['id'],
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"message": "Friend added successfully", "friend": friend}

@api_router.get("/student/friends")
async def get_friends(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get all friends"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'student':
        raise HTTPException(status_code=403, detail="Only students can view friends")
    
    # Get all friendships
    friendships = await db.friendships.find({
        "$or": [
            {"user1_id": user.id},
            {"user2_id": user.id}
        ]
    }, {"_id": 0}).to_list(1000)
    
    friends = []
    for friendship in friendships:
        friend_id = friendship['user2_id'] if friendship['user1_id'] == user.id else friendship['user1_id']
        friend_user = await db.users.find_one({"id": friend_id}, {"_id": 0})
        friend_profile = await db.student_profiles.find_one({"user_id": friend_id}, {"_id": 0})
        
        if friend_user and friend_profile:
            friends.append({
                "user": friend_user,
                "profile": friend_profile
            })
    
    return friends

@api_router.get("/student/family-tree")
async def get_family_tree(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get family tree with friends and their connections"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'student':
        raise HTTPException(status_code=403, detail="Only students can view family tree")
    
    # Get all friendships in network (friends of friends)
    all_friendships = await db.friendships.find({}, {"_id": 0}).to_list(10000)
    
    # Build network graph
    visited = set()
    network = []
    
    async def get_user_with_profile(user_id):
        if user_id in visited:
            return None
        visited.add(user_id)
        
        user_data = await db.users.find_one({"id": user_id}, {"_id": 0})
        profile_data = await db.student_profiles.find_one({"user_id": user_id}, {"_id": 0})
        
        if user_data and profile_data:
            return {
                "id": user_id,
                "name": user_data['name'],
                "picture": user_data.get('picture'),
                "avatar": profile_data.get('avatar'),
                "xp": profile_data.get('xp', 0),
                "level": profile_data.get('level', 1)
            }
        return None
    
    # Start with current user
    current = await get_user_with_profile(user.id)
    if current:
        network.append(current)
    
    # Get direct friends (depth 1)
    for friendship in all_friendships:
        if friendship['user1_id'] == user.id:
            friend = await get_user_with_profile(friendship['user2_id'])
            if friend:
                network.append(friend)
        elif friendship['user2_id'] == user.id:
            friend = await get_user_with_profile(friendship['user1_id'])
            if friend:
                network.append(friend)
    
    return {
        "user": current,
        "network": network,
        "total_friends": len(network) - 1
    }

    message = data.get('message', '')
    
    # Get chat history
    history = await db.ai_tutor_messages.find({
        "user_id": user.id,
        "session_id": session_id
    }, {"_id": 0}).sort("timestamp", 1).limit(20).to_list(20)
    
    # Save user message
    user_msg = AITutorMessage(
        user_id=user.id,
        session_id=session_id,
        role="user",
        content=message
    )
    msg_dict = user_msg.model_dump()
    msg_dict['timestamp'] = msg_dict['timestamp'].isoformat()
    await db.ai_tutor_messages.insert_one(msg_dict)
    
    # Get AI response
    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=session_id,
            system_message="You are a friendly AI tutor helping students aged 6-15. Explain concepts in simple terms, use examples, and encourage learning. Never give direct answers immediately - guide students to think."
        ).with_model("openai", "gpt-5")
        
        response = await chat.send_message(UserMessage(text=message))
        
        # Save assistant message
        assistant_msg = AITutorMessage(
            user_id=user.id,
            session_id=session_id,
            role="assistant",
            content=response
        )
        msg_dict = assistant_msg.model_dump()
        msg_dict['timestamp'] = msg_dict['timestamp'].isoformat()
        await db.ai_tutor_messages.insert_one(msg_dict)
        
        return {"response": response, "session_id": session_id}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Tutor error: {str(e)}")

# =========================
# PARENT ENDPOINTS
# =========================

@api_router.post("/parent/link-child")
async def link_child(data: Dict[str, str], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Link a child to parent account"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'parent':
        raise HTTPException(status_code=403, detail="Only parents can link children")
    
    child_email = data.get('child_email')
    child = await db.users.find_one({"email": child_email}, {"_id": 0})
    if not child:
        raise HTTPException(status_code=404, detail="Child not found")
    
    link = ParentChildLink(parent_id=user.id, child_id=child['id'])
    await db.parent_child_links.insert_one(link.model_dump())
    
    return {"message": "Child linked successfully"}

@api_router.get("/parent/children")
async def get_children(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get all linked children"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'parent':
        raise HTTPException(status_code=403, detail="Only parents can view children")
    
    links = await db.parent_child_links.find({"parent_id": user.id}, {"_id": 0}).to_list(100)
    
    children = []
    for link in links:
        child = await db.users.find_one({"id": link['child_id']}, {"_id": 0})
        profile = await db.student_profiles.find_one({"user_id": link['child_id']}, {"_id": 0})
        if child and profile:
            children.append({
                "user": child,
                "profile": profile
            })
    
    return children

@api_router.get("/parent/child/{child_id}/progress")
async def get_child_progress(child_id: str, authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get child's learning progress"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'parent':
        raise HTTPException(status_code=403, detail="Only parents can view progress")
    
    # Verify parent-child link
    link = await db.parent_child_links.find_one({"parent_id": user.id, "child_id": child_id})
    if not link:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    # Get game sessions
    sessions = await db.game_sessions.find({"user_id": child_id}, {"_id": 0}).sort("completed_at", -1).limit(50).to_list(50)
    
    return {"sessions": sessions}

# =========================
# TEACHER ENDPOINTS
# =========================

@api_router.post("/teacher/class")
async def create_class(data: Dict[str, str], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Create a new class"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'teacher':
        raise HTTPException(status_code=403, detail="Only teachers can create classes")
    
    teacher_class = TeacherClass(
        teacher_id=user.id,
        name=data.get('name', ''),
        description=data.get('description'),
        join_code=str(uuid.uuid4())[:8].upper()
    )
    
    await db.teacher_classes.insert_one(teacher_class.model_dump())
    
    return teacher_class

@api_router.get("/teacher/classes")
async def get_teacher_classes(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get all classes created by teacher"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'teacher':
        raise HTTPException(status_code=403, detail="Only teachers can view classes")
    
    classes = await db.teacher_classes.find({"teacher_id": user.id}, {"_id": 0}).to_list(100)
    return classes

@api_router.post("/teacher/generate-questions")
async def generate_questions(data: Dict[str, Any], authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Generate questions using AI"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'teacher':
        raise HTTPException(status_code=403, detail="Only teachers can generate questions")
    
    subject = data.get('subject', '')
    topic = data.get('topic', '')
    level = data.get('level', 1)
    count = data.get('count', 16)
    
    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=f"teacher-qgen-{uuid.uuid4()}",
            system_message="You are an educational content generator for teachers. Generate high-quality questions with clear solutions."
        ).with_model("openai", "gpt-5")
        
        response = await chat.send_message(UserMessage(
            text=f"Generate {count} {subject} questions on '{topic}' at difficulty level {level}. Format: [{{'problem': 'question', 'solution': 'answer'}}, ...]. Return ONLY the JSON array."
        ))
        
        import json
        questions = json.loads(response)
        
        # Save to DB
        question_set = QuestionSet(
            subject=subject,
            topic=topic,
            level=level,
            questions=questions,
            created_by=user.id
        )
        await db.question_sets.insert_one(question_set.model_dump())
        
        return {"questions": questions, "set_id": question_set.id}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Question generation failed: {str(e)}")

# =========================
# ADMIN ENDPOINTS
# =========================

@api_router.get("/admin/stats")
async def get_admin_stats(authorization: Optional[str] = Header(None), session_token: Optional[str] = Cookie(None)):
    """Get system-wide statistics"""
    user = await get_current_user(authorization, session_token)
    if not user or user.role != 'admin':
        raise HTTPException(status_code=403, detail="Admin only")
    
    total_users = await db.users.count_documents({})
    total_students = await db.users.count_documents({"role": "student"})
    total_teachers = await db.users.count_documents({"role": "teacher"})
    total_parents = await db.users.count_documents({"role": "parent"})
    total_games_played = await db.game_sessions.count_documents({})
    
    return {
        "total_users": total_users,
        "total_students": total_students,
        "total_teachers": total_teachers,
        "total_parents": total_parents,
        "total_games_played": total_games_played
    }

# Include router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()