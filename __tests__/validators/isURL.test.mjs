import {validators} from '../../dist/build.mjs';

const validUrls = [
  'http://www.foobar.com/', 'HTTP://WWW.FOOBAR.COM/', 'https://www.foobar.com/',
  'HTTPS://WWW.FOOBAR.COM/', 'http://www.foobar.com:23/', 'http://www.foobar.com:65535/',
  'http://www.foobar.com:5/', 'https://www.foobar.com/', 'http://www.foobar.com/~foobar',
  'http://user:pass@www.foobar.com/', 'http://user:@www.foobar.com/',
  'http://:pass@www.foobar.com/', 'http://user@www.foobar.com', 'http://127.0.0.1/',
  'http://10.0.0.0/', 'http://189.123.14.13/', 'http://foobar.com/t$-_.+!*\\()',
  'http://www.xn--froschgrn-x9a.net/', 'http://xn--froschgrn-x9a.com/',
  'http://foo--bar.com', 'http://h\u00F8yfjellet.no', 'http://xn--j1aac5a4g.xn--j1amh',
  'http://xn------eddceddeftq7bvv7c4ke4c.xn--p1ai',
  'http://\u043A\u0443\u043B\u0456\u043A.\u0443\u043A\u0440',
  'http://[FEDC:BA98:7654:3210:FEDC:BA98:7654:3210]:80/index.html',
  'http://[1080:0:0:0:8:800:200C:417A]/index.html',
  'http://[3ffe:2a00:100:7031::1]',
  'http://[1080::8:800:200C:417A]/foo',
  'http://[::192.9.5.5]/ipng',
  'http://[::FFFF:129.144.52.38]:80/index.html',
  'http://[2010:836B:4179::836B:4179]',
  'http://1337.com',
  'http://example.com:',
];
const invalidUrls = [
  'foobar.com', 'www.foobar.com', 'foobar.com/', 'valid.au',
  'ftp://www.foobar.com/', 'test.com?ref=http://test2.com',
  'http://duckduckgo.com/?q=%2F', 'http://foobar.com/?foo=bar#baz=qux',
  'http://foobar.com?foo=bar', 'http://foobar.com#baz=qux',
  'http://example.com/example.json#/foo/bar',
  'http://localhost:3000/', '//foobar.com', 'xyz://foobar.com',
  'invalid/', 'invalid.x', 'invalid.', '.com', 'http://com/',
  'http://300.0.0.1/', 'mailto:foo@bar.com', 'rtmp://foobar.com',
  'http://www.xn--.com/', 'http://xn--.com/',
  'http://www.foobar.com:0/', 'http://www.foobar.com:70000/',
  'http://www.foobar.com:99999/', 'http://www.-foobar.com/',
  'http://www.foobar-.com/', 'http://foobar/# lol', 'http://foobar/? lol',
  'http://foobar/ lol/', 'http://lol @foobar.com/',
  'http://lol:lol @foobar.com/', 'http://lol:lol:lol@foobar.com/',
  'http://lol: @foobar.com/', 'http://www.foo_bar.com/',
  'http://@foobar.com', 'http://:@foobar.com', 'http://*.foo.com',
  '*.foo.com', '!.foo.com', 'http://example.com.',
  'http://localhost:61500this is an invalid url!!!!',
  '////foobar.com', 'http:////foobar.com',
  'https://example.com/foo/<script>alert(\\XSS\\)</script>/',
  'https://example.com:abc',
];
const validUrlsNoTld = [
  'http://localhost/foo.txt', 'http://foobar.com/', 'http://foobar/',
  'http://localhost/', 'http://127.0.0.1/',
];
const validUrlsWildcard = [
  'https://www.example.com/path', 'https://www.example.com/path/path',
  'https://example.com/*', 'https://*.example.com/*',
  'https://www.example.com', 'https://sub.example.com',
  'https://example.com', 'https://www.example.com/*',
  'https://sub.example.com/*', 'https://example.com/*',
];

describe('isURL', () => {
  describe('default options', () => {
    test.each(validUrls)('isURL("%s") returns true', value => {
      expect(validators.isURL(value)).toBe(true);
    });

    test.each(invalidUrls)('isURL("%s") returns false', value => {
      expect(validators.isURL(value)).toBe(false);
    });
  });

  describe('{requireTld: false}', () => {
    test.each(validUrlsNoTld)('isURL("%s") returns true', value => {
      expect(validators.isURL(value, {requireTld: false})).toBe(true);
    });
  });

  describe('{allowWildcard: true}', () => {
    test.each(validUrlsWildcard)('isURL("%s") returns true', value => {
      expect(validators.isURL(value, {allowWildcard: true})).toBe(true);
    });
  });
});
