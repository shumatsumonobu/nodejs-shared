import validator from 'validator';

/**
 * Options for JSON validation.
 * @interface
 */
export interface IsJSONOptions {
  /**
   * If `true`, also accepts primitive JSON values (`true`, `false`, `null`). Default is `false`.
   */
  allowPrimitives?: boolean;
}

/**
 * Checks if a string is valid JSON.
 * @example
 * import {validators} from 'nodejs-shared';
 *
 * validators.isJSON('{"key": "value"}');  // true
 * validators.isJSON('[1, 2, 3]');         // true
 * validators.isJSON('{invalid}');         // false
 * validators.isJSON('true', {allowPrimitives: true}); // true
 * @param {string} value The string to validate.
 * @param {IsJSONOptions} options Validation options.
 * @return {boolean} `true` if the string is valid JSON, `false` otherwise.
 */
export default (value: string, options: IsJSONOptions = {}): boolean => {
  const mergedOptions = {
    allowPrimitives: false,
    ...options,
  };
  const validatorOptions = {
    allow_primitives: mergedOptions.allowPrimitives,
  };
  // @ts-ignore - validator.isJSON options parameter is missing from @types/validator type definitions.
  return validator.isJSON(value, validatorOptions);
}
