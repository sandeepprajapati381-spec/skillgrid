# SkillGrid Onboarding Flow

## Complete User Journey

### 1. Landing Page → Login
- User clicks "Start Learning Free" or "Get Started Free"
- Redirected to Emergent Google OAuth login
- User authenticates with Google

### 2. Role Selection (New Users)
- After first login, user sees role selection page
- 4 beautiful cards with emojis:
  - 🎓 **Student** - Learn through fun games and AI tutoring
  - 👨‍👩‍👧 **Parent** - Monitor your child's learning progress
  - 👨‍🏫 **Teacher** - Manage classes and create content
  - ⚙️ **Admin** - Platform management and analytics

### 3. Student Onboarding (If Student Selected)
Complete 4-step personalized setup:

#### Step 1: Age Selection
- 🧒 6-8 years
- 👦 9-11 years
- 👨 12-15 years

#### Step 2: Grade Selection
- Grid of grades 1-10
- Beautiful hover effects
- Selected grade highlighted

#### Step 3: Interests Selection
- 10 interest cards with icons:
  - 📱 Maths
  - 📚 English
  - ⚛️ Science
  - 🌍 Social Studies
  - 💻 Coding
  - 🎨 Art
  - 🎵 Music
  - 🏆 Sports
  - 🎮 Gaming
  - 📷 Photography
- Select at least 3 interests
- Multi-select with ring highlight

#### Step 4: Avatar Selection
- 20 emoji avatars to choose from
- 🦁 🐯 🐻 🐼 🦊 🐨 🐸 🦄 🐉 🦅 🦉 🐺 🦇 🐙 🦈 🐢 🦖 🦕 🦔 🐰
- Selected avatar gets gradient background

### 4. Dashboard Redirect
- After onboarding completion:
  - Confetti animation 🎉
  - Welcome toast message
  - Automatic redirect to role-specific dashboard

### 5. Returning Users
- Users with existing roles skip onboarding
- Direct to dashboard after login

## Technical Implementation

### Backend Endpoints
- `POST /api/auth/update-role` - Update user role
- `POST /api/auth/complete-onboarding` - Save student profile data

### Frontend Routes
- `/onboarding/role` - Role selection page
- `/onboarding/student` - Student 4-step form
- `/dashboard` - Role-based dashboard

### Data Stored
**User Model:**
- id, email, name, picture, role

**Student Profile:**
- user_id, grade, age_group, interests[], avatar, xp, level, streak, badges[]

## Design Features
- ✨ Glass-morphism cards
- 🎨 Gradient backgrounds
- 🎭 Smooth animations
- 📊 Progress indicator
- 🎯 Step-by-step wizard
- 🎊 Confetti celebration
- 📱 Mobile responsive
- ♿ Accessible navigation
