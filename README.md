# Keerthana S. — Personal Portfolio Website

A responsive black-and-gold personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Keerthana S.** (*Aspiring AI Engineer | Web Developer*).

Designed to support internship applications, freelance web development enquiries, LinkedIn networking, and future placements—with clean, maintainable code and zero unnecessary external dependencies.

---

## Project Structure

```text
Keerthana _responsive_portfolio/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   ├── project-calculator.svg
│   │   ├── project-ddos.svg
│   │   ├── project-digital-locker.svg
│   │   ├── project-leetcode.svg
│   │   ├── project-meeting-ai.svg
│   │   ├── project-placement-ai.svg
│   │   ├── project-ticket-triage.svg
│   │   └── project-weather.svg
│   └── resume/
│       └── Keerthana_S_Resume_Placeholder.pdf
│
└── README.md
```

---

## Local Setup & Running the Website

1. Download or clone this repository to your computer.
2. Open a terminal inside the project directory.
3. Start a local static server using Python:
   ```bash
   python -m http.server 8000
   ```
   *(Or open `index.html` using the VS Code **Live Server** extension.)*
4. Open your browser and visit:
   ```text
   http://127.0.0.1:8000
   ```

---

## Customization Instructions

### 1. How to Add Your Profile Photo
1. Save your portrait photo inside `assets/images/` (for example, `assets/images/profile.jpg`).
2. Open `index.html` and locate the `#home` Hero section's `<img src="assets/images/profile-placeholder.svg" ...>` element.
3. Change `src` to `assets/images/profile.jpg` and update the `alt` text (for example, `alt="Keerthana S."`).
4. Remove or customize the `Editable Photo Placeholder` badge text right below the image if you prefer.

### 2. How to Update Certificates
1. Open `index.html` and locate the `#certifications` section.
2. Duplicate or edit any `<article class="cert-card glass-card reveal">` block.
3. Update `.cert-type` (`Certificate`, `Badge`, or `Participation`), `.cert-org` (issuing organization), and `.cert-title`.
4. To add a verified credential link to a card later, insert an anchor inside the card:
   ```html
   <a href="https://your-verified-credential-url" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
     View Certificate
   </a>
   ```

### 3. How to Add New Projects & Screenshots
1. Optional: Save a real project screenshot in `assets/images/` (e.g., `assets/images/my-project.png`).
2. Open `index.html` and find `#projects-grid`.
3. Copy an existing `<article class="project-card glass-card reveal" data-category="...">` block (`data-category` can be `ai`, `web`, or `core`).
4. Update:
   - `<img>` `src` and `alt`
   - `.project-category-pill`
   - `.project-title` (repository name)
   - `.project-desc` (editable short description)
   - `.tech-list` `<li>` tags
   - `View on GitHub` `href`
   - Add a `Live Demo` button only if the project has a verified working deployment.
5. Update the category count labels in `.project-filters` if you add or remove cards.

### 4. How to Update Internship Dates & Descriptions
1. Open `index.html` and navigate to the `#internships` section.
2. Replace `[Add Internship Dates]` with your verified start and end dates for **Arrow Stack** and **Mindenious**.
3. Replace the `[Editable placeholder: ...]` paragraph text with your actual tasks, tools used, and learnings.

### 5. How to Add Your Real Resume
1. Export your resume as a PDF and save it inside `assets/resume/` (for example, `assets/resume/Keerthana_S_Resume.pdf`).
2. Open `index.html` and update both `Download Resume` links (in `#home` and `#resume`) from:
   ```html
   href="assets/resume/Keerthana_S_Resume_Placeholder.pdf"
   ```
   to:
   ```html
   href="assets/resume/Keerthana_S_Resume.pdf"
   ```
3. Update the `#resume` preview note once your real PDF is linked.

### 6. How to Configure Your Email & Contact Form
1. In `index.html`, replace `your.email@example.com` in `#resume`, `#contact`, and `<footer>` (`mailto:` link and visible text) with your actual email address.
2. In `script.js`, update `PORTFOLIO_CONFIG.contactEmail` with your real email address.
3. Optional direct form submission: Create a free form endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) and paste the endpoint URL into `PORTFOLIO_CONFIG.formEndpoint` in `script.js`. Until configured, the form safely validates input and provides a working `mailto:` fallback button.

---

## Deploying to GitHub Pages

1. Create a new public repository on GitHub (or push to an existing portfolio repository such as `responsive-personal-portfolio`).
2. Commit and push all files (`index.html`, `style.css`, `script.js`, `assets/`, `README.md`) to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Build responsive personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/Keerthana3107-ai/YOUR_REPO_NAME.git
   git push -u origin main
   ```
3. On GitHub, open your repository **Settings** &rarr; **Pages**.
4. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes for GitHub Pages to build. Your live site will be available at:
   ```text
   https://keerthana3107-ai.github.io/YOUR_REPO_NAME/
   ```
