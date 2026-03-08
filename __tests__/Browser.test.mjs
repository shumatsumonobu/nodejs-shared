import {Browser} from '../dist/build.mjs';

describe('Browser', () => {
  describe('parse', () => {
    // Desktop browsers.
    test('parses Chrome on Windows', () => {
      const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36';
      const result = Browser.parse(ua);
      expect(result).toEqual({
        platform: 'desktop',
        osName: 'Windows',
        osVersion: null,
        browserName: 'Chrome',
      });
    });

    test('parses Firefox on Linux', () => {
      const ua = 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/117.0';
      const result = Browser.parse(ua);
      expect(result).toEqual({
        platform: 'desktop',
        osName: 'Linux',
        osVersion: null,
        browserName: 'Firefox',
      });
    });

    test('parses Safari on macOS', () => {
      const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Safari/605.1.15';
      const result = Browser.parse(ua);
      expect(result).toEqual({
        platform: 'desktop',
        osName: 'macOS',
        osVersion: 10.15,
        browserName: 'Safari',
      });
    });

    test('parses Edge on Windows', () => {
      const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Safari/537.36 Edg/116.0.1938.69';
      const result = Browser.parse(ua);
      expect(result).toEqual({
        platform: 'desktop',
        osName: 'Windows',
        osVersion: null,
        browserName: 'Microsoft Edge',
      });
    });

    // Mobile browsers.
    test('parses Chrome on Android', () => {
      const ua = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36';
      const result = Browser.parse(ua);
      expect(result).toEqual({
        platform: 'mobile',
        osName: 'Android',
        osVersion: 13,
        browserName: 'Chrome',
      });
    });

    test('parses Safari on iOS', () => {
      const ua = 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1';
      const result = Browser.parse(ua);
      expect(result).toEqual({
        platform: 'mobile',
        osName: 'iOS',
        osVersion: 16.6,
        browserName: 'Safari',
      });
    });

    // Tablet browser.
    test('parses Safari on iPad', () => {
      const ua = 'Mozilla/5.0 (iPad; CPU OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1';
      const result = Browser.parse(ua);
      expect(result).not.toBeNull();
      expect(result.platform).toBe('tablet');
      expect(result.osName).toBe('iOS');
      expect(result.browserName).toBe('Safari');
    });

    // Edge cases.
    test('returns null for empty string', () => {
      expect(Browser.parse('')).toBeNull();
    });

    test('returns result with empty fields for unknown UA', () => {
      const result = Browser.parse('UnknownBot/1.0');
      // Bowser may return empty strings rather than null for unrecognized UAs.
      expect(result).not.toBeNull();
      expect(result).toHaveProperty('platform');
      expect(result).toHaveProperty('osName');
      expect(result).toHaveProperty('browserName');
    });
  });
});
