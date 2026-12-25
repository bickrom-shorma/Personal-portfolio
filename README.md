# Bickrom Shorma — Software Engineer Portfolio

Personal developer portfolio website for **Bickrom Shorma**, Software Engineering student at Daffodil International University focused on full-stack web development, Artificial Intelligence, and Machine Learning.

## Tech Stack

- **React 19** + **Vite**
- **TypeScript**
- **Tailwind CSS v4** (Dark mode default with persistent Light/Dark toggle)
- **Lucide React** icons

## Project Structure

```text
public/
  assets/aistudio/            # Profile portrait & certificate images/PDF
  resume.pdf                  # Place your real resume PDF here after deployment
src/
  components/                 # Modular sections (Navbar, Hero, About, etc.)
  context/ThemeContext.tsx    # Dark/Light theme provider with localStorage
  data/
    profile.ts                # Personal details, navigation, & RESUME_CONFIG
    skills.ts                 # Categorized technical skills
    projects.ts               # Featured project entries
    achievements.ts           # Verified certificates & coding profiles
  App.tsx
  index.css
  main.tsx
```

## Running Locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # TypeScript check
npm run build    # Production build to dist/
npm run preview  # Preview production build locally
```

## Updating Content & Uploading Your Resume

- **Resume PDF**: Upload your real PDF to `public/resume.pdf` (or update `RESUME_CONFIG.filePath` and `RESUME_CONFIG.downloadFileName` in `src/data/profile.ts`). The **View CV**, **Download CV**, and inline PDF viewer enable automatically once the PDF is served with `application/pdf`.
- **Profile Photo**: Update `PROFILE.portraitPath` in `src/data/profile.ts`.
- **Projects**: Edit `PROJECTS` in `src/data/projects.ts`.
- **Certificates & Coding Profiles**: Edit `CERTIFICATES` and `CODING_PROFILES` in `src/data/achievements.ts`.

## Deploying to GitHub & Vercel

1. **Push to GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/bickrom-shorma/<your-repo-name>.git
   git push -u origin main
   ```

2. **Deploy on Vercel**

   - Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
   - Import your GitHub repository.
   - Vercel automatically detects Vite:
     - **Framework Preset**: `Vite`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - No environment variables, API keys, or database credentials are required.
   - Click **Deploy**.
