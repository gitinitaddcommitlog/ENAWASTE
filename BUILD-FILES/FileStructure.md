enawaste-website/
├── public/
│   ├── favicon.ico
│   ├── enawaste-logo.png
│   └── images/
│       ├── hero/           # Landing page images
│       ├── team/           # Team photos
│       ├── services/       # Service process images
│       └── partners/       # Partner logos
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Button.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── layout/
│   │   │   ├── Navigation.jsx
│   │   │   └── Layout.jsx
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   ├── PartnersSection.jsx
│   │   │   └── ContactSection.jsx
│   │   └── ui/
│   │       ├── Card.jsx
│   │       ├── Modal.jsx
│   │       └── Accordion.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Partners.jsx
│   │   ├── Contact.jsx
│   │   └── Compliance.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── context/
│   │   └── AuthContext.jsx  # For Google auth if needed
│   ├── hooks/
│   │   └── useForm.jsx      # Custom form hook
│   ├── utils/
│   │   ├── constants.js
│   │   ├── gmailService.js  # Gmail integration
│   │   └── validators.js
│   ├── assets/
│   │   ├── styles/
│   │   │   └── custom.css   # Custom styles
│   │   └── icons/
│   ├── styles/
│   │   └── globals.css      # Tailwind imports
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md