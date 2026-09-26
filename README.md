# Abhijith Sivadas - Full Stack Developer Portfolio

A responsive, high-performance portfolio website built with **React**, **Vite**, and **Tailwind CSS**, configured for seamless deployment to **GitHub Pages**.

![Portfolio Preview](./public/me.jpeg)

---

## ⚡ Tech Stack & Features

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom glassmorphism and gradient accents
- **Icons**: Lucide React & custom SVG brand icons
- **Deployment**: GitHub Pages (via GitHub Actions & `gh-pages`)
- **Assets Included**:
  - High-resolution profile photo (`me.jpeg`)
  - Direct download & view for resume (`Abhijith Resume.pdf` / `resume.pdf`)
- **Sections**:
  - **Hero**: Tagline, availability badge, profile photo, social links, resume download CTA
  - **About**: Journey, core architectural values, Linux native background
  - **Skills**: Tabbed technical stack (Frontend, Backend, Databases, Tools & DevOps)
  - **Projects**: Filterable showcase featuring **Xeroxify** (MERN Stack) and **Monsters Rolodex** (React) with live links and repository links
  - **Education**: Academic and self-directed engineering background
  - **Contact**: Quick email copy button, phone link, and direct email composer

---

## 🚀 Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the local development server**:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Deploying to GitHub Pages

You have two easy ways to publish your portfolio to GitHub Pages:

### Method 1: Automatic Deployment with GitHub Actions (Recommended)

1. **Create a new repository on GitHub**:
   - Go to [github.com/new](https://github.com/new)
   - Name your repository (e.g., `portfolio`)
   - Keep it Public

2. **Initialize Git and push your code**:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: initial release of react portfolio"
   git remote add origin https://github.com/xm343/portfolio.git
   git push -u origin main
   ```
   *(Replace `xm343/portfolio.git` with your repository URL)*

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub: `https://github.com/xm343/portfolio`
   - Click on **Settings** (top tab) → **Pages** (in the left sidebar)
   - Under **Build and deployment** > **Source**, select **GitHub Actions**
   - That's it! GitHub Actions will automatically run the build and publish your site to:
     `https://xm343.github.io/portfolio/`

---

### Method 2: One-Command Deployment with `gh-pages`

1. Push your code to GitHub first.
2. Run:
   ```bash
   npm run deploy
   ```
3. In GitHub repo **Settings** → **Pages**, set **Source** to `Deploy from a branch` and choose the `gh-pages` branch.

---

## 📁 Project Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions automated deployment workflow
├── public/
│   ├── me.jpeg               # Profile photo
│   ├── resume.pdf            # Resume PDF (for download/preview)
│   └── Abhijith Resume.pdf   # Original resume PDF
├── src/
│   ├── assets/
│   │   └── me.jpeg           # Bundled profile photo
│   ├── components/
│   │   ├── About.jsx         # About section & core values
│   │   ├── Contact.jsx       # Contact details & message composer
│   │   ├── Education.jsx     # Education & background
│   │   ├── Footer.jsx        # Footer & scroll to top
│   │   ├── Hero.jsx          # Hero header & intro
│   │   ├── Icons.jsx         # GitHub & LinkedIn SVGs
│   │   ├── Navbar.jsx        # Responsive navigation
│   │   ├── Projects.jsx      # Filterable projects showcase
│   │   └── Skills.jsx        # Tabbed skill categories
│   ├── data/
│   │   └── portfolioData.js  # All portfolio content & links
│   ├── App.jsx               # Main application component
│   ├── index.css             # Tailwind & custom CSS styles
│   └── main.jsx              # Vite React entrypoint
├── index.html                # HTML template with SEO meta tags
├── package.json              # Scripts & dependencies
├── tailwind.config.js        # Tailwind CSS theme configuration
└── vite.config.js            # Vite config (relative base for GitHub Pages)
```

---

## 📄 License
MIT © Abhijith Sivadas
