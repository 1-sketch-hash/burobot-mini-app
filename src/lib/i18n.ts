export type Lang = 'uk' | 'ru' | 'en' | 'de';

export const LANG_LABELS: Record<Lang, string> = {
  uk: '🇺🇦 Українська',
  ru: '🇷🇺 Русский',
  en: '🇬🇧 English',
  de: '🇩🇪 Deutsch',
};

type TranslationKey =
  | 'home.title'
  | 'home.analyzeLetter'
  | 'home.askQuestion'
  | 'home.chooseTopic'
  | 'nav.letter'
  | 'nav.question'
  | 'nav.document'
  | 'nav.more'
  | 'categories.title'
  | 'categories.newArrival'
  | 'categories.housing'
  | 'categories.taxes'
  | 'categories.family'
  | 'categories.health'
  | 'categories.problems'
  | 'chat.placeholder'
  | 'chat.back'
  | 'chat.typing'
  | 'more.title'
  | 'more.language'
  | 'more.privacy'
  | 'more.premium'
  | 'more.about'
  | 'more.about.text'
  | 'more.privacy.text'
  | 'premium.title'
  | 'premium.subtitle'
  | 'premium.feature1'
  | 'premium.feature2'
  | 'premium.feature3'
  | 'premium.button'
  | 'premium.price';

const translations: Record<Lang, Record<TranslationKey, string>> = {
  uk: {
    'home.title': 'Чим вам допомогти?',
    'home.analyzeLetter': 'Розібрати лист',
    'home.askQuestion': 'Задати питання',
    'home.chooseTopic': 'Обрати тему',
    'nav.letter': 'Лист',
    'nav.question': 'Питання',
    'nav.document': 'Документ',
    'nav.more': 'Ще',
    'categories.title': 'Оберіть тему',
    'categories.newArrival': 'Щойно приїхав',
    'categories.housing': 'Житло',
    'categories.taxes': 'Податки',
    'categories.family': "Сім'я",
    'categories.health': "Здоров'я",
    'categories.problems': 'Проблеми',
    'chat.placeholder': 'Напишіть повідомлення...',
    'chat.back': 'Назад',
    'chat.typing': 'Друкує...',
    'more.title': 'Ще',
    'more.language': 'Змінити мову',
    'more.privacy': 'Конфіденційність',
    'more.premium': 'Premium',
    'more.about': 'Про бота',
    'more.about.text': 'BüroBot допомагає мігрантам в Німеччині розібратися з бюрократією. Аналізує офіційні листи, пояснює простою мовою, дає поради щодо подальших дій.',
    'more.privacy.text': 'Ми не зберігаємо ваші листи та документи. Дані обробляються анонімно і видаляються після аналізу.',
    'premium.title': 'Premium',
    'premium.subtitle': 'Необмежений доступ до всіх функцій',
    'premium.feature1': 'Необмежена кількість листів',
    'premium.feature2': 'Необмежена кількість питань',
    'premium.feature3': 'Пріоритетна підтримка',
    'premium.button': 'Підключити Premium',
    'premium.price': '€4.99/міс',
  },
  ru: {
    'home.title': 'Чем вам помочь?',
    'home.analyzeLetter': 'Разобрать письмо',
    'home.askQuestion': 'Задать вопрос',
    'home.chooseTopic': 'Выбрать тему',
    'nav.letter': 'Письмо',
    'nav.question': 'Вопрос',
    'nav.document': 'Документ',
    'nav.more': 'Ещё',
    'categories.title': 'Выберите тему',
    'categories.newArrival': 'Только приехал',
    'categories.housing': 'Жильё',
    'categories.taxes': 'Налоги',
    'categories.family': 'Семья',
    'categories.health': 'Здоровье',
    'categories.problems': 'Проблемы',
    'chat.placeholder': 'Напишите сообщение...',
    'chat.back': 'Назад',
    'chat.typing': 'Печатает...',
    'more.title': 'Ещё',
    'more.language': 'Сменить язык',
    'more.privacy': 'Конфиденциальность',
    'more.premium': 'Premium',
    'more.about': 'О боте',
    'more.about.text': 'BüroBot помогает мигрантам в Германии разобраться с бюрократией. Анализирует официальные письма, объясняет простым языком, даёт советы по дальнейшим действиям.',
    'more.privacy.text': 'Мы не храним ваши письма и документы. Данные обрабатываются анонимно и удаляются после анализа.',
    'premium.title': 'Premium',
    'premium.subtitle': 'Неограниченный доступ ко всем функциям',
    'premium.feature1': 'Неограниченное количество писем',
    'premium.feature2': 'Неограниченное количество вопросов',
    'premium.feature3': 'Приоритетная поддержка',
    'premium.button': 'Подключить Premium',
    'premium.price': '€4.99/мес',
  },
  en: {
    'home.title': 'How can I help?',
    'home.analyzeLetter': 'Analyze a letter',
    'home.askQuestion': 'Ask a question',
    'home.chooseTopic': 'Choose a topic',
    'nav.letter': 'Letter',
    'nav.question': 'Question',
    'nav.document': 'Document',
    'nav.more': 'More',
    'categories.title': 'Choose a topic',
    'categories.newArrival': 'Just arrived',
    'categories.housing': 'Housing',
    'categories.taxes': 'Taxes',
    'categories.family': 'Family',
    'categories.health': 'Health',
    'categories.problems': 'Problems',
    'chat.placeholder': 'Type a message...',
    'chat.back': 'Back',
    'chat.typing': 'Typing...',
    'more.title': 'More',
    'more.language': 'Change language',
    'more.privacy': 'Privacy',
    'more.premium': 'Premium',
    'more.about': 'About',
    'more.about.text': 'BüroBot helps migrants in Germany navigate bureaucracy. It analyzes official letters, explains them in simple terms, and provides actionable next steps.',
    'more.privacy.text': 'We do not store your letters or documents. Data is processed anonymously and deleted after analysis.',
    'premium.title': 'Premium',
    'premium.subtitle': 'Unlimited access to all features',
    'premium.feature1': 'Unlimited letter analysis',
    'premium.feature2': 'Unlimited questions',
    'premium.feature3': 'Priority support',
    'premium.button': 'Get Premium',
    'premium.price': '€4.99/mo',
  },
  de: {
    'home.title': 'Wie kann ich helfen?',
    'home.analyzeLetter': 'Brief analysieren',
    'home.askQuestion': 'Frage stellen',
    'home.chooseTopic': 'Thema wählen',
    'nav.letter': 'Brief',
    'nav.question': 'Frage',
    'nav.document': 'Dokument',
    'nav.more': 'Mehr',
    'categories.title': 'Thema wählen',
    'categories.newArrival': 'Gerade angekommen',
    'categories.housing': 'Wohnung',
    'categories.taxes': 'Steuern',
    'categories.family': 'Familie',
    'categories.health': 'Gesundheit',
    'categories.problems': 'Probleme',
    'chat.placeholder': 'Nachricht schreiben...',
    'chat.back': 'Zurück',
    'chat.typing': 'Schreibt...',
    'more.title': 'Mehr',
    'more.language': 'Sprache ändern',
    'more.privacy': 'Datenschutz',
    'more.premium': 'Premium',
    'more.about': 'Über den Bot',
    'more.about.text': 'BüroBot hilft Migranten in Deutschland, die Bürokratie zu verstehen. Er analysiert offizielle Briefe, erklärt sie in einfacher Sprache und gibt Hinweise für nächste Schritte.',
    'more.privacy.text': 'Wir speichern Ihre Briefe und Dokumente nicht. Daten werden anonym verarbeitet und nach der Analyse gelöscht.',
    'premium.title': 'Premium',
    'premium.subtitle': 'Unbegrenzter Zugang zu allen Funktionen',
    'premium.feature1': 'Unbegrenzte Briefanalysen',
    'premium.feature2': 'Unbegrenzte Fragen',
    'premium.feature3': 'Prioritärer Support',
    'premium.button': 'Premium aktivieren',
    'premium.price': '€4,99/Monat',
  },
};

export function t(key: TranslationKey, lang: Lang): string {
  return translations[lang]?.[key] ?? translations['ru'][key] ?? key;
}

export function detectLang(telegramLang?: string): Lang {
  if (!telegramLang) return 'ru';
  const code = telegramLang.toLowerCase().slice(0, 2);
  if (code === 'uk') return 'uk';
  if (code === 'ru') return 'ru';
  if (code === 'de') return 'de';
  if (code === 'en') return 'en';
  return 'ru';
}
