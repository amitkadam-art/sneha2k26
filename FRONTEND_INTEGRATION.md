# Supabase Frontend Integration Guide

## Overview

Your project is set up with:
- ✅ Supabase client library installed
- ✅ Environment variables configured
- ✅ Auth hooks and helpers ready to use
- ✅ Example components created

## 1️⃣ Setup Environment Variables

Add to `.env.local`:

```bash
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Get these from:**
1. Go to https://supabase.com
2. Open your project
3. Click **Settings** → **API**
4. Copy **Project URL** and **Anon Public Key**

## 2️⃣ Core Files

| File | Purpose |
|------|---------|
| `src/lib/supabase.ts` | Initialize Supabase client |
| `src/lib/useSupabaseAuth.ts` | Authentication hook |
| `src/lib/supabaseHelpers.ts` | Database helpers |

## 3️⃣ Example Components

### ✅ Authentication

**File:** `src/components/auth/LoginForm.tsx`

Use for user login:

```typescript
import { LoginForm } from '@/components/auth/LoginForm'

export function AuthPage() {
  return <LoginForm />
}
```

Features:
- Email/password login
- Error handling
- Loading states
- Success notifications

---

**File:** `src/components/auth/UserProfile.tsx`

Display logged-in user info:

```typescript
import { UserProfile } from '@/components/auth/UserProfile'

export function Dashboard() {
  return <UserProfile />
}
```

Features:
- Show user email
- Display user ID
- Member since date
- Sign out button

---

### ✅ Database Operations

**File:** `src/components/events/RegistrationForm.tsx`

Complete CRUD example:

```typescript
import { RegistrationForm } from '@/components/events/RegistrationForm'

export function EventPage() {
  return <RegistrationForm />
}
```

Features:
- Create (insert registration)
- Read (load registrations)
- Delete (remove registration)
- Error handling
- Real-time list updates

## 4️⃣ Usage Examples

### Using the Auth Hook

```typescript
import { useSupabaseAuth } from '@/lib/useSupabaseAuth'

function MyComponent() {
  const { user, loading, signIn, signOut, error } = useSupabaseAuth()

  return (
    <div>
      {loading && <p>Loading...</p>}
      {user ? (
        <>
          <p>Welcome, {user.email}</p>
          <button onClick={signOut}>Sign Out</button>
        </>
      ) : (
        <button onClick={() => signIn('test@example.com', 'password')}>
          Sign In
        </button>
      )}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  )
}
```

### Fetch Data from Database

```typescript
import { fetchFromTable } from '@/lib/supabaseHelpers'

interface User {
  id: string
  name: string
  email: string
}

async function loadUsers() {
  try {
    const users = await fetchFromTable<User>('users')
    console.log(users)
  } catch (error) {
    console.error('Failed to load users:', error)
  }
}
```

### Insert Data

```typescript
import { insertIntoTable } from '@/lib/supabaseHelpers'

const newUser = await insertIntoTable('users', {
  name: 'John Doe',
  email: 'john@example.com',
  age: 25,
})
```

### Update Data

```typescript
import { updateTable } from '@/lib/supabaseHelpers'

const updated = await updateTable('users', 'user-id-123', {
  name: 'Jane Doe',
})
```

### Delete Data

```typescript
import { deleteFromTable } from '@/lib/supabaseHelpers'

await deleteFromTable('users', 'user-id-123')
```

## 5️⃣ Setting Up Supabase Tables

1. Go to your Supabase project dashboard
2. Click **SQL Editor**
3. Create your tables. Example:

```sql
-- Create registrations table
CREATE TABLE registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  email VARCHAR NOT NULL,
  event VARCHAR NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert
CREATE POLICY "Allow inserts" ON registrations FOR INSERT WITH CHECK (true);

-- Allow anyone to select
CREATE POLICY "Allow selects" ON registrations FOR SELECT USING (true);
```

## 6️⃣ Authentication Setup (Optional)

To enable user authentication in Supabase:

1. Go to **Authentication** → **Providers**
2. Enable **Email/Password** auth
3. Configure email templates (optional)
4. Users can now sign up/sign in

## 7️⃣ Row Level Security (RLS)

Protect your data with RLS policies:

```sql
-- Only authenticated users can see their own data
CREATE POLICY "Users see own data" 
ON users 
FOR SELECT 
USING (auth.uid() = id);

-- Authenticated users can insert
CREATE POLICY "Users can insert" 
ON users 
FOR INSERT 
WITH CHECK (auth.uid() = id);
```

## 8️⃣ Real-time Subscriptions (Advanced)

Listen to database changes in real-time:

```typescript
import { supabase } from '@/lib/supabase'

supabase
  .channel('registrations')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'registrations',
    },
    (payload) => {
      console.log('Change received!', payload)
    }
  )
  .subscribe()
```

## 🆘 Troubleshooting

### Missing environment variables
```
Error: Missing Supabase credentials. Please check your .env.local file.
```
**Solution:** Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local`

### Authentication fails
```
Error: Invalid credentials
```
**Solution:** 
- Check email/password are correct
- Ensure Email/Password auth is enabled in Supabase dashboard
- Check user exists in Auth → Users

### Can't fetch from table
```
Error: new RelationshipNotFoundError
```
**Solution:**
- Verify table exists in Supabase
- Check table name spelling
- Enable RLS policies if needed

### CORS errors
**Solution:** This is usually not an issue with Supabase, but if you get CORS errors:
- Check your project URL is correct
- Ensure anon key is valid

## 📚 Resources

- [Supabase Docs](https://supabase.com/docs)
- [JavaScript Client Docs](https://supabase.com/docs/reference/javascript/introduction)
- [Authentication Guide](https://supabase.com/docs/guides/auth)
- [Database Guide](https://supabase.com/docs/guides/database)
- [Real-time Guide](https://supabase.com/docs/guides/realtime)

## ✨ Next Steps

1. ✅ Add your Supabase credentials to `.env.local`
2. ✅ Import example components into your app
3. ✅ Create tables in Supabase
4. ✅ Test authentication
5. ✅ Test database operations
6. ✅ Deploy to production

Happy coding! 🚀
