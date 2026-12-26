// Interface strings shared by every page (header, footer, breadcrumbs).
// The Amazigh (zgh) strings are written in Latin and converted to Tifinagh-IRCAM at build time (schwa not written). DRAFT: native review needed.
import { convert } from '../lib/tifconvert.js';
export const tif = s => convert(String(s).replace(/e/gi, '')).out;
export const UI = {
  en: {
    skip: 'Skip to content', home: 'Home', homeLabel: 'home', theme: 'Switch between light and dark theme', menu: 'Menu', main: 'Main', language: 'Language',
    nav: { courses: 'Courses', dictionary: 'Dictionary', conjugation: 'Conjugation', grammar: 'Grammar', tools: 'Free tools', tutoring: 'Tutoring', translation: 'Translation', about: 'About' },
    signin: 'Sign in', start: 'Start free', myspace: 'My space', manage: 'Manage', record: 'Recording studio',
    f: { tagline: 'Learn Tashelhit with short spoken lessons, a Tifinagh dictionary and free tools.', learn: 'Learn', openCourse: 'Open the course', courses: 'Courses', alphabet: 'Tifinagh alphabet', tools: 'Free tools', dictionary: 'Amazigh dictionary', keyboard: 'Tifinagh keyboard', converter: 'Latin to Tifinagh', services: 'Services', lessons: 'Online lessons', translation: 'Translation', about: 'About', aboutLink: 'About', contact: 'Contact', terms: 'Terms of use', refunds: 'Refund policy', privacy: 'Privacy policy', fine: 'is an independent project.' },
  },
  fr: {
    skip: 'Aller au contenu', home: 'Accueil', homeLabel: 'accueil', theme: 'Passer du thème clair au thème sombre', menu: 'Menu', main: 'Principal', language: 'Langue',
    nav: { courses: 'Cours', dictionary: 'Dictionnaire', conjugation: 'Conjugaison', grammar: 'Grammaire', tools: 'Outils', tutoring: 'Leçons', translation: 'Traduction', about: 'À propos' },
    signin: 'Se connecter', start: 'Commencer', myspace: 'Mon espace', manage: 'Gérer', record: 'Studio d’enregistrement',
    f: { tagline: 'Apprenez le tachelhit avec de courtes leçons parlées, un dictionnaire en tifinagh et des outils gratuits.', learn: 'Apprendre', openCourse: 'Ouvrir le cours', courses: 'Cours', alphabet: 'Alphabet tifinagh', tools: 'Outils gratuits', dictionary: 'Dictionnaire amazigh', keyboard: 'Clavier tifinagh', converter: 'Latin vers tifinagh', services: 'Services', lessons: 'Cours en ligne', translation: 'Traduction', about: 'À propos', aboutLink: 'À propos', contact: 'Contact', terms: 'Conditions d’utilisation', refunds: 'Politique de remboursement', privacy: 'Politique de confidentialité', fine: 'est un projet indépendant.' },
  },
  es: {
    skip: 'Ir al contenido', home: 'Inicio', homeLabel: 'inicio', theme: 'Cambiar entre tema claro y oscuro', menu: 'Menú', main: 'Principal', language: 'Idioma',
    nav: { courses: 'Cursos', dictionary: 'Diccionario', conjugation: 'Conjugación', grammar: 'Gramática', tools: 'Herramientas', tutoring: 'Clases', translation: 'Traducción', about: 'Acerca de' },
    signin: 'Iniciar sesión', start: 'Empezar gratis', myspace: 'Mi espacio', manage: 'Gestionar', record: 'Estudio de grabación',
    f: { tagline: 'Aprende tashelhit con lecciones habladas cortas, un diccionario en tifinagh y herramientas gratuitas.', learn: 'Aprender', openCourse: 'Abrir el curso', courses: 'Cursos', alphabet: 'Alfabeto tifinagh', tools: 'Herramientas gratuitas', dictionary: 'Diccionario amazigh', keyboard: 'Teclado tifinagh', converter: 'Del latín al tifinagh', services: 'Servicios', lessons: 'Clases en línea', translation: 'Traducción', about: 'Acerca de', aboutLink: 'Acerca de', contact: 'Contacto', terms: 'Condiciones de uso', refunds: 'Política de reembolsos', privacy: 'Política de privacidad', fine: 'es un proyecto independiente.' },
  },
  ar: {
    skip: 'انتقل إلى المحتوى', home: 'الرئيسية', homeLabel: 'الرئيسية', theme: 'التبديل بين الوضع الفاتح والداكن', menu: 'القائمة', main: 'الرئيسية', language: 'اللغة',
    nav: { courses: 'الدورات', dictionary: 'القاموس', conjugation: 'التصريف', grammar: 'القواعد', tools: 'أدوات مجانية', tutoring: 'دروس خصوصية', translation: 'الترجمة', about: 'من نحن' },
    signin: 'تسجيل الدخول', start: 'ابدأ مجانًا', myspace: 'فضائي', manage: 'الإدارة', record: 'استوديو التسجيل',
    f: { tagline: 'تعلّم تشلحيت بدروس صوتية قصيرة وقاموس بحرف تيفيناغ وأدوات مجانية.', learn: 'تعلّم', openCourse: 'افتح الدورة', courses: 'الدورات', alphabet: 'أبجدية تيفيناغ', tools: 'أدوات مجانية', dictionary: 'القاموس الأمازيغي', keyboard: 'لوحة مفاتيح تيفيناغ', converter: 'من اللاتينية إلى تيفيناغ', services: 'الخدمات', lessons: 'دروس عبر الإنترنت', translation: 'الترجمة', about: 'من نحن', aboutLink: 'من نحن', contact: 'اتصل بنا', terms: 'شروط الاستخدام', refunds: 'سياسة الاسترجاع', privacy: 'سياسة الخصوصية', fine: 'مشروع مستقل.' },
  },
  zgh: {
    skip: tif('Ddu ɣer wanawal'), home: tif('Asebter amezwaru'), homeLabel: tif('asebter amezwaru'), theme: tif('Beddel gar uskar amaynut d umadal'), menu: tif('Tabdart'), main: tif('Tamasayt'), language: tif('Tutlayt'),
    nav: { courses: tif('Iselmaden'), dictionary: tif('Amawal'), conjugation: 'Conjugaison', grammar: 'Grammaire', tools: tif('Ifassen ur tarmin'), tutoring: tif('Tinfiyin'), translation: tif('Asuqqel'), about: tif('Ɣef nnaɣ') },
    signin: tif('Kcem'), start: tif('Bdu war asfru'), myspace: tif('Tallunt inu'), manage: tif('Sɣiwes'), record: 'Recording studio',
    f: { tagline: tif('Mmun tachelhit s yiselmaden imezwura, amawal s tifinaɣ d yifassen ur tarmin.'), learn: tif('Mmun'), openCourse: tif('Ldi aselmad'), courses: tif('Iselmaden'), alphabet: tif('Asekkil n tifinaɣ'), tools: tif('Ifassen ur tarmin'), dictionary: tif('Amawal n tmaziɣt'), keyboard: tif('Tamedyazt n tifinaɣ'), converter: tif('Seg inaṭin ɣer tifinaɣ'), services: tif('Tiwuriwin'), lessons: tif('Iselmaden s unternat'), translation: tif('Asuqqel'), about: tif('Ɣef nnaɣ'), aboutLink: tif('Ɣef nnaɣ'), contact: tif('Anermis'), terms: tif('Tiwtilin n useqdec'), refunds: tif('Tasertit n usuɣal'), privacy: tif('Tasertit n tbaḍnit'), fine: 'Azul Amazigh ' + tif('d yat n usenfar yagan.') },
  },
};
export const ui = lang => UI[lang] || UI.en;
