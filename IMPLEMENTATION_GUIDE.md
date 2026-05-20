# ResumeTailor - Implementation Guide

This guide provides detailed instructions for building the ResumeTailor platform. The project is set up with all configuration files ready. You'll need to manually create the source files following this structure.

## Getting Started

### Step 1: Run Setup Script

**On Windows (PowerShell):**
```powershell
.\setup.ps1
```

**On Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

This will:
- Create the necessary directory structure
- Copy `.env.local.example` to `.env.local`
- Install npm dependencies

### Step 2: Configure Environment Variables

Edit `.env.local` with your actual API keys:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...
ANTHROPIC_API_KEY=sk-ant-v0-...
```

### Step 3: Initialize Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to **SQL Editor** and run the schema from `README.md`
4. Set up the `resumes` storage bucket (Storage → New Bucket → Private)

## File Structure to Create

```
src/
├── app/
│   ├── page.tsx                    # Landing page (CREATED)
│   ├── layout.tsx                  # Root layout (CREATED)
│   ├── globals.css                 # Global styles (CREATED)
│   ├── auth/
│   │   ├── signup/page.tsx         # Signup form (BASIC CREATED)
│   │   ├── login/page.tsx          # Login form (BASIC CREATED)
│   │   └── layout.tsx              # Auth layout
│   ├── dashboard/
│   │   ├── page.tsx                # Main dashboard
│   │   ├── layout.tsx              # Dashboard layout
│   │   └── history/page.tsx        # Past applications
│   ├── tailor/
│   │   ├── page.tsx                # Resume tailoring page
│   │   └── [id]/page.tsx           # View tailored result
│   └── api/
│       ├── auth/
│       │   ├── signup/route.ts     # Signup API
│       │   ├── login/route.ts      # Login API
│       │   └── logout/route.ts     # Logout API
│       ├── resumes/
│       │   ├── upload/route.ts     # File upload
│       │   ├── route.ts            # List resumes
│       │   └── [id]/route.ts       # Get resume
│       └── applications/
│           ├── tailor/route.ts     # AI tailoring
│           ├── route.ts            # List applications
│           └── [id]/route.ts       # Get application
│
├── components/
│   ├── auth/
│   │   ├── SignupForm.tsx
│   │   └── LoginForm.tsx
│   ├── dashboard/
│   │   ├── DashboardHeader.tsx
│   │   ├── ApplicationList.tsx
│   │   └── ResumeList.tsx
│   ├── tailor/
│   │   ├── ResumeUpload.tsx
│   │   ├── JobDescriptionInput.tsx
│   │   ├── TailoringResults.tsx
│   │   └── DocumentPreview.tsx
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── LoadingSpinner.tsx
│   └── Navigation.tsx
│
└── lib/
    ├── supabase.ts                 # Supabase client (CREATED)
    ├── claude.ts                   # Claude API & prompts (CREATED)
    ├── env.ts                      # Env variables (CREATED)
    ├── services/
    │   ├── authService.ts          # Auth logic
    │   ├── resumeService.ts        # Resume operations
    │   ├── applicationService.ts   # Application logic
    │   └── aiService.ts            # Claude API calls
    └── hooks/
        ├── useAuth.ts              # Auth hook
        ├── useResume.ts            # Resume hook
        └── useApplications.ts      # Applications hook
```

## Implementation Priority

### Phase 1: Authentication (Complete First)

1. **API Endpoints** (`src/api/auth/`)
   - `signup/route.ts` - Create user via Supabase Auth
   - `login/route.ts` - Login and return JWT
   - `logout/route.ts` - Clear session

2. **Auth Pages** (`src/app/auth/`)
   - SignupForm component with email/password
   - LoginForm component
   - Form validation

3. **Auth Context/Hooks** (`src/lib/`)
   - useAuth hook for client-side state
   - authService for API calls

### Phase 2: Resume Upload & Storage

1. **Resume Upload API** (`src/api/resumes/upload/route.ts`)
   - Parse PDF/DOCX files
   - Extract text content
   - Upload to Supabase Storage
   - Store metadata in database

2. **Resume Components**
   - ResumeUpload component with drag-and-drop
   - File preview
   - Resume list/management

3. **Resume Service** (`src/lib/services/resumeService.ts`)
   - Handle file operations
   - Call Supabase storage

### Phase 3: AI Tailoring Engine

1. **Job Analysis** (`src/api/applications/tailor/route.ts`)
   - Extract job requirements from text/URL
   - Pass to Claude for analysis

2. **Resume Tailoring**
   - Use Claude API with RESUME_TAILORING_PROMPT
   - Generate optimized resume
   - Generate cover letter using COVER_LETTER_PROMPT

3. **AI Service** (`src/lib/services/aiService.ts`)
   - Abstract Claude API calls
   - Handle prompt templates
   - Rate limiting logic

### Phase 4: Frontend UI

1. **Dashboard** (`src/app/dashboard/`)
   - Show user's resumes
   - Show past applications
   - Navigation

2. **Tailoring Page** (`src/app/tailor/`)
   - Resume upload widget
   - Job description input (text/URL)
   - Results display with preview
   - Download buttons

3. **Components**
   - Reusable UI components
   - Result previews
   - Download utilities

### Phase 5: Testing & Deployment

1. Test all auth flows
2. Test file uploads
3. Test Claude API integration
4. Deploy to Vercel

## Key Implementation Notes

### Authentication Flow
```
1. User signs up with email/password
2. API calls Supabase Auth
3. User receives JWT token
4. Store token in localStorage/cookies
5. Include token in subsequent API calls
6. Verify token server-side
```

### Resume Tailoring Flow
```
1. User uploads resume (PDF/DOCX)
2. Extract text content (use pdf-parse, pptx for DOCX)
3. User provides job description (paste or URL)
4. Fetch URL content if needed
5. Call Claude with combined resume + job description
6. Return tailored resume + cover letter
7. Allow user to download as PDF
```

### File Upload & Storage
```
1. User selects file
2. Upload to Supabase Storage bucket: /user_id/filename
3. Extract text and store in database
4. Return stored resume record
```

### PDF Generation
```
1. Use html2pdf.js for client-side conversion
2. Or use puppeteer/jsPDF for server-side
3. Generate formatted resume/cover letter
4. User downloads directly
```

## Critical Dependencies

```json
{
  "@anthropic-ai/sdk": "Claude API access",
  "@supabase/supabase-js": "Database & auth",
  "pdf-parse": "Extract text from PDFs",
  "mammoth": "Extract text from DOCX",
  "html2pdf.js": "Convert to PDF on client",
  "jsPDF": "Alternative PDF generation"
}
```

## Security Checklist

- [ ] API keys stored in `.env.local` (never committed)
- [ ] Supabase RLS policies enforce user data isolation
- [ ] Claude API calls made server-side only
- [ ] JWT tokens validated on all protected endpoints
- [ ] File uploads scanned for malware
- [ ] Rate limiting on Claude API calls
- [ ] User data encrypted in transit (HTTPS)
- [ ] No PII logged or exposed in errors

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run production
npm start

# Lint code
npm run lint
```

## Deployment Checklist

- [ ] All environment variables set in Vercel
- [ ] Supabase project is secure (RLS enabled)
- [ ] Claude API rate limits configured
- [ ] Database backups enabled
- [ ] Error logging configured
- [ ] Analytics enabled
- [ ] SSL certificate valid

## Next Steps

1. Run setup script: `.\setup.ps1` (Windows) or `./setup.sh` (Mac/Linux)
2. Create `.env.local` with API keys
3. Start building from Phase 1: Authentication
4. Use this guide to structure your components
5. Test each phase before moving to the next
6. Deploy to Vercel when ready

---

See `README.md` for more information.
