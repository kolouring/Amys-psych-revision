# AQA A-Level Psychology Revision Site

A free, static revision website for AQA A-Level Psychology — revision notes, key studies, interactive flashcards and quizzes. Built with plain HTML, CSS and JavaScript (no build step, no dependencies), so it hosts on GitHub Pages for free.

## What's inside
- `index.html` – home page
- Topic pages: `social-influence.html`, `memory.html`, `attachment.html`, `psychopathology.html`, `approaches.html`, `biopsychology.html`, `research-methods.html`
- Paper 3 pages: `issues-debates.html`, `relationships.html`, `schizophrenia.html`, `forensic.html`
- `flashcards.html` – interactive flip-card recall
- `quiz.html` – multiple-choice quiz with scoring
- `practice.html` and `practice-questions.js` – exam-style questions with checklists
- `style.css` – all styling (light + dark mode)
- `font-heading.woff2`, `font-body.woff2` – fonts, keep these next to `style.css`
- `script.js` – flashcard/quiz data and logic

## How to host it on GitHub Pages (free)

### Easiest way — upload in the browser (no coding)
1. Sign in at **github.com** and click the **+** (top right) → **New repository**.
2. Name it something like `psychology-revision`. Set it to **Public**. Click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Drag in **all the files from this folder** (every `.html`, plus `style.css`, both `.js` files and the two `.woff2` font files). Make sure `index.html` is included.
5. Click **Commit changes**.
6. Go to **Settings → Pages** (left sidebar).
7. Under **Build and deployment → Source**, choose **Deploy from a branch**.
8. Set **Branch** to `main` and folder to `/ (root)`. Click **Save**.
9. Wait 1–2 minutes, then refresh. Your site will be live at:
   `https://YOUR-USERNAME.github.io/psychology-revision/`

### With Git (command line)
```bash
git init
git add .
git commit -m "Add A-Level Psychology revision site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/psychology-revision.git
git push -u origin main
```
Then do steps 6–9 above to turn on GitHub Pages.

## Editing / adding content
- **Notes:** open any topic `.html` file and edit the text.
- **Flashcards & quiz questions:** edit the `FLASHCARDS` and `QUIZ` arrays near the top of `script.js`.

## Note
This is a student revision aid, not official AQA material. Always check the current specification and your own class notes.
