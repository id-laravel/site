// Syntax highlighting for the article code blocks.
//
// Hand-rolled rather than pulled from a package, for the same reason the
// Markdown parser is: the corpus is narrow and known. Of 239 blocks, ~155 are
// PHP/Blade, and only 63 carry a language hint at all — every indented block
// from the 2013–2015 articles is unlabelled — so language *detection* matters
// more here than breadth of grammars.
//
// Tokens are returned as data and rendered as elements, so highlighting never
// introduces an innerHTML path.

export type TokenType =
  | 'plain'
  | 'comment'
  | 'string'
  | 'keyword'
  | 'builtin'
  | 'number'
  | 'variable'
  | 'function'
  | 'tag'
  | 'attr'
  | 'directive'
  | 'operator'

export type Token = { type: TokenType; value: string }

export type Language =
  | 'php'
  | 'blade'
  | 'js'
  | 'html'
  | 'css'
  | 'json'
  | 'yaml'
  | 'sql'
  | 'bash'
  | 'plain'

const LABELS: Record<Language, string> = {
  php: 'PHP',
  blade: 'Blade',
  js: 'JavaScript',
  html: 'HTML',
  css: 'CSS',
  json: 'JSON',
  yaml: 'YAML',
  sql: 'SQL',
  bash: 'Shell',
  plain: '',
}

/** Normalises the hint written in the fence (`php+HTML`, `javascript`, ...). */
const ALIASES: Record<string, Language> = {
  php: 'php',
  'php+html': 'php',
  blade: 'blade',
  js: 'js',
  javascript: 'js',
  ts: 'js',
  typescript: 'js',
  json: 'json',
  html: 'html',
  xml: 'html',
  css: 'css',
  scss: 'css',
  yaml: 'yaml',
  yml: 'yaml',
  sql: 'sql',
  bash: 'bash',
  sh: 'bash',
  shell: 'bash',
  console: 'bash',
}

export function languageLabel(language: Language): string {
  return LABELS[language]
}

/**
 * Detection is ordered by how exclusive each signal is, not by how common the
 * language is: `<?php` is decisive, whereas `function` appears in both PHP and
 * JavaScript and so is checked late.
 */
export function detectLanguage(code: string, hint?: string): Language {
  let alias = hint ? ALIASES[hint.toLowerCase()] : undefined
  if (alias) return alias

  if (/<\?(php|=)/.test(code)) return 'php'

  // Blade directives and mustaches are unambiguous.
  if (/@(if|else|elseif|endif|foreach|endforeach|for|endfor|section|endsection|extends|include|yield|csrf|method|php|forelse|while)\b/.test(code))
    return 'blade'
  if (/\{\{[\s\S]*?\}\}|\{!![\s\S]*?!!\}/.test(code)) return 'blade'

  // Browser globals and `var/let/const` bindings do not occur in PHP.
  if (/\b(document|window|console|jQuery|alert|localStorage)\.|\$\(['"]|\b(var|let|const)\s+\w+\s*=/.test(code))
    return 'js'

  if (/<\?|\$this->|::\w|->\w+\(|\b(public|private|protected)\s+function\b|\bnamespace\s|\buse\s+[A-Z]|\$\w+\s*=|\becho\s/.test(code))
    return 'php'

  if (/\b(SELECT|INSERT\s+INTO|CREATE\s+TABLE|ALTER\s+TABLE|DROP\s+TABLE|VALUES)\b/i.test(code)) return 'sql'

  if (/^\s*(\$\s|composer\b|npm\b|yarn\b|php\s+artisan\b|laravel\s+new\b|cd\s|sudo\b|git\s|curl\s|wget\b|mkdir\b|chmod\b|brew\b|apt(-get)?\b)/m.test(code))
    return 'bash'

  if (/^\s*<(!DOCTYPE|html|head|body|div|form|input|table|ul|ol|script|link|meta|p|a|span|section)\b/im.test(code))
    return 'html'

  if (/^\s*[{[]/.test(code.trim()) && /["}\]]\s*$/.test(code.trim()) && /:\s*(".*"|\d|true|false|null|[{[])/.test(code))
    return 'json'

  if (/^[\w.-]+:\s+\S/m.test(code)) return 'yaml'

  if (/\bfunction\b|=>|\breturn\b/.test(code)) return 'js'

  return 'plain'
}

type Rule = [TokenType, RegExp]

function rules(patterns: [TokenType, string][]): Rule[] {
  return patterns.map(([type, source]) => [type, new RegExp(source, 'y')])
}

const PHP_KEYWORDS =
  'abstract|and|array|as|break|callable|case|catch|class|clone|const|continue|declare|default|do|echo|else|elseif|empty|enum|extends|final|finally|fn|foreach|for|function|global|if|implements|include_once|include|instanceof|insteadof|interface|isset|list|match|namespace|new|or|print|private|protected|public|readonly|require_once|require|return|static|switch|throw|trait|try|unset|use|var|while|xor|yield|true|false|null|self|parent|this|int|string|bool|float|void'

const JS_KEYWORDS =
  'async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|with|yield|true|false|null|undefined'

const SQL_KEYWORDS =
  'ADD|ALTER|AND|AS|ASC|AUTO_INCREMENT|BETWEEN|BY|CASCADE|CHARSET|COLLATE|COLUMN|CONSTRAINT|CREATE|DATABASE|DEFAULT|DELETE|DESC|DISTINCT|DROP|ENGINE|EXISTS|FOREIGN|FROM|FULL|GROUP|HAVING|IF|IN|INDEX|INNER|INSERT|INTO|IS|JOIN|KEY|LEFT|LIKE|LIMIT|NOT|NULL|ON|OR|ORDER|OUTER|PRIMARY|REFERENCES|RIGHT|SELECT|SET|TABLE|UNION|UNIQUE|UPDATE|VALUES|WHERE'

const STRING = String.raw`"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'`

const PHP_RULES = rules([
  ['tag', String.raw`<\?php|<\?=|\?>`],
  ['comment', String.raw`/\*[\s\S]*?\*/|//[^\n]*|#[^\n]*`],
  ['string', String.raw`<<<'?(\w+)'?[\s\S]*?\n\s*\1|` + STRING],
  ['directive', String.raw`@[A-Za-z]\w*|\{\{|\}\}|\{!!|!!\}`],
  ['variable', String.raw`\$[A-Za-z_]\w*`],
  ['keyword', String.raw`\b(?:${PHP_KEYWORDS})\b`],
  ['function', String.raw`\b[A-Za-z_]\w*(?=\s*\()`],
  ['builtin', String.raw`\b[A-Z]\w*`],
  ['number', String.raw`\b\d[\d_]*\.?\d*\b`],
  ['operator', String.raw`=>|->|::|[+\-*/%.=<>!&|?:]+`],
])

const JS_RULES = rules([
  ['comment', String.raw`/\*[\s\S]*?\*/|//[^\n]*`],
  // Template literals first, then the shared quoted-string pattern.
  ['string', '`(?:[^`\\\\]|\\\\.)*`|' + STRING],
  ['keyword', String.raw`\b(?:${JS_KEYWORDS})\b`],
  ['function', String.raw`\b[A-Za-z_$]\w*(?=\s*\()`],
  ['builtin', String.raw`\b[A-Z]\w*`],
  ['number', String.raw`\b\d[\d_]*\.?\d*\b`],
  ['operator', String.raw`=>|[+\-*/%.=<>!&|?:]+`],
])

const CSS_RULES = rules([
  ['comment', String.raw`/\*[\s\S]*?\*/`],
  ['string', STRING],
  ['attr', String.raw`[-\w]+(?=\s*:)`],
  ['builtin', String.raw`[.#]?[-\w]+(?=[^;{}]*\{)`],
  ['number', String.raw`-?\b\d*\.?\d+(?:px|rem|em|%|vh|vw|s|ms)?\b|#[0-9a-fA-F]{3,8}\b`],
  ['operator', String.raw`[:;{}(),]`],
])

const JSON_RULES = rules([
  ['attr', String.raw`"(?:[^"\\]|\\.)*"(?=\s*:)`],
  ['string', String.raw`"(?:[^"\\]|\\.)*"`],
  ['keyword', String.raw`\b(?:true|false|null)\b`],
  ['number', String.raw`-?\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b`],
  ['operator', String.raw`[{}\[\],:]`],
])

const YAML_RULES = rules([
  ['comment', String.raw`#[^\n]*`],
  ['attr', String.raw`^[ \t]*[-\w.]+(?=\s*:)`],
  ['string', STRING],
  ['keyword', String.raw`\b(?:true|false|null|yes|no|on|off)\b`],
  ['number', String.raw`\b\d[\d_]*\.?\d*\b`],
  ['operator', String.raw`[:>|-]`],
])

const SQL_RULES = rules([
  ['comment', String.raw`--[^\n]*|/\*[\s\S]*?\*/`],
  ['string', String.raw`'(?:[^'\\]|\\.)*'|` + '`[^`]*`'],
  ['keyword', String.raw`\b(?:${SQL_KEYWORDS})\b`],
  ['function', String.raw`\b[A-Za-z_]\w*(?=\s*\()`],
  ['number', String.raw`\b\d[\d_]*\.?\d*\b`],
  ['operator', String.raw`[(),;=<>*]`],
])

const BASH_RULES = rules([
  ['comment', String.raw`#[^\n]*`],
  ['string', STRING],
  ['variable', String.raw`\$\{?\w+\}?`],
  ['function', String.raw`^[ \t]*\$?\s*(?:sudo\s+)?[a-z][\w.-]*`],
  ['attr', String.raw`\s--?[\w-]+`],
  ['operator', String.raw`[|&><;]+`],
])

function scan(code: string, ruleset: Rule[]): Token[] {
  let tokens: Token[] = []
  let plain = ''
  let index = 0

  let flush = () => {
    if (plain) {
      tokens.push({ type: 'plain', value: plain })
      plain = ''
    }
  }

  while (index < code.length) {
    let matched = false

    for (let [type, pattern] of ruleset) {
      pattern.lastIndex = index
      let match = pattern.exec(code)
      if (match && match[0].length > 0) {
        flush()
        tokens.push({ type, value: match[0] })
        index += match[0].length
        matched = true
        break
      }
    }

    if (!matched) {
      plain += code[index]
      index++
    }
  }

  flush()
  return tokens
}

/**
 * HTML is handled separately because it interleaves markup with PHP/Blade and
 * needs attribute names distinguished from tag names.
 */
function scanHtml(code: string): Token[] {
  let tokens: Token[] = []
  let index = 0
  let plain = ''

  let flush = () => {
    if (plain) {
      tokens.push({ type: 'plain', value: plain })
      plain = ''
    }
  }

  let comment = /<!--[\s\S]*?-->|<!DOCTYPE[^>]*>/iy
  let embedded = /<\?php[\s\S]*?(?:\?>|$)|\{\{[\s\S]*?\}\}|\{!![\s\S]*?!!\}|@[A-Za-z]\w*/y
  let tagOpen = /<\/?[A-Za-z][\w:-]*/y
  let tagEnd = /\/?>/y
  let attrName = /[A-Za-z_@:][\w.:@-]*(?==)/y
  let attrValue = new RegExp(STRING, 'y')

  let inTag = false

  while (index < code.length) {
    comment.lastIndex = index
    let match = comment.exec(code)
    if (match) {
      flush()
      tokens.push({ type: 'comment', value: match[0] })
      index += match[0].length
      continue
    }

    embedded.lastIndex = index
    match = embedded.exec(code)
    if (match && match[0].length > 0) {
      flush()
      // Reuse the PHP ruleset so variables and keywords inside stay coloured.
      tokens.push(...scan(match[0], PHP_RULES))
      index += match[0].length
      continue
    }

    if (!inTag) {
      tagOpen.lastIndex = index
      match = tagOpen.exec(code)
      if (match) {
        flush()
        tokens.push({ type: 'tag', value: match[0] })
        index += match[0].length
        inTag = true
        continue
      }
    } else {
      tagEnd.lastIndex = index
      match = tagEnd.exec(code)
      if (match) {
        flush()
        tokens.push({ type: 'tag', value: match[0] })
        index += match[0].length
        inTag = false
        continue
      }

      attrName.lastIndex = index
      match = attrName.exec(code)
      if (match) {
        flush()
        tokens.push({ type: 'attr', value: match[0] })
        index += match[0].length
        continue
      }

      attrValue.lastIndex = index
      match = attrValue.exec(code)
      if (match) {
        flush()
        tokens.push({ type: 'string', value: match[0] })
        index += match[0].length
        continue
      }
    }

    plain += code[index]
    index++
  }

  flush()
  return tokens
}

const RULESETS: Partial<Record<Language, Rule[]>> = {
  php: PHP_RULES,
  blade: PHP_RULES,
  js: JS_RULES,
  css: CSS_RULES,
  json: JSON_RULES,
  yaml: YAML_RULES,
  sql: SQL_RULES,
  bash: BASH_RULES,
}

export function highlight(code: string, hint?: string): { language: Language; tokens: Token[] } {
  let language = detectLanguage(code, hint)

  if (language === 'plain') return { language, tokens: [{ type: 'plain', value: code }] }
  if (language === 'html') return { language, tokens: scanHtml(code) }

  let ruleset = RULESETS[language]
  if (!ruleset) return { language: 'plain', tokens: [{ type: 'plain', value: code }] }

  return { language, tokens: scan(code, ruleset) }
}
