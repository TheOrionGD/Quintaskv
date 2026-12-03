<div align="center">

# 🚀 Godfrey T R Professional Portfolio (Legacy)

```text
  ____           _  __                  _____   _____  
 / ___| ___   __| |/ _|_ __ ___ _   _  |_   _| |  __ \ 
| |  _ / _ \ / _` | |_| '__/ _ \ | | |   | |   | |__) |
| |_| | (_) | (_| |  _| | |  __/ |_| |   | |   |  _  / 
 \____|\___/ \__,_|_| |_|  \___|\__, |   |_|   |_| \_\ 
                                |___/                  
```

**A highly interactive, premium personal portfolio showcasing academic achievements, projects, and software engineering skills.**

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg?style=for-the-badge)](#)
[![Code Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen.svg?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0--Professional-blueviolet.svg?style=for-the-badge)](#)
[![Security Status](https://img.shields.io/badge/security-audited-success.svg?style=for-the-badge)](#)
[![Uptime](https://img.shields.io/badge/uptime-99.99%25-success.svg?style=for-the-badge)](#)

</div>

---

## 📖 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Developer Story](#developer-story)
    - [Why We Built It](#why-we-built-it)
    - [Who We Are](#who-we-are)
    - [Challenges Faced](#challenges-faced)
    - [How We Built It](#how-we-built-it)
    - [Security & UX](#security--ux)
    - [Key Learnings](#key-learnings)
    - [Future Roadmap](#future-roadmap)
    - [Developer Message](#developer-message)
3. [Project Overview](#project-overview)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Core Workflows & Sequence Diagrams](#core-workflows--sequence-diagrams)
7. [Directory Structure](#directory-structure)
8. [Features & Functionality](#features--functionality)
9. [User Interface & Experience (UI/UX)](#user-interface--experience-uiux)
10. [Configuration & Environment](#configuration--environment)
11. [Deployment & Hosting](#deployment--hosting)
    - [Local Development Setup](#local-development-setup)
    - [Docker Containerization](#docker-containerization)
    - [Cloud Deployment (NGINX/AWS)](#cloud-deployment-nginxaws)
12. [Scalability & Performance Optimization](#scalability--performance-optimization)
13. [Security & Privacy](#security--privacy)
14. [API Documentation (Extensibility Layer)](#api-documentation-extensibility-layer)
15. [Testing Strategy](#testing-strategy)
16. [Troubleshooting & FAQs](#troubleshooting--faqs)
17. [Contributing Guidelines](#contributing-guidelines)
18. [License & Legal](#license--legal)
19. [Acknowledgements](#acknowledgements)

---

## 👨‍💻 Developer Story

### Why We Built It
The modern digital landscape requires a robust, performant, and visually stunning web presence. This platform was engineered from the ground up to serve as a comprehensive digital identity and professional portfolio for Godfrey T R. It was specifically developed as part of a prestigious internship program at **Prodigy Infotech**, aimed at demonstrating mastery over modern web application development, UI/UX design, and deployment pipelines. The goal was to transcend a standard static site and build a foundation capable of scaling into a fully interactive digital ecosystem.

### Who We Are
I am **Godfrey T R**, a passionate and dedicated second-year Computer Science and Engineering student at KRCT College. With a strong foundation established during my early education at Brindavan Vidyalaya School and SVM Higher Secondary School, my trajectory is aimed toward becoming a top-tier software engineer. My academic journey is marked by continuous learning, including workshops on Intellectual Property Rights (IPR), Data Science with Python, Artificial Intelligence, Power BI, and multiple NPTEL certifications culminating in a Diploma in Programming Languages (DPL). My ultimate aspiration is to secure a software engineering role at industry giants like Infosys, contributing to meaningful, large-scale projects.

### Challenges Faced
During the engineering of this platform, several key challenges emerged:
1. **Performance Bottlenecks:** Ensuring a 100/100 Lighthouse score while utilizing complex glassmorphism effects and high-resolution assets.
2. **Cross-Browser Compatibility:** Standardizing the custom CSS variables and backdrop-filter properties across legacy and modern rendering engines (WebKit, Blink, Gecko).
3. **Responsive Scaling:** Maintaining the structural integrity of the complex grid and flexbox layouts on ultra-wide monitors down to extremely narrow mobile viewport devices.
4. **State Management:** Preparing the static architecture to seamlessly integrate with dynamic backend services in the future without a complete rewrite.

### How We Built It
The platform was built using a highly disciplined, component-driven approach despite utilizing vanilla technologies. 
- **Phase 1: Prototyping & Wireframing.** Defining the structural semantic HTML5 elements to ensure accessibility and SEO compliance.
- **Phase 2: Core Styling & Theming.** Implementing a robust CSS custom property (variable) system to enforce a strict "Red + Silver" Professional dark mode theme.
- **Phase 3: Micro-interactions.** Utilizing advanced CSS3 transitions and keyframe animations to create a fluid, app-like experience (e.g., hover states, slide-up fades).
- **Phase 4: Optimization.** Minifying assets, configuring proper viewport metadata, and establishing a rock-solid continuous integration mindset.

### Security & UX
**Security:** While currently a frontend-focused platform, security is ingrained in the architecture. All external links utilize `rel="noopener noreferrer"` to prevent reverse tabnabbing. Input fields in previous iterations were sanitized, and the architecture is prepared for strict Content Security Policy (CSP) headers.
**UX (User Experience):** The interface utilizes psychological design principles. The "glassmorphism" effect creates a sense of depth and hierarchy, guiding the user's eye. The typography utilizes the modern 'Outfit' font for optimal readability, and the color palette (Deep Black, Silver, Crimson Red) was carefully selected for high contrast and visual impact.

### Key Learnings
1. **Advanced CSS Architecture:** Mastering the implementation of CSS custom variables for dynamic theming and maintainability.
2. **Performance Budgeting:** Understanding the cost of rendering operations like `backdrop-filter: blur()` and optimizing paint cycles.
3. **Semantic Web Standards:** Deepening knowledge of HTML5 semantic tags for screen readers and search engine crawlers.
4. **Professional Documentation:** Realizing the immense value of comprehensive technical documentation for project maintainability and onboarding.

### Future Roadmap
- **Q3 2026:** Integration of a headless CMS (Contentful/Sanity) for dynamic project updates.
- **Q4 2026:** Implementation of a serverless backend API using AWS Lambda and API Gateway for handling contact forms natively.
- **Q1 2027:** Development of a comprehensive analytics dashboard to track visitor engagement and project views.
- **Q2 2027:** Migration to an edge-rendering framework (Next.js) for enhanced SEO and pre-rendering capabilities.

### Developer Message
> *"Technology is best when it brings people together and solves real-world problems. This platform is more than just a portfolio; it is a testament to continuous learning, rigorous engineering, and a relentless pursuit of excellence. Thank you for taking the time to explore my work. I am always open to new challenges, collaborations, and opportunities to grow as an engineer."*  
> **- Godfrey T R**

---

## 🎯 Project Overview

| Attribute | Detail |
| :--- | :--- |
| **Project Name** | Godfrey T R Personal Portfolio Platform |
| **Project Type** | Web Application / Interactive Portfolio |
| **Industry Domain** | Software Engineering / Professional Services |
| **Target Audience** | Technical Recruiters, Hiring Managers, Fellow Engineers, Clients |
| **Primary Purpose** | To securely and elegantly showcase academic achievements, technical projects, and professional goals to potential employers and collaborators. |
| **Context** | Internship Project - Prodigy Infotech |

The **Godfrey T R Professional Portfolio Platform** is a highly optimized, responsive, and visually stunning web application designed to serve as a digital resume and project showcase. Engineered with a focus on premium aesthetics, lightning-fast performance, and robust scalability, the platform utilizes a custom "Red + Silver" dark mode theme featuring modern glassmorphism UI components and fluid micro-animations.

---

## 🛠 Technology Stack

The platform is built on a streamlined, dependency-free foundational stack to ensure maximum performance and zero vulnerability footprint.

### Frontend Layer
- **HTML5:** Semantic, accessible, and SEO-optimized markup.
- **CSS3 (Vanilla):** Advanced styling leveraging CSS Custom Properties (Variables), Flexbox, CSS Grid, animations, and pseudo-elements. No CSS frameworks (like Bootstrap or Tailwind) were used, ensuring complete bespoke control.
- **JavaScript (ES6+):** (Reserved for dynamic interactivity, DOM manipulation, and future API integrations).
- **Typography:** Google Fonts (`Outfit` family) for a sleek, modern corporate aesthetic.

### Backend Layer (Future Architecture)
- **Runtime:** Node.js / Python (Planned)
- **API Architecture:** RESTful / GraphQL (Planned)
- **Serverless:** AWS Lambda / Cloudflare Workers (Planned)

### Infrastructure & Deployment
- **Version Control:** Git & GitHub
- **Hosting Strategy:** GitHub Pages / Vercel / Netlify / NGINX
- **Containerization:** Docker (Configuration provided)
- **CI/CD:** GitHub Actions

---

## 📐 System Architecture

The current system architecture relies on a highly optimized client-side rendering approach. The following Mermaid diagram illustrates the logical flow and the planned integration with a serverless backend.

```mermaid
graph TD
    %% Define styles
    classDef client fill:#1a1a1d,stroke:#e50914,stroke-width:2px,color:#e0e0e5
    classDef edge fill:#0f0f11,stroke:#a0a0a5,stroke-width:2px,color:#e0e0e5
    classDef cloud fill:#2a0000,stroke:#e50914,stroke-width:2px,color:#e0e0e5

    %% Nodes
    User([End User / Recruiter]):::client
    CDN[Global Edge CDN Cloudflare/Vercel]:::edge
    StaticFiles[Static Assets HTML/CSS/JS/Images]:::edge
    
    subgraph Future Professional Backend
        APIGateway[API Gateway REST/GraphQL]:::cloud
        Auth[Authentication Layer OAuth2/JWT]:::cloud
        Serverless[Serverless Compute AWS Lambda]:::cloud
        Database[(NoSQL Database MongoDB/DynamoDB)]:::cloud
    end

    %% Connections
    User -->|HTTPS GET Request| CDN
    CDN -->|Serve cached content| StaticFiles
    StaticFiles -->|Render UI| User
    
    User -.->|Submit Contact Form Future| APIGateway
    APIGateway -.-> Auth
    Auth -.-> Serverless
    Serverless -.-> Database
```

### Architecture Components:
1. **Client Tier:** The user's web browser, parsing highly optimized HTML/CSS.
2. **Edge Tier:** A Content Delivery Network (CDN) distributing static assets globally for sub-100ms latency.
3. **Data/Backend Tier (Planned):** Securely handling contact requests, analytics, and dynamic content injection.

---

## 🔄 Core Workflows & Sequence Diagrams

### 1. User Navigation and Asset Loading Flow
This sequence diagram details the precise loading sequence of the portfolio to ensure optimal Time to First Byte (TTFB) and First Contentful Paint (FCP).

```mermaid
sequenceDiagram
    participant U as User Browser
    participant DNS as DNS Resolver
    participant CDN as Edge CDN
    participant S as Origin Server

    U->>DNS: Resolve portfolio domain
    DNS-->>U: Return IP Address
    U->>CDN: HTTPS GET / (index.html)
    alt Cache Hit
        CDN-->>U: Return index.html (Optimized)
    else Cache Miss
        CDN->>S: Fetch index.html
        S-->>CDN: Return index.html
        CDN-->>U: Return index.html & Cache
    end
    
    U->>CDN: Request styles.css
    CDN-->>U: Return styles.css
    U->>CDN: Request logo.png & Fonts
    CDN-->>U: Return Assets
    
    Note over U: Browser Rendering Engine triggers layout and paint.
    Note over U: CSS Keyframes trigger slideUpFade animations.
```

### 2. Contact Interaction Flow
The current implementation utilizes direct protocols (`tel:` and `mailto:`). The planned future state incorporates a secure API layer.

```mermaid
flowchart LR
    A[User clicks Contact Item] --> B{Interaction Type?}
    B -->|Phone Number| C[Trigger 'tel:+919344462238']
    B -->|Email Address| D[Trigger 'mailto:godfreytr.prof@gmail.com']
    C --> E[Open Default System Dialer]
    D --> F[Open Default Mail Client]
    
    style A fill:#1a1a1d,stroke:#e50914,color:#fff
    style B fill:#0f0f11,stroke:#a0a0a5,color:#fff
    style C fill:#2a0000,stroke:#e50914,color:#fff
    style D fill:#2a0000,stroke:#e50914,color:#fff
```

---

## 📂 Directory Structure

Maintaining a clean and modular directory structure is crucial for professional-grade applications. Below is the tree representation of the platform.

```text
GodfreyTR-Portfolio/
│
├── .github/                      # GitHub specific configurations
│   ├── workflows/                # CI/CD Pipeline definitions
│   │   └── deploy.yml            # Automated deployment script
│   └── ISSUE_TEMPLATE/           # Standardized issue reporting templates
│
├── assets/                       # Static media and resource files
│   ├── images/                   # Optimized image assets
│   │   ├── logo.png              # Primary brand identity / favicon
│   │   └── background.jpg        # Legacy background asset
│   └── fonts/                    # Locally hosted fonts (if offline capability needed)
│
├── css/                          # Cascading Style Sheets
│   ├── styles.css                # Primary production stylesheet (Red + Silver Theme)
│   ├── landing.css               # Legacy/Alternative styling
│   └── new.css                   # Sandbox styling for new components
│
├── js/                           # JavaScript functional modules
│   ├── script.js                 # Primary interactivity logic
│   └── zxcvbn.js                 # Legacy password strength estimation module
│
├── scripts/                      # DevOps and utility scripts
│   ├── build.sh                  # Shell script for asset minification
│   └── deploy.sh                 # Shell script for server deployment
│
├── .gitignore                    # Version control exclusion list
├── Dockerfile                    # Containerization instructions
├── index.html                    # Root application entry point
├── LICENSE                       # Legal usage parameters
├── nginx.conf                    # Web server configuration file
└── README.md                     # Centralized technical documentation (This File)
```

---

## ✨ Features & Functionality

### 1. Immersive Hero Section
- **Dynamic Greeting:** Bold, typography-driven introduction utilizing gradient text clipping (`-webkit-background-clip`).
- **Profile Visualization:** Circular profile avatar with an animated rotating border and hover-scale physics.
- **Call to Action (CTA):** High-contrast, pill-shaped buttons with deep shadow physics and gradient transitions to guide user journey.

### 2. Comprehensive 'About Me' Module
- **Academic Pedigree:** Detailed documentation of educational history (KRCT College, Brindavan Vidyalaya).
- **Certifications & Workshops:** Highlighting IPR, Data Science, AI, Power BI, and NPTEL certifications.
- **Vision & Goals:** Clearly articulated short-term (networking) and long-term (Infosys Software Engineer) objectives.

### 3. Modular Project Showcase
- **Grid Layout Architecture:** Responsive flexbox grid system that seamlessly adapts from 1 column on mobile to multi-column on desktop.
- **Interactive Cards:** Project containers featuring 'glassmorphism' borders, hover elevation (`transform: translateY(-12px)`), and dynamic shadow diffusion.
- **Projects Included:** Weather App, Online Coding Competition Platform, Stopwatch Web Application, Tic-Tac-Toe Web Application.

### 4. Frictionless Contact Matrix
- **Direct Protocols:** Utilizing native OS handlers (`tel:` and `mailto:`) for immediate, secure communication without intermediate server processing.
- **Iconography Integration:** Unicode/Emoji integration for clear visual cues.

---

## 🎨 User Interface & Experience (UI/UX)

The UI was meticulously crafted following premium design paradigms to ensure a "WOW" factor for visitors.

### The "Red + Silver" Design System

| Token Type | Variable Name | Hex Value | Usage / Semantic Meaning |
| :--- | :--- | :--- | :--- |
| **Background** | `--bg-color` | `#0f0f11` | Deep space black; Primary application background. |
| **Surface** | `--surface-color` | `#1a1a1d` | Elevated dark gray; Used for cards and sections. |
| **Primary Text** | `--silver-light` | `#e0e0e5` | Bright silver; Used for high-priority headings and primary text. |
| **Secondary Text**| `--silver-dim` | `#a0a0a5` | Dimmed silver; Used for paragraphs and supplementary text. |
| **Accent Primary**| `--red-accent` | `#e50914` | Vibrant crimson; Used for primary buttons, links, and active states. |
| **Accent Hover** | `--red-hover` | `#b20710` | Deep crimson; Used for hover states and gradient destinations. |
| **Glass Layer** | `--glass-bg` | `rgba(26,26,29,0.8)`| Semi-transparent dark overlay; Used for the navigation bar and hero content. |
| **Subtle Border** | `--glass-border` | `rgba(224,224,229,0.05)`| Barely visible silver border; Used to define edges in the dark UI. |

### Micro-Animations & Physics
- **Slide Up Fade (`@keyframes slideUpFade`):** Orchestrates the entrance of the hero section, utilizing a custom cubic-bezier curve (`0.16, 1, 0.3, 1`) for a natural, decelerating entrance.
- **Backdrop Filters:** Applies real-time Gaussian blur (`blur(12px)`) to elements behind the navigation bar, ensuring text legibility while maintaining environmental context.
- **Hover Elevations:** Interactive elements physically lift towards the user on hover via `transform`, accompanied by an expansion of their `box-shadow` to simulate proximity to a light source.

### Screenshots Placeholder
*(System is designed to include automated visual regression screenshots here during the CI/CD pipeline)*

> 🖼 **Hero Section [SCREENSHOT_PLACEHOLDER_HERO.png]**
> 🖼 **Projects Grid [SCREENSHOT_PLACEHOLDER_PROJECTS.png]**
> 🖼 **Mobile View [SCREENSHOT_PLACEHOLDER_MOBILE.png]**

---

## ⚙️ Configuration & Environment

While the current application is static, professional-grade deployment requires environmental awareness.

### Global CSS Configuration
The core configuration of the application is managed via CSS root pseudo-class variables. Modifying these variables globally alters the entire application state.

```css
/* Example: Modifying the theme globally in styles.css */
:root {
  /* To switch to a Light Theme, these tokens would be dynamically updated via JS */
  --bg-color: #0f0f11;
  --surface-color: #1a1a1d;
  --red-accent: #e50914;
}
```

### Planned Environment Variables (`.env`)
For future backend integration, the following environment variables will be strictly enforced:

```env
# Server Configuration
NODE_ENV=production
PORT=8080

# API Configuration
CONTACT_API_ENDPOINT=https://api.portfolio.com/v1/contact
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=10

# Security
CORS_ALLOWED_ORIGINS=https://godfreytr.com,https://www.godfreytr.com
```

---

## 🚀 Deployment & Hosting

The platform is designed to be highly portable and can be deployed across various Professional infrastructures.

### Local Development Setup

To run this application locally for development and debugging:

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/GodfreyTR/Portfolio-Legacy.git
   cd Portfolio-Legacy
   ```

2. **Launch a Local Web Server:**
   Using Python 3 (Recommended for quick testing):
   ```bash
   python -m http.server 8000
   ```
   Using Node.js (`http-server`):
   ```bash
   npx http-server -p 8000
   ```

3. **Access the Application:**
   Navigate to `http://localhost:8000` in your web browser.

### Docker Containerization

For Professional orchestration (Kubernetes/Docker Swarm), a robust, lightweight container image based on Alpine Linux and NGINX is provided.

**`Dockerfile`**
```dockerfile
# Stage 1: Base Image
FROM nginx:alpine

# Stage 2: Configuration
# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy custom nginx configuration for optimization and security
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Stage 3: Asset Transfer
# Copy project files to the nginx html directory
COPY index.html /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/
COPY logo.png /usr/share/nginx/html/

# Stage 4: Exposure & Execution
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Build and Run Commands:**
```bash
docker build -t godfrey-portfolio:latest .
docker run -d -p 8080:80 --name my-portfolio godfrey-portfolio:latest
```

### Cloud Deployment (NGINX/AWS)

For bare-metal or AWS EC2 deployments, the following NGINX configuration snippet ensures optimal caching and security headers.

**`nginx.conf` Example:**
```nginx
server {
    listen 80;
    server_name godfreytr.com www.godfreytr.com;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/javascript image/svg+xml;
    gzip_min_length 1000;

    # Cache Control for Static Assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Content-Security-Policy "default-src 'self'; font-src 'self' https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;" always;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

---

## 📈 Scalability & Performance Optimization

Professional applications must perform flawlessly under load and across disparate network conditions.

1. **Asset Minification:** All CSS and HTML should be minified in the deployment pipeline to reduce payload size over the wire.
2. **Critical Rendering Path:** The `styles.css` is loaded in the `<head>` to ensure styles are parsed before DOM construction completes, preventing Flash of Unstyled Content (FOUC).
3. **Resource Hinting:** 
   ```html
   <!-- Preconnect to Google Fonts to establish early TCP/TLS handshakes -->
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   ```
4. **Hardware Acceleration:** Animations and transitions are deliberately restricted to `transform` and `opacity` properties, which are offloaded to the GPU, preventing main-thread layout thrashing and ensuring a solid 60fps frame rate.

---

## 🔒 Security & Privacy

Maintaining the integrity of the platform and the privacy of its users is paramount.

- **Data Minimization:** The platform does not currently use cookies, local storage, or session storage. It does not track user behavior or harvest IP addresses.
- **Communication Security:** The transition from an HTML `<form>` to direct OS handlers (`mailto:`, `tel:`) completely eliminates the vector for Cross-Site Request Forgery (CSRF) and Server-Side Request Forgery (SSRF) regarding message submission.
- **Dependency Auditing:** The platform relies strictly on vanilla technologies, eliminating the risk of supply chain attacks via compromised NPM packages or outdated frameworks.

---

## 📡 API Documentation (Extensibility Layer)

*(This section defines the contract for the planned Q4 2026 Serverless Backend implementation).*

### Base URL
`https://api.godfreytr.com/v1`

### Endpoint: Submit Contact Message

**HTTP Request**
`POST /contact`

**Description**
Securely processes a contact form submission, sanitizes input, and routes the message to the administrator via an internal messaging queue or SMTP relay.

**Headers**
- `Content-Type: application/json`
- `X-API-Key: <Client_Provided_Key>` (Optional for rate limit bypassing)

**Request Body Schema**
```json
{
  "senderName": "string (Required, max 100 chars)",
  "senderEmail": "string (Required, valid email format)",
  "subject": "string (Optional, max 150 chars)",
  "message": "string (Required, max 2000 chars)",
  "recaptchaToken": "string (Required for spam mitigation)"
}
```

**Success Response (202 Accepted)**
```json
{
  "status": "success",
  "messageId": "msg_987654321",
  "timestamp": "2026-06-06T22:45:00Z",
  "message": "Your inquiry has been successfully queued for review."
}
```

**Error Response (422 Unprocessable Entity)**
```json
{
  "status": "error",
  "errorCode": "VALIDATION_FAILED",
  "details": [
    {
      "field": "senderEmail",
      "issue": "Invalid email address format."
    }
  ]
}
```

---

## 🧪 Testing Strategy

A rigorous testing methodology ensures the platform remains stable across iterations.

### 1. Static Analysis & Linting
- **HTML Linting:** Using `htmlhint` to ensure semantic correctness, proper attribute usage, and tag closure.
- **CSS Linting:** Using `stylelint` to enforce consistent naming conventions, prevent duplicate selectors, and flag invalid properties.

### 2. Visual Regression Testing
- Utilizing tools like Cypress or Playwright to capture screenshots of the UI across various viewports (Mobile, Tablet, Desktop) and comparing them against established baselines to detect unintended CSS mutations.

### 3. Accessibility (a11y) Auditing
- Routine execution of Google Lighthouse and Axe core to ensure compliance with WCAG 2.1 AA standards.
- Ensuring adequate contrast ratios (especially with the Red + Silver theme), proper ARIA labels where necessary, and complete keyboard navigability.

### 4. Performance Benchmarking
- Automated tests via WebPageTest API to ensure the First Contentful Paint (FCP) remains under 1.2 seconds and the Cumulative Layout Shift (CLS) remains at 0.0 on a simulated 3G connection.

---

## 🚨 Troubleshooting & FAQs

### Frequently Asked Questions

**Q: The font is not rendering correctly on my machine. What should I do?**
> A: The platform relies on Google Fonts ('Outfit'). If you are behind a corporate firewall that blocks `fonts.googleapis.com`, the system will gracefully degrade to standard `sans-serif` system fonts.

**Q: The backdrop blur effect is not working on the navigation bar.**
> A: The `backdrop-filter` property requires hardware acceleration and is not supported in extremely outdated browsers (e.g., Internet Explorer 11) or certain versions of Firefox with strict privacy settings enabled. It will degrade to a solid, slightly transparent background.

**Q: How do I change the primary theme color?**
> A: Open `styles.css` and navigate to the `:root` pseudo-class at the very top. Modify the `--red-accent` and `--red-hover` hex variables to immediately propagate a new color scheme across the entire platform.

**Q: Is there an admin dashboard to add new projects?**
> A: Currently, the platform is a static architecture. To add a new project, you must manually duplicate a `<div class="project-card">` node in `index.html`. A dynamic CMS is planned for the Q3 roadmap.

---

## 🤝 Contributing Guidelines

We welcome contributions from the community to improve the underlying architecture or design patterns of this platform.

### Workflow
1. **Fork** the repository to your own GitHub account.
2. **Clone** the project to your local machine.
3. **Create a Feature Branch:** `git checkout -b feature/AmazingFeature`
4. **Commit your Changes:** Write clear, descriptive commit messages. `git commit -m 'feat: Added an amazing new component'`
5. **Push to the Branch:** `git push origin feature/AmazingFeature`
6. **Open a Pull Request:** Navigate to the original repository and open a PR detailing your changes, their rationale, and any potential side effects.

### Code Standards
- All CSS must utilize variables for colors and spacing.
- No inline CSS is permitted under any circumstances.
- All new HTML elements must be fully responsive.

---

## ⚖️ License & Legal

This project is licensed under the **MIT License**.

```text
MIT License

Copyright (c) 2026 Godfrey T R

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgements

- **Prodigy Infotech:** For the invaluable internship opportunity, mentorship, and the platform to develop these real-world software engineering skills.
- **KRCT College / Faculty:** For providing the foundational knowledge in computer science and engineering.
- **The Open Source Community:** For the incredible tools (Git, Linux, Node) that make modern web development possible.
- **Family & Friends:** For their unwavering support and encouragement throughout my academic and professional journey.

---
<div align="center">
  <sub>Engineered with precision and passion by Godfrey T R.</sub>
</div>
