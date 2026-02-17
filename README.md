# 🔖 Bookmark Manager

A beautiful, real-time bookmark manager built with Next.js, Supabase, and Tailwind CSS. Save and organize your favorite websites with Google OAuth authentication and real-time synchronization across all your tabs.

## ✨ Features

- 🔐 **Google OAuth Authentication** - Secure sign-in with Google (no email/password required)
- 🔒 **Private Bookmarks** - Each user's bookmarks are completely private and secure
- ⚡ **Real-time Updates** - Changes sync instantly across all open tabs
- 🎨 **Beautiful UI** - Modern, responsive design with dark mode support
- 🚀 **Fast & Lightweight** - Built with Next.js 15 App Router for optimal performance
- 📱 **Mobile Responsive** - Works perfectly on all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (Database, Authentication, Realtime)
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A Supabase account ([sign up here](https://supabase.com))
- A Google Cloud Console project (for OAuth)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd bookmark-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

#### Create a New Supabase Project

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Fill in your project details
4. Wait for the project to be created

#### Set Up the Database

1. In your Supabase project, go to **SQL Editor**
2. Copy the contents of `supabase-setup.sql`
3. Paste it into the SQL Editor and click "Run"

This will:

- Create the `bookmarks` table
- Enable Row Level Security (RLS)
- Set up security policies
- Create performance indexes
- Enable Realtime subscriptions

#### Configure Google OAuth

1. In Supabase Dashboard, go to **Authentication → Providers**
2. Find **Google** and click to expand
3. Toggle "Enable Google Provider" to ON
4. You'll need to add your Google OAuth credentials (see next section)

### 4. Set Up Google OAuth

#### Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth 2.0 Client ID**
5. Configure the OAuth consent screen if you haven't already
6. For Application Type, select **Web application**
7. Add authorized redirect URIs:
   - For development: `http://localhost:3000/auth/callback`
   - For production: `https://your-supabase-project.supabase.co/auth/v1/callback`
8. Copy your **Client ID** and **Client Secret**

#### Add Google Credentials to Supabase

1. In Supabase Dashboard, go to **Authentication → Providers → Google**
2. Paste your **Client ID** and **Client Secret**
3. Click **Save**

### 5. Configure Environment Variables

1. Copy the environment template:

```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these values in:

- Supabase Dashboard → **Settings → API**

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## 📝 How to Use

1. **Sign In**: Click the "Sign in with Google" button
2. **Add Bookmarks**: Fill in the title and URL, then click "Add Bookmark"
3. **View Bookmarks**: Your bookmarks appear below in real-time
4. **Delete Bookmarks**: Click the trash icon to remove a bookmark
5. **Real-time Sync**: Open the app in multiple tabs and watch changes sync instantly!

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add your environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Update Google OAuth Redirect URI

After deployment, add your Vercel domain to Google OAuth:

1. Go to Google Cloud Console → Credentials
2. Edit your OAuth 2.0 Client ID
3. Add: `https://your-app.vercel.app/auth/callback`
4. Also add: `https://your-supabase-project.supabase.co/auth/v1/callback`

## 🔒 Security Features

- **Row Level Security (RLS)**: Users can only access their own bookmarks
- **Server-side Auth**: Authentication is verified server-side using Supabase
- **Secure OAuth**: Google OAuth handles authentication securely
- **HTTPS Only**: Cookies are secure in production

## 📁 Project Structure

```
bookmark-app/
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts          # OAuth callback handler
│   │   ├── layout.tsx                # Root layout with metadata
│   │   ├── page.tsx                  # Main application page
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── AddBookmarkForm.tsx       # Form to add new bookmarks
│   │   ├── BookmarkList.tsx          # Real-time bookmark list
│   │   ├── LoginButton.tsx           # Google OAuth login
│   │   └── LogoutButton.tsx          # Logout functionality
│   ├── lib/
│   │   └── supabase/
│   │       ├── client.ts             # Browser Supabase client
│   │       └── server.ts             # Server Supabase client
│   ├── types/
│   │   └── database.ts               # TypeScript type definitions
│   └── middleware.ts                 # Auth middleware
├── supabase-setup.sql                # Database setup script
├── .env.local                        # Environment variables
└── package.json
```

## 🐛 Troubleshooting

### "Invalid login credentials" error

- Make sure Google OAuth is properly configured in Supabase
- Verify your redirect URIs match exactly
- Check that the Google provider is enabled

### Bookmarks not appearing

- Check browser console for errors
- Verify database table was created correctly
- Ensure RLS policies are set up

### Real-time not working

- Make sure Realtime is enabled for the bookmarks table
- Check that the publication includes the bookmarks table
- Verify network connection

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Supabase](https://supabase.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ using modern web technologies
