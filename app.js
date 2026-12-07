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

    title: "Développeur Web Full Stack | Électronicien | Technicien de maintenance",

    about: "Développeur Web Full Stack spécialisé dans la conception et le développement d'applications web avec Python, Django, PHP, Laravel et les technologies JavaScript. Je possède également une expérience professionnelle en électronique et en maintenance des équipements bancaires, notamment les coffres-forts et les compteuses de billets. Polyvalent, rigoureux et passionné par les nouvelles technologies, je mets mes compétences informatiques et techniques au service de solutions innovantes, performantes et fiables.",

    email: "mbolafy.dev@gmail.com",
    phone: "+261 36 28 015 53",

    github: "https://github.com/MbolafyDev",
    location: "Lot 504/07 Antsahabe, Ambohidratrimo",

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
    
        // Bases de données
        { name: 'MySQL', icon: 'fa-solid fa-database', value: 90, animate: false },
        { name: 'PostgreSQL', icon: 'fa-solid fa-database', value: 80, animate: false },
        { name: 'SQLite', icon: 'fa-solid fa-database', value: 85, animate: false },
        { name: 'MongoDB', icon: 'fa-solid fa-leaf', value: 65, animate: false },
    
        // Outils et DevOps
        { name: 'Git / GitHub', icon: 'fa-brands fa-github', value: 90, animate: false },
        { name: 'Docker / Docker Compose', icon: 'fa-brands fa-docker', value: 75, animate: false },
        { name: 'Linux / Ubuntu Server', icon: 'fa-brands fa-linux', value: 80, animate: false },
        { name: 'Nginx', icon: 'fa-solid fa-server', value: 70, animate: false },
        { name: 'REST API', icon: 'fa-solid fa-network-wired', value: 90, animate: false },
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
          title: "Agent de production – AMCHO",
          period: "2023",
          place: "Ambohibao, Antananarivo",
          description: "Participation aux activités de production industrielle.",
          details: "Expérience professionnelle qui m'a permis de développer la discipline, la rigueur, le respect des délais et l'esprit d'équipe.",
          tasks: [
            "Participation aux opérations de production",
            "Contrôle de la qualité des produits",
            "Respect des consignes de travail et des délais",
            "Collaboration avec les membres de l'équipe"
          ],
          tags: ["Production", "Discipline", "Qualité", "Esprit d'équipe"]
        },
        {
          id: 'e2',
          title: "Développeur Web Full Stack Django – Harena Consulting",
          period: "Mars 2025 - Mars 2026",
          place: "Zara Space, Madagascar",
          description: "Conception et développement d'applications web Full Stack.",
          details: "Participation à la conception et au développement de solutions web complètes, depuis la création des interfaces utilisateur jusqu'à la gestion du backend et des bases de données.",
          tasks: [
            "Développement d'applications web avec Python et Django",
            "Conception et intégration d'interfaces utilisateur responsives",
            "Développement et intégration de fonctionnalités backend",
            "Gestion et optimisation des bases de données",
            "Utilisation de Git et GitHub pour le versionnage du code",
            "Participation à la maintenance et à l'amélioration des applications"
          ],
          tags: ["Python", "Django", "Vue.js", "JavaScript", "MySQL", "Git"]
        },
        {
          id: 'e3',
          title: "Électronicien – BATIMAX",
          period: "Septembre 2026 - Aujourd'hui",
          place: "Madagascar",
          description: "Maintenance, contrôle et dépannage des équipements électroniques et des matériels bancaires auprès de différents établissements financiers à Madagascar.",
          details: "Intervention technique auprès de plusieurs établissements bancaires, notamment Bank of Africa (BOA), AccessBank et d'autres banques à Madagascar. Activités axées sur la maintenance, le contrôle, le diagnostic et le dépannage de différents types de coffres-forts bancaires et de compteuses de billets, ainsi que sur l'entretien des équipements électroniques et électromécaniques.",
          tasks: [
            "Intervention et maintenance sur différents types de coffres-forts bancaires",
            "Participation aux opérations autorisées de déblocage et de contrôle des coffres-forts",
            "Vérification du bon fonctionnement des systèmes électroniques et mécaniques des coffres-forts",
            "Diagnostic des pannes et identification des anomalies techniques",
            "Maintenance préventive et corrective des équipements bancaires",
            "Intervention sur différents modèles de compteuses de billets de banque",
            "Contrôle, diagnostic et dépannage des compteuses de billets",
            "Vérification du fonctionnement des mécanismes de comptage et de détection des billets",
            "Entretien et réparation des équipements électroniques et électromécaniques",
            "Utilisation d'appareils de mesure et d'outils de diagnostic électronique",
            "Réalisation des interventions techniques auprès des établissements bancaires",
            "Respect des procédures de sécurité, de confidentialité et des consignes techniques"
          ],
          tags: [
            "Électronique",
            "Électromécanique",
            "Coffres-forts bancaires",
            "Compteuses de billets",
            "Maintenance",
            "Diagnostic électronique",
            "Dépannage",
            "Équipements bancaires",
            "Sécurité bancaire",
            "BOA",
            "AccessBank"
          ]
        }
    ],

      
    projects: [
        {
          id: 1,
          idx: 0,
          title: "TLMT Services",
          description: "Application web de gestion et de présentation de services développée avec Django. Elle permet de centraliser les activités, les informations et les fonctionnalités de gestion de la plateforme.",
          images: ["img/tlmt1.JPG", "img/tlmt2.JPG"],
          github: "https://github.com/MbolafyDev/tlmt",
          demo: "https://tlmt.pythonanywhere.com/",
          stack: ["Python", "Django", "Bootstrap", "MySQL"]
        },
        {
          id: 2,
          idx: 0,
          title: "FAM Finance – Application de Gestion",
          description: "Application de gestion financière développée avec Django, permettant de gérer et de suivre les opérations financières.",
          images: ["img/fam1.JPG"],
          github: "https://github.com/MbolafyDev/famfinance",
          demo: "https://fymbola.pythonanywhere.com/",
          stack: ["Python", "Django", "MySQL", "Bootstrap"]
        },
        {
          id: 3,
          idx: 0,
          title: "Portfolio Dynamique",
          description: "Portfolio personnel responsive présentant mon parcours professionnel, mes compétences techniques, mes expériences et mes réalisations.",
          images: ["img/portfolio1.JPG"],
          github: "https://github.com/MbolafyDev/Porfolio",
          demo: "https://mbolafydev.github.io/Porfolio/",
          stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"]
        },
        {
          id: 4,
          idx: 0,
          title: "TLMT Boost",
          description: "Application de gestion de services de campagnes Facebook développée avec Django. Elle permet de gérer les clients, les commandes, les encaissements, la facturation, les caisses, les charges et les indicateurs financiers.",
          images: [],
          github: null,
          demo: "https://tlmtboost.pythonanywhere.com/",
          stack: ["Python", "Django", "MySQL", "Bootstrap", "Chart.js", "WeasyPrint"]
        },
        {
          id: 5,
          idx: 0,
          title: "TLMT Web App",
          description: "Plateforme professionnelle de présentation et de gestion de services numériques : création de sites web, e-commerce, applications web personnalisées, blogs et refonte de sites internet.",
          images: [],
          github: null,
          demo: null,
          stack: ["Python", "Django", "JavaScript", "Bootstrap", "MySQL"]
        },
        {
          id: 6,
          idx: 0,
          title: "TLMT Marketplace – Papi",
          description: "Plateforme e-commerce multi-vendeurs développée autour d'une API Django REST Framework. Elle intègre la gestion des utilisateurs, vendeurs, boutiques, produits, commandes, paiements, portefeuilles et reversements. Projet orienté marketplace et commerce électronique.",
          images: [],
          github: null,
          demo: null,
          stack: ["Python", "Django REST Framework", "Vue.js", "Nuxt.js", "PostgreSQL", "API REST"]
        },
        {
          id: 7,
          idx: 0,
          title: "TLMT Store",
          description: "Projet e-commerce avec une architecture séparant le frontend et le backend : interface utilisateur Next.js et API backend Django REST Framework. Architecture conçue pour faciliter le déploiement et l'évolution de la plateforme.",
          images: [],
          github: null,
          demo: null,
          stack: ["Python", "Django REST Framework", "Next.js", "JavaScript", "PostgreSQL"]
        },
        {
          id: 8,
          idx: 0,
          title: "BudgetFIV – Gestion Scout",
          description: "Application web de gestion administrative et financière destinée aux structures scoutes. Elle comprend la gestion des membres, des structures, des cotisations, des finances, des mouvements de caisse et des tableaux de bord.",
          images: [],
          github: "https://github.com/MbolafyDev/budgetfiv",
          demo: "https://budgetfiv.onrender.com/",
          stack: ["Python", "Django", "PostgreSQL", "Bootstrap", "JavaScript", "Cloudinary"]
        },
        {
          id: 9,
          idx: 0,
          title: "ZaraStore / ZaraSpace",
          description: "Projets de développement web Full Stack réalisés avec Django, orientés vers la gestion de plateformes web, les fonctionnalités commerciales et les interfaces utilisateur.",
          images: [],
          github: null,
          demo: null,
          stack: ["Python", "Django", "JavaScript", "Vue.js", "MySQL", "Bootstrap"]
        }
    ],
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
