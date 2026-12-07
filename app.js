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
        { name: 'HTML / CSS / Bootstrap', icon: 'fa-brands fa-html5', value: 90, animate: false },
        { name: 'Vue.js', icon: 'fa-brands fa-vuejs', value: 85, animate: false },
        { name: 'Python / Django', icon: 'fa-brands fa-python', value: 80, animate: false },
        { name: 'PHP / Laravel', icon: 'fa-brands fa-laravel', value: 75, animate: false },
        { name: 'Git / GitHub', icon: 'fa-brands fa-github', value: 75, animate: false },
        { name: 'UI / UX', icon: 'fa-solid fa-pen-nib', value: 70, animate: false }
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
