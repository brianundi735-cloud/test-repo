# test-repo
# Bean Boutique Coffeeshop

A responsive, multi-page front-end website built for SunnySide Reload Bar using HTML5, external CSS3, and vanilla JavaScript. Designed to showcase coffee and food selections, unique in-house blends, brewing equipment, customer reviews, Q&A, contact booking, and a client-side shopping basket.

## Live Demo
Hosted via GitHub Pages: `https://brianundi735-cloud.github.io/test-repo/`

## Features
- **Six Interlinked Pages:**
  - `index.html` — Home page with pure CSS slideshow, about/feature boxes, and responsive image grid with transparent overlay text.
  - `selection.html` — Combined **Coffee Selection** and **Food Selection** catalogue with Swiper carousel, animated search filter, and basket integration.
  - `blends.html` — Unique in-house blends catalogue featuring scroll animations.
  - `equipment.html` — Brewing equipment catalogue with lightbox image previews.
  - `reviews.html` — Customer reviews slider, searchable Q&A accordion, and responsive contact/table-booking form (`first_name`, `last_name`, email submit).
  - `basket.html` — Functional shopping basket powered by `localStorage` (add, remove, clear, running total, and checkout alert).
- **Responsive Design:** Mobile-friendly navigation menu and adaptive CSS Grid/Flexbox layouts tested across desktop and mobile viewports.
- **Clean External Styling:** All visual rules are contained in `css/style.css` with zero inline `style` attributes or `<style>` blocks in the HTML.

## Third-Party Plugins & Libraries
| Library | Version / Source | Usage |
| :--- | :--- | :--- |
| **Swiper** | v7 (CDN) | Touch-friendly carousels on `selection.html` and `reviews.html` |
| **AOS (Animate On Scroll)** | v2.3.4 (CDN) | Scroll-triggered fade animations on `blends.html` |
| **GLightbox** | Latest (CDN) | Responsive modal image previews on `equipment.html` |
| **Font Awesome** | v5.15.4 (CDN) | UI and social media icons across all pages |
| **Google Fonts (Poppins)** | CSS Import | Site typography |

## Project Structure
```text
bean-boutique/
├── index.html          # Home page
├── selection.html      # Coffee & Food selection catalogue
├── blends.html         # Unique blends catalogue
├── equipment.html      # Brewing equipment catalogue
├── reviews.html        # Reviews, searchable Q&A & contact form
├── basket.html         # Shopping basket & checkout summary
├── css/
│   └── style.css       # Single external stylesheet
├── js/
│   └── script.js       # Navigation, plugins, search, Q&A & basket logic
└── image/              # Custom coffee, food, equipment & review images
```

## Getting Started (Local Setup)
1. Clone the repository:
   ```bash
   git clone https://github.com/brianundi735-cloud/test-repo.git
   ```
2. Navigate into the project folder:
   ```bash
   cd test-repo
   ```
3. Ensure your custom images are placed inside the `image/` folder matching the filenames referenced in the HTML files.
4. Open `index.html` in any modern web browser (e.g., Chrome, Edge, or Firefox). No build step or server is required.

## Known Limitations
- The shopping basket stores items locally in the browser using `localStorage`; there is no backend database or live payment gateway.
- The contact/booking form uses a `mailto:` action, which opens the user's default email client rather than sending via a server API.

## Credits & License
Created as part of the **NCC Education — Front End Web Development** (*SunnySide Reload Bar*) assignment.