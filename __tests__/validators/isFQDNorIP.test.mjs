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
const validIpv4s = ['127.0.0.1', '0.0.0.0', '255.255.255.255', '1.2.3.4', '255.0.0.1'];
const invalidIpv4s = ['::1', '2001:db8:0000:1:1:1:1:1', '::ffff:127.0.0.1', '137.132.10.01', '0.256.0.256', '255.256.255.256'];
const validIpv6s = [
  '::1', '2001:db8:0000:1:1:1:1:1', '2001:db8:3:4::192.0.2.33', '2001:41d0:2:a141::1',
  '::0000', '0000::', '1::', '1111:1:1:1:1:1:1:1', 'fe80::a6db:30ff:fe98:e946',
  '::', '::8', '::ffff:127.0.0.1', '::ffff:255.255.255.255', '::ffff:0:255.255.255.255',
  '::2:3:4:5:6:7:8', '::255.255.255.255', '0:0:0:0:0:ffff:127.0.0.1',
  '1:2:3:4:5:6:7::', '1:2:3:4:5:6::8', '1::7:8', '1:2:3:4:5::7:8', '1:2:3:4:5::8',
  '1::6:7:8', '1:2:3:4::6:7:8', '1:2:3:4::8', '1::5:6:7:8', '1:2:3::5:6:7:8', '1:2:3::8',
  '1::4:5:6:7:8', '1:2::4:5:6:7:8', '1:2::8', '1::3:4:5:6:7:8', '1::8',
  'fe80::7:8%eth0', 'fe80::7:8%1', '64:ff9b::192.0.2.33', '0:0:0:0:0:0:10.0.0.1',
  'fe80::1234%1', 'ff08::9abc%10', 'ff08::9abc%interface10', 'ff02::5678%pvc1.3',
];
const invalidIpv6s = [
  '127.0.0.1', '0.0.0.0', '255.255.255.255', '1.2.3.4',
  '::ffff:287.0.0.1', '%', 'fe80::1234%', 'fe80::1234%1%3%4', 'fe80%fe80%',
];
const invalidIpAddresses = [
  'abc', '256.0.0.0', '0.0.0.256', '26.0.0.256', '0200.200.200.200',
  '200.0200.200.200', '200.200.0200.200', '200.200.200.0200',
  '::banana', 'banana::', '::1banana', '::1::', '1:', ':1', ':1:1:1::2',
  '1:1:1:1:1:1:1:1:1:1:1:1:1:1:1:1', '::11111', '11111:1:1:1:1:1:1:1',
  '2001:db8:0000:1:1:1:1::1', '0:0:0:0:0:0:ffff:127.0.0.1', '0:0:0:0:ffff:127.0.0.1',
];
const validIpv4Ranges = ['127.0.0.1/24', '0.0.0.0/0', '255.255.255.0/32', '127.0.0.1/1', '0.0.0.0/1', '255.255.255.255/1', '1.2.3.4/1', '255.0.0.1/1', '0.0.1.1/1'];
const validIpv6Ranges = [
  '::/0', '::/128', '2001::/128', '2001:800::/128',
  '::ffff:127.0.0.1/128', '::1/1', '2001:db8:0000:1:1:1:1:1/1', '::ffff:127.0.0.1/1',
];

describe('isFQDNorIP', () => {
  describe('default options', () => {
    test.each([...validFqdns, ...validIpv4s, ...validIpv6s])('isFQDNorIP("%s") returns true', value => {
      expect(validators.isFQDNorIP(value)).toBe(true);
    });

    test.each([...invalidFqdns, ...invalidIpAddresses])('isFQDNorIP("%s") returns false', value => {
      expect(validators.isFQDNorIP(value)).toBe(false);
    });
  });

  describe('IP ranges', () => {
    test.each([...validIpv4Ranges, ...validIpv6Ranges])('isFQDNorIP("%s") returns false', value => {
      expect(validators.isFQDNorIP(value)).toBe(false);
    });
  });

  describe('{version: 4}', () => {
    test.each([...validFqdns, ...validIpv4s])('isFQDNorIP("%s") returns true', value => {
      expect(validators.isFQDNorIP(value, {version: 4})).toBe(true);
    });

    test.each([...invalidFqdns, ...invalidIpv4s, ...validIpv4Ranges])('isFQDNorIP("%s") returns false', value => {
      expect(validators.isFQDNorIP(value, {version: 4})).toBe(false);
    });
  });

  describe('{version: 6}', () => {
    test.each([...validFqdns, ...validIpv6s])('isFQDNorIP("%s") returns true', value => {
      expect(validators.isFQDNorIP(value, {version: 6})).toBe(true);
    });

    test.each([...invalidFqdns, ...invalidIpv6s, ...validIpv6Ranges])('isFQDNorIP("%s") returns false', value => {
      expect(validators.isFQDNorIP(value, {version: 6})).toBe(false);
    });
  });
});
