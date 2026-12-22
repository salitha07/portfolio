# Salitha's Portfolio

This repository is a React application powered by Vite. It has a responsive,
animated portfolio navigation, a personalized 3D hero section, an About
section, categorized technical skills, a featured projects gallery, and a
Contact form that opens the visitor's email application.

## Project structure

```text
public/
  favicon.svg                 Browser tab icon
src/
  assets/                     Images and logos imported by React components
  components/
    Navbar/
      Navbar.jsx              Responsive navigation, active section, and menu state
      Navbar.css              Glass navigation and mobile menu styles
    HeroVisual/
      HeroVisual.jsx          Animated 3D centerpiece built with React Three Fiber
      HeroVisual.css          Grid and orbital accents for the 3D visual
    FeaturedProjects/
      FeaturedProjects.jsx    Reusable animated project cards and local screenshots
      FeaturedProjects.css    Responsive glass card and image treatments
    AboutSection/
      AboutSection.jsx        Biography, profile image placeholder, education, and interests
      AboutSection.css        Responsive About layout and placeholder design
    ContactSection/
      ContactSection.jsx      Email, social links, and mailto contact form
      ContactSection.css      Responsive contact layout and form styles
    SkillsSection/
      SkillsSection.jsx       Animated skills grouped into technical categories
      SkillsSection.css       Responsive skill-card styles
    WelcomeSection/
      WelcomeSection.jsx      Intro copy, calls to action, and social links
      WelcomeSection.css      Responsive hero layout, animations, and effects
  data/
    projects.js               Project descriptions, screenshot paths, tech tags, and link placeholders
    skills.js                 Skill categories and their listed technologies
  App.jsx                     Composes the navbar and portfolio sections
  App.css                     App-level layout styles
  index.css                   Global design tokens, typography, and base styles
  main.jsx                    React entry point; mounts App and global CSS
index.html                    HTML shell, metadata, and Vite entry script
package.json                  Scripts and installed dependencies
vite.config.js                Vite configuration and React plugin
eslint.config.js              ESLint rules for JavaScript and React
```

The Resume and Download CV links expect a PDF at `public/resume.pdf`; add your
CV there when it is ready. The contact form opens a prefilled email draft and
does not send messages automatically.

## Development

- `npm run dev` starts the local development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` checks the project with ESLint.
