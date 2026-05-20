# ResumeTailor - Job Seeker AI Resume & Cover Letter Platform

An intelligent web application that helps job seekers tailor their resumes and generate compelling cover letters using Claude AI.

## Features (MVP)

- ✅ User authentication (email/password via Supabase)
- ✅ Resume upload (PDF/DOCX support)
- ✅ Job description input (URL or text paste)
- ✅ AI-powered resume tailoring using Claude
- ✅ AI-generated cover letters
- ✅ Download tailored documents (PDF/DOCX)
- ✅ Application history and management

## Tech Stack

- **Frontend**: Next.js 14+ with React & TypeScript
- **Styling**: TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL + Auth)
- **File Storage**: Supabase Storage
- **AI**: Anthropic Claude API
- **Deployment**: Vercel

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Anthropic Claude
ANTHROPIC_API_KEY=your_anthropic_api_key
```

**How to get these keys:**

#### Supabase
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to **Settings → API** to find:
   - `NEXT_PUBLIC_SUPABASE_URL` (Project URL)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Anon Key)
   - `SUPABASE_SERVICE_ROLE_KEY` (Service Role Key)

#### Anthropic Claude
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key in your account settings
3. Copy it to `ANTHROPIC_API_KEY`

### 3. Set Up Supabase Database

Run the SQL schema in your Supabase SQL editor:

```sql
-- Resumes table
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  original_text TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Applications table
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
  job_title TEXT NOT NULL,
  job_description TEXT NOT NULL,
  job_url TEXT,
  tailored_resume TEXT NOT NULL,
  cover_letter TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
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

-- RLS Policies for applications
CREATE POLICY "Users can view their own applications"
ON applications FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own applications"
ON applications FOR INSERT
WITH CHECK (auth.uid() = user_id);
```

### 4. Create Storage Bucket

In Supabase:
1. Go to **Storage**
2. Create a new bucket called `resumes`
3. Set it to **Private**
4. Add RLS policy to allow users to upload/download their own files

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
jolt/
├── public/                 # Static files
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── page.tsx       # Landing page
│   │   ├── layout.tsx     # Root layout
│   │   ├── globals.css    # Global styles
│   │   └── (auth)/        # Auth pages (signup, login)
│   │       ├── signup/page.tsx
│   │       └── login/page.tsx
│   ├── components/        # Reusable React components
│   ├── lib/               # Utility functions & clients
│   │   ├── supabase.ts    # Supabase client
│   │   ├── claude.ts      # Claude prompts & setup
│   │   └── env.ts         # Environment variables
│   └── api/               # API routes
│       └── auth/          # Authentication endpoints
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create user account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Resumes
- `POST /api/resumes/upload` - Upload resume file
- `GET /api/resumes` - List user's resumes

### Applications
- `POST /api/applications/tailor` - Generate tailored resume & cover letter
- `GET /api/applications` - List past applications
- `GET /api/applications/:id/download` - Download documents

## Development Roadmap

### Phase 1: MVP (Current)
- User authentication
- Resume upload
- AI resume tailoring & cover letter generation
- Download documents
- Application history

### Phase 2: Auto-Apply
- Form auto-filling
- Questionnaire handling
- Employer integrations
- Secure credential storage

### Phase 3: Enhancement
- Analytics dashboard
- Application tracking
- Interview preparation
- Salary negotiation insights

## Configuration Files

### `package.json`
Contains all dependencies:
- Next.js 14
- React & TypeScript
- TailwindCSS
- Anthropic Claude SDK
- Supabase client
- PDF generation libraries

### `.env.local.example`
Copy this to `.env.local` and fill in your actual API keys

### `tailwind.config.ts`
Tailwind CSS configuration with custom theme

### `tsconfig.json`
TypeScript configuration with path aliases (`@/*`)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables in Project Settings
5. Deploy!

```bash
# Or deploy via CLI
npm i -g vercel
vercel
```

## Environmental Notes

- This project requires Node.js 18+
- All API keys should be kept in `.env.local` (not committed)
- Supabase handles user data security with Row Level Security
- Claude API calls are server-side only for security

## Troubleshooting

**"Missing NEXT_PUBLIC_SUPABASE_URL"**
- Make sure `.env.local` is in the root directory
- Verify you've added all Supabase variables

**"ANTHROPIC_API_KEY not found"**
- Check that you have a valid API key from Anthropic
- Verify it's in `.env.local` (server-side only)

**Supabase connection failed**
- Verify your project is active in Supabase dashboard
- Check that your keys are correct (URL vs Anon Key)

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---

**Next Steps:**
1. Run `npm install` to install dependencies
2. Create `.env.local` with your API keys
3. Set up Supabase database with SQL schema
4. Run `npm run dev` to start development
5. Visit http://localhost:3000
