import type { Locale } from './core';

/**
 * Every fixed string in the interface.
 *
 * Content (concepts, stories) is translated separately in content/i18n — this
 * file is only the furniture: buttons, headings, labels.
 */
const EN = {
  brand: 'Trace',
  navCsharp: 'C#',
  navFresher: 'Fresher',
  navExperienced: 'Experienced',
  themeToLight: 'Light',
  themeToDark: 'Dark',

  homeEyebrow: 'Interview preparation',
  homeTitle: 'Understand it as a story. Then say it like an engineer.',
  homeLead:
    'Every concept here is a short animation you step through — a restaurant, a phone book, a kitchen with one knife. Once the picture lands, you get the exact words to use in the interview, and the real code underneath if you want it.',
  homeWhere: 'Where are you right now?',
  homeInDepth: 'In depth right now',
  homeCsharpTitle: 'C# — the whole ladder, beginner to expert',
  homeCsharpBody: 'What a variable actually holds, all the way to allocation-free parsing.',
  homeHow1: 'Pick fresher or experienced — that decides the order you meet things in.',
  homeHow2: 'Work down the path. Each concept is one animation, five to eight steps.',
  homeHow3: 'Read the "say this" lines at the end. That is the interview answer, in sentences.',
  conceptsReady: 'concepts ready',

  pathYours: 'Your {level} path',
  pathLead: 'Work down the list in order — each one builds on the way of thinking from the last.',
  pathReady: 'ready',
  pathSwitch: 'switch to the {other} path',
  pathAlsoPlanned: 'Also planned for this path',
  pathStartHere: 'start here',
  pathBackTo: 'Back to your path',
  pathExplainedAs: 'Explained as',

  trackBeginnerToExpert: 'beginner to expert',
  trackReadyOf: '{ready} of {total} ready',
  trackRungs: 'four rungs',
  statusReady: 'ready',
  statusPlanned: 'planned',

  crumbHome: 'home',
  crumbYourPath: 'your path',
  crumbOf: 'of',

  playerThinkOf: 'Think of it like',
  playerStep: 'Step',
  playerOf: 'of',
  playerBack: 'Back',
  playerNext: 'Next',
  playerPlay: 'Play',
  playerWatch: 'Watch it',
  playerPause: 'Pause',
  playerReplay: 'Watch again',
  playerNoVoice:
    'No voice for this language is installed on this device, so the scene plays with subtitles only.',
  playerInCode: 'In real code',
  playerShowCode: 'Show the code detail',
  playerHideCode: 'Hide the code detail',

  sayThisTitle: 'Say this in the interview',
  sayThisLead: 'The animation is how you understand it. These are the sentences you actually say.',
  questionsTitle: 'Questions this answers',
  technicalTitle: 'Show the technical version — real code, threads, step by step',
  technicalLead:
    'Same story, no analogy. This is the level of detail an interviewer digs into once your first answer lands.',
  noStoryTitle: 'No animation for this one yet',
  noStoryBody: 'This concept is on the map but its story has not been drawn yet.',
  notTranslated: 'English only for now',

  notFoundTitle: 'There is nothing at this address.',
  notFoundBody:
    'The concept you were looking for may not have been written yet — the catalogue lists what is planned alongside what is ready.',
  notFoundHome: 'Start over',
  notFoundLadder: 'The C# ladder',
} as const;

export type UIKey = keyof typeof EN;

const TA: Partial<Record<UIKey, string>> = {
  brand: 'Trace',
  navCsharp: 'C#',
  navFresher: 'புதியவர்',
  navExperienced: 'அனுபவம் உள்ளவர்',
  themeToLight: 'வெளிச்சம்',
  themeToDark: 'இருள்',

  homeEyebrow: 'நேர்காணல் தயாரிப்பு',
  homeTitle: 'முதலில் கதையாகப் புரிந்து கொள்ளுங்கள். பிறகு பொறியாளராகச் சொல்லுங்கள்.',
  homeLead:
    'இங்கே ஒவ்வொரு தலைப்பும் நீங்கள் படிப்படியாகப் பார்க்கும் ஒரு சிறு அனிமேஷன் — ஒரு உணவகம், ஒரு தொலைபேசிப் புத்தகம், ஒரே கத்தி உள்ள ஒரு சமையலறை. படம் மனதில் பதிந்ததும், நேர்காணலில் சொல்ல வேண்டிய சரியான வார்த்தைகள் கிடைக்கும்; வேண்டுமானால் அதற்குப் பின்னால் உள்ள உண்மையான குறியீடும் கிடைக்கும்.',
  homeWhere: 'நீங்கள் இப்போது எந்த நிலையில் இருக்கிறீர்கள்?',
  homeInDepth: 'இப்போது ஆழமாக',
  homeCsharpTitle: 'C# — அடிப்படையிலிருந்து நிபுணர் வரை முழு ஏணி',
  homeCsharpBody:
    'ஒரு மாறி உண்மையில் எதை வைத்திருக்கிறது என்பதிலிருந்து, ஒதுக்கீடே இல்லாத பாகுபடுத்தல் வரை.',
  homeHow1: 'புதியவரா அனுபவம் உள்ளவரா என்று தேர்ந்தெடுங்கள் — அதுவே தலைப்புகளின் வரிசையை முடிவு செய்கிறது.',
  homeHow2:
    'பட்டியலில் வரிசையாக இறங்குங்கள். ஒவ்வொரு தலைப்பும் ஒரு அனிமேஷன், ஐந்து முதல் எட்டு படிகள்.',
  homeHow3:
    'இறுதியில் உள்ள "இதைச் சொல்லுங்கள்" வரிகளைப் படியுங்கள். அதுதான் வாக்கியங்களாக உள்ள நேர்காணல் பதில்.',
  conceptsReady: 'தலைப்புகள் தயார்',

  pathYours: 'உங்கள் {level} பாதை',
  pathLead:
    'பட்டியலில் வரிசையாகச் செல்லுங்கள் — ஒவ்வொன்றும் முந்தையதன் சிந்தனை முறையின் மேல் கட்டப்படுகிறது.',
  pathReady: 'தயார்',
  pathSwitch: '{other} பாதைக்கு மாறவும்',
  pathAlsoPlanned: 'இந்தப் பாதைக்குத் திட்டமிடப்பட்டவை',
  pathStartHere: 'இங்கே தொடங்கு',
  pathBackTo: 'உங்கள் பாதைக்குத் திரும்பு',
  pathExplainedAs: 'இப்படி விளக்கப்படுகிறது:',

  trackBeginnerToExpert: 'அடிப்படையிலிருந்து நிபுணர் வரை',
  trackReadyOf: '{total} இல் {ready} தயார்',
  trackRungs: 'நான்கு படிநிலைகள்',
  statusReady: 'தயார்',
  statusPlanned: 'திட்டமிட்டது',

  crumbHome: 'முகப்பு',
  crumbYourPath: 'உங்கள் பாதை',
  crumbOf: '/',

  playerThinkOf: 'இதை இப்படி நினைத்துக் கொள்ளுங்கள்:',
  playerStep: 'படி',
  playerOf: '/',
  playerBack: 'பின்',
  playerNext: 'அடுத்து',
  playerPlay: 'இயக்கு',
  playerWatch: 'பார்க்கவும்',
  playerPause: 'நிறுத்து',
  playerReplay: 'மீண்டும் பார்',
  playerNoVoice:
    'இந்தச் சாதனத்தில் இந்த மொழிக்கான குரல் நிறுவப்படவில்லை, எனவே காட்சி வசனங்களுடன் மட்டும் இயங்கும்.',
  playerInCode: 'உண்மையான குறியீட்டில்',
  playerShowCode: 'குறியீட்டு விளக்கத்தைக் காட்டு',
  playerHideCode: 'குறியீட்டு விளக்கத்தை மறை',

  sayThisTitle: 'நேர்காணலில் இதைச் சொல்லுங்கள்',
  sayThisLead:
    'அனிமேஷன் புரிந்து கொள்வதற்கு. இவைதான் நீங்கள் உண்மையில் சொல்ல வேண்டிய வாக்கியங்கள்.',
  questionsTitle: 'இது பதிலளிக்கும் கேள்விகள்',
  technicalTitle: 'தொழில்நுட்ப விளக்கம் — உண்மையான குறியீடு, நூல்கள், படிப்படியாக',
  technicalLead:
    'அதே கதை, ஒப்புமை இல்லாமல். உங்கள் முதல் பதில் சரியாக இருந்தால் நேர்காணல் செய்பவர் இந்த ஆழத்திற்குத்தான் செல்வார்.',
  noStoryTitle: 'இதற்கு இன்னும் அனிமேஷன் இல்லை',
  noStoryBody: 'இந்தத் தலைப்பு பட்டியலில் உள்ளது, ஆனால் அதன் கதை இன்னும் வரையப்படவில்லை.',
  notTranslated: 'இப்போதைக்கு ஆங்கிலத்தில் மட்டும்',

  notFoundTitle: 'இந்த முகவரியில் எதுவும் இல்லை.',
  notFoundBody:
    'நீங்கள் தேடிய தலைப்பு இன்னும் எழுதப்படாமல் இருக்கலாம் — தயாராக உள்ளவற்றுடன் திட்டமிடப்பட்டவையும் பட்டியலில் உள்ளன.',
  notFoundHome: 'மீண்டும் தொடங்கு',
  notFoundLadder: 'C# ஏணி',
};

const DICT: Record<Locale, Partial<Record<UIKey, string>>> = { en: EN, ta: TA };

/** Look up a UI string, falling back to English, with {placeholder} filling. */
export function ui(locale: Locale, key: UIKey, vars?: Record<string, string | number>): string {
  const raw = DICT[locale][key] ?? EN[key];
  if (!vars) return raw;
  return Object.entries(vars).reduce(
    (out, [k, v]) => out.replaceAll(`{${k}}`, String(v)),
    raw as string,
  );
}
