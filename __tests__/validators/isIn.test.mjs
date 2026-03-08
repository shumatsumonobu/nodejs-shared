import {validators} from '../../dist/build.mjs';

describe('isIn', () => {
  // -- string haystack --
  describe('string haystack', () => {
    test.each([
      ['foo', 'foobar', true],
      ['bar', 'foobar', true],
      ['foobar', 'foobar', true],
      ['', 'foobar', true],
      ['foobar', 'foobar', true],
      ['foobarbaz', 'foobar', false],
      ['barfoo', 'foobar', false],
    ])('isIn("%s", "%s") returns %s', (value, haystack, expected) => {
      expect(validators.isIn(value, haystack)).toBe(expected);
    });
  });

  // -- array haystack --
  describe('array haystack', () => {
    test.each([
      ['foo', ['foo', 'bar'], true],
      ['bar', ['foo', 'bar'], true],
      ['1', ['1', '2', '3'], true],
      ['2', ['1', '2', '3'], true],
      ['3', ['1', '2', '3'], true],
      ['1', ['1', '2', '3', {foo: 'bar'}, () => 5, {toString: 'test'}], true],
      ['2', ['1', '2', '3', {foo: 'bar'}, () => 5, {toString: 'test'}], true],
      ['3', ['1', '2', '3', {foo: 'bar'}, () => 5, {toString: 'test'}], true],
      ['', ['1', '2', '3', {foo: 'bar'}, () => 5, {toString: 'test'}], true],
      ['foobar', ['foo', 'bar'], false],
      ['barfoo', ['foo', 'bar'], false],
      ['', ['foo', 'bar'], false],
      ['4', ['1', '2', '3'], false],
      ['', ['1', '2', '3'], false],
      ['4', ['1', '2', '3', {foo: 'bar'}, () => 5, {toString: 'test'}], false],
    ])('isIn("%s", %o) returns %s', (value, haystack, expected) => {
      expect(validators.isIn(value, haystack)).toBe(expected);
    });
  });

  // -- object haystack --
  describe('object haystack', () => {
    test.each([
      ['foo', {foo: 1, bar: 2, foobar: 3}, true],
      ['bar', {foo: 1, bar: 2, foobar: 3}, true],
      ['foobar', {foo: 1, bar: 2, foobar: 3}, true],
      ['1', {1: 3, 2: 0, 3: 1}, true],
      ['2', {1: 3, 2: 0, 3: 1}, true],
      ['3', {1: 3, 2: 0, 3: 1}, true],
      ['foobarbaz', {foo: 1, bar: 2, foobar: 3}, false],
      ['barfoo', {foo: 1, bar: 2, foobar: 3}, false],
      ['', {foo: 1, bar: 2, foobar: 3}, false],
      ['4', {1: 3, 2: 0, 3: 1}, false],
      ['', {1: 3, 2: 0, 3: 1}, false],
    ])('isIn("%s", %o) returns %s', (value, haystack, expected) => {
      expect(validators.isIn(value, haystack)).toBe(expected);
    });
  });
});
