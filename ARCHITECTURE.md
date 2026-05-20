# ResumeTailor - Architecture & Technical Decisions

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    User Browser                         │
│  (React Components - Next.js Frontend)                 │
└────────────────────────────┬────────────────────────────┘
                             │ HTTPS
                             │
┌─────────────────────────────▼────────────────────────────┐
│              Next.js Application Layer                   │
│  • App Router & Pages                                   │
│  • API Routes (server-side)                             │
│  • Middleware & Auth Guards                             │
└──────┬──────────────────┬──────────────────┬─────────────┘
       │                  │                  │
       ▼                  ▼                  ▼
   ┌────────────┐  ┌──────────────┐  ┌──────────────┐
   │ Supabase   │  │ Anthropic    │  │ Supabase     │
   │ Auth       │  │ Claude API   │  │ Storage      │
   │            │  │              │  │ (Resume PDFs)│
   └────────────┘  └──────────────┘  └──────────────┘
       │                  │                  │
       └──────────────────┬──────────────────┘
                          │
       ┌──────────────────▼──────────────────┐
       │   Supabase PostgreSQL Database      │
       │ • Users (via Auth)                  │
       │ • Resumes (metadata + storage refs) │
       │ • Applications (history)            │
       └─────────────────────────────────────┘
```

## Technology Stack Rationale

### Frontend: Next.js 14+ (App Router)
**Why:**
- ✅ Full-stack framework (frontend + backend in one)
- ✅ Server components for secure API key handling
- ✅ Built-in file upload handling
- ✅ Automatic code splitting & optimization
- ✅ Easy deployment to Vercel
- ✅ TypeScript support out-of-the-box
- ✅ Image optimization for resumes/documents

**Alternatives Considered:**
- React + Express: More flexibility but more setup
- Vue.js: Fewer employment opportunities
- Django: Not ideal for quick MVP

### Database: Supabase (PostgreSQL)
**Why:**
- ✅ Built-in authentication (no extra auth service needed)
- ✅ Row-Level Security (RLS) for data isolation
- ✅ File storage integrated
- ✅ Real-time subscriptions (future feature)
- ✅ Free tier suitable for MVP
- ✅ No infrastructure management needed
- ✅ SQL database (familiar, powerful queries)

**Alternatives Considered:**
- Firebase: More expensive, vendor lock-in
- MongoDB: Overkill for this use case
- Local SQLite: No cloud sync, harder to scale

### AI: Anthropic Claude API
**Why:**
- ✅ Excellent at writing/tailoring resumes
- ✅ Strong instruction-following capabilities
- ✅ Reasonable API pricing (~$0.01-0.05 per request)
- ✅ No rate limiting issues for MVP
- ✅ Better context understanding than GPT-3.5
- ✅ Easy to integrate via SDK

**Alternative:**
- OpenAI GPT-4: More expensive, similar capability
- Open-source LLMs: Requires hosting/inference costs

### Styling: TailwindCSS
**Why:**
- ✅ Utility-first approach is fast
- ✅ Dark mode support built-in
- ✅ Great for modern UI
- ✅ Small CSS bundle size
- ✅ Responsive design utilities included

## Data Models

### Users Table (Managed by Supabase Auth)
```sql
-- Automatic from auth.users
id, email, encrypted_password, created_at, updated_at, ...
```

### Resumes Table
```sql
id (UUID) - Primary key
user_id (UUID FK) - Owner
file_name (TEXT) - Original filename
file_path (TEXT) - Storage path (user_id/filename)
original_text (TEXT) - Extracted resume text
created_at (TIMESTAMP) - Upload date
updated_at (TIMESTAMP)
```

**Purpose**: Track uploaded resumes and store extracted text for AI processing

### Applications Table
```sql
id (UUID) - Primary key
user_id (UUID FK) - Owner
resume_id (UUID FK) - Which resume was used
job_title (TEXT) - Position title
job_description (TEXT) - Full job posting text
job_url (TEXT) - Source URL (optional)
tailored_resume (TEXT) - AI-tailored version
cover_letter (TEXT) - AI-generated cover letter
created_at (TIMESTAMP) - When tailored
updated_at (TIMESTAMP)
```

**Purpose**: Store history of tailored resumes for user reference and re-use

## API Design

### Authentication Endpoints

**POST /api/auth/signup**
```json
Request: { email: string, password: string }
Response: { user: User, session: Session }
Errors: 400 (validation), 409 (duplicate email), 500 (server)
```

**POST /api/auth/login**
```json
Request: { email: string, password: string }
Response: { user: User, session: Session }
Errors: 401 (invalid), 500 (server)
```

**POST /api/auth/logout**
```json
Request: {} (auth required)
Response: { success: boolean }
```

### Resume Endpoints

**POST /api/resumes/upload**
```json
Request: FormData { file: File }
Response: { resume: { id, file_name, created_at } }
Errors: 400 (invalid file), 413 (too large), 500
```

**GET /api/resumes**
```json
Response: { resumes: Resume[] }
Errors: 401 (not auth), 500
```

### Tailoring Endpoints

**POST /api/applications/tailor**
```json
Request: {
  resume_id: UUID,
  job_description: string,
  job_url?: string,
  job_title?: string
}
Response: {
  application: {
    id,
    tailored_resume,
    cover_letter,
    created_at
  }
}
Errors: 400 (missing fields), 429 (rate limit), 500
```

**GET /api/applications**
```json
Response: { applications: Application[] }
```

**GET /api/applications/:id/download**
```
Response: PDF file (application/pdf)
Query: ?type=resume|cover_letter
```

## Security Measures

### Authentication & Authorization
- ✅ Supabase Auth handles password hashing (bcrypt)
- ✅ JWT tokens for API authentication
- ✅ Row-Level Security (RLS) in database
- ✅ Protected API routes verify user identity
- ✅ Cookies vs localStorage for token storage

### Data Protection
- ✅ HTTPS encryption in transit
- ✅ User-scoped queries (never expose other users' data)
- ✅ File upload validation (type, size, content)
- ✅ Sensitive API keys in environment variables only
- ✅ Rate limiting on API endpoints

### API Security
- ✅ CORS headers configured
- ✅ Rate limiting on tailoring API (cost control)
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak system info
- ✅ Server-side API calls only (Claude key never exposed)

## Performance Optimization

### Frontend
- ✅ Next.js automatic code splitting
- ✅ Image optimization
- ✅ CSS minification via TailwindCSS
- ✅ Client-side caching with SWR/React Query

### Backend
- ✅ Database indexing on user_id, created_at
- ✅ API response compression
- ✅ File upload streaming to avoid memory issues
- ✅ Claude API calls parallelized when possible

### Database
- ✅ Connection pooling via Supabase
- ✅ RLS policies indexed properly
- ✅ Automatic backups (Supabase manages)

## Deployment Strategy

### Development
```
npm run dev
# Runs on http://localhost:3000
# Hot module reloading enabled
```

### Production
```bash
npm run build
npm start
# Or deploy to Vercel (recommended)
```

### Vercel Deployment (Recommended)
1. Connect GitHub repository
2. Add environment variables
3. Automatic CI/CD pipeline
4. Built-in Edge Network for fast CDN

**Why Vercel:**
- ✅ Optimized for Next.js
- ✅ Automatic HTTPS & SSL
- ✅ Global CDN
- ✅ Serverless functions for API routes
- ✅ Easy rollback & version management
- ✅ Free tier suitable for MVP

## Cost Estimates (Monthly MVP)

| Service | Usage | Cost |
|---------|-------|------|
| Supabase | 50GB storage, 10k users | Free tier |
| Claude API | 100 tailorings/day | ~$30 |
| Vercel | Serverless functions | Free-$20 |
| Domain | Custom domain | $10-15 |
| **Total** | | **~$40-50** |

*Scales with usage - costs remain low until product gains traction*

## Scalability Roadmap

### Phase 1 (MVP): Single Deployment
- All traffic to Vercel
- Supabase PostgreSQL primary

### Phase 2 (1000s users): Optimize
- Add Redis caching layer
- Database read replicas
- CDN for static assets

### Phase 3 (10k+ users): Infrastructure
- Multi-region deployment
- Load balancing
- Kubernetes orchestration
- Advanced caching strategy

## Monitoring & Logging

### Development
- Browser DevTools for frontend debugging
- Server-side console logs

### Production
- Vercel analytics dashboard
- Supabase monitoring
- Error tracking via Sentry (optional)
- Cloud logs via Vercel

## Future Extensibility

### Easy to Add:
- Browser extension for job posting pages
- Mobile app (React Native)
- LinkedIn integration
- Email notifications
- Application tracking dashboard
- Analytics & insights

### Would Require Changes:
- Switch to different AI provider
- Move database to different provider
- Change authentication system
- Complete frontend redesign

## Testing Strategy

### Unit Tests
- Utils, services, hooks
- Use Jest + React Testing Library

### Integration Tests
- API endpoints
- Database operations
- Auth flows

### E2E Tests
- User workflows
- File uploads
- AI generation
- Use Playwright or Cypress

## Maintenance & Support

### Regular Maintenance
- Update Next.js & dependencies (quarterly)
- Security patches (as released)
- Database backups (automatic via Supabase)
- Monitor API usage & costs

### Support Channels
- GitHub Issues for bug reports
- Email support for account issues
- Discord community for questions

---

This architecture is designed for **speed of development**, **security**, and **scalability**. Each technology choice prioritizes MVP launch while maintaining flexibility for future growth.
