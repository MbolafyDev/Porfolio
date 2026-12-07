const { createApp } = Vue;

/* Lecture / écriture sécurisées du thème */
function getSavedTheme() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  try { localStorage.setItem('theme', theme); } catch (e) {}
}

applyTheme(getSavedTheme());

createApp({
  data() {
    return {
      page: 'home',
      menuOpen: false,
      theme: getSavedTheme(),
      selected: null, // élément (parcours / expérience) affiché dans la fenêtre de détails

      profile: {
        name: "ANDRIATSIKETRAKARIVONINDRIAKA Mbola Fy",
        shortName: "Mbola Fy",
        title: "Développeur Web Fullstack | Django & Laravel",
        about: "Passionné par le développement web, je crée des applications performantes, dynamiques et esthétiques.",
        email: "mbolafy.dev@gmail.com",
        phone: "+261 34 077 2612",
        github: "https://github.com/MbolafyDev",
        location: "Antananarivo, Madagascar",
        photo: "img/pdp.jpg"
      },

      menus: [
        { key: 'home', label: 'Accueil', icon: 'fa-solid fa-house' },
        { key: 'about', label: 'À propos', icon: 'fa-solid fa-user' },
        { key: 'skills', label: 'Compétences', icon: 'fa-solid fa-code' },
        { key: 'experience', label: 'Parcours', icon: 'fa-solid fa-briefcase' },
        { key: 'projects', label: 'Projets', icon: 'fa-solid fa-folder-open' },
        { key: 'contact', label: 'Contact', icon: 'fa-solid fa-envelope' }
      ],

      
    skills: [
        // Langages de programmation
        { name: 'Python', icon: 'fa-brands fa-python', value: 90, animate: false },
        { name: 'PHP', icon: 'fa-brands fa-php', value: 85, animate: false },
        { name: 'JavaScript', icon: 'fa-brands fa-js', value: 85, animate: false },
        { name: 'TypeScript', icon: 'fa-solid fa-code', value: 75, animate: false },
        { name: 'HTML5 / CSS3', icon: 'fa-brands fa-html5', value: 95, animate: false },
        { name: 'SQL', icon: 'fa-solid fa-database', value: 80, animate: false },
    
        // Frameworks Backend
        { name: 'Django', icon: 'fa-solid fa-server', value: 90, animate: false },
        { name: 'Django REST Framework', icon: 'fa-solid fa-code', value: 85, animate: false },
        { name: 'Laravel', icon: 'fa-brands fa-laravel', value: 80, animate: false },
        { name: 'Node.js / Express.js', icon: 'fa-brands fa-node-js', value: 75, animate: false },
    
        // Frameworks Frontend
        { name: 'Vue.js', icon: 'fa-brands fa-vuejs', value: 90, animate: false },
        { name: 'Nuxt.js', icon: 'fa-solid fa-layer-group', value: 85, animate: false },
        { name: 'Next.js', icon: 'fa-solid fa-code', value: 80, animate: false },
        { name: 'React.js', icon: 'fa-brands fa-react', value: 75, animate: false },
        { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', value: 95, animate: false },
        { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', value: 80, animate: false },
        { name: 'jQuery', icon: 'fa-solid fa-code', value: 80, animate: false },
        { name: 'Sass / SCSS', icon: 'fa-brands fa-sass', value: 70, animate: false },
    
        // CMS et plateformes
        { name: 'WordPress', icon: 'fa-brands fa-wordpress', value: 85, animate: false },
        { name: 'WooCommerce', icon: 'fa-solid fa-cart-shopping', value: 80, animate: false },
        { name: 'PrestaShop', icon: 'fa-solid fa-store', value: 70, animate: false },
        { name: 'Drupal', icon: 'fa-brands fa-drupal', value: 65, animate: false },
        { name: 'Joomla', icon: 'fa-brands fa-joomla', value: 65, animate: false },
        { name: 'Strapi', icon: 'fa-solid fa-layer-group', value: 70, animate: false },
    
        // Bases de données
        { name: 'MySQL', icon: 'fa-solid fa-database', value: 90, animate: false },
        { name: 'PostgreSQL', icon: 'fa-solid fa-database', value: 80, animate: false },
        { name: 'SQLite', icon: 'fa-solid fa-database', value: 85, animate: false },
        { name: 'MongoDB', icon: 'fa-solid fa-leaf', value: 65, animate: false },
        { name: 'Redis', icon: 'fa-solid fa-database', value: 60, animate: false },
    
        // Outils et DevOps
        { name: 'Git / GitHub', icon: 'fa-brands fa-github', value: 90, animate: false },
        { name: 'Docker / Docker Compose', icon: 'fa-brands fa-docker', value: 75, animate: false },
        { name: 'Linux / Ubuntu Server', icon: 'fa-brands fa-linux', value: 80, animate: false },
        { name: 'Nginx', icon: 'fa-solid fa-server', value: 70, animate: false },
        { name: 'REST API', icon: 'fa-solid fa-network-wired', value: 90, animate: false },
        { name: 'Postman', icon: 'fa-solid fa-paper-plane', value: 80, animate: false },
        { name: 'VS Code', icon: 'fa-solid fa-code', value: 90, animate: false },
    
        // Design et conception
        { name: 'UI / UX Design', icon: 'fa-solid fa-pen-nib', value: 75, animate: false },
        { name: 'Responsive Design', icon: 'fa-solid fa-mobile-screen', value: 90, animate: false }
    ],

      /* ===== PARCOURS (modifiez les textes ci-dessous) ===== */
      parcours: [
        {
          id: 'p1',
          title: "Électricité et Plomberie",
          period: "2023 - 2025",
          place: "Antananarivo, Madagascar",
          description: "Formation en électricité et plomberie...",
          details: "Formation pratique qui m'a appris la rigueur, la lecture de plans et le travail méthodique, des qualités que j'applique aujourd'hui dans mon travail de développeur.",
          tasks: [
            "Installation et câblage électrique",
            "Lecture de schémas et de plans",
            "Installation et dépannage de plomberie"
          ],
          tags: ["Rigueur", "Travail d'équipe", "Résolution de problèmes"]
        },
        {
          id: 'p2',
          title: "ESIIA - ISPM Antsobolo",
          period: "2019 - 2020",
          place: "Antsobolo, Antananarivo",
          description: "Formation axée sur l’électronique...",
          details: "Formation axée sur l’électronique et les bases des systèmes numériques, qui a éveillé mon intérêt pour l'informatique.",
          tasks: [
            "Bases de l'électronique",
            "Circuits et composants",
            "Travaux pratiques en groupe"
          ],
          tags: ["Électronique", "Logique", "Bases techniques"]
        },
        {
          id: 'p3',
          title: "Informatique - CNTEMAD Antananarivo",
          period: "2023",
          place: "CNTEMAD, Antananarivo",
          description: "Formation en informatique...",
          details: "Formation en informatique à distance qui m'a donné les bases de la programmation et du développement web.",
          tasks: [
            "Bases de la programmation",
            "HTML, CSS et JavaScript",
            "Premiers projets web"
          ],
          tags: ["HTML", "CSS", "JavaScript"]
        }
      ],

      /* ===== EXPÉRIENCES (modifiez les textes ci-dessous) ===== */
      experiences: [
        {
          id: 'e1',
          title: "Agent de production – AMCHO Ambohibao",
          period: "2023",
          place: "Ambohibao, Antananarivo",
          description: "Agent de production...",
          details: "Poste en production qui m'a appris la discipline, le respect des délais et le travail en équipe.",
          tasks: [
            "Participation à la chaîne de production",
            "Contrôle de la qualité des produits",
            "Respect des consignes et des délais"
          ],
          tags: ["Discipline", "Esprit d'équipe", "Ponctualité"]
        },
        {
          id: 'e2',
          title: "Développeur web Fullstack Django – Harena Consulting",
          period: "Mars 2025 - Mars 2026",
          place: "Zara Space, Madagascar",
          description: "Développeur web full stack...",
          details: "Conception et développement d'applications web complètes, du design de l'interface jusqu'à la base de données, avec Django.",
          tasks: [
            "Développement d'applications web avec Django",
            "Création d'interfaces responsives",
            "Gestion des bases de données",
            "Versionnage du code avec Git / GitHub"
          ],
          tags: ["Django", "Python", "Vue.js", "Git"]
        }
      ],

      projects: [
        { id: 1, idx: 0, title: "TLMT Services", description: "Application web Django...", images: ["img/tlmt1.JPG", "img/tlmt2.JPG"], github: "https://github.com/MbolafyDev/tlmt", demo: "https://tlmt.pythonanywhere.com/" },
        { id: 2, idx: 0, title: "Application de Gestion", description: "Application Django...", images: ["img/fam1.JPG"], github: "https://github.com/MbolafyDev/famfinance", demo: "https://fymbola.pythonanywhere.com/" },
        { id: 3, idx: 0, title: "Portfolio Dynamique", description: "Portfolio responsive...", images: ["img/portfolio1.JPG"], github: "https://github.com/MbolafyDev/Porfolio", demo: "https://mbolafydev.github.io/Porfolio/" }
      ]
    };
  },

  computed: {
    whatsapp() {
      return 'https://wa.me/' + this.profile.phone.replace(/\D/g, '');
    }
  },

  watch: {
    theme(val) {
      applyTheme(val);
    },
    page(val) {
      this.closeDetail();
      if (val === 'skills') {
        this.skills.forEach(s => (s.animate = false));
        setTimeout(() => this.skills.forEach(s => (s.animate = true)), 400);
      }
    },
    // Empêche le défilement de la page quand la fenêtre est ouverte
    selected(val) {
      document.body.style.overflow = val ? 'hidden' : '';
    }
  },

  methods: {
    go(key) {
      this.page = key;
      this.menuOpen = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
    },
    slide(project, dir) {
      const n = project.images.length;
      project.idx = (project.idx + dir + n) % n;
    },
    // type = 'parcours' ou 'experience'
    openDetail(item, type) {
      this.selected = { ...item, type };
    },
    closeDetail() {
      this.selected = null;
    }
  },

  mounted() {
    applyTheme(this.theme);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.menuOpen = false;
        this.closeDetail();
      }
    });
  }
}).mount('#app');
