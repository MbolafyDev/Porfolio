const { createApp } = Vue;

createApp({
  data() {
    return {
      page: 'home',
      menuOpen: false,
      theme: localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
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
      parcours: [
        { title: "Électricité et Plomberie", period: "2023 - 2025", description: "Formation en électricité et plomberie..." },
        { title: "ESIIA - ISPM Antsobolo", period: "2019 - 2020", description: "Formation axée sur l’électronique..." },
        { title: "Informatique - CNTEMAD Antananarivo", period: "2023", description: "Formation en informatique..." }
      ],
      experiences: [
        { title: "Agent de production – AMCHO Ambohibao", period: "2023", description: "Agent de production..." },
        { title: "Développeur web Fullstack Django – Zara Space", period: "2025 – Aujourd’hui", description: "Développeur web full stack..." }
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
    page(val) {
      if (val === 'skills') {
        this.skills.forEach(s => (s.animate = false));
        setTimeout(() => this.skills.forEach(s => (s.animate = true)), 400);
      }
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
      localStorage.setItem('theme', this.theme);
    },
    slide(project, dir) {
      const n = project.images.length;
      project.idx = (project.idx + dir + n) % n;
    }
  },
  mounted() {
    document.body.setAttribute('data-theme', this.theme);
  }
}).mount('#app');
