import {validators} from '../../dist/build.mjs';

const validFqdns = [
  'domain.com', 'dom.plato', 'a.domain.co', 'foo--bar.com',
  'xn--froschgrn-x9a.com', 'rebecca.blackfriday', '1337.com',
];
const invalidFqdns = [
  'abc', '256.0.0.0', '_.com', '*.some.com', 's!ome.com',
  'domain.com/', '/more.com', 'domain.co\u00A0m',
  'domain.co\u1680m', 'domain.co\u2006m', 'domain.co\u2028m',
  'domain.co\u2029m', 'domain.co\u202Fm', 'domain.co\u205Fm',
  'domain.co\u3000m', 'domain.com\uDC00', 'domain.co\uEFFFm',
  'domain.co\uFDDAm', 'domain.co\uFFF4m', 'domain.com\u00A9',
  'example.0', '192.168.0.9999', '192.168.0',
];
const validFqdnsNoTld = ['localhost'];
const validFqdnsWildcard = ['*.example.com', '*.shop.example.com'];

describe('isFQDN', () => {
  describe('default options', () => {
    test.each(validFqdns)('isFQDN("%s") returns true', value => {
      expect(validators.isFQDN(value)).toBe(true);
    });

    test.each(invalidFqdns)('isFQDN("%s") returns false', value => {
      expect(validators.isFQDN(value)).toBe(false);
    });
  });

  describe('{requireTld: false}', () => {
    test.each(validFqdnsNoTld)('isFQDN("%s") returns true', value => {
      expect(validators.isFQDN(value, {requireTld: false})).toBe(true);
    });
  });

  describe('{allowWildcard: true}', () => {
    test.each(validFqdnsWildcard)('isFQDN("%s") returns true', value => {
      expect(validators.isFQDN(value, {allowWildcard: true})).toBe(true);
    });
  });
});
