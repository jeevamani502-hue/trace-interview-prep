import { Fragment } from 'react';

/**
 * A very small C# highlighter.
 *
 * Deliberately not a syntax-highlighting library: a snippet here is five to ten
 * lines of illustration, and colouring comments, strings, keywords and numbers
 * is all the readability it needs. No dependency, no runtime cost.
 */

const KEYWORDS =
  /\b(abstract|as|async|await|base|bool|break|byte|case|catch|char|checked|class|const|continue|decimal|default|delegate|do|double|else|enum|event|explicit|extern|false|finally|fixed|float|for|foreach|get|global|goto|if|implicit|in|init|int|interface|internal|is|lock|long|namespace|new|null|object|operator|out|override|params|private|protected|public|readonly|record|ref|return|sbyte|sealed|set|short|sizeof|stackalloc|static|string|struct|switch|this|throw|true|try|typeof|uint|ulong|unsafe|ushort|using|var|virtual|void|volatile|when|where|while|yield)\b/;

type Piece = { text: string; kind: 'plain' | 'comment' | 'string' | 'keyword' | 'number' };

function tokenizeLine(line: string): Piece[] {
  // A comment swallows the rest of the line, so deal with it first.
  const comment = line.indexOf('//');
  if (comment !== -1) {
    return [...tokenizeLine(line.slice(0, comment)), { text: line.slice(comment), kind: 'comment' }];
  }

  const out: Piece[] = [];
  // Strings next: their contents must not be tokenized as anything else.
  const parts = line.split(/("(?:[^"\\]|\\.)*")/);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('"')) {
      out.push({ text: part, kind: 'string' });
      continue;
    }
    for (const word of part.split(/(\b\w+\b)/)) {
      if (!word) continue;
      if (KEYWORDS.test(word) && /^\w+$/.test(word)) out.push({ text: word, kind: 'keyword' });
      else if (/^\d+$/.test(word)) out.push({ text: word, kind: 'number' });
      else out.push({ text: word, kind: 'plain' });
    }
  }
  return out;
}

const CLASS = {
  plain: '',
  comment: 'text-faint italic',
  string: 'text-teal',
  keyword: 'text-accent',
  number: 'text-accent2',
} as const;

export function Code({ children }: { children: string }) {
  const lines = children.replace(/\n$/, '').split('\n');
  return (
    <pre className="border-linesoft bg-code text-ink my-3 overflow-x-auto rounded-xl border px-4 py-3 font-mono text-[12.5px] leading-[1.75] sm:text-[13px]">
      <code>
        {lines.map((line, i) => (
          <Fragment key={i}>
            {tokenizeLine(line).map((p, j) => (
              <span key={j} className={CLASS[p.kind]}>
                {p.text}
              </span>
            ))}
            {i < lines.length - 1 && '\n'}
          </Fragment>
        ))}
      </code>
    </pre>
  );
}
