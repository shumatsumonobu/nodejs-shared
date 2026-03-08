import validator from 'validator';

/**
 * Checks if the given string is a valid UUID (Universally Unique Identifier).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isUUID('550e8400-e29b-41d4-a716-446655440000');        // true (v4)
 * validators.isUUID('550e8400-e29b-41d4-a716-446655440000', 4);     // true
 * validators.isUUID('not-a-uuid');                                  // false
 * @param {string} value The string to validate.
 * @param {'1'|'2'|'3'|'4'|'5'|'all'|1|2|3|4|5} version The UUID version to validate against. Default is `'all'`.
 * @return {boolean} `true` if the string is a valid UUID, `false` otherwise.
 */
export default (value: string, version: '1'|'2'|'3'|'4'|'5'|'all'|1|2|3|4|5 = 'all'): boolean => {
  return validator.isUUID(value, version);
}
