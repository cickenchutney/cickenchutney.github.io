# Anantha Harikrishnan — Project Portfolio (`cickenchutney.github.io`)

Static GitHub Pages portfolio highlighting mechanical engineering, robotics, iPhone LiDAR/CV pipelines, civic AI web apps, and growth leadership—with a single-source resume workflow.

## 1. Publish to GitHub Pages (`https://cickenchutney.github.io`)

1. Create a public GitHub repository named **`cickenchutney.github.io`** under your `cickenchutney` account.
2. Push the contents of this `portfolio/` folder to `main`:
   ```powershell
   cd portfolio
   git init
   git branch -M main
   git add .
   git commit -m "Initial portfolio launch"
   git remote add origin https://github.com/cickenchutney/cickenchutney.github.io.git
   git push -u origin main
   ```
3. In GitHub: **Settings -> Pages -> Build and deployment -> Deploy from a branch (`main` / `/ (root)`)**.
4. Your site will be live at **`https://cickenchutney.github.io`** and your permanent PDF link at **`https://cickenchutney.github.io/resume.pdf`**.

## 2. Update Resume Once -> Updates Everywhere

- **Option A (LaTeX auto-compile):** Edit [`resume/resume.tex`](./resume/resume.tex) right on GitHub (or push a change). The included GitHub Action (`.github/workflows/compile-resume.yml`) automatically compiles `resume.tex` into `./resume.pdf`.
- **Option B (Direct PDF replace):** Drag-and-drop a new `resume.pdf` into the repo root on GitHub.
- Either way, **one update** automatically refreshes:
  - The website's **Download Resume** button & **Resume PDF** viewer
  - The permanent URL `https://cickenchutney.github.io/resume.pdf` (add this as a Featured link on LinkedIn!)
- To update project cards, metrics, or skills on the site, edit the single config file [`js/data.js`](./js/data.js).

## 3. LaTeX Snippet for Your Existing Resume

Make sure `\usepackage[hidelinks]{hyperref}` is in your preamble, then use:

```latex
\href{https://www.linkedin.com/in/awn-k}{LinkedIn} $\bullet$ \href{https://cickenchutney.github.io}{Website}
```
