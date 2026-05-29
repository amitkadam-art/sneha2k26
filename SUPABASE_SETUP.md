# Supabase Setup Guide

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Wait for the project to be created

## Step 2: Get Your Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (Save as `VITE_SUPABASE_URL`)
   - **Anon Public Key** (Save as `VITE_SUPABASE_ANON_KEY`)

## Step 3: Configure Environment Variables

Update `.env.local` with your credentials:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

⚠️ **Important**: Never commit `.env.local` to version control. It's already in `.gitignore`.

## Step 4: Use Supabase in Your App

### Authentication Example

```typescript
import { useSupabaseAuth } from '@/lib/useSupabaseAuth'

function LoginComponent() {
  const { user, loading, signIn, signUp } = useSupabaseAuth()

  const handleSignIn = async () => {
    await signIn('user@example.com', 'password')
  }

  return (
    <div>
      {user ? <p>Welcome, {user.email}</p> : <button onClick={handleSignIn}>Sign In</button>}
    </div>
  )
}
```

### Database Operations Example

```typescript
import { fetchFromTable, insertIntoTable } from '@/lib/supabaseHelpers'

// Fetch data
const users = await fetchFromTable('users')

// Insert data
const newUser = await insertIntoTable('users', {
  name: 'John Doe',
  email: 'john@example.com',
})
```

## File Structure

```
src/
└── lib/
    ├── supabase.ts           # Supabase client initialization
    ├── useSupabaseAuth.ts    # Auth hook
    └── supabaseHelpers.ts    # Database helper functions
```

## Next Steps

1. Create tables in your Supabase dashboard
2. Set up Row Level Security (RLS) policies for your tables
3. Import and use the helpers in your components
4. Test authentication and database operations

## Documentation

- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Authentication](https://supabase.com/docs/guides/auth)
- [Database](https://supabase.com/docs/guides/database)
