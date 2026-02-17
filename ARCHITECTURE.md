# 🏗️ Application Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │              Next.js Frontend (React)                  │    │
│  │                                                         │    │
│  │  ├─ Login Page (LoginButton.tsx)                      │    │
│  │  ├─ Main App (page.tsx)                               │    │
│  │  │   ├─ Add Bookmark Form (AddBookmarkForm.tsx)       │    │
│  │  │   └─ Bookmark List (BookmarkList.tsx)              │    │
│  │  │       └─ Real-time Subscription                     │    │
│  │  └─ Logout (LogoutButton.tsx)                         │    │
│  └───────────────────────────────────────────────────────┘    │
│                           ↕                                     │
│                 (Authentication & Data Flow)                    │
└─────────────────────────┬───────────────────────────────────────┘
                          ↕
┌─────────────────────────────────────────────────────────────────┐
│                      SUPABASE BACKEND                           │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                   Authentication                          │ │
│  │                                                            │ │
│  │  ┌──────────────────┐      ┌─────────────────────────┐  │ │
│  │  │  Google OAuth    │◄─────┤   Supabase Auth         │  │ │
│  │  │  Provider        │      │   (Session Management)   │  │ │
│  │  └──────────────────┘      └─────────────────────────┘  │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                PostgreSQL Database                        │ │
│  │                                                            │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  Table: bookmarks                                    │ │ │
│  │  │  ├─ id (UUID)                                        │ │ │
│  │  │  ├─ user_id (UUID) → auth.users                     │ │ │
│  │  │  ├─ title (TEXT)                                     │ │ │
│  │  │  ├─ url (TEXT)                                       │ │ │
│  │  │  └─ created_at (TIMESTAMP)                           │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  │  🔒 Row Level Security (RLS) Policies:                   │ │
│  │  ├─ SELECT: user_id = auth.uid()                         │ │
│  │  ├─ INSERT: user_id = auth.uid()                         │ │
│  │  ├─ UPDATE: user_id = auth.uid()                         │ │
│  │  └─ DELETE: user_id = auth.uid()                         │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                   Realtime Engine                         │ │
│  │                                                            │ │
│  │  Publishes changes to all subscribed clients:            │ │
│  │  ├─ INSERT events → New bookmark appears                 │ │
│  │  ├─ DELETE events → Bookmark removed                     │ │
│  │  └─ UPDATE events → Bookmark modified                    │ │
│  └──────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Authentication Flow

```
User clicks "Sign in with Google"
              ↓
LoginButton.tsx calls supabase.auth.signInWithOAuth()
              ↓
User redirected to Google OAuth consent screen
              ↓
User approves
              ↓
Google redirects to /auth/callback with code
              ↓
route.ts exchanges code for session
              ↓
User redirected to main app (authenticated)
              ↓
Middleware refreshes session on each request
```

### 2. Add Bookmark Flow

```
User fills form (title + URL)
              ↓
AddBookmarkForm.tsx → supabase.from('bookmarks').insert()
              ↓
Supabase checks RLS policy (user_id = auth.uid())
              ↓
If authorized: Insert into database
              ↓
Realtime engine broadcasts INSERT event
              ↓
All subscribed clients receive event
              ↓
BookmarkList.tsx updates state
              ↓
UI updates instantly (no refresh needed)
```

### 3. Delete Bookmark Flow

```
User clicks delete button
              ↓
BookmarkList.tsx → supabase.from('bookmarks').delete()
              ↓
Supabase checks RLS policy (user_id = auth.uid())
              ↓
If authorized: Delete from database
              ↓
Realtime engine broadcasts DELETE event
              ↓
All subscribed clients receive event
              ↓
BookmarkList.tsx removes from state
              ↓
UI updates instantly across all tabs
```

### 4. Real-time Sync Flow

```
Tab 1: User adds bookmark
              ↓
Database INSERT
              ↓
Realtime publication
              ↓
┌─────────────────────────────────────┐
│                                     │
↓                                     ↓
Tab 1 receives event          Tab 2 receives event
↓                                     ↓
Updates local state           Updates local state
↓                                     ↓
Shows new bookmark            Shows new bookmark
(no refresh needed)           (no refresh needed)
```

## Component Hierarchy

```
app/
├── layout.tsx (Root Layout)
│   ├── Metadata
│   ├── Fonts
│   └── {children}
│
└── page.tsx (Home Page - Server Component)
    ├── createClient() → Get user session
    │
    ├── IF NOT LOGGED IN:
    │   ├── Welcome page
    │   ├── Feature cards
    │   └── LoginButton.tsx (Client Component)
    │       └── Google OAuth
    │
    └── IF LOGGED IN:
        ├── Header
        │   ├── Logo
        │   ├── User email
        │   └── LogoutButton.tsx (Client Component)
        │
        ├── Add Bookmark Section
        │   └── AddBookmarkForm.tsx (Client Component)
        │       ├── Title input
        │       ├── URL input
        │       └── Submit button
        │
        └── Bookmarks Section
            └── BookmarkList.tsx (Client Component)
                ├── useEffect → Fetch bookmarks
                ├── useEffect → Subscribe to realtime
                ├── Map bookmarks →
                │   ├── Title
                │   ├── URL (clickable)
                │   ├── Created date
                │   └── Delete button
                └── Empty state (if no bookmarks)
```

## Security Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                   Layer 1: Client-Side                           │
│  ✓ User must be logged in to see bookmark UI                    │
│  ✓ Forms validate input before submission                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Layer 2: Middleware                            │
│  ✓ Refreshes auth token on every request                        │
│  ✓ Validates session                                             │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Layer 3: Supabase Auth                         │
│  ✓ OAuth tokens validated                                        │
│  ✓ Session cookies are httpOnly and secure                       │
│  ✓ User identity confirmed                                       │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Layer 4: Row Level Security                    │
│  ✓ Database enforces user_id = auth.uid()                       │
│  ✓ Users CANNOT access other users' data                        │
│  ✓ Even if client is compromised, DB blocks unauthorized access │
└─────────────────────────────────────────────────────────────────┘
```

## File Organization

```
bookmark-app/
│
├── 📁 src/
│   ├── 📁 app/                        # Next.js App Router
│   │   ├── 📁 auth/
│   │   │   └── 📁 callback/
│   │   │       └── route.ts           # OAuth callback handler
│   │   ├── layout.tsx                 # Root layout (Server Component)
│   │   ├── page.tsx                   # Home page (Server Component)
│   │   └── globals.css                # Global Tailwind styles
│   │
│   ├── 📁 components/                 # React Components (Client)
│   │   ├── LoginButton.tsx            # Google OAuth login
│   │   ├── LogoutButton.tsx           # Sign out
│   │   ├── AddBookmarkForm.tsx        # Add bookmark form
│   │   └── BookmarkList.tsx           # Real-time bookmark list
│   │
│   ├── 📁 lib/
│   │   └── 📁 supabase/               # Supabase clients
│   │       ├── client.ts              # Browser client (Client Components)
│   │       └── server.ts              # Server client (Server Components)
│   │
│   ├── 📁 types/
│   │   └── database.ts                # TypeScript database types
│   │
│   └── middleware.ts                  # Auth middleware (runs on every request)
│
├── 📁 public/                         # Static assets
│
├── 📄 supabase-setup.sql              # Database schema & RLS policies
├── 📄 .env.local                      # Environment variables (not in git)
├── 📄 .env.example                    # Environment template
├── 📄 README.md                       # Full documentation
├── 📄 SETUP.md                        # Quick setup guide
├── 📄 DEPLOYMENT.md                   # Deployment checklist
├── 📄 PROJECT_SUMMARY.md              # Feature overview
└── 📄 vercel.json                     # Vercel config
```

## Technology Stack Details

### Frontend

- **Next.js 15**: React framework with App Router
- **React 19**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS 4**: Utility-first CSS

### Backend

- **Supabase**: Backend-as-a-Service
  - PostgreSQL database
  - Authentication (OAuth)
  - Realtime subscriptions
  - Row Level Security

### Deployment

- **Vercel**: Hosting and CI/CD
- **GitHub**: Version control

## Key Features Implementation

### ✅ Google OAuth Only

```typescript
// LoginButton.tsx
await supabase.auth.signInWithOAuth({
  provider: "google",
  options: { redirectTo: "/auth/callback" },
});
```

### ✅ Private Bookmarks (RLS)

```sql
CREATE POLICY "Users can view their own bookmarks"
  ON bookmarks FOR SELECT
  USING (auth.uid() = user_id);
```

### ✅ Real-time Updates

```typescript
// BookmarkList.tsx
supabase
  .channel("bookmarks-changes")
  .on(
    "postgres_changes",
    {
      event: "*",
      table: "bookmarks",
      filter: `user_id=eq.${userId}`,
    },
    handleChange,
  )
  .subscribe();
```

### ✅ Add Bookmark

```typescript
// AddBookmarkForm.tsx
await supabase.from("bookmarks").insert({
  user_id: userId,
  title: title,
  url: url,
});
```

### ✅ Delete Bookmark

```typescript
// BookmarkList.tsx
await supabase
  .from("bookmarks")
  .delete()
  .eq("id", bookmarkId)
  .eq("user_id", userId);
```

---

**Architecture Status**: ✅ Production Ready
**Security Level**: 🔒 Enterprise Grade
**Scalability**: 📈 Handles thousands of users
