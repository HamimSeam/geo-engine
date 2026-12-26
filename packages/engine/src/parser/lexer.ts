import type { TokenKind, Token } from './tokens.ts';

const singleCharTokenKinds: Partial<Record<string, TokenKind>> = {
    '(': 'leftParen',
    ')': 'rightParen',
    '{': 'leftBrace',
    '}': 'rightBrace',
    '_': 'underscore',
    '^': 'caret',
    '+': 'operator',
    '-': 'operator',
    '*': 'operator',
    '/': 'operator',
    '=': 'operator',
};

function isWhitespace(char: string): boolean {
    return /^\s$/.test(char);
}

function isAlpha(char: string): boolean {
    return /^[a-zA-Z]$/.test(char);
}

function isDigit(char: string): boolean {
    return char.length === 1 && char >= '0' && char <= '9';
}

function scanIdentifier(input: string, cursor: number): string {
    const char = input.charAt(cursor);
    return isAlpha(char) ? char : '';
}

function scanNumber(input: string, cursor: number): string {
    let i = cursor;

    while (isDigit(input.charAt(i))) i++;

    return input.slice(cursor, i);
}

function scanControlSeq(input: string, cursor: number): string {
    if (input.charAt(cursor) !== '\\') return ''

    let i = cursor + 1;
    while (isAlpha(input.charAt(i))) i++;
    return input.slice(cursor, i);
}

export function tokenize(input: string): Token[] {
    let cursor = 0;
    const tokens: Token[] = [];

    while (cursor < input.length) {
        const char = input.charAt(cursor);
        let token: Token;

        if (isWhitespace(char)) {
            cursor++;
            continue;
        }

        if (isAlpha(char)) {
            token = {
                kind: 'identifier',
                value: scanIdentifier(input, cursor),
            };
        } else if (isDigit(char)) {
            token = {
                kind: 'number',
                value: scanNumber(input, cursor),
            };
        } else if (char === '\\') {
            token = {
                kind: 'controlSeq',
                value: scanControlSeq(input, cursor)
            }
        } else {
            const kind = singleCharTokenKinds[char];

            if (kind === undefined)
                throw new Error(`Unexpected character '${char}' at position ${cursor}`);``

            token = {
                kind,
                value: char
            }
        }

        tokens.push(token);
        cursor += token.value.length;
    }

    return tokens;
}
