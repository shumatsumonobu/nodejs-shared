import validator from 'validator';

/**
 * Checks if the given string is a valid JWT (JSON Web Token) format.
 * Validates the structure (three dot-separated base64url segments) but does not verify the signature.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isJWT('eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.abc123'); // true
 * validators.isJWT('not.a.jwt.token.here');   // false
 * validators.isJWT('random-string');           // false
 * @param {string} value The string to validate.
 * @return {boolean} `true` if the string has valid JWT format, `false` otherwise.
 */
export default (value: string): boolean => {
  return validator.isJWT(value);
}
