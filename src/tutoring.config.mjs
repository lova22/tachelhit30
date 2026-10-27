// Tutoring settings. Nothing here is a secret: it is all shown on the public page.
// CAL_URL: the public booking page of your Cal.com account, e.g. 'https://cal.com/your-name/30min'.
// While CAL_URL is empty the page is a waiting list. Once it is set, the page shows a "Book a lesson" button instead.
export const CAL_URL = 'https://cal.com/elaouad';
// Lesson options shown on the page; href is the Cal.com page of that event type. Leave price as '' to show "see the booking page".
export const LESSON_TYPES = [
  { name: 'Short meeting', minutes: 15, price: '', href: 'https://cal.com/elaouad/15min' },
  { name: 'Lesson', minutes: 30, price: '', href: 'https://cal.com/elaouad/30min' },
];
export const GOALS = [
  ['travel', 'Travel in Morocco'],
  ['family', 'Talk with family or friends'],
  ['school', 'School, university or research'],
  ['tifinagh', 'Read and write Tifinagh'],
  ['other', 'Something else'],
];
export const LEVELS = [['none', 'Complete beginner'], ['some', 'I know a few phrases'], ['mid', 'I can hold a short conversation'], ['adv', 'Advanced']];
