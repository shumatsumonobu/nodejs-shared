import { Buffer } from 'node:buffer';
/**
 * Represents the parsed components of a data URL.
 * @interface
 */
export interface DataUrlParts {
    /**
     * The MIME type (e.g., `"image/png"`, `"image/jpeg"`).
     */
    mimeType: string;
    /**
     * The base64 encoded data portion.
     */
    base64: string;
    /**
     * The file extension derived from the MIME type (e.g., `"png"`, `"jpg"`).
     * `null` if the extension cannot be determined.
     */
    extension: string | null;
    /**
     * The approximate size of the decoded data in bytes.
     */
    bytesize: number;
}
/**
 * Options for writing image data to a file.
 * @interface
 */
export interface WriteImageOptions {
    /**
     * The file mode (permissions). Default is `0o755`.
     */
    mode?: number;
    /**
     * Ownership information for the file.
     */
    owner?: {
        /**
         * The username of the owner.
         */
        username?: string;
        /**
         * The group name of the owner.
         */
        groupName?: string;
    };
}
/**
 * Utility class for media data handling, including data URL parsing, validation, and image file writing.
 * @hideconstructor
 */
export default class {
    /**
     * Checks if a string is a valid base64-encoded data URL.
     * @example
     * import {MediaUtils} from 'nodejs-shared';
     *
     * MediaUtils.isDataUrl('data:image/png;base64,iVBORw0KGgo='); // true
     * MediaUtils.isDataUrl('https://example.com/image.png');       // false
     * MediaUtils.isDataUrl('not a data url');                      // false
     * @param {string} dataUrl The string to check.
     * @return {boolean} `true` if the string is a valid data URL, `false` otherwise.
     */
    static isDataUrl(dataUrl: string): boolean;
    /**
     * Parses a data URL and extracts its components: MIME type, base64 data, file extension, and byte size.
     * The `"jpeg"` extension is normalized to `"jpg"`.
     * @example
     * import {MediaUtils} from 'nodejs-shared';
     *
     * const parts = MediaUtils.parseDataUrl('data:image/png;base64,iVBORw0KGgo=');
     * // {
     * //   mimeType: 'image/png',
     * //   base64: 'iVBORw0KGgo=',
     * //   extension: 'png',
     * //   bytesize: 7
     * // }
     *
     * MediaUtils.parseDataUrl('invalid-string'); // null
     * @param {string} dataUrl The data URL string to parse.
     * @return {DataUrlParts|null} The parsed components, or `null` if the input is not a valid data URL.
     */
    static parseDataUrl(dataUrl: string): DataUrlParts | null;
    /**
     * Writes image data to a file. Accepts data URLs, Buffers, or raw SVG strings.
     * For data URL inputs, the base64 content is decoded before writing.
     * For SVG data URLs, URI-encoded content is also handled.
     * @example
     * import {MediaUtils} from 'nodejs-shared';
     *
     * // Write an image from a data URL.
     * MediaUtils.writeImage('/uploads/photo.jpg', 'data:image/jpeg;base64,/9j/4AAQ...');
     *
     * // Write an image from a Buffer.
     * MediaUtils.writeImage('/uploads/icon.png', imageBuffer);
     *
     * // Write a raw SVG string directly.
     * MediaUtils.writeImage('/uploads/logo.svg', '<svg xmlns="http://www.w3.org/2000/svg">...</svg>');
     *
     * // Write with custom file permissions and ownership.
     * MediaUtils.writeImage('/var/www/images/banner.png', imageBuffer, {mode: 0o644, owner: {username: 'www-data'}});
     * @param {string} outputPath The path to the output file (must include a file extension).
     * @param {string|Buffer} data The image data as a data URL, Buffer, or SVG string.
     * @param {WriteImageOptions} options File write options.
     * @throws {TypeError} If `data` is not a valid data URL, Buffer, or SVG string.
     * @throws {Error} If the file writing operation fails.
     */
    static writeImage(outputPath: string, data: string | Buffer, options?: WriteImageOptions): void;
}
