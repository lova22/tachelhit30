// Interface strings shared by every page (header, footer, breadcrumbs). Tifinagh (zgh) will be added after native review.
export const UI = {
  en: {
    skip: 'Skip to content', home: 'Home', homeLabel: 'home', theme: 'Switch between light and dark theme', menu: 'Menu', main: 'Main', language: 'Language',
    nav: { courses: 'Courses', dictionary: 'Dictionary', tools: 'Free tools', tutoring: 'Tutoring', translation: 'Translation', about: 'About' },
    signin: 'Sign in', start: 'Start free', myspace: 'My space', manage: 'Manage',
    f: { tagline: 'Learn Tashelhit and Standard Amazigh with short spoken lessons, a Tifinagh dictionary and free tools.', learn: 'Learn', openCourse: 'Open the course', courses: 'Courses', alphabet: 'Tifinagh alphabet', tools: 'Free tools', dictionary: 'Amazigh dictionary', keyboard: 'Tifinagh keyboard', converter: 'Latin to Tifinagh', services: 'Services', lessons: 'Online lessons', translation: 'Translation', about: 'About', aboutLink: 'About', contact: 'Contact', terms: 'Terms of use', refunds: 'Refund policy', privacy: 'Privacy policy', fine: 'is an independent project.' },
  },
  fr: {
    skip: 'Aller au contenu', home: 'Accueil', homeLabel: 'accueil', theme: 'Passer du thème clair au thème sombre', menu: 'Menu', main: 'Principal', language: 'Langue',
    nav: { courses: 'Cours', dictionary: 'Dictionnaire', tools: 'Outils', tutoring: 'Leçons', translation: 'Traduction', about: 'À propos' },
    signin: 'Se connecter', start: 'Commencer', myspace: 'Mon espace', manage: 'Gérer',
    f: { tagline: 'Apprenez le tachelhit et l’amazighe standard avec de courtes leçons parlées, un dictionnaire en tifinagh et des outils gratuits.', learn: 'Apprendre', openCourse: 'Ouvrir le cours', courses: 'Cours', alphabet: 'Alphabet tifinagh', tools: 'Outils gratuits', dictionary: 'Dictionnaire amazigh', keyboard: 'Clavier tifinagh', converter: 'Latin vers tifinagh', services: 'Services', lessons: 'Cours en ligne', translation: 'Traduction', about: 'À propos', aboutLink: 'À propos', contact: 'Contact', terms: 'Conditions d’utilisation', refunds: 'Politique de remboursement', privacy: 'Politique de confidentialité', fine: 'est un projet indépendant.' },
  },
  ar: {
    skip: 'انتقل إلى المحتوى', home: 'الرئيسية', homeLabel: 'الرئيسية', theme: 'التبديل بين الوضع الفاتح والداكن', menu: 'القائمة', main: 'الرئيسية', language: 'اللغة',
    nav: { courses: 'الدورات', dictionary: 'القاموس', tools: 'أدوات مجانية', tutoring: 'دروس خصوصية', translation: 'الترجمة', about: 'من نحن' },
    signin: 'تسجيل الدخول', start: 'ابدأ مجانًا', myspace: 'فضائي', manage: 'الإدارة',
    f: { tagline: 'تعلّم التشلحيت والأمازيغية المعيارية بدروس صوتية قصيرة وقاموس بحرف تيفيناغ وأدوات مجانية.', learn: 'تعلّم', openCourse: 'افتح الدورة', courses: 'الدورات', alphabet: 'أبجدية تيفيناغ', tools: 'أدوات مجانية', dictionary: 'القاموس الأمازيغي', keyboard: 'لوحة مفاتيح تيفيناغ', converter: 'من اللاتينية إلى تيفيناغ', services: 'الخدمات', lessons: 'دروس عبر الإنترنت', translation: 'الترجمة', about: 'من نحن', aboutLink: 'من نحن', contact: 'اتصل بنا', terms: 'شروط الاستخدام', refunds: 'سياسة الاسترجاع', privacy: 'سياسة الخصوصية', fine: 'مشروع مستقل.' },
  },
};
export const ui = lang => UI[lang] || UI.en;
