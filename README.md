# Personal Portfolio Website

A responsive, interactive and accessible personal portfolio website built using HTML, CSS and JavaScript as part of my SkillMe Remote Web Development Internship.

🌐 **Live Demo:** https://annareddymanasa.github.io/personal-portfolio/

## About the Project

This portfolio showcases my profile, technical skills, projects and GitHub repositories.

The website includes interactive UI components, dynamically generated project cards, GitHub API integration, dark mode, an animated contact form and client-side form validation.

It is designed to provide a smooth browsing experience across desktop, tablet and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git and GitHub
- GitHub REST API
- Local Storage
- Chrome Lighthouse

## Features

### User Interface
- Responsive and mobile-friendly design
- Modern purple and blue gradient theme
- Animated hero section
- Interactive navigation menu
- Smooth scrolling
- Hover animations and transitions

### Projects Section
- Dynamic project cards using JavaScript
- Category-based project filtering
- Interactive project cards

### GitHub Integration
- Fetches public repositories using the GitHub REST API
- Displays repository names and descriptions
- Shows programming languages
- Displays repository star counts
- Loading messages and error handling

### Dark Mode
- Dark mode and light mode toggle
- Theme preference saved using Local Storage
- Consistent styling across all sections

### Contact Form
- Name, email and message fields
- Client-side form validation
- Email format validation
- Minimum 20-character message requirement
- Individual error messages
- Success message after valid submission
- Accessible form labels and status announcements

Note: The contact form currently demonstrates client-side validation and simulated successful submission. It does not send actual emails.

### Accessibility
- Semantic HTML structure
- Proper form labels
- Keyboard navigation
- Visible keyboard focus indicators
- Accessible error and success messages
- Reduced-motion preference support
- Improved text contrast

## Lighthouse Audit Results

The portfolio was tested using Google Chrome Lighthouse in mobile device mode.

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 96 |
| Best Practices | 96 |
| SEO | 100 |

All four Lighthouse categories achieved scores above 90.

### Lighthouse Screenshot

![Lighthouse Audit Results](screenshots/lighthouse-audit.png)

## Internship Progress

### Week 1 – Your First Portfolio Page with HTML & CSS

- Created the initial portfolio structure.
- Designed Home, About, Projects and Contact sections.
- Used HTML and CSS to build the website.
- Implemented responsive styling.

### Week 2 – Responsive Layout & Project Cards with JavaScript

- Improved mobile responsiveness.
- Implemented a hamburger navigation menu.
- Generated project cards dynamically using JavaScript.
- Added category-based project filtering.
- Improved interactive navigation.

### Week 3 – Modern Interactive Portfolio & DevStudio

- Integrated the GitHub REST API.
- Used Fetch API and async/await.
- Dynamically displayed public GitHub repositories.
- Added loading and error handling.
- Implemented dark mode and light mode.
- Used Local Storage to preserve theme preferences.

### Week 4 – Contact Form, Accessibility & Going Live

- Built a contact form with name, email and message fields.
- Implemented client-side form validation.
- Added individual error messages and success notifications.
- Improved keyboard accessibility.
- Added visible focus indicators.
- Enhanced the website with smooth animations and hover effects.
- Improved dark mode styling across all sections.
- Conducted a Lighthouse audit and achieved 96 Accessibility, 99 Performance, 96 Best Practices and 100 SEO.
- Deployed the portfolio using GitHub Pages.

## Project Structure

```text
personal-portfolio/
│
├── images/
│   └── profile.jpg
│
├── screenshots/
│   ├── portfolio-home.png
│   └── lighthouse-audit.png
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/annareddymanasa/personal-portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd personal-portfolio
   ```

3. Open `index.html` in your browser.

## Live Demo

https://annareddymanasa.github.io/personal-portfolio/

## GitHub Repository

https://github.com/annareddymanasa/personal-portfolio

## Author

**Manasa Annareddy**

- GitHub: https://github.com/annareddymanasa
- LinkedIn: https://www.linkedin.com/in/manasa-annareddy-a20562314/

---

Developed with HTML, CSS and JavaScript as part of my SkillMe Remote Web Development Internship.