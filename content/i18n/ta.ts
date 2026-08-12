/**
 * Tamil for the catalogue: track names, ladder rungs, and every concept.
 *
 * Kept as an overlay rather than folded into the curriculum so English stays
 * the single source of structure — anything missing here simply falls back,
 * and a concept can be added without waiting for its translation.
 *
 * Technical terms (thread, heap, LINQ, GC, Span) are deliberately left in
 * English, which is how Tamil-speaking developers actually say them.
 */

export interface ConceptText {
  title?: string;
  hook?: string;
  prompts?: string[];
}

export const TA_TRACKS: Record<string, { name?: string; blurb?: string }> = {
  csharp: {
    name: 'C# / .NET',
    blurb:
      'முழு ஏணி: ஒரு மாறி உண்மையில் எதை வைத்திருக்கிறது என்பதிலிருந்து, சுமையின் கீழ் ஒதுக்கீடே இல்லாத குறியீடு வரை.',
  },
  angular: {
    name: 'Angular',
    blurb: 'Change detection-ஐ ஒரு மர்மமாக அல்லாமல், கணிக்கக்கூடிய ஒரு இயங்குமுறையாகப் பாருங்கள்.',
  },
  react: {
    name: 'React',
    blurb: 'Render, commit, effects — மற்றும் பழைய நிலையைப் பிடித்து வைக்கும் closure-கள்.',
  },
  sql: {
    name: 'SQL',
    blurb: 'தொகுப்பு சார்ந்த சிந்தனை, index அணுகல் வழிகள், isolation நிலைகள் உண்மையில் அனுமதிப்பவை.',
  },
  python: {
    name: 'Python',
    blurb: 'GIL, event loop, மற்றும் நேர்காணல்களில் ஆச்சரியப்படுத்தும் object model.',
  },
  agentic: {
    name: 'Agentic AI & MCP',
    blurb: 'Loop, protocol, context budget — நேர்காணல்கள் இப்போது உண்மையிலேயே கேட்கும் பகுதிகள்.',
  },
};

export const TA_LEVELS: Record<string, { label?: string; blurb?: string }> = {
  beginner: {
    label: 'அடிப்படை',
    blurb: 'உங்கள் தரவை மொழி உண்மையில் என்ன செய்கிறது. முன் அறிவு எதுவும் தேவையில்லை.',
  },
  working: {
    label: 'நடுநிலை',
    blurb: 'கிட்டத்தட்ட ஒவ்வொரு நேர்காணலிலும், ஒவ்வொரு நிறுவனத்திலும் வரும் கேள்விகள்.',
  },
  senior: {
    label: 'மேம்பட்ட',
    blurb: '"வேலை செய்கிறது" என்பது பதிலாக இல்லாத இடம்: memory, lifetime, concurrency.',
  },
  architect: {
    label: 'நிபுணர்',
    blurb: 'கடைசிக் கட்டம் — ஒதுக்கீடு, cache line, உண்மையான சுமையின் கீழ் throughput.',
  },
};

export const TA_AUDIENCE: Record<string, { name?: string; blurb?: string }> = {
  fresher: {
    name: 'புதியவர்',
    blurb: 'தொடங்குபவர், அல்லது முதல் இரண்டு ஆண்டுகள். அடிப்படையிலிருந்து, எதையும் அனுமானிக்காமல்.',
  },
  experienced: {
    name: 'அனுபவம் உள்ளவர்',
    blurb:
      'அடிப்படைகளைத் தவிர்த்து, senior பதிலுக்கும் mid-level பதிலுக்கும் உள்ள வேறுபாட்டை உருவாக்கும் கேள்விகளுக்கு நேராக.',
  },
};

export const TA_CONCEPTS: Record<string, ConceptText> = {
  // ---------- C# · அடிப்படை ----------
  'csharp/basics/value-vs-reference': {
    title: 'ஒரு மாறி உண்மையில் எதை வைத்திருக்கிறது',
    hook: 'சில மாறிகள் பொருளையே வைத்திருக்கும். சில அதன் முகவரியை வைத்திருக்கும். புதியவர்களின் கிட்டத்தட்ட எல்லாப் பிழைகளும் இந்த இரண்டைக் குழப்புவதால் வருகின்றன.',
    prompts: [
      'Value type-க்கும் reference type-க்கும் என்ன வித்தியாசம்?',
      'Stack-இல் என்ன செல்கிறது, heap-இல் என்ன செல்கிறது?',
      'ஒரு object-ஐ method-க்கு அனுப்பி மாற்றினால், அழைத்தவருக்கு அந்த மாற்றம் தெரியுமா?',
      '`ref` உண்மையில் என்ன செய்கிறது?',
    ],
  },
  'csharp/basics/strings-immutable': {
    title: 'String ஏன் மாற்ற முடியாதது, loop-இல் += ஏன் வலிக்கிறது',
    hook: 'நீங்கள் ஒரு string-ஐ மாற்றுவதே இல்லை. இன்னொன்றை உருவாக்கி, பழையதைக் கைவிடுகிறீர்கள் — அந்த loop-இல் ஆயிரம் முறை.',
    prompts: [
      'C#-இல் string-கள் mutable-ஆ?',
      'String concatenation-க்குப் பதிலாக ஏன் StringBuilder?',
      'String interning என்றால் என்ன?',
    ],
  },
  'csharp/basics/boxing': {
    title: 'Boxing: நீங்கள் கேட்காத ஒதுக்கீடு',
    hook: 'ஒரு int என்பது ஒரு மதிப்பு. object எதிர்பார்க்கும் இடத்தில் வைத்தால், runtime அதை அமைதியாக heap-இல் சுற்றி வைக்கும்.',
    prompts: [
      'Boxing மற்றும் unboxing என்றால் என்ன?',
      'Boxing ஏன் ஒரு செயல்திறன் பிரச்சினை?',
      'Generics எப்படி boxing-ஐத் தவிர்க்கிறது?',
    ],
  },
  'csharp/basics/null': {
    title: 'Null என்பது பூஜ்ஜியமும் அல்ல, காலியும் அல்ல',
    hook: 'அது முகவரியே இல்லாத நிலை. NullReferenceException என்பது எங்கும் சுட்டிக்காட்டாத ஒரு பலகையை runtime பின்தொடர்வதுதான்.',
    prompts: [
      'NullReferenceException எதனால் வருகிறது?',
      'null, empty, default — இவற்றுக்கு என்ன வித்தியாசம்?',
      'Nullable reference types உண்மையில் எதை மாற்றுகின்றன?',
    ],
  },
  'csharp/basics/equality': {
    title: '== உம் Equals உம் ஒரே கேள்வி அல்ல',
    hook: 'ஒன்று "இது அதே object-ஆ?" எனக் கேட்கிறது, மற்றொன்று "இவை ஒரே பொருளைக் குறிக்கின்றனவா?" எனக் கேட்கிறது — string-களுக்கு ஒன்று உங்களை ஏமாற்றுகிறது.',
    prompts: [
      '== க்கும் .Equals()-க்கும் என்ன வித்தியாசம்?',
      'Equals-ஐ override செய்தால் ஏன் GetHashCode-ஐயும் override செய்ய வேண்டும்?',
      'record, struct, class — இவற்றுக்கு equality எப்படி வேறுபடுகிறது?',
    ],
  },
  'csharp/basics/arrays-vs-list': {
    title: 'List<T> எப்படி வளர்கிறது, அதன் விலை என்ன',
    hook: 'இது கோட் அணிந்த ஒரு array. நிரம்பியதும் பெரிய ஒன்றை ஒதுக்கி, எல்லாவற்றையும் நகலெடுக்கிறது.',
  },
  'csharp/basics/static-vs-instance': {
    title: 'Static: ஒரே நகல், அனைவருக்கும், எப்போதும்',
    hook: 'Console app-இல் வசதி; web app-இல் ஒரு data race மற்றும் ஒரு memory leak.',
  },

  // ---------- C# · நடுநிலை ----------
  'csharp/oop/interface-vs-abstract': {
    title: 'Interface-ஆ abstract class-ஆ?',
    hook: 'ஒரு வேலை விவரணைக்கும் பாதி கட்டப்பட்ட இயந்திரத்துக்கும் உள்ள வேறுபாடு. பதில் தொடரியல் பற்றியது அல்ல, நீங்கள் என்ன உறுதியளிக்கிறீர்கள் என்பது பற்றியது.',
    prompts: [
      'Interface-க்குப் பதிலாக abstract class-ஐ எப்போது பயன்படுத்துவீர்கள்?',
      'இப்போது interface-இல் implementation இருக்க முடியுமா?',
      'ஒரு class ஏன் பல interface-களை implement செய்யலாம், ஆனால் ஒரே base class-ஐ மட்டுமே inherit செய்ய முடியும்?',
    ],
  },
  'csharp/oop/virtual-override-new': {
    title: 'virtual, override, மற்றும் உங்களை ஏமாற்றும் `new`',
    hook: 'ஒரு method-ஐ மாற்ற இரண்டு வழிகள். ஒன்று உண்மையில் மாற்றுகிறது; மற்றொன்று மறைக்கிறது — எது இயங்கும் என்பது நீங்கள் object-ஐ எப்படிப் பிடித்திருக்கிறீர்கள் என்பதைப் பொறுத்தது.',
    prompts: [
      'Method-ஐ override செய்வதற்கும் மறைப்பதற்கும் என்ன வித்தியாசம்?',
      'ஒரு method-இல் `new` keyword என்ன செய்கிறது?',
      'Virtual method table என்றால் என்ன?',
    ],
  },
  'csharp/linq/deferred-execution': {
    title: 'LINQ query என்பது ஒரு சமையல் குறிப்பு, உணவு அல்ல',
    hook: 'இன்னும் எதுவும் இயங்கவில்லை. நீங்கள் பார்க்கும்போது இயங்குகிறது — மீண்டும் பார்க்கும் ஒவ்வொரு முறையும் மீண்டும் இயங்குகிறது.',
    prompts: [
      'LINQ-இல் deferred execution என்றால் என்ன?',
      'IEnumerable-க்கும் IQueryable-க்கும் என்ன வித்தியாசம்?',
      'ஒரு query-ஐ இரண்டு முறை enumerate செய்தால் ஏன் database-ஐ இரண்டு முறை அணுகுகிறது?',
      '.ToList()-ஐ எப்போது அழைக்க வேண்டும்?',
    ],
  },
  'csharp/async-await/state-machine': {
    title: 'await உங்கள் thread-களுக்கு உண்மையில் என்ன செய்கிறது',
    hook: 'பதில் "அது காத்திருக்கிறது" அல்ல. thread வெளியேறுவதையும், வேலை வேறொரு thread-இல் திரும்புவதையும் பாருங்கள்.',
    prompts: [
      'async/await உள்ளுக்குள் உண்மையில் என்ன செய்கிறது?',
      'ASP.NET Core-இல் .Result-ஐ block செய்வது ஏன் ஆபத்தானது?',
      'ஒரு தனி request-ஐ async வேகமாக்குகிறதா?',
      'ConfigureAwait(false) ஏன் முக்கியம், எப்போது முக்கியமில்லை?',
    ],
  },
  'csharp/di/lifetimes': {
    title: 'Captive dependency: scoped எப்போது singleton ஆகிறது',
    hook: 'Singleton-இல் inject செய்யப்பட்ட DbContext ஒவ்வொரு request-ஐயும் தாண்டி வாழ்கிறது — பிறகு ஒரு பயனருக்கு மற்றொரு பயனரின் தரவைக் கொடுக்கத் தொடங்குகிறது.',
    prompts: [
      'மூன்று DI lifetime-கள் என்ன, எதை எப்போது பயன்படுத்துவீர்கள்?',
      'Captive dependency என்றால் என்ன?',
      'Singleton-இல் DbContext-ஐ inject செய்தால் ஏன் உடைகிறது?',
    ],
  },
  'csharp/exceptions/throw-vs-throw-ex': {
    title: '`throw ex` குற்றக் காட்சியை அழிக்கிறது',
    hook: 'ஒரே ஒரு எழுத்து வித்தியாசம், உங்கள் stack trace இப்போது பிழையிலிருந்து அல்ல, catch block-இலிருந்து தொடங்குகிறது.',
  },
  'csharp/delegates/events': {
    title: 'Delegate-களும் event-களும்: சந்தாதாரர் பட்டியலுடன் ஒரு அழைப்பு மணி',
    hook: 'மறந்துபோன ஒரு -= ஏன் முழு object-களையும் நீண்ட காலம் உயிருடன் வைத்திருக்கிறது என்பதற்கான காரணமும் இதுவே.',
  },
  'csharp/collections/dictionary-hashing': {
    title: 'Dictionary எப்படி எதையும் உடனடியாகக் கண்டுபிடிக்கிறது',
    hook: 'Bucket-கள், hash code-கள், மற்றும் ஒரு key-ஐ சேர்த்த பிறகு மாற்றினால் என்ன நடக்கிறது.',
  },
  'csharp/records/value-equality': {
    title: 'Record: மதிப்பால் சமம், `with` மூலம் நகல்',
    hook: 'இரண்டு வெவ்வேறு object-கள் சமமாக இருக்கக்கூடிய ஒரு class — ஒன்றை மாற்றுவது என்றால் புதிதாக ஒன்றை உருவாக்குவது.',
  },
  'csharp/generics/constraints': {
    title: 'Generics என்பது template அல்ல — ஒரே implementation, பல வகைகள்',
    hook: 'List<int>-உம் List<string>-உம் ஏன் வெவ்வேறு விதமாக code-ஐப் பகிர்கின்றன, ஒரு constraint உண்மையில் என்ன தருகிறது.',
  },
  'csharp/aspnet/request-pipeline': {
    title: 'Middleware என்பது நீங்கள் பின்னோக்கிக் கட்டும் ஒரு linked list',
    hook: 'வரிசை நடத்தையை மாற்றுகிறது: routing-க்குப் பின் auth, வெளியே exception. ஒரு request அதனூடே மடிந்து திரும்புவதைப் பாருங்கள்.',
  },
  'csharp/ef-core/change-tracking': {
    title: 'Change tracking, மற்றும் நீங்கள் எழுதாத N+1',
    hook: 'Loop-க்குள் ஒரு lazy-loaded navigation property 400 round trip ஆகிறது.',
  },

  // ---------- C# · மேம்பட்ட ----------
  'csharp/gc/generations': {
    title: 'Garbage collector ஒரு மூன்று-இழுப்பறை அலுவலகத்தை நடத்துகிறது',
    hook: 'ஒதுக்குவது கிட்டத்தட்ட இலவசம். உயிர் பிழைப்பதுதான் விலை — ஒரு gen 2 collection உலகையே நிறுத்துகிறது.',
    prompts: [
      '.NET garbage collection எப்படி வேலை செய்கிறது?',
      'Generation-கள் என்றால் என்ன, அவை ஏன் இருக்கின்றன?',
      'Large object heap என்றால் என்ன, அது ஏன் சிறப்பானது?',
      'Workstation GC-க்கும் server GC-க்கும் என்ன வித்தியாசம்?',
    ],
  },
  'csharp/disposable/using': {
    title: 'IDisposable: GC-ஆல் சுத்தம் செய்ய முடியாதவை',
    hook: 'Collector-க்கு memory தெரியும். உங்கள் file handle, socket, database connection பற்றி அதற்கு எதுவும் தெரியாது.',
    prompts: [
      'Garbage collector இருக்கும்போது IDisposable எதற்கு?',
      'ஒரு `using` statement எதற்கு compile ஆகிறது?',
      'Finalizer எப்போது தேவை, அது ஏன் கடைசி வழி?',
    ],
  },
  'csharp/threading/locks-and-races': {
    title: 'உங்கள் கணினியில் மீண்டும் நிகழ்த்த முடியாத race',
    hook: 'இரண்டு thread, ஒரு check-then-act, மற்றும் சுமையின் கீழ் மட்டும் தோன்றும் ஒரு interleaving.',
    prompts: [
      'Race condition என்றால் என்ன?',
      'lock உண்மையில் என்ன செய்கிறது?',
      'lock-க்குப் பதிலாக Interlocked-ஐ எப்போது பயன்படுத்துவீர்கள்?',
      'Deadlock என்றால் என்ன, அதை எப்படித் தவிர்ப்பீர்கள்?',
    ],
  },
  'csharp/async/configureawait': {
    title: 'ConfigureAwait, அது தவிர்க்கும் deadlock',
    hook: 'Library code ஏன் false சொல்கிறது, ASP.NET Core ஏன் இனி கவலைப்படுவதில்லை, UI code ஏன் இன்னும் கவலைப்படுகிறது.',
  },
  'csharp/async/task-vs-valuetask': {
    title: 'Task, ValueTask, ஒவ்வொரு அழைப்பிற்கும் ஒரு ஒதுக்கீடு',
    hook: 'பதில் பெரும்பாலும் ஏற்கனவே cache-இல் இருக்கும்போது, அதைச் சொல்ல ஒரு Task-ஐ ஒதுக்குவதே முழு விலை.',
  },
  'csharp/async/cancellation': {
    title: 'CancellationToken: யாரும் உங்களை ரத்து செய்வதில்லை, நீங்களே செய்கிறீர்கள்',
    hook: 'Token ஒரு சமிக்ஞை, ஒரு நிறுத்தும் சுவிட்ச் அல்ல. நீங்கள் அதைப் பார்க்கவில்லை என்றால் எதுவும் நிற்காது.',
  },
  'csharp/linq/expression-trees': {
    title: 'IQueryable உங்கள் lambda-வை SQL ஆக எப்படி மாற்றுகிறது',
    hook: 'நீங்கள் எந்த interface-க்குக் கொடுத்தீர்கள் என்பதைப் பொறுத்து அதே lambda code-ஆகவோ data-ஆகவோ இருக்கிறது.',
  },
  'csharp/generics/variance': {
    title: 'in, out, மற்றும் List<Dog> ஏன் List<Animal> அல்ல',
    hook: 'அனுமதித்தால் என்ன உடையும் என்பதைப் பார்க்கும் வரை தன்னிச்சையாகத் தோன்றும் ஒரு விதி.',
  },

  // ---------- C# · நிபுணர் ----------
  'csharp/memory/span': {
    title: 'Span<T>: memory மீதான ஒரு சாளரம், அதன் நகல் அல்ல',
    hook: 'Substring ஒதுக்குகிறது. Slice செய்வது ஒதுக்குவதில்லை. நவீன .NET heap-ஐத் தொடாமல் இப்படித்தான் பாகுபடுத்துகிறது.',
    prompts: [
      'Span<T> எந்தப் பிரச்சினையைத் தீர்க்கிறது?',
      'ஒரு Span-ஐ ஏன் field-இல் சேமிக்கவோ await-ஐத் தாண்டிப் பயன்படுத்தவோ முடியாது?',
      'எப்போது Memory<T>-ஐ நாட வேண்டும்?',
    ],
  },
  'csharp/memory/false-sharing': {
    title: 'False sharing: ஒரே cache line-க்காகச் சண்டையிடும் இரண்டு thread',
    hook: 'இரண்டு counter, பகிரப்பட்ட மாறி இல்லை, lock இல்லை — இருந்தும் CPU அவற்றை வரிசைப்படுத்துகிறது.',
  },
  'csharp/concurrency/channels': {
    title: 'Channel-களும் backpressure-உம்',
    hook: 'எல்லையற்ற queue என்பது நல்ல நடத்தையுள்ள ஒரு memory leak. எல்லைக்குட்பட்ட ஒன்று திருப்பித் தள்ளுவதைப் பாருங்கள்.',
  },
  'csharp/perf/struct-copies': {
    title: 'எங்கும் தன்னை நகலெடுக்கும் struct',
    hook: 'readonly, in, மற்றும் நீங்கள் அவற்றை மறக்கும்போது compiler சேர்க்கும் defensive copy-கள்.',
  },

  // ---------- மற்ற track-கள் ----------
  'angular/change-detection/zone': {
    title: 'Zone.js browser-ஐ patch செய்கிறது, பிறகு எல்லாவற்றையும் சரிபார்க்கிறது',
    hook: 'மூன்றாம் தரப்பு library-இல் உள்ள ஒரு setTimeout உங்கள் முழு மரத்தையும் மீண்டும் render செய்கிறது.',
  },
  'angular/change-detection/onpush': {
    title: 'OnPush: ஒரு component-ஐ dirty ஆக்கும் நான்கு விஷயங்கள்',
    hook: '"தரவு மாறும்போது" அல்ல — reference மாற்றம், event, async pipe, அல்லது வெளிப்படையான markForCheck. வேறு எதுவும் இல்லை.',
  },
  'angular/signals/graph': {
    title: 'Signal-கள்: push அல்ல, pull செய்யப்படும் ஒரு dependency graph',
    hook: 'Computed மதிப்புகள் சோம்பேறியானவை, glitch இல்லாதவை. மீண்டும் கணக்கிடாமல் graph செல்லாததாவதைப் பாருங்கள்.',
  },
  'angular/rxjs/switchmap-vs-mergemap': {
    title: 'switchMap vs mergeMap vs concatMap, marble-களாக',
    hook: 'Typeahead பிழை என்பது தவறானதைத் தேர்ந்தெடுப்பதுதான். வரிசை மாறி வரும் பதில்கள் மேலெழுதுவதைப் பாருங்கள்.',
  },
  'react/rendering/commit-phase': {
    title: 'Render என்பது DOM update அல்ல',
    hook: 'Render, reconcile, commit, பிறகு effects. "React மெதுவானது" என்ற பெரும்பாலான பதில்கள் முதலாவதையும் மூன்றாவதையும் குழப்புகின்றன.',
  },
  'react/hooks/closures-over-state': {
    title: 'உங்கள் interval ஏன் எப்போதும் அதே எண்ணைப் பதிவு செய்கிறது',
    hook: 'ஒவ்வொரு render-உம் அந்த render-இன் state மீது ஒரு புதிய closure உருவாக்குகிறது.',
  },
  'react/reconciliation/keys': {
    title: 'Key-கள், மற்றும் தவறான மதிப்பை வைத்திருக்கும் input',
    hook: 'Index key-கள் தவறான fiber-ஐ மீண்டும் பயன்படுத்துகின்றன. பட்டியல் மறுவரிசைப்படுத்தும்போது state பின்தங்குவதைப் பாருங்கள்.',
  },
  'react/server-components/boundary': {
    title: 'Server/client எல்லை என்பது ஒரு serialization எல்லை',
    hook: '"use client" என்பது "browser-இல் மட்டும் இயங்கும்" அல்ல — payload HTML-ஆக இருப்பதை நிறுத்தி props ஆகத் தொடங்கும் இடம்.',
  },
  'sql/execution/logical-order': {
    title: 'SQL முதலில் FROM-ஐ இயக்குகிறது, SELECT கிட்டத்தட்ட கடைசியாக',
    hook: 'WHERE-இல் SELECT alias-ஐ ஏன் பயன்படுத்த முடியாது, ஆனால் ORDER BY-இல் முடியும். வரிசை உருவாகுவதைப் பாருங்கள்.',
  },
  'sql/indexes/seek-vs-scan': {
    title: 'Seek, scan, மற்றும் உங்கள் index-ஐக் கொன்ற function',
    hook: 'WHERE YEAR(created) = 2024 scan செய்கிறது. அதே predicate ஒரு range ஆக இருந்தால் seek செய்கிறது.',
  },
  'sql/joins/row-multiplication': {
    title: 'உங்கள் JOIN வரிசைகளைப் பெருக்கியது, பிறகு SUM பொய் சொன்னது',
    hook: 'One-to-many join-கள் aggregate-களை ஊதிப் பெருக்குகின்றன. முன்னும் பின்னும் உள்ள வரிசைத் தொகுப்பைப் பாருங்கள்.',
  },
  'sql/isolation/read-phenomena': {
    title: 'Dirty, non-repeatable, phantom — இரண்டு session-களாக',
    hook: 'Isolation நிலைகள் என்பது எல்லோரும் மனப்பாடம் செய்யும், யாரும் கற்பனை செய்யாத ஒரு அட்டவணை.',
  },
  'python/gil/threads-vs-processes': {
    title: 'நான்கு thread, ஒரே interpreter lock',
    hook: 'CPU சார்ந்த threading எதுவும் தராது; I/O சார்ந்த threading எல்லாவற்றையும் தரும்.',
  },
  'python/asyncio/event-loop': {
    title: 'ஒரு thread, ஒரு ready queue, ஒத்துழைப்பு அடிப்படையிலான yield',
    hook: 'ஒரு coroutine-இல் ஒரே ஒரு blocking அழைப்பு மற்ற எல்லா task-களையும் நிறுத்துகிறது.',
  },
  'python/generators/lazy-pipelines': {
    title: 'Generator-கள்: இடைநிறுத்தும் function-கள்',
    hook: 'next() அழைப்புகளுக்கு இடையில் frame உயிருடன் வைக்கப்படுகிறது.',
  },
  'python/mutability/default-args': {
    title: 'def நேரத்தில் ஒரே ஒரு முறை மதிப்பிடப்படும் default argument',
    hook: 'பகிரப்பட்ட mutable default-கள், அவற்றுக்குப் பின்னால் உள்ள reference semantics.',
  },
  'agentic/loop/tool-calling': {
    title: 'ஒரு agent என்பது நிறுத்தும் நிபந்தனையுடன் கூடிய while loop',
    hook: 'Model, tool அழைப்பு, முடிவு, மீண்டும் model. Message பட்டியல் வளர்வதையும், loop நிற்க முடிவெடுப்பதையும் பாருங்கள்.',
  },
  'agentic/mcp/transport-handshake': {
    title: 'MCP: initialize, list tools, call, notify',
    hook: 'stdio அல்லது HTTP வழியாக client-உம் server-உம். Handshake-ஐயும் ஒரு tool அழைப்பையும் படிப்படியாகப் பாருங்கள்.',
  },
  'agentic/rag/retrieval-pipeline': {
    title: 'Chunk, embed, retrieve, rerank — recall எங்கே இறக்கிறது',
    hook: 'பெரும்பாலான RAG தோல்விகள் retrieval தோல்விகள்தான்.',
  },
  'agentic/context/window-budget': {
    title: 'Context window ஒரு பட்ஜெட், அது கூட்டுத்தொகையாக வளர்கிறது',
    hook: 'ஒவ்வொரு turn-உம் வரலாற்றை மீண்டும் அனுப்புகிறது. Token, செலவு, தாமதம் வளர்வதைப் பாருங்கள்.',
  },
};
