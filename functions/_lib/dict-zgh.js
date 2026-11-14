// Interface text of the Amazigh (zgh) dictionary pages. The words are written in Latin (IRCAM transcription) and turned into
// Tifinagh by the same converter the site's alphabet tool uses; only the literal text is converted, never the dictionary data.
// DRAFT: every string here needs a native-speaker review before the Amazigh pages are switched on (ZGH_PUBLIC=1).
import { convert } from '../../src/lib/tifconvert.js';
// Schwa (the Latin "e") is not written in IRCAM Tifinagh, so it is dropped.
const tif = s => convert(s.replace(/e/gi, '')).out;
const z = (parts, ...vals) => parts.reduce((a, p, i) => a + tif(p) + (i < vals.length ? vals[i] : ''), '');
const list = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' ' + tif('d') + ' ' : '') + a[a.length - 1];

export const ZGH = {
  home: z`Asebter amezwaru`, dict: z`Amawal`, letter: L => z`Asekkil ${L}`, page: n => z`Asebter ${n}`,
  browseLetters: z`Snirem amawal s yisekkilen`, pages: z`Isebtar`, prev: '‹ ' + z`Amezwaru`, next: z`Aḍfar` + ' ›',
  pos: { noun: z`isem`, verb: z`amyag`, adj: z`asifeḍ`, adv: z`awgelhu`, prep: z`tasuddast`, pron: z`ammas`, num: z`amḍan`, other: '' },
  siteName: z`Amawal n tmaziɣt` + ' Azul Amazigh',
  wTitle: (e, parts) => `${e.latin} (${e.tif}) · ${parts} | ` + z`Amawal n tmaziɣt`,
  wDesc: e => {
    const m = [e.en && `«${e.en}» ${z`s tanglizit`}`, e.fr && `«${e.fr}» ${z`s tafransist`}`, e.es && `«${e.es}» ${z`s tasbnyulit`}`, e.ar && `«${e.ar}» ${z`s taɛrabt`}`].filter(Boolean);
    return `${z`Anamek n`} ${e.latin} (${e.tif})${m.length ? ': ' + list(m) : ''}. ` + z`Awalen yurmen d tira g umawal` + ' Azul Amazigh.';
  },
  std: z`Tamaziɣt tamagit`, origin: z`Aɣbalu`, forms: z`Talɣiwin d usuddem`, examples: z`Imedyaten`,
  noExample: z`Ar tura ur illi umedya.`, suggestExample: z`Rnu amedya`, sugAn: z`yat tfyirt n umedya`,
  originAsk: z`aɣbalu n wawal agi`, formsAsk: z`talɣiwin n wawal agi`, notYet: z`Ar tura ur d-rnin.`, suggest: w => z`Rnu ${w}`,
  near: z`Ɣer tama-s g umawal`, same: z`Yat n wanamek`, moreTheme: n => z`Awalen nniḍen: ${n}`, begin: p => z`Awalen yibddan s` + ` «${p}»`, browse: z`Snirem amawal`,
  allLetter: L => z`Akk awalen yibddan s ${L}`, allTheme: n => z`Akk awalen: ${n}`, search: z`Rzu g umawal`, phrases: '', learn: z`Mmun tachelhit`,
  spelling: z`Tira tftu ɣer tifinaɣ ircam.`, reportLink: z`Ssiweḍ yat tmsalt`, withWord: z`ɣef wawal agi.`, correction: z`yat tiwtilt`,
  lTitle: (L, page) => z`Awalen yibddan s ${L} g tmaziɣt` + (page > 1 ? ` (${page})` : '') + ' | ' + z`Amawal` + ' Azul Amazigh',
  lDesc: (L, total, page, pages) => `${total} ` + z`n wawalen yibddan s ${L}, s tifinaɣ d yisekkilen inaṭinen, d wanamek-nsen s tanglizit, tafransist, tasbnyulit d taɛrabt.` + (page > 1 ? ` ${page}/${pages}.` : ''),
  lH1: L => z`Awalen yibddan s ${L}`,
  lLead: (total, page, pages) => `${total} ` + z`n wawalen, s tseddast n isekkilen` + (pages > 1 ? ` · ${page}/${pages}` : '') + '. ' + z`Ssit ɣef yat n wawal i ad twaliḍ anamek-ines d wawalen yurmen.`,
  byTheme: z`Snirem s usentel`, byLetter: z`S usekkil`, otherThemes: z`Isentilen nniḍen`,
  tTitle: (n, total, page) => `${n} ` + z`g tmaziɣt:` + ` ${total} ` + z`n wawalen s tifinaɣ` + (page > 1 ? ` (${page})` : '') + ' | Azul Amazigh',
  tDesc: (th, total) => `${total} ` + z`n wawalen g usentel` + ` «${th.zgh || th.en}», ` + z`s tifinaɣ d yisekkilen inaṭinen, d wanamek-nsen.`,
  tH1: n => `${n}`,
  tLead: (total, page, pages) => `${total} ` + z`n wawalen g usentel agi` + (pages > 1 ? ` · ${page}/${pages}` : '') + '.',
  rLabel: z`Asuqqel`, rTitle: t => t, rDesc: t => t, rH1: t => t, rLead: t => t,
};

// Theme names (draft, to be checked by a native reviewer). Latin spelling, converted to Tifinagh. Themes not listed fall back to English.
const THEME_LATIN = {
  'medias-et-information': 'Imaln d tamuɣli', 'la-pedagogie': 'Asegmi d tamusni', 'politique': 'Tasertit', 'geographie': 'Tagaraft', 'droit': 'Izerfan',
  'medecine-corps-humain-maladies-sens': 'Tazzla d tmaziɣt', 'histoire': 'Amzruy', 'religion': 'Addin', 'philosophie': 'Tamsnaɣt', 'economie': 'Tadamsa',
  'musique-et-art': 'Imusiqa d tmuzzunt', 'agriculture-et-production-agricole': 'Tadamt d tfelaḥt', 'culture-et-litterature': 'Tamagit d tarrayt', 'la-maison-et-son-contenu': 'Tigmmi d tmuɣli',
  'commerce': 'Tghrit', 'informatique': 'Tilinfurmatikt', 'industrie-et-mines': 'Tasnaɛt d wanẓur', 'la-famille-et-les-proches': 'Tawacult d imawlan', 'le-temps-l-heure-la-duree': 'Asekkil n wass',
  'sport': 'Aɣẓaẓ', 'les-nombres': 'Imḍanen', 'les-nombres-ordinaux': 'Imḍanen n usmsi', 'les-animaux': 'Iɣsan', 'les-couleurs': 'Ilɣan', 'les-aliments-et-denrees': 'Ammas n tlaḥ',
  'metiers-et-professions': 'Tinaɛtin', 'cinema-et-theatre': 'Asinima d usari', 'sciences-et-mathematiques': 'Tusnakt d ugmuḍ', 'administration-et-services-administratifs': 'Tadbilt',
  'formules-de-politesse-et-salutations': 'Tinniwin d usuɣu', 'les-noms-amazighs': 'Ismawen imaziɣen', 'education-et-enseignement-pedagogie': 'Asegmi d usileg',
  'les-reptiles-les-oiseaux-et-les-insectes': 'Iɣsan n tmurt', 'defauts-qualites-negatives': 'Tuyuyt n tmaziɣt', 'qualites-et-caractere-de-l-etre-humain': 'Tamagit n wemdan', 'la-grammaire-terminologie': 'Tanawt n tutlayt',
};
export const zghThemeName = key => (THEME_LATIN[key] ? tif(THEME_LATIN[key]) : '');
