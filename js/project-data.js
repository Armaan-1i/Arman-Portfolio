/**
 * Authentic Portfolio Profile & Curated Four-Project Data
 * Update personal details or project entries here without modifying HTML templates.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Arman Alam',
    initials: 'AA',
    title: 'Computer Science Engineering Student',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    university: 'Galgotias University',
    academicYear: 'Third Year',
    location: 'India',
    availability: 'Available for Internships',
    email: 'mdarman92075@gmail.com',
    github: 'https://github.com/Armaan-1i',
    linkedin: 'https://www.linkedin.com/in/arman-alam-bb4a67381/',
    dsaRepo: 'https://github.com/Armaan-1i/DSA',
    resumePath: 'assets/resume.pdf'
  },
  projects: [
    {
      id: 'the-salon',
      number: '01',
      title: 'THE SALON',
      fullTitle: "THE SALON — Men's Grooming & Styling",
      category: 'Business Website',
      internshipTag: 'Client-Style Web Project',
      accentColor: '#D4AF37',
      displayUrl: 'the-salon-tau.vercel.app',
      description:
        "A premium, responsive business website developed for a men's salon, presenting salon services, pricing, staff information, and business location through an elegant and professional digital experience.",
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
      features: [
        'Multi-page grooming & service showcase',
        'Interactive 23-service appointment customizer',
        'Live INR pricing & selected-service calculation',
        'Staff Call & WhatsApp booking integration',
        'Business location, hours & mobile drawer nav',
        'Consistent black, charcoal & gold branding'
      ],
      liveUrl: 'https://the-salon-tau.vercel.app/',
      liveStatus: 'Live on Vercel',
      githubUrl: 'https://github.com/Armaan-1i/THE-SALON',
      githubLabel: 'View Source Code',
      screenshots: {
        desktop: 'assets/projects/the-salon-desktop.jpg',
        mobile: 'assets/projects/the-salon-mobile.jpg',
        alt: 'THE SALON desktop homepage showing editorial typography, service links, and salon interior preview'
      },
      caseStudy: {
        overview:
          "Built a complete static business website for THE SALON (Dighwara, Bihar) across six dedicated pages (Home, Services, About, Gallery, Book Appointment, and Contact). The design balances warm editorial cream surfaces with black and gold visual hierarchy.",
        objective:
          'Give a local grooming business a credible, easy-to-navigate digital presence where visitors can browse transparent pricing and initiate bookings directly.',
        problemAddressed:
          'Local service businesses often rely on scattered social posts or phone calls without clear service menus or pricing. Organizing services into structured categories with an interactive estimator streamlines appointment inquiries.',
        technicalImplementation: [
          'Semantic multi-page HTML5 architecture with shared header, footer, and active route highlighting.',
          'JavaScript appointment system computing live INR totals and item counts across 23 selectable grooming services.',
          'Sticky scroll-aware header and accessible mobile navigation drawer with Escape-key dismissal.',
          'Direct WhatsApp pre-filled message and phone links routed to salon staff members.'
        ],
        responsiveApproach:
          'Responsive CSS Grid and Flexbox layouts adapt multi-column service cards and hero sections into single-column mobile views with touch-friendly action buttons.',
        learningOutcomes:
          'Practiced real-world visual branding, multi-page static navigation consistency, interactive DOM state updates for pricing calculators, and production deployment on Vercel.'
      }
    },
    {
      id: 'photo-gallery',
      number: '02',
      title: 'Photo Gallery',
      fullTitle: 'LUMINA — Photography Gallery',
      category: 'Photography Website',
      internshipTag: 'CodeAlpha Frontend — Task 1',
      accentColor: '#C9A96E',
      displayUrl: 'photogallery-eosin-five.vercel.app',
      description:
        'A modern, responsive photography gallery designed to showcase visual content through an immersive browsing experience, interactive image navigation, and an elegant user interface.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      features: [
        '24 curated plates across 6 photographic disciplines',
        'Dynamic category-based image filtering',
        'Accessible full-screen lightbox dialog viewer',
        'Category-scoped Previous & Next navigation',
        'Keyboard controls (ArrowLeft, ArrowRight, Escape)',
        'Smooth hover reveals & zero-overflow mobile grid'
      ],
      liveUrl: 'https://photogallery-eosin-five.vercel.app/',
      liveStatus: 'Live on Vercel',
      githubUrl: 'https://github.com/Armaan-1i/photo_gallery',
      githubLabel: 'View Source Code',
      screenshots: {
        desktop: 'assets/projects/photo-gallery-grid.jpg',
        mobile: 'assets/projects/photo-gallery-mobile.jpg',
        alt: 'LUMINA Photography Gallery masonry grid with discipline category filters and curated archival plates'
      },
      caseStudy: {
        overview:
          'Created as Task 1 of the CodeAlpha Frontend Development Internship, LUMINA frames 24 curated photographic plates across Nature, Architecture, Wildlife, Travel, Portraits, and Urban Photography inside an obsidian gallery aesthetic.',
        objective:
          'Deliver a distraction-free exhibition interface where visitors can filter works by discipline and inspect plates inside an accessible lightbox without page reloads.',
        problemAddressed:
          'Image-heavy galleries easily feel cluttered or break keyboard navigation when overlays open. Grouping metadata, dynamic counts, and scoped lightbox controls keeps browsing calm and predictable.',
        technicalImplementation: [
          'Category filter buttons dynamically update visible gallery plates and active count indicators.',
          'Modal lightbox with role="dialog" displaying plate counter, category, title, year, photographer, and Creative Commons attribution.',
          'Next and Previous traversal scoped to the active discipline filter.',
          'Full keyboard listener supporting ArrowRight, ArrowLeft, and Escape.'
        ],
        responsiveApproach:
          'Responsive masonry/grid layout scales cleanly across desktop and mobile viewports with a dedicated mobile menu drawer and zero horizontal overflow.',
        learningOutcomes:
          'Strengthened skills in accessible dialog state management, keyboard event handling, responsive image grid composition, and UI restraint.'
      }
    },
    {
      id: 'calcora-calculator',
      number: '03',
      title: 'CALCORA Smart Calculator',
      fullTitle: 'CALCORA — Smart Calculator',
      category: 'Utility Web Application',
      internshipTag: 'CodeAlpha Frontend — Task 2',
      accentColor: '#FF7A2F',
      displayUrl: 'github.com/Armaan-1i/CALCORA-Smart-Calculator',
      description:
        'A modern, responsive calculator application designed to provide an intuitive and efficient calculation experience through advanced functionality and an elegant user interface.',
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      features: [
        'Basic arithmetic & context-aware percentage math',
        'Scientific functions (DEG/RAD, sin, cos, tan, sqrt, xʸ)',
        'Custom tokenizer & recursive descent parser (no eval)',
        'Real-time calculation preview as you type',
        'Slide-out history drawer (up to 50 items) & LocalStorage',
        'Full keyboard shortcuts, dark/light mode & error handling'
      ],
      liveUrl: null,
      liveStatus: 'Live Demo: Coming Soon',
      githubUrl: 'https://github.com/Armaan-1i/CALCORA-Smart-Calculator',
      githubLabel: 'View Source Code',
      screenshots: {
        desktop: 'assets/projects/calcora-desktop.png',
        mobile: 'assets/projects/calcora-mobile.png',
        alt: 'CALCORA Smart Calculator interface showing dark charcoal keypad, warm orange accents, and real-time preview'
      },
      caseStudy: {
        overview:
          'Developed for Task 2 of the CodeAlpha Frontend Development Internship, CALCORA pairs a clean dark charcoal and warm orange keypad with a custom-built mathematical expression engine.',
        objective:
          'Build a safe, responsive scientific and standard calculator in vanilla JavaScript without relying on eval() or external math libraries.',
        problemAddressed:
          'Naive calculator implementations often use eval() (creating security and syntax fragility) and suffer from JavaScript floating-point artifacts like 0.1 + 0.2 !== 0.3.',
        technicalImplementation: [
          'Two-stage tokenizer and recursive descent ExpressionParser supporting operator precedence, right-associative exponentiation, and implicit multiplication.',
          'IEEE 754 precision cleanup via toPrecision(14) formatting and structured CalculatorError handling (divide by zero, negative sqrt, undefined tan, unbalanced parentheses).',
          'Slide-out HistoryManager storing up to 50 deduplicated entries in LocalStorage with click-to-reuse and delete actions.',
          'Keyboard support covering digits, operators, Enter, Backspace, Escape, Ctrl+C copy toast, and a shortcuts reference modal.'
        ],
        responsiveApproach:
          'CSS Grid keypad and Flexbox layout resize cleanly from desktop to compact mobile screens while maintaining comfortable touch targets.',
        learningOutcomes:
          'Applied compiler/parser fundamentals (tokenization and recursive descent parsing) directly in frontend JavaScript alongside LocalStorage persistence and keyboard UX.'
      }
    },
    {
      id: 'recipeworld',
      number: '04',
      title: 'RecipeWorld',
      fullTitle: 'RecipeWorld — Your Personal Recipe Sharing Hub',
      category: 'Interactive Web Application',
      accentColor: '#4ADE80',
      displayUrl: 'github.com/Armaan-1i/Recipesharingplatform',
      description:
        'An interactive recipe-sharing web application that allows users to discover, organize, filter, and create recipes through a responsive and user-friendly interface.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'JSON'],
      features: [
        'Live search across recipe titles & ingredients',
        'Category filtering & dedicated recipe detail pages',
        'Create recipes with ingredients & step-by-step guides',
        'JSON export & import via Blob and FileReader APIs',
        'LocalStorage persistence with seeded starter recipes',
        'Dark and light theme toggle & responsive grid'
      ],
      liveUrl: null,
      liveStatus: 'Local Client-Side Web App',
      githubUrl: 'https://github.com/Armaan-1i/Recipesharingplatform',
      githubLabel: 'View Source Code',
      screenshots: {
        desktop: 'assets/projects/recipeworld-desktop.jpg',
        mobile: 'assets/projects/recipeworld-mobile.jpg',
        alt: 'RecipeWorld web application showing recipe search, category filters, and recipe cards'
      },
      caseStudy: {
        overview:
          'RecipeWorld is a zero-backend personal recipe hub built with vanilla HTML, CSS, and JavaScript that lets users browse dishes, inspect step-by-step instructions, publish new recipes, and back up collections as JSON.',
        objective:
          'Demonstrate complete client-side CRUD workflows, search/filtering, and portable data backup using native browser APIs.',
        problemAddressed:
          'Personal recipe notes are often hard to filter by ingredient or migrate across devices without a full database. Storing structured recipe objects in LocalStorage with JSON import/export keeps data fast and portable.',
        technicalImplementation: [
          'Client-side store seeded in LocalStorage (rw_recipes) powering live search across recipe titles and ingredient lists.',
          'URL query parameter routing (recipe-details.html?id=...) dynamically populating ingredients and ordered cooking steps.',
          'Form creation workflow with newline-parsed ingredient/instruction arrays and a quick sample-recipe helper.',
          'Portable JSON export generated via Blob download and file upload parsing through FileReader.'
        ],
        responsiveApproach:
          'Responsive grid cards, flexible filter controls, and theme persistence (rw_theme) adapt seamlessly across desktop and mobile viewports.',
        learningOutcomes:
          'Gained practical experience with client-side state management, Browser FileReader and Blob APIs, URL query routing, and modular multi-page vanilla JS.'
      }
    }
  ]
};
