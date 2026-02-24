# SCIQUS – Frontend Task (React + Tailwind CSS)

A fully responsive static website built for the **SCIQUS Frontend Task**, implementing all requirements from the PDF specification.

## ✅ Requirements Covered

### Layout
- **Header** – fixed top, logo, desktop nav links, Login + Get Started CTA
- **Sidebar** – fixed left panel on desktop (260px), collapses on mobile
- **Hamburger Menu** – 3-line animated toggle on mobile, reveals sidebar with overlay
- **6 Containers** – arranged in a 2-column grid on desktop, single column on mobile

### Containers
| # | Content |
|---|---------|
| 1 | Auto-play image carousel with arrows + dot navigation |
| 2 | Text block — About, stats, feature checklist |
| 3 | Interactive card slider with arrow navigation |
| 4 | Static blog post cards (text + images) |
| 5 | Button A & Button B with click counters + notification |
| 6 | Animated testimonial slider (dark theme) |

### Responsive Design
- CSS Grid + Flexbox layout
- Tailwind responsive utilities (`md:`, `sm:`)
- CSS custom media queries for sidebar collapse
- Object-fit images, responsive font sizes, adaptive padding
- Hamburger menu on mobile with overlay dismiss

## 🚀 Getting Started

```bash
npm install
npm start
```

Runs at **http://localhost:3000**

## 📁 Project Structure

```
src/
├── App.js                   # Main layout wrapper
├── index.js / index.css     # Entry + global CSS + animations
└── components/
    ├── Header.jsx            # Fixed header with hamburger
    ├── Sidebar.jsx           # Collapsible sidebar
    ├── Container1.jsx        # Auto carousel
    ├── Container2.jsx        # Text/info block
    ├── Container3.jsx        # Arrow slider
    ├── Container4.jsx        # Static content
    ├── Container5.jsx        # Button A & B
    └── Container6.jsx        # Testimonial slider
```

## 🛠 Tech Stack
- **React 18** – component architecture
- **Tailwind CSS** – utility-first styling
- **CSS custom properties** – design tokens
- **CSS animations** – fadeSlideUp, float, pulse
- **No external UI library** – pure custom components
