import {validators} from '../../dist/build.mjs';

const validIpv4s = ['127.0.0.1', '0.0.0.0', '255.255.255.255', '1.2.3.4', '255.0.0.1'];
const invalidIpv4s = ['::1', '2001:db8:0000:1:1:1:1:1', '::ffff:127.0.0.1', '137.132.10.01', '0.256.0.256', '255.256.255.256'];
const validIpv4Ranges = ['127.0.0.1/24', '0.0.0.0/0', '255.255.255.0/32', '127.0.0.1/1', '0.0.0.0/1', '255.255.255.255/1', '1.2.3.4/1', '255.0.0.1/1', '0.0.1.1/1'];
const invalidIpv4Ranges = ['abc', '::1', '2001:db8:0000:1:1:1:1:1', '::ffff:127.0.0.1', '137.132.10.01', '0.256.0.256', '255.256.255.256'];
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
const validIpv6Ranges = [
  '::/0', '::/128', '2001::/128', '2001:800::/128',
  '::ffff:127.0.0.1/128', '::1/1', '2001:db8:0000:1:1:1:1:1/1', '::ffff:127.0.0.1/1',
];
const invalidIpv6Ranges = [
  'abc', '127.0.0.1', '0.0.0.0', '255.255.255.255', '1.2.3.4',
  '::ffff:287.0.0.1', '::ffff:287.0.0.1/254', '%', 'fe80::1234%',
  'fe80::1234%1%3%4', 'fe80%fe80%',
];
const invalidIpAddresses = [
  'abc', '256.0.0.0', '0.0.0.256', '26.0.0.256', '0200.200.200.200',
  '200.0200.200.200', '200.200.0200.200', '200.200.200.0200',
  '::banana', 'banana::', '::1banana', '::1::', '1:', ':1', ':1:1:1::2',
  '1:1:1:1:1:1:1:1:1:1:1:1:1:1:1:1', '::11111', '11111:1:1:1:1:1:1:1',
  '2001:db8:0000:1:1:1:1::1', '0:0:0:0:0:0:ffff:127.0.0.1', '0:0:0:0:ffff:127.0.0.1',
];
const invalidIpRanges = [
  'abc', '127.200.230.1/35', '127.200.230.1/-1', '1.1.1.1/011', '1.1.1/24.1',
  '1.1.1.1/01', '1.1.1.1/1.1', '1.1.1.1/1.', '1.1.1.1/1/1',
  '::1/164', '2001::/240', '2001::/-1', '2001::/001', '2001::/24.1',
];

describe('isIP', () => {
  describe('default options', () => {
    test.each([...validIpv4s, ...validIpv6s])('isIP("%s") returns true', value => {
      expect(validators.isIP(value)).toBe(true);
    });

    test.each(invalidIpAddresses)('isIP("%s") returns false', value => {
      expect(validators.isIP(value)).toBe(false);
    });
  });

  describe('{version: 4}', () => {
    test.each(validIpv4s)('isIP("%s") returns true', value => {
      expect(validators.isIP(value, {version: 4})).toBe(true);
    });

    test.each(invalidIpv4s)('isIP("%s") returns false', value => {
      expect(validators.isIP(value, {version: 4})).toBe(false);
    });
  });

  describe('{version: 6}', () => {
    test.each(validIpv6s)('isIP("%s") returns true', value => {
      expect(validators.isIP(value, {version: 6})).toBe(true);
    });

    test.each(invalidIpv6s)('isIP("%s") returns false', value => {
      expect(validators.isIP(value, {version: 6})).toBe(false);
    });
  });

  describe('{allowRange: true}', () => {
    test.each([...validIpv4Ranges, ...validIpv6Ranges])('isIP("%s") returns true', value => {
      expect(validators.isIP(value, {allowRange: true})).toBe(true);
    });

    test.each(invalidIpRanges)('isIP("%s") returns false', value => {
      expect(validators.isIP(value, {allowRange: true})).toBe(false);
    });
  });

  describe('{allowRange: true, version: 4}', () => {
    test.each([...validIpv4s, ...validIpv4Ranges])('isIP("%s") returns true', value => {
      expect(validators.isIP(value, {allowRange: true, version: 4})).toBe(true);
    });

    test.each(invalidIpv4Ranges)('isIP("%s") returns false', value => {
      expect(validators.isIP(value, {allowRange: true, version: 4})).toBe(false);
    });
  });

  describe('{allowRange: true, version: 6}', () => {
    test.each([...validIpv6s, ...validIpv6Ranges])('isIP("%s") returns true', value => {
      expect(validators.isIP(value, {allowRange: true, version: 6})).toBe(true);
    });

    test.each(invalidIpv6Ranges)('isIP("%s") returns false', value => {
      expect(validators.isIP(value, {allowRange: true, version: 6})).toBe(false);
    });
  });
});
