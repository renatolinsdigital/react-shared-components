export type TokenKind =
  | 'comment'
  | 'string'
  | 'keyword'
  | 'component'
  | 'element'
  | 'attribute'
  | 'call'
  | 'number'
  | 'punctuation'
  | 'plain';

export interface Token {
  kind: TokenKind;
  text: string;
}

const KEYWORDS = new Set([
  'as',
  'const',
  'default',
  'export',
  'false',
  'from',
  'function',
  'import',
  'interface',
  'let',
  'new',
  'null',
  'return',
  'true',
  'type',
  'undefined',
]);

// One alternative per kind, tried left to right at each position
const TOKEN_PATTERN =
  /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(?<string>'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(?<tagOpen><\/?)(?<tagName>[A-Za-z][\w.]*)|(?<word>[A-Za-z_$][\w$]*)|(?<number>\d+(?:\.\d+)?)|(?<punctuation>\/>|[{}()[\]<>])/g;

function classifyWord(word: string, nextChars: string): TokenKind {
  if (KEYWORDS.has(word)) return 'keyword';
  // `label="Name"` and `onClick={...}`, but not `a === b` or `x => y`
  if (nextChars[0] === '=' && nextChars[1] !== '=' && nextChars[1] !== '>') return 'attribute';
  if (nextChars[0] === '(') return 'call';
  return 'plain';
}

/**
 * Splits a TSX snippet into coloured runs. A small hand-rolled tokenizer, enough for the short
 * usage snippets on this page: it is not a parser, and a stray apostrophe in JSX text can tint
 * the rest of its line.
 */
export function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;

  for (const match of code.matchAll(TOKEN_PATTERN)) {
    const groups = match.groups ?? {};
    if (match.index > lastIndex) {
      tokens.push({ kind: 'plain', text: code.slice(lastIndex, match.index) });
    }
    lastIndex = match.index + match[0].length;

    if (groups.comment) {
      tokens.push({ kind: 'comment', text: groups.comment });
    } else if (groups.string) {
      tokens.push({ kind: 'string', text: groups.string });
    } else if (groups.tagOpen) {
      tokens.push({ kind: 'punctuation', text: groups.tagOpen });
      tokens.push({
        kind: /^[A-Z]/.test(groups.tagName) ? 'component' : 'element',
        text: groups.tagName,
      });
    } else if (groups.word) {
      tokens.push({
        kind: classifyWord(groups.word, code.slice(lastIndex, lastIndex + 2)),
        text: groups.word,
      });
    } else if (groups.number) {
      tokens.push({ kind: 'number', text: groups.number });
    } else {
      tokens.push({ kind: 'punctuation', text: match[0] });
    }
  }

  if (lastIndex < code.length) tokens.push({ kind: 'plain', text: code.slice(lastIndex) });
  return tokens;
}
