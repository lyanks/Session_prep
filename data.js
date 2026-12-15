// Увесь вміст сайту — тут. Щоб додати матеріал, допиши об'єкт у масив items потрібного розділу.
//
// Поля матеріалу:
//   title  — назва (обов'язково)
//   url    — посилання або шлях до файлу в папці files/, напр. "files/algorithms/bilety.pdf"
//   type   — "pdf" | "doc" | "slides" | "sheet" | "video" | "image" | "link" | "archive"
//            (можна не писати — визначиться за розширенням)
//   note   — короткий опис (необов'язково)
//   tag    — позначка, напр. "важливо" або "нове" (необов'язково)
//
// Приклад:
//   { title: "Питання до іспиту", url: "files/algorithms/questions.pdf", tag: "важливо" },

window.SITE = {
  title: "Підготовка до сесії",
  subtitle: "Усі конспекти, білети й посилання в одному місці",
  // Дата першого іспиту у форматі "2027-01-10". Залиш null, щоб сховати відлік.
  sessionDate: null,
};

window.SECTIONS = [
  {
    id: "plan",
    title: "План сесії",
    emoji: "🗓️",
    description: "Загальний розклад і стратегія на всю сесію.",
    items: [
      { title: "Підготовка до сесії — грудень 2026", url: "https://claude.ai/artifact/KYMuZ6EYVzazHkQ6vwWoHg", type: "doc", note: "Розклад іспитів, формат і бали за кожен предмет, з чого почати", tag: "почни тут" },
    ],
  },
  {
    id: "probability",
    title: "Probability and Statistics",
    emoji: "🎲",
    description: "Іспит — чт 17.12. Допуск, усний і фінальний іспит: означення, картки, задачі з розв'язками й тренажери.",
    items: [
      { title: "Відповіді до усного іспиту", url: "https://claude.ai/artifact/PL1HnKdZ6CZZdKrZCLvsNi", type: "link", note: "Означення й відповіді на питання усного іспиту (від Ляни)", tag: "важливо" },
      { title: "P&S definition flashcards", url: "https://claude.ai/artifact/AR4V95gVMEp1AG7YHoJj8a", type: "link", note: "80 карток з означеннями за темами, з позначками «знаю / повторити» (від Юлі)" },
      { title: "Probability admission test prep", url: "https://drive.google.com/file/d/1T1ZA8Cathk3v7I4JmeYR42Pfskd0Cge8/view", type: "doc", note: "Допуск: 12 означень дослівно, задачі з відео, 5 варіантів з розв'язками, тренажер" },
      { title: "P&S final exam trainer", url: "https://drive.google.com/file/d/12eAISucSwXSnpys6zEAMmD9xOGsROhGE/view", type: "archive", note: "Фінальний іспит: означення, усні питання, 4 блоки задач. Архів: розпакуй і відкрий index.html" },
      { title: "Markov chains: умови задач", url: "https://drive.google.com/file/d/1WgNEhWvHXuO0idpi6FnBPQm9c2vek_Qa/view", type: "pdf", note: "Задачі з консультації: три Heads поспіль, гра Аліси й Боба з кубиком" },
      { title: "Markov chains: розв'язки", url: "https://claude.ai/artifact/G64MSf4Rf7qmRbbq7o3Qei", type: "link", note: "Консультація магістра: умови й покрокові розв'язки задач з PDF вище" },
    ],
  },
  {
    id: "algorithms",
    title: "Algorithms",
    emoji: "🧠",
    description: "Іспит — ср 23.12, 20 балів. Алгоритми і структури даних: екзаменаційні задачі, шаблони й теорія.",
    items: [
      { title: "ADS — задачі і теорія", url: "https://claude.ai/artifact/QYHsTFdw9ig8dymXYQYx9x", type: "doc", note: "Формат іспиту по частинах, як розв'язувати задачі, шаблони й теорія" },
      { title: "АСД: підготовка до іспиту", url: "https://drive.google.com/file/d/19sQTTX9p7NOYkeiMKIU_ejlDHJ_8giAq/view", type: "doc", note: "30 екзаменаційних задач з еталонним кодом, 27 схожих, шаблони, теорія й тренажер з тестами", tag: "важливо" },
    ],
  },
  {
    id: "economics",
    title: "Economics",
    emoji: "📈",
    description: "Іспит — пн 21.12, 20 балів. Економічний аналіз: Excel-задачі, теорія й тести.",
    items: [
      { title: "EA — Excel-задачі і теорія", url: "https://claude.ai/artifact/KX9UL8vsCV6m7E9m2chx3J", type: "doc", note: "Що вчити першим, задачі з консультацій з моделями для Solver, теорія тижнів 8–13, game theory" },
      { title: "Економічний аналіз: іспит", url: "https://drive.google.com/file/d/1qmCt3WbRi5vzDRTlFhbLxZID8Bz3604j/view", type: "archive", note: "Теорія, задачі, тести, розрахунки в Excel і тренажери. Архів: розпакуй і відкрий index.html" },
    ],
  },
];
