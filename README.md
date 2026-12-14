# TAMILKUMARAN R — Personal Developer Portfolio

Personal developer portfolio for **TAMILKUMARAN R**, built with semantic HTML5, mobile-first CSS3, and vanilla JavaScript.

## Repository

https://github.com/tamil7421/TAMILKUMARAN-Portfolio

## Features

### Week 1: Core Structure & Theme
- Semantic HTML sections: **Home (Hero)**, **About**, **Technical Skills**, **Projects**, and **Contact** (direct links and contact form).
- Ivory cream (`#F0EDCC`) and orange (`#E58A32`) visual theme with clean typography and card-based layout.

### Week 2: Responsive Layout, Navigation & Dynamic Projects
- **Mobile-First Responsive Layout (`style.css`)**:
  - Base styles target mobile (`375px+`) with single-column project cards and zero horizontal overflow.
  - Tablet breakpoint (`min-width: 768px`) displays a 2-column project grid and inline navigation.
  - Desktop breakpoint (`min-width: 1024px`) displays a 3-column project grid and side-by-side hero/contact layouts.
- **Mobile Hamburger Menu (`index.html`, `style.css`, `script.js`)**:
  - Hamburger button (`#menu-toggle`) visible only on mobile viewports.
  - Toggles the `.open` class on `#primary-navigation` and updates `aria-expanded` (`true`/`false`).
  - Automatically closes the menu when any navigation link is clicked.
- **Dynamic Project Cards (`script.js`)**:
  - Stores project objects (`title`, `description`, `tags`, `link`, `category`) in a JavaScript array.
  - Renders project cards dynamically via `renderProjects()` using safe DOM APIs (`document.createElement`, `textContent`) with non-clickable placeholder labels for unavailable repository links.
- **Category Filters (`index.html`, `script.js`)**:
  - Filter buttons for **All**, **HTML/CSS**, and **JavaScript** with active button highlighting and `aria-pressed` state.
  - **Category Limitation Note**: None of the three projects explicitly list standalone `HTML` or `CSS` in their technology tags, so no project is assigned to `HTML/CSS` (selecting it displays an empty-state message). Projects using `React`, `Node.js`, and `Express` are categorized as `JavaScript`, while the `React`/`Python`/`FastAPI` project uses a neutral `Full Stack` category.

## Project Structure

- `index.html` — Portfolio markup, mobile menu button, filter controls, and section structure
- `style.css` — Mobile-first responsive styling and ivory cream/orange theme
- `script.js` — Mobile menu toggle, dynamic project rendering (`renderProjects()`), and category filtering
- `images/profile.jpg` — Profile photo
- `.gitignore` — OS, IDE, and log file exclusions
