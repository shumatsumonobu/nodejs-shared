import {Buffer} from 'node:buffer';
import mime from 'mime';
import FileUtils from '~/FileUtils';

/**
 * Regular expression to match and parse base64-encoded data URLs.
 * Captures: [1] MIME type, [2] base64 data.
 */
const dataUrlRegex = /^data:([^;]+);base64,(.*)$/;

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
  extension: string|null;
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
  public static isDataUrl(dataUrl: string): boolean {
    return dataUrlRegex.test(dataUrl);
  }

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
  public static parseDataUrl(dataUrl: string): DataUrlParts|null {
    const matches = dataUrl.match(dataUrlRegex);
    if (!matches)
      return null;

    const mimeType = matches[1];
    const base64 = matches[2];

    // Calculate the byte size from the base64 string length, accounting for padding characters.
    const paddingChars = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
    const bytesize = (base64.length * (3 / 4)) - paddingChars;

    let extension = mime.getExtension(mimeType);

    // Normalize "jpeg" to the more commonly used "jpg" extension.
    if (extension === 'jpeg')
      extension = 'jpg';
    return {mimeType, base64, extension, bytesize};
  }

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
  public static writeImage(outputPath: string, data: string|Buffer, options: WriteImageOptions = {mode: 0o755}) {
    let dataToWrite: string|Buffer;
    if (typeof data === 'string') {
      const dataUrlParts = this.parseDataUrl(data);
      if (dataUrlParts) {
        // Data URL input: decode base64 to binary. For SVG data URLs, handle both base64 and URI-encoded content.
        dataToWrite = dataUrlParts.mimeType === 'image/svg+xml'
          ? (FileUtils.isBase64(dataUrlParts.base64) ? Buffer.from(dataUrlParts.base64, 'base64') : decodeURIComponent(dataUrlParts.base64))
          : Buffer.from(dataUrlParts.base64, 'base64');
      } else if (outputPath.endsWith('.svg'))
        // Raw SVG string input (not a data URL).
        dataToWrite = data;
      else
        throw new TypeError('Data is not a valid data URL, Buffer, or SVG string.');
    } else if (data instanceof Buffer)
      dataToWrite = data;
    else
      throw new TypeError('Data must be a string (data URL or SVG string) or a Buffer.');
    FileUtils.write(outputPath, dataToWrite, options);
  }
}
