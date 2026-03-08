import {Regex} from '../dist/build.mjs';

describe('Regex', () => {
  describe('escape', () => {
    test('escapes all RegExp special characters', () => {
      const input = '\\^$.*+?()[]{}|';
      const escaped = Regex.escape(input);
      expect(escaped).toBe('\\\\\\^\\$\\.\\*\\+\\?\\(\\)\\[\\]\\{\\}\\|');
      // Verify the escaped string can be used in a RegExp without error.
      expect(() => new RegExp(escaped)).not.toThrow();
    });

    test('returns the same string when no special characters are present', () => {
      expect(Regex.escape('hello world')).toBe('hello world');
      expect(Regex.escape('abc123')).toBe('abc123');
    });

    test('escapes special characters in a realistic string', () => {
      const result = Regex.escape('price: $9.99 (USD)');
      expect(result).toBe('price: \\$9\\.99 \\(USD\\)');
      // The escaped string should match the original literally.
      const regex = new RegExp(result);
      expect(regex.test('price: $9.99 (USD)')).toBe(true);
    });

    test('returns empty string for empty input', () => {
      expect(Regex.escape('')).toBe('');
    });

    test('applies custom replacements instead of escaping', () => {
      const result = Regex.escape('file.*.txt', {'.': '[.]', '*': '.*'});
      expect(result).toBe('file[.].*[.]txt');
    });

    test('mixes custom replacements with default escaping', () => {
      const result = Regex.escape('a.b+c', {'.': '\\.'});
      // '.' uses custom replacement, '+' uses default escaping.
      expect(result).toBe('a\\.b\\+c');
    });
  });
});
