import validator from 'validator';

/**
 * Checks if the given string is a valid Data URI (e.g., `data:image/png;base64,...`).
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isDataURI('data:text/plain;base64,SGVsbG8=');     // true
 * validators.isDataURI('data:image/png;base64,iVBORw0KGgo='); // true
 * validators.isDataURI('https://example.com/image.png');       // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string is a valid Data URI, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isDataURI(value);
}
