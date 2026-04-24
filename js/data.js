// 📦 Каталог AI-инструментов
// Добавляйте новые сервисы в этот массив
// Поля: category, name, vpn, rating, desc, link, tags (опционально)

const AI_TOOLS = [
  // 🔤 Текст и ресёрч
  { category: "text", name: "ChatGPT (OpenAI)", vpn: "yes", rating: 10, desc: "Универсальный центр работы: тексты, анализ, код, таблицы, изображения, прототипы.", link: "https://chat.openai.com", tags: ["чат", "код", "анализ"] },
  { category: "text", name: "Claude (Anthropic)", vpn: "yes", rating: 10, desc: "Длинные документы, регламенты, аналитика, чистый язык и логика.", link: "https://claude.ai", tags: ["документы", "аналитика"] },
  { category: "text", name: "Gemini", vpn: "yes", rating: 9.5, desc: "Поиск, факты, научные темы, интеграция с Google Workspace.", link: "https://gemini.google.com", tags: ["поиск", "наука", "google"] },
  { category: "text", name: "Perplexity", vpn: "sometimes", rating: 9, desc: "AI-поиск с источниками, факт-чекинг, исследовательские отчёты.", link: "https://perplexity.ai", tags: ["поиск", "источники", "факты"] },
  { category: "text", name: "GigaChat", vpn: "no", rating: 8, desc: "Русский язык, российский контекст, генерация текста и изображений.", link: "https://gigachat.ru", tags: ["русский", "Россия", "бесплатно"] },
  { category: "text", name: "YandexGPT", vpn: "no", rating: 8, desc: "Экосистема Яндекса, русскоязычные запросы, интеграции с сервисами.", link: "https://yandex.ru/lab/yandexgpt", tags: ["русский", "Яндекс", "интеграции"] },
  { category: "text", name: "Mistral", vpn: "sometimes", rating: 8.5, desc: "Европейская модель, хорошее понимание русского, открытый исходный код.", link: "https://mistral.ai", tags: ["open-source", "Европа"] },
  
  // 🌐 Сайты и MVP
  { category: "web", name: "Lovable", vpn: "no", rating: 9, desc: "Быстрые MVP, веб-приложения и дашборды на естественном языке.", link: "https://lovable.dev", tags: ["MVP", "no-code", "дашборды"] },
  { category: "web", name: "v0 by Vercel", vpn: "yes", rating: 9, desc: "Landing pages, frontend-прототипы, путь от идеи к working app.", link: "https://v0.dev", tags: ["frontend", "прототипы", "React"] },
  { category: "web", name: "Bubble", vpn: "no", rating: 7.5, desc: "No-code платформа с визуальной логикой и базами данных.", link: "https://bubble.io", tags: ["no-code", "база данных", "логика"] },
  { category: "web", name: "Replit", vpn: "yes", rating: 8.5, desc: "Создание и деплой прототипов прямо в браузере.", link: "https://replit.com", tags: ["код", "деплой", "браузер"] },
  { category: "web", name: "Framer AI", vpn: "sometimes", rating: 8, desc: "Дизайн-сайты с анимациями, экспорт кода, интеграции.", link: "https://framer.com", tags: ["дизайн", "анимации", "экспорт"] },
  
  // 📊 Презентации
  { category: "present", name: "Gamma", vpn: "no", rating: 8.5, desc: "Презентации, документы, мини-сайты, экспорт в PPT/PDF.", link: "https://gamma.app", tags: ["презентации", "документы", "экспорт"] },
  { category: "present", name: "Canva + AI", vpn: "no", rating: 8, desc: "Дизайн, слайды, соцсети, брендовый визуал с AI-помощником.", link: "https://canva.com", tags: ["дизайн", "соцсети", "бренд"] },
  { category: "present", name: "Napkin AI", vpn: "no", rating: 8, desc: "Превращение текста в схемы и визуальные объяснения.", link: "https://napkin.ai", tags: ["схемы", "визуализация", "обучение"] },
  { category: "present", name: "Beautiful.ai", vpn: "sometimes", rating: 7.5, desc: "Умные шаблоны презентаций с авто-адаптацией контента.", link: "https://beautiful.ai", tags: ["шаблоны", "авто-дизайн"] },
  
  // 🎨 Изображения
  { category: "image", name: "Midjourney", vpn: "yes", rating: 8.5, desc: "Художественные изображения, маркетинг, креатив и иллюстрации.", link: "https://midjourney.com", tags: ["арт", "маркетинг", "креатив"] },
  { category: "image", name: "Kandinsky", vpn: "no", rating: 7.5, desc: "Русскоязычная генерация изображений, бесплатный доступ.", link: "https://fusionbrain.ai", tags: ["бесплатно", "русский", "арт"] },
  { category: "image", name: "Stable Diffusion", vpn: "no", rating: 7.5, desc: "Open-source, self-hosted сценарии, кастомизация моделей.", link: "https://stability.ai", tags: ["open-source", "локально", "кастомизация"] },
  { category: "image", name: "Leonardo.ai", vpn: "sometimes", rating: 8, desc: "Генерация артов для игр, концепт-арт, тренировка своих моделей.", link: "https://leonardo.ai", tags: ["игры", "концепт-арт", "обучение"] },
  
  // 🎬 Видео
  { category: "video", name: "HeyGen", vpn: "sometimes", rating: 8.5, desc: "Аватары, дубляж, обучающие ролики и говорящие персонажи.", link: "https://heygen.com", tags: ["аватары", "дубляж", "обучение"] },
  { category: "video", name: "Runway", vpn: "yes", rating: 8.5, desc: "Генерация видео, монтаж, эффекты и storytelling.", link: "https://runwayml.com", tags: ["монтаж", "эффекты", "генерация"] },
  { category: "video", name: "Pika", vpn: "sometimes", rating: 8, desc: "Короткие стильные ролики, тизеры и анимация.", link: "https://pika.art", tags: ["анимация", "тизеры", "короткие"] },
  { category: "video", name: "Synthesia", vpn: "sometimes", rating: 8, desc: "Профессиональные аватары для корпоративного видео и обучения.", link: "https://synthesia.io", tags: ["корпоративное", "аватары", "обучение"] },
  
  // ⚙️ Автоматизация
  { category: "auto", name: "n8n", vpn: "no", rating: 7, desc: "Интеграции, RAG-боты, пайплайны и HR/Finance workflows.", link: "https://n8n.io", tags: ["интеграции", "RAG", "workflow"] },
  { category: "auto", name: "Make", vpn: "sometimes", rating: 7, desc: "No-code автоматизации с визуальными сценариями.", link: "https://make.com", tags: ["no-code", "визуальный", "сценарии"] },
  { category: "auto", name: "Qwen (ассистенты)", vpn: "no", rating: 8.5, desc: "Корпоративные ассистенты, RAG и внутренние knowledge-боты.", link: "https://qwen.ai", tags: ["корпоративный", "RAG", "боты"] },
  { category: "auto", name: "Zapier + AI", vpn: "sometimes", rating: 7.5, desc: "Автоматизация 5000+ приложений с AI-триггерами и действиями.", link: "https://zapier.com", tags: ["интеграции", "триггеры", "приложения"] },
  
  // 💻 Локальные решения
  { category: "local", name: "LM Studio", vpn: "no", rating: 6.5, desc: "Запуск локальных моделей, тесты open-source LLM на своём ПК.", link: "https://lmstudio.ai", tags: ["локально", "open-source", "тесты"] },
  { category: "local", name: "Qwen локально", vpn: "no", rating: 8.5, desc: "Корпоративные ассистенты внутри закрытого контура.", link: "https://qwen.ai", tags: ["корпоративный", "безопасность", "локально"] },
  { category: "local", name: "DeepSeek локально", vpn: "no", rating: 8.5, desc: "Недорогие корпоративные ассистенты для чувствительных данных.", link: "https://deepseek.com", tags: ["бюджетный", "безопасность", "данные"] },
  { category: "local", name: "Ollama", vpn: "no", rating: 7, desc: "Простой запуск локальных моделей через командную строку.", link: "https://ollama.com", tags: ["CLI", "локально", "простота"] }
];

// Метаданные
const CATALOG_META = {
  lastUpdate: "2026-04-24",
  version: "2.0",
  totalCategories: 7,
  exportFormat: "JSON"
};