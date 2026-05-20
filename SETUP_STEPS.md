# ⚡ SETUP GUIDE - Get Ready to Code in 30 Minutes

## Step 1️⃣: Run Setup Script (5 minutes)

### Windows (PowerShell):
```powershell
# Open PowerShell in your jolt directory
cd C:\Users\avina\OneDrive\Documents\Projects\jolt
.\setup.ps1
```

**What it does:**
- Creates `src/`, `public/`, and other directories
- Copies `.env.local.example` → `.env.local`
- Runs `npm install` (installs 28 packages)

**⏱️ Takes about 5 minutes (mostly npm install)**

### Mac/Linux:
```bash
cd ~/path/to/jolt
chmod +x setup.sh
./setup.sh
```

---

## Step 2️⃣: Create Supabase Account (10 minutes)

### Go to https://supabase.com

1. Click **"Sign Up"**
2. Use Google/GitHub or email
3. Create a new organization
4. Create a new **Project**
   - Name: `jolt-dev`
   - Password: Create one (save it!)
   - Region: Closest to you
   - Click **Create new project**
5. Wait ~2 minutes for database to initialize

### Get Your API Keys:

Once project is ready:
1. Go to **Settings** (⚙️) in left sidebar
2. Click **API**
3. Copy these keys:

```
NEXT_PUBLIC_SUPABASE_URL = [Project URL]
  (looks like: https://xxxxxxxxxxxxxx.supabase.co)

NEXT_PUBLIC_SUPABASE_ANON_KEY = [Anon Key]
  (long string starting with eyJ...)

SUPABASE_SERVICE_ROLE_KEY = [Service Role Key]
  (long string starting with eyJ...)
```

**Save these somewhere temporarily** (we'll add to .env.local in Step 4)

---

## Step 3️⃣: Create Anthropic Claude Account (10 minutes)

### Go to https://console.anthropic.com

1. Click **Sign Up**
2. Use Google/GitHub or email
3. Go to **Account Settings** → **Billing** → Add payment method
   - Need a credit card (Claude API is pay-as-you-go)
   - Won't charge immediately, only for API usage
4. Go to **Account Settings** → **API Keys**
5. Click **Create Key**
6. Copy your API key

```
ANTHROPIC_API_KEY = sk-ant-v0-...
```

**Save this temporarily**

---

## Step 4️⃣: Fill in .env.local (2 minutes)

Open `.env.local` in your editor (created by setup script) and fill it in:

```env
# Supabase (from Step 2)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJ0eXAiOiJKV1QiLCJhbGc...

# Anthropic (from Step 3)
ANTHROPIC_API_KEY=sk-ant-v0-...
```

⚠️ **IMPORTANT:** Never commit this file! It's in `.gitignore` already.

---

## Step 5️⃣: Initialize Supabase Database (5 minutes)

Go back to Supabase:

1. In your project, go to **SQL Editor**
2. Click **+ New Query**
3. Copy & paste this entire SQL schema:

```sql
-- Resumes table
CREATE TABLE IF NOT EXISTS resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  original_text TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
  job_title TEXT NOT NULL,
  job_description TEXT NOT NULL,
  job_url TEXT,
  tailored_resume TEXT NOT NULL,
  cover_letter TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for resumes
CREATE POLICY "Users can view their own resumes"
ON resumes FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own resumes"
ON resumes FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own resumes"
ON resumes FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own resumes"
ON resumes FOR DELETE
USING (auth.uid() = user_id);

-- RLS Policies for applications
CREATE POLICY "Users can view their own applications"
ON applications FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own applications"
ON applications FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications"
ON applications FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own applications"
ON applications FOR DELETE
USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_applications_user_id ON applications(user_id);
CREATE INDEX idx_applications_resume_id ON applications(resume_id);
```

4. Click **Run** (or press Ctrl+Enter)
5. You should see ✅ (all queries executed successfully)

### Create Storage Bucket:

In Supabase:
1. Go to **Storage** (in left sidebar)
2. Click **Create a new bucket**
3. Name: `resumes`
4. Privacy: **Private** (important!)
5. Click **Create bucket**

---

## Step 6️⃣: Verify Installation (3 minutes)

Open a terminal in your jolt directory:

```bash
npm --version
# Should show version 9.0+

node --version
# Should show version 18.0+
```

If both work, you're good! 

Now test the dev server:

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

✅ **Open http://localhost:3000 in your browser** - You should see the ResumeTailor landing page!

---

## ✅ Setup Complete!

Once you see the landing page, you're ready to build Phase 1: Authentication

**Next steps:**
1. Stop the dev server (Ctrl+C)
2. Open `IMPLEMENTATION_GUIDE.md` → Phase 1 section
3. Start building authentication

---

## 🆘 Troubleshooting

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
# Or kill the process using port 3000
```

### ".env.local not found"
- Run setup script again: `.\setup.ps1`
- Or manually copy `.env.local.example` to `.env.local`

### "Missing environment variables"
- Check `.env.local` has all 4 variables filled in
- Restart dev server after changing .env.local

### "Supabase connection failed"
- Verify NEXT_PUBLIC_SUPABASE_URL is correct
- Check your project is active in Supabase dashboard
- Verify Anon Key (not Service Role Key) in NEXT_PUBLIC_SUPABASE_ANON_KEY

### "ANTHROPIC_API_KEY not found"
- Make sure it's in `.env.local` (server-side only)
- Restart dev server after adding

---

## 📋 Checklist

- [ ] Run setup script (.\setup.ps1)
- [ ] Get Supabase API keys
- [ ] Get Anthropic API key
- [ ] Fill in .env.local
- [ ] Initialize Supabase database (run SQL)
- [ ] Create Supabase storage bucket
- [ ] Run `npm run dev`
- [ ] See landing page at http://localhost:3000
- [ ] Ready to build Phase 1!

---

Once you complete these steps, let me know and we'll start Phase 1: Authentication! 🚀
