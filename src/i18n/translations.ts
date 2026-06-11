export type Locale = "ru" | "en";

export const contacts = {
  email: "qwsdevs@gmail.com",
  phone: "+7 952 102-22-87",
  phoneHref: "tel:+79521022287",
  github: "https://github.com/qwsdev",
  telegram: "https://t.me/stepka_tg",
  telegramReviews: "https://t.me/stepka_portfolio/14",
};

const ru = {
  nav: {
    services: "Услуги",
    work: "Кейсы",
    process: "Процесс",
    pricing: "Прайс",
    reviews: "Отзывы",
    contact: "Контакт",
    hire: "Написать",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
  },
  hero: {
    badge: "Открыт для новых проектов",
    title1: "Программист.",
    title2: "Веб-дизайнер.",
    subtitle:
      "Сайты, боты, брендинг и AI-автоматизация. Делаю быстро, красиво и под ключ.",
    ctaWork: "Смотреть кейсы",
    ctaContact: "Обсудить проект",
    tagCode: "Разработка",
    tagDesign: "Дизайн",
    cardLabel: "Открыт для заказов",
  },
  marquee: [
    "Сайты",
    "Интернет-магазины",
    "Telegram-боты",
    "AI-автоматизация",
    "Логотипы",
    "Брендинг",
    "ИИ фото",
    "Монтаж",
    "Figma",
    "Tilda",
  ],
  services: {
    title: "Что делаю",
    subtitle: "От идеи до запуска: дизайн, код, боты и автоматизация в одних руках.",
    items: [
      {
        icon: "web",
        title: "Сайты и лендинги",
        text: "Разрабатываю на чистом коде, Tilda, Figma. Продающие, быстрые, адаптивные сайты.",
      },
      {
        icon: "shop",
        title: "Интернет-магазины",
        text: "Каталог, корзина, оплата — всё под ключ. Кастомный код или платформы.",
      },
      {
        icon: "ai",
        title: "AI-автоматизация",
        text: "Интегрирую нейросети в бизнес-процессы: чат-боты с ИИ, генерация контента, автоматизация рутины.",
      },
      {
        icon: "brand",
        title: "Логотипы и брендинг",
        text: "Создаю визуальную идентичность. Логотипы, гайдлайны, фирменный стиль.",
      },
      {
        icon: "bot",
        title: "Telegram-боты",
        text: "Боты для продаж, рассылок, автоматизации. Сложная логика, надёжная работа.",
      },
      {
        icon: "media",
        title: "ИИ фото и видео",
        text: "Профессиональные фото с помощью нейросетей. Портреты, контент для соцсетей. Монтаж, рилсы, цветокоррекция.",
      },
    ],
  },
  logos: {
    title: "Логотипы",
    subtitle: "Фирменные знаки для брендов одежды и digital-проектов.",
    items: [
      { id: "starfall", title: "STARFALL Brand" },
      { id: "lockcup", title: "Lock Cup" },
      { id: "rise", title: "Rise" },
    ],
  },
  websites: {
    title: "Сайты",
    subtitle: "Живые проекты для fashion-брендов и коммерции.",
    open: "Открыть сайт",
    brandTag: "Бренд одежды",
    items: [
      {
        id: "starfall-site",
        title: "STARFALL BRAND",
        url: "https://starfallclo.ru",
        domain: "starfallclo.ru",
      },
      {
        id: "heirs",
        title: "HAIERS CLUB",
        url: "https://heirsclub.tilda.ws",
        domain: "heirsclub.tilda.ws",
      },
      {
        id: "gheart",
        title: "УЛИЧНЫЙ СТИЛЬ",
        url: "https://g-heartt.tilda.ws",
        domain: "g-heartt.tilda.ws",
      },
    ],
  },
  reviews: {
    title: "Говорят клиенты",
    subtitle:
      "Я не собираю отзывы ради галочки. Мне важно, чтобы за каждым из них была реальная история и польза.",
    readTelegram: "Читать в Telegram",
    items: [
      {
        text: "Отличную работу сделал, сайт бомба все работает. Довели все до идеала как и хотел. Приятный человек в общении. Советую!",
        author: "lor1x",
        initial: "l",
      },
      {
        text: "За такую цену мне бы никто такого не сделал",
        author: "lor1x",
        initial: "l",
      },
      {
        text: "Обратился к Степану для создания сайта в короткие сроки. Быстро откликнулся и сделал решение моей проблемы в очень короткие сроки, рекомендую",
        author: "Роман",
        initial: "Р",
      },
    ],
  },
  pricing: {
    title: "Прайс",
    subtitle: "Прозрачные цены. Точная смета — после брифа.",
    packages: [
      {
        tag: "Популярное",
        title: "Сайт под ключ",
        price: "от 25 000 ₽",
        features: [
          "Дизайн",
          "Вёрстка и запуск",
          "Адаптив под все устройства",
          "Базовая SEO-настройка",
        ],
      },
      {
        tag: "Старт",
        title: "Лендинг + брендинг",
        price: "от 20 000 ₽",
        features: [
          "Логотип и фирстиль",
          "Одностраничный сайт",
          "Форма заявки",
          "Подключение аналитики",
        ],
      },
    ],
    items: [
      { name: "Лендинг", price: "от 15 000 ₽" },
      { name: "Интернет-магазин", price: "от 20 000 ₽" },
      { name: "Логотип", price: "от 4 000 ₽" },
      { name: "Telegram-бот", price: "от 8 000 ₽" },
      { name: "AI-интеграция", price: "от 10 000 ₽" },
      { name: "Доработка сайта", price: "от 4 000 ₽" },
      { name: "ИИ фото / видео", price: "от 3 000 ₽" },
      { name: "Монтаж ролика", price: "от 8 000 ₽" },
    ],
  },
  process: {
    title: "Как это работает",
    subtitle:
      "Прозрачно и чётко — от первого сообщения до финального результата.",
    steps: [
      { num: "01", title: "Брифинг", text: "Обсуждаем задачу, цели и пожелания. Составляю ТЗ и смету." },
      { num: "02", title: "Концепция", text: "Разрабатываю визуальное направление, показываю референсы." },
      { num: "03", title: "Дизайн", text: "Создаю макеты в Figma. Обсуждаем и согласовываем." },
      { num: "04", title: "Разработка", text: "Верстаю и запускаю. Кастомный код, Tilda или AI-интеграции." },
      { num: "05", title: "Сдача", text: "Тестирую, передаю проект. Поддержка после сдачи." },
    ],
  },
  about: {
    title: "Дизайн и код в одних руках.",
    p1: "Я qws — программист и веб-дизайнер. Делаю сайты, ботов, брендинг и AI-решения для бизнеса.",
    p2: "Работаю на чистом коде, Tilda и Figma. От логотипа до запущенного магазина — быстро, аккуратно и с вниманием к деталям.",
    quote:
      "За каждым проектом стоит конкретная задача клиента. Моя цель — не просто сдать сайт, а решить бизнес-задачу.",
    quoteAuthor: "qws",
    quoteRole: "Программист и веб-дизайнер",
  },
  contact: {
    title: "Давайте сделаем что-то сильное.",
    subtitle: "Напишите задачу, сроки и что хотите получить на выходе.",
    email: "Почта",
    phone: "Телефон",
    github: "GitHub",
    telegram: "Telegram",
    footer: "qws · Программист и веб-дизайнер",
    built: "Next.js · Motion · GSAP",
  },
  legal: {
    title: "Обязательно к прочтению",
    subtitle: "Правовая оговорка",
    intro:
      "Исполнитель не несёт ответственности за дальнейшее использование сайта Заказчиком, включая, но не ограничиваясь: размещение контента, проведение финансовых операций, соблюдение законодательства, а также любые действия третьих лиц, получивших доступ к сайту.",
    intro2:
      "После передачи проекта Заказчику вся ответственность за содержание сайта, его функционирование, безопасность, а также соблюдение требований законодательства полностью возлагается на Заказчика.",
    points: [
      "Исполнитель несёт ответственность за качество выполненных работ в рамках технического задания до момента официальной передачи сайта Заказчику.",
      "После передачи сайта Заказчику вся ответственность за эксплуатацию сайта, его содержимое и работоспособность переходит к Заказчику.",
      "Исполнитель не несёт ответственности за: действия Заказчика или третьих лиц; финансовые транзакции и возможный ущерб; потерю данных; нарушение законодательства Заказчиком; сбои хостинга и сторонних сервисов; взломы и атаки после передачи сайта.",
      "Гарантийная поддержка распространяется только на исправление ошибок, допущенных Исполнителем в ходе разработки.",
    ],
  },
};

const en: typeof ru = {
  nav: {
    services: "Services",
    work: "Work",
    process: "Process",
    pricing: "Pricing",
    reviews: "Reviews",
    contact: "Contact",
    hire: "Get in touch",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  hero: {
    badge: "Open for new projects",
    title1: "Developer.",
    title2: "Web designer.",
    subtitle:
      "Websites, bots, branding, and AI automation. Fast, polished, end-to-end delivery.",
    ctaWork: "View work",
    ctaContact: "Start a project",
    tagCode: "Development",
    tagDesign: "Design",
    cardLabel: "Open for orders",
  },
  marquee: [
    "Websites",
    "E-commerce",
    "Telegram bots",
    "AI automation",
    "Logos",
    "Branding",
    "AI photo",
    "Video edit",
    "Figma",
    "Tilda",
  ],
  services: {
    title: "What I do",
    subtitle: "From idea to launch: design, code, bots, and automation in one workflow.",
    items: [
      {
        icon: "web",
        title: "Websites & landing pages",
        text: "Custom code, Tilda, and Figma. Fast, responsive, conversion-focused sites.",
      },
      {
        icon: "shop",
        title: "Online stores",
        text: "Catalog, cart, payments — full setup. Custom code or platform-based builds.",
      },
      {
        icon: "ai",
        title: "AI automation",
        text: "Neural networks in business flows: AI chatbots, content generation, routine automation.",
      },
      {
        icon: "brand",
        title: "Logos & branding",
        text: "Visual identity: logos, guidelines, and cohesive brand systems.",
      },
      {
        icon: "bot",
        title: "Telegram bots",
        text: "Sales, broadcasts, automation. Complex logic, reliable operation.",
      },
      {
        icon: "media",
        title: "AI photo & video",
        text: "Professional AI-generated photos, social content, reels, and color grading.",
      },
    ],
  },
  logos: {
    title: "Logos",
    subtitle: "Brand marks for fashion labels and digital products.",
    items: [
      { id: "starfall", title: "STARFALL Brand" },
      { id: "lockcup", title: "Lock Cup" },
      { id: "rise", title: "Rise" },
    ],
  },
  websites: {
    title: "Websites",
    subtitle: "Live projects for fashion brands and commerce.",
    open: "Open site",
    brandTag: "Fashion brand",
    items: [
      {
        id: "starfall-site",
        title: "STARFALL BRAND",
        url: "https://starfallclo.ru",
        domain: "starfallclo.ru",
      },
      {
        id: "heirs",
        title: "HAIERS CLUB",
        url: "https://heirsclub.tilda.ws",
        domain: "heirsclub.tilda.ws",
      },
      {
        id: "gheart",
        title: "STREET STYLE",
        url: "https://g-heartt.tilda.ws",
        domain: "g-heartt.tilda.ws",
      },
    ],
  },
  reviews: {
    title: "Client feedback",
    subtitle:
      "I don't collect reviews for show. Each one should come with a real story and real value.",
    readTelegram: "Read on Telegram",
    items: [
      {
        text: "Great work, the site is a bomb and everything works. We polished everything to perfection. Pleasant to work with. Highly recommend!",
        author: "lor1x",
        initial: "l",
      },
      {
        text: "Nobody would have done this for me at this price",
        author: "lor1x",
        initial: "l",
      },
      {
        text: "Reached out to Stepan for a site on a tight deadline. He responded fast and solved my problem very quickly. Recommend.",
        author: "Roman",
        initial: "Р",
      },
    ],
  },
  pricing: {
    title: "Pricing",
    subtitle: "Clear rates. Final quote after the brief.",
    packages: [
      {
        tag: "Popular",
        title: "Full website",
        price: "from $300",
        features: [
          "Design",
          "Build & launch",
          "Responsive on all devices",
          "Basic SEO setup",
        ],
      },
      {
        tag: "Starter",
        title: "Landing + branding",
        price: "from $250",
        features: [
          "Logo & brand style",
          "Single-page site",
          "Lead form",
          "Analytics setup",
        ],
      },
    ],
    items: [
      { name: "Landing page", price: "from $190" },
      { name: "Online store", price: "from $250" },
      { name: "Logo", price: "from $50" },
      { name: "Telegram bot", price: "from $100" },
      { name: "AI integration", price: "from $125" },
      { name: "Site updates", price: "from $50" },
      { name: "AI photo / video", price: "from $40" },
      { name: "Video edit", price: "from $100" },
    ],
  },
  process: {
    title: "How it works",
    subtitle: "Clear and transparent — from first message to final delivery.",
    steps: [
      { num: "01", title: "Brief", text: "We discuss goals and requirements. I prepare scope and estimate." },
      { num: "02", title: "Concept", text: "I develop visual direction and share references." },
      { num: "03", title: "Design", text: "Figma mockups, feedback, and approval." },
      { num: "04", title: "Build", text: "Development and launch. Custom code, Tilda, or AI integrations." },
      { num: "05", title: "Delivery", text: "Testing, handoff, and post-launch support." },
    ],
  },
  about: {
    title: "Design and code in one place.",
    p1: "I'm qws — a developer and web designer. I build websites, bots, branding, and AI solutions for business.",
    p2: "Custom code, Tilda, and Figma. From logo to live store — fast, clean, and detail-driven.",
    quote:
      "Every project starts with a real client problem. My job is not just to ship a site, but to solve the business task.",
    quoteAuthor: "qws",
    quoteRole: "Developer & Web Designer",
  },
  contact: {
    title: "Let's build something sharp.",
    subtitle: "Share your task, timeline, and what you want users to feel.",
    email: "Email",
    phone: "Phone",
    github: "GitHub",
    telegram: "Telegram",
    footer: "qws · Developer & Web Designer",
    built: "Next.js · Motion · GSAP",
  },
  legal: {
    title: "Must read",
    subtitle: "Legal disclaimer",
    intro:
      "The contractor is not liable for the customer's further use of the website, including but not limited to: content placement, financial operations, legal compliance, and actions of third parties who gained access to the site.",
    intro2:
      "After project handoff, full responsibility for content, operation, security, and legal compliance rests with the customer.",
    points: [
      "The contractor is responsible for work quality within the agreed scope until official website handoff.",
      "After handoff, operation, content, and performance responsibility transfers to the customer.",
      "The contractor is not liable for: customer or third-party actions; financial transactions and damages; data loss; customer's legal violations; hosting or third-party service failures; hacks and attacks after handoff.",
      "Warranty support covers only bugs introduced by the contractor during development.",
    ],
  },
};

export const translations = { ru, en };

export type Dictionary = typeof ru;
