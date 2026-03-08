import validator from 'validator';

/**
 * Checks if the given string is a valid hash for the specified algorithm.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isHash('d41d8cd98f00b204e9800998ecf8427e', 'md5');      // true
 * validators.isHash('da39a3ee5e6b4b0d3255bfef95601890afd80709', 'sha1'); // true
 * validators.isHash('not-a-hash', 'md5');                             // false
 * @param {string} value The string to validate.
 * @param {'md4'|'md5'|'sha1'|'sha256'|'sha384'|'sha512'|'ripemd128'|'ripemd160'|'tiger128'|'tiger160'|'tiger192'|'crc32'|'crc32b'} algorithm The hash algorithm to validate against.
 * @return {boolean} `true` if the string is a valid hash for the given algorithm, `false` otherwise.
 */
export default (value: string, algorithm: 'md4'|'md5'|'sha1'|'sha256'|'sha384'|'sha512'|'ripemd128'|'ripemd160'|'tiger128'|'tiger160'|'tiger192'|'crc32'|'crc32b'): boolean => {
  return validator.isHash(value, algorithm);
}
