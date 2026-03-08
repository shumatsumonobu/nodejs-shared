import Bowser, {Parser} from 'bowser';

/**
 * Represents the result of parsing a user agent string.
 * @interface
 */
export interface BrowserInfoResult {
  /**
   * The platform type (e.g., "desktop", "mobile", "tablet").
   */
  platform: string;
  /**
   * The operating system name (e.g., "Windows", "Linux", "macOS", "Android", "iOS").
   */
  osName: string;
  /**
   * The operating system version as a number, or `null` if the version could not be determined.
   */
  osVersion: number|null;
  /**
   * The browser name (e.g., "Chrome", "Firefox", "Safari", "Edge").
   */
  browserName: string;
}

/**
 * Utility class for parsing and extracting browser information from user agent strings.
 * @hideconstructor
 */
export default class {
  /**
   * Parses a user agent string to extract browser, OS, and platform information.
   * @example
   * import {Browser} from 'nodejs-shared';
   *
   * // Parse a mobile browser user agent.
   * const mobileInfo = Browser.parse('Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36');
   * // {
   * //   platform: 'mobile',
   * //   osName: 'Android',
   * //   osVersion: 13,
   * //   browserName: 'Chrome'
   * // }
   *
   * // Parse a desktop browser user agent.
   * const desktopInfo = Browser.parse('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36');
   * // {
   * //   platform: 'desktop',
   * //   osName: 'Windows',
   * //   osVersion: null,
   * //   browserName: 'Chrome'
   * // }
   * @param {string} ua User agent string to parse.
   * @return {BrowserInfoResult|null} An object containing parsed browser information, or `null` if parsing fails.
   */
  public static parse(ua: string): BrowserInfoResult|null {
    try {
      const parser: Parser.Parser = Bowser.getParser(ua);

      // Extract platform type (e.g., "desktop", "mobile", "tablet").
      const platform = parser.getPlatformType();
      const browserName = parser.getBrowserName();
      const osName = parser.getOSName();

      // Parse the OS version string to a number. Returns null if version is unavailable or not a valid number.
      let osVersion: number|null = null;
      const osVersionString = parser.getOSVersion();
      if (osVersionString) {
        const versionNumber = parseFloat(osVersionString);
        osVersion = isNaN(versionNumber) ? null : versionNumber;
      }
      return {
        platform,
        osName,
        osVersion,
        browserName,
      };
    } catch {
      return null;
    }
  }
}
