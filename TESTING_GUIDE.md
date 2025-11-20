# SkillGrid Testing Guide

## Quick Test with Pre-Created User

### Test User Credentials
- **Email:** teststudent@skillgrid.com
- **Name:** Test Student
- **Role:** Student
- **Session Token:** `session_1763646089750`

### Method 1: Browser Console (Easiest)
1. Open https://skillgrid.preview.emergentagent.com
2. Open DevTools (F12) → Console tab
3. Paste and run:
```javascript
document.cookie = "session_token=session_1763646089750; path=/; domain=skillgrid.preview.emergentagent.com; secure; samesite=none";
location.reload();
```
4. Page will reload and you'll be logged in!

### Method 2: Real Google Login
1. Visit https://skillgrid.preview.emergentagent.com
2. Click "Start Learning Free" or "Get Started Free"
3. Login with your Google account
4. **First-time users:**
   - Select your role (Student/Parent/Teacher/Admin)
   - If Student: Complete 4-step onboarding
     * Select age group
     * Select grade
     * Choose interests (minimum 3)
     * Pick an avatar
5. You'll be redirected to your dashboard!

## What You'll See After Login

### Student Dashboard
- **Header:** Navigation with Home, Leaderboard, Family, AI Tutor
- **Stats Cards:** Level, Streak, Badges, Accuracy
- **Subject Selection:** 5 colorful cards
  - 📊 Maths (Blue)
  - 📚 English (Green)
  - ⚛️ Science (Orange)
  - 🌍 SST (Pink)
  - 💻 Coding (Purple)

### Click on Any Subject
- Redirects to game selection
- Path: `/game/{subject}/select/1`

### Playing the 4×4 Grid Game
1. Click any subject (e.g., Maths)
2. Game loads with:
   - 16 problems on left grid
   - 16 solutions on right grid (shuffled)
   - Timer starts automatically
   - Score counter
3. **How to Play:**
   - Click a problem card (turns blue)
   - Click matching solution card (turns purple)
   - If correct: ✓ Green checkmark + confetti
   - If wrong: ❌ Red shake animation
   - Complete all 16 matches!
4. **Results Screen:**
   - Final score (X/16)
   - Time taken
   - XP earned
   - Confetti celebration
   - Buttons: Back to Dashboard | Play Again

### Navigation Menu

**Leaderboard** (`/leaderboard`)
- 🥇 Top 3 podium with medals
- Crown for 1st place
- Full rankings list
- Your rank highlighted with "YOU" badge

**Family Tree** (`/family-tree`)
- Your profile card with stats
- Network overview
- Add friends button
- Friend cards with XP/Level
- Challenge buttons

**AI Tutor** (`/ai-tutor`)
- Chat interface with AI
- Ask questions about any topic
- Get explanations
- Homework help
- Powered by OpenAI GPT-5

**Profile** (`/profile`)
- View your info
- Avatar display
- Email and role

## Testing Different Roles

### Create More Test Users

```bash
# Student
mongosh --eval "
use('skillgrid_db');
var userId = 'test-user-' + Date.now();
var sessionToken = 'session_' + Date.now();
db.users.insertOne({
  id: userId,
  email: 'user' + Date.now() + '@test.com',
  name: 'Test User',
  role: 'student',
  created_at: new Date()
});
db.user_sessions.insertOne({
  user_id: userId,
  session_token: sessionToken,
  expires_at: new Date(Date.now() + 7*24*60*60*1000),
  created_at: new Date()
});
print('Session: ' + sessionToken);
"
```

## API Endpoints You Can Test

### Authentication
- `POST /api/auth/session` - Create session from OAuth
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout
- `POST /api/auth/update-role` - Update user role
- `POST /api/auth/complete-onboarding` - Complete student onboarding

### Student
- `GET /api/student/profile` - Get profile
- `PUT /api/student/profile` - Update profile
- `GET /api/subjects` - List subjects
- `GET /api/subjects/{id}/topics` - Get topics
- `GET /api/game/questions/{subject}/{topic}/{level}` - Get game questions
- `POST /api/game/submit` - Submit game results
- `GET /api/leaderboard` - Global leaderboard
- `POST /api/ai-tutor/chat` - Chat with AI tutor
- `POST /api/student/add-friend` - Add friend
- `GET /api/student/friends` - Get friends list
- `GET /api/student/family-tree` - Get family network

### Parent
- `POST /api/parent/link-child` - Link child
- `GET /api/parent/children` - Get children
- `GET /api/parent/child/{id}/progress` - Child progress

### Teacher
- `POST /api/teacher/class` - Create class
- `GET /api/teacher/classes` - List classes
- `POST /api/teacher/generate-questions` - AI generate questions

### Admin
- `GET /api/admin/stats` - Platform statistics

## Example curl Test

```bash
# Get subjects
curl https://skillgrid.preview.emergentagent.com/api/subjects

# Get user (with auth)
curl https://skillgrid.preview.emergentagent.com/api/auth/me \
  -H "Authorization: Bearer session_1763646089750"

# Get leaderboard
curl https://skillgrid.preview.emergentagent.com/api/leaderboard \
  -H "Authorization: Bearer session_1763646089750"
```

## Expected Behavior

✅ **Working:**
- Landing page loads with animations
- Login redirects to Google OAuth
- New users see role selection
- Students complete onboarding
- Dashboard shows stats and subjects
- 4×4 game works with real-time matching
- Leaderboard shows rankings
- Family tree displays network
- AI Tutor responds to questions
- All navigation works

🎨 **Design Features:**
- Floating gradient background blobs
- Glass-morphism cards
- Smooth hover animations
- Confetti on achievements
- Progress bars
- Gradient text
- Responsive mobile layout

## Troubleshooting

**Issue: Can't login**
- Use browser console method with test session token
- Check cookies are enabled
- Clear cache and try again

**Issue: Dashboard not loading**
- Verify user has a role in database
- Check browser console for errors
- Try logout and login again

**Issue: Game not starting**
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`
- Verify API endpoint: `/api/game/questions/maths/addition/1`

**Issue: 500 errors**
- Backend logs will show the exact error
- Usually datetime serialization or missing fields
