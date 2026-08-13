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
  navPractice: 'Practice',
  navAdd: 'Add subject',
  homePracticeTitle: 'Practice the questions out loud',
  homePracticeBody: 'Question first, answer hidden. Say it, then check yourself — that is the part the interview actually tests.',
  homeAddTitle: 'Add any subject',
  homeAddBody: 'Type Angular, React, Node, System Design — anything — and get the whole syllabus with a lesson per topic.',
  themeToLight: 'Light',
  themeToDark: 'Dark',

  homeEyebrow: 'Interview preparation',
  homeTitle: 'Every topic in simple steps. Then the words to say in the interview.',
  homeLead:
    'Open a topic and read it straight down: numbered steps in plain language, a short piece of real C# where it helps, then the points to remember and the answers to give. Nothing to press. An animation is there underneath if you want a second way of seeing it.',
  homeWhere: 'Where are you right now?',
  homeInDepth: 'In depth right now',
  homeCsharpTitle: 'C# — the whole ladder, beginner to expert',
  homeCsharpBody: 'What a variable actually holds, all the way to allocation-free parsing.',
  homeHow1: 'Pick fresher or experienced — that decides the order you meet things in.',
  homeHow2: 'Open a topic and read it top to bottom — five to eight short numbered steps.',
  homeHow3: 'Finish with "Remember these" and the interview questions. That is what you say out loud.',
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

  lessonInOneLine: 'In one line',
  lessonStepsTitle: 'Learn it in {count} simple steps',
  lessonRemember: 'Remember these',
  lessonRememberLead: 'Short enough to hold in your head walking into the room.',
  lessonQaTitle: 'Interview questions',
  lessonWatch: 'Optional: watch this as an animation',
  lessonWatchLead: 'The same steps as a scene you can play, with the characters speaking.',
  lessonNotWritten: 'This topic is on the list but has not been written yet.',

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
  navPractice: 'பயிற்சி',
  navAdd: 'தலைப்பு சேர்',
  homePracticeTitle: 'கேள்விகளுக்கு வாய்விட்டுப் பதிலளியுங்கள்',
  homePracticeBody: 'முதலில் கேள்வி, பதில் மறைவாக. சொல்லிவிட்டு, பிறகு சரிபாருங்கள் — நேர்காணல் உண்மையில் சோதிப்பது அதைத்தான்.',
  homeAddTitle: 'எந்தத் தலைப்பையும் சேருங்கள்',
  homeAddBody: 'Angular, React, Node, System Design — எதை வேண்டுமானாலும் தட்டச்சு செய்யுங்கள், ஒவ்வொரு தலைப்புக்கும் பாடத்துடன் முழு பாடத்திட்டம் கிடைக்கும்.',
  themeToLight: 'வெளிச்சம்',
  themeToDark: 'இருள்',

  homeEyebrow: 'நேர்காணல் தயாரிப்பு',
  homeTitle: 'ஒவ்வொரு தலைப்பும் எளிய படிகளில். பிறகு நேர்காணலில் சொல்ல வேண்டிய வார்த்தைகள்.',
  homeLead:
    'ஒரு தலைப்பைத் திறந்து நேராகப் படியுங்கள்: எளிய மொழியில் எண்ணிடப்பட்ட படிகள், தேவையான இடத்தில் ஒரு சிறு C# குறியீடு, பிறகு நினைவில் வைக்க வேண்டியவை மற்றும் சொல்ல வேண்டிய பதில்கள். எதையும் அழுத்த வேண்டியதில்லை. வேறு விதமாகப் பார்க்க விரும்பினால் கீழே ஒரு அனிமேஷன் உள்ளது.',
  homeWhere: 'நீங்கள் இப்போது எந்த நிலையில் இருக்கிறீர்கள்?',
  homeInDepth: 'இப்போது ஆழமாக',
  homeCsharpTitle: 'C# — அடிப்படையிலிருந்து நிபுணர் வரை முழு ஏணி',
  homeCsharpBody:
    'ஒரு மாறி உண்மையில் எதை வைத்திருக்கிறது என்பதிலிருந்து, ஒதுக்கீடே இல்லாத பாகுபடுத்தல் வரை.',
  homeHow1: 'புதியவரா அனுபவம் உள்ளவரா என்று தேர்ந்தெடுங்கள் — அதுவே தலைப்புகளின் வரிசையை முடிவு செய்கிறது.',
  homeHow2:
    'ஒரு தலைப்பைத் திறந்து மேலிருந்து கீழ் வரை படியுங்கள் — ஐந்து முதல் எட்டு சுருக்கமான படிகள்.',
  homeHow3:
    '"இவற்றை நினைவில் வையுங்கள்" மற்றும் நேர்காணல் கேள்விகளுடன் முடியுங்கள். அதுதான் நீங்கள் சொல்ல வேண்டியது.',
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

  lessonInOneLine: 'ஒரே வரியில்',
  lessonStepsTitle: '{count} எளிய படிகளில் கற்றுக்கொள்ளுங்கள்',
  lessonRemember: 'இவற்றை நினைவில் வையுங்கள்',
  lessonRememberLead: 'அறைக்குள் நுழையும்போது மனதில் வைத்திருக்கும் அளவு சுருக்கமானவை.',
  lessonQaTitle: 'நேர்காணல் கேள்விகள்',
  lessonWatch: 'விருப்பம்: இதை அனிமேஷனாகப் பாருங்கள்',
  lessonWatchLead: 'அதே படிகள், கதாபாத்திரங்கள் பேசும் ஒரு காட்சியாக.',
  lessonNotWritten: 'இந்தத் தலைப்பு பட்டியலில் உள்ளது, ஆனால் இன்னும் எழுதப்படவில்லை.',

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
