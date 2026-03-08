/**
 * Utility class for regular expression operations.
 * @hideconstructor
 */
export default class {
  /**
   * Escapes RegExp special characters in a string so it can be safely used in a `new RegExp()` constructor.
   * Optionally, specific characters can be replaced with custom strings instead of being escaped.
   * @example
   * import {Regex} from 'nodejs-shared';
   *
   * // Escape special characters for use in a RegExp.
   * Regex.escape('price: $9.99 (USD)');
   * // 'price: \\$9\\.99 \\(USD\\)'
   *
   * // Use with custom replacements: replace '.' with any character pattern.
   * Regex.escape('file.*.txt', {'.': '[.]', '*': '.*'});
   * // 'file[.].*[.]txt'
   * @param {string} str The string to escape.
   * @param {Record<string, string>} replace An optional map of characters to custom replacement strings. Characters in this map will use the custom replacement instead of the default backslash escaping.
   * @return {string} The escaped string, safe for use in a RegExp constructor.
   */
  public static escape(str: string, replace?: Record<string, string>): string {
    const specialChars = /[\\^$.*+?()[\]{}|]/g;
    return str.replace(specialChars, (match) => {
      return replace && match in replace ? replace[match] : `\\${match}`;
    });
  }
}
