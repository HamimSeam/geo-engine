import { describe, it, expect } from 'vitest';
import { tokenize } from '../../src/parser/lexer.js';

describe('tokenize', () => {
    it('returns no tokens for empty input', () => {
        expect(tokenize('')).toEqual([]);
    });

    it('ignores whitespace', () => {
        expect(tokenize(' \t\n\r\n')).toEqual([]);
    });

    it('handles invalid characters', () => {
        expect(() => tokenize('@ ~` %')).toThrow();
    });

    it('reads integers', () => {
        expect(tokenize('7')).toEqual([
            { kind: 'number', value: '7' }
        ]);
    });

    it('reads identifiers', () => {
        expect(tokenize('A')).toEqual([
            { kind: 'identifier', value: 'A' }
        ]);
    });
    
    it('reads control sequences', () => {
        expect(tokenize('\\triangle ')).toEqual([
            { kind: 'controlSeq', value: '\\triangle' }
        ]);
    });

    it('tokenizes simple equations', () => {
        expect(tokenize('a=7')).toEqual([
            { kind: 'identifier', value: 'a' },
            { kind: 'operator', value: '=' },
            { kind: 'number', value: '7' },
        ]);
    });
});
