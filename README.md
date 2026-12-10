# Bickrom Shorma — Software Engineer Portfolio

Personal developer portfolio website for **Bickrom Shorma**, Software Engineering undergraduate at Daffodil International University focused on full-stack web development, Artificial Intelligence, and Machine Learning.

## Tech Stack

- **React 19** + **Vite**
- **TypeScript**
- **Tailwind CSS v4** (Dark mode default with persistent Light/Dark toggle)
- **Lucide React** icons

## Project Structure

```text
public/
  images/
    profile-placeholder.png   # Replace with your personal portrait photograph
  resume.pdf                  # Add your actual resume PDF here
src/
  assets/images/              # Generated project showcase visuals
  components/                 # Modular UI sections (Navbar, Hero, About, etc.)
  context/ThemeContext.tsx    # Dark/Light theme provider with localStorage
  data/
    profile.ts                # Personal details & navigation links
    skills.ts                 # Categorized technical skills
    projects.ts               # Featured project entries
    achievements.ts           # Verified certifications & awards list
  App.tsx
  index.css
  main.tsx
```

## Running Locally

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   The application runs on `http://localhost:3000`.

3. **Create a production build**

   ```bash
   npm run build
   ```

4. **Preview the production build locally**

   ```bash
   npm run preview
   ```

## Customizing Assets & Content

- **Profile Photo**: Replace `public/images/profile-placeholder.png` with your own photograph (keeping the same filename).
- **Resume PDF**: Place your resume file at `public/resume.pdf`. The **Download Resume** and **View Resume** buttons will automatically open and download it.
- **Projects**: Add new entries to `PROJECTS` in `src/data/projects.ts`. If you include a `liveUrl`, a **Live Demo** button will appear automatically.
- **Achievements & Certifications**: Add verified entries to `ACHIEVEMENTS` in `src/data/achievements.ts`.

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
