# Supabase Integration Setup

Supabase has been successfully integrated into this project. Here's what's included:

## 📦 Installed

- `@supabase/supabase-js` - Supabase client library

## 📁 Files Created

- **`.env.local`** - Environment variables (add your credentials here)
- **`.env.example`** - Template for environment variables
- **`src/lib/supabase.ts`** - Supabase client initialization
- **`src/lib/useSupabaseAuth.ts`** - React hook for authentication
- **`src/lib/supabaseHelpers.ts`** - Helper functions for database operations
- **`SUPABASE_SETUP.md`** - Detailed setup guide

## 🔧 Quick Start

1. **Get your credentials** from https://supabase.com
2. **Update `.env.local`** with your project URL and anon key:
   ```
   VITE_SUPABASE_URL=your_url
   VITE_SUPABASE_ANON_KEY=your_key
   ```
3. **Start using Supabase** in your components

## 📖 Usage Examples

### Authentication
```typescript
import { useSupabaseAuth } from '@/lib/useSupabaseAuth'

const { user, signIn, signOut } = useSupabaseAuth()
```

### Database Operations
```typescript
import { fetchFromTable, insertIntoTable } from '@/lib/supabaseHelpers'

const data = await fetchFromTable('tableName')
```

See **`SUPABASE_SETUP.md`** for detailed documentation.
