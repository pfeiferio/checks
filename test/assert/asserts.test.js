import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {
  assertDate,
  assertDuration,
  assertEmail,
  assertHash,
  assertHashMd5,
  assertHashSha1,
  assertHashSha256,
  assertInArray,
  assertIpV4,
  assertMaxCount,
  assertMaxLength,
  assertMaxValue,
  assertMinCount,
  assertMinLength,
  assertMinValue,
  assertTime,
  assertUrl,
  assertUrlRaw,
  assertUuidV4
} from '../../dist/asserts/asserts.js'

describe('asserts – smoke tests', () => {

  it('assertDate passes on valid input', () => assert.doesNotThrow(() => assertDate('2024-01-15')))
  it('assertDate throws on invalid input', () => assert.throws(() => assertDate('not-a-date')))

  it('assertTime passes on valid input', () => assert.doesNotThrow(() => assertTime('08:30')))
  it('assertTime throws on invalid input', () => assert.throws(() => assertTime('99:99')))

  it('assertDuration passes on valid input', () => assert.doesNotThrow(() => assertDuration('01:30')))
  it('assertDuration throws on invalid input', () => assert.throws(() => assertDuration(123)))

  it('assertEmail passes on valid input', () => assert.doesNotThrow(() => assertEmail('user@example.com')))
  it('assertEmail throws on invalid input', () => assert.throws(() => assertEmail('not-an-email')))

  it('assertUuidV4 passes on valid input', () => assert.doesNotThrow(() => assertUuidV4('550e8400-e29b-41d4-a716-446655440000')))
  it('assertUuidV4 throws on invalid input', () => assert.throws(() => assertUuidV4('not-a-uuid')))

  it('assertIpV4 passes on valid input', () => assert.doesNotThrow(() => assertIpV4('192.168.1.1')))
  it('assertIpV4 throws on invalid input', () => assert.throws(() => assertIpV4('999.999.999.999')))

  it('assertUrl passes on valid input', () => assert.doesNotThrow(() => assertUrl('https://example.com')))
  it('assertUrl throws on invalid input', () => assert.throws(() => assertUrl('not-a-url')))

  it('assertUrlRaw passes on valid input', () => assert.doesNotThrow(() => assertUrlRaw('ftp://example.com')))
  it('assertUrlRaw throws on invalid input', () => assert.throws(() => assertUrlRaw('example.com')))

  it('assertHash passes on valid input', () => assert.doesNotThrow(() => assertHash('deadbeef')))
  it('assertHash throws on invalid input', () => assert.throws(() => assertHash('xyz')))

  it('assertHashMd5 passes on valid input', () => assert.doesNotThrow(() => assertHashMd5('d41d8cd98f00b204e9800998ecf8427e')))
  it('assertHashMd5 throws on invalid input', () => assert.throws(() => assertHashMd5('deadbeef')))

  it('assertHashSha1 passes on valid input', () => assert.doesNotThrow(() => assertHashSha1('da39a3ee5e6b4b0d3255bfef95601890afd80709')))
  it('assertHashSha1 throws on invalid input', () => assert.throws(() => assertHashSha1('deadbeef')))

  it('assertHashSha256 passes on valid input', () => assert.doesNotThrow(() => assertHashSha256('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')))
  it('assertHashSha256 throws on invalid input', () => assert.throws(() => assertHashSha256('deadbeef')))

  it('assertMinValue passes on valid input', () => assert.doesNotThrow(() => assertMinValue(10, 5)))
  it('assertMinValue throws on invalid input', () => assert.throws(() => assertMinValue(1, 5)))

  it('assertMaxValue passes on valid input', () => assert.doesNotThrow(() => assertMaxValue(3, 5)))
  it('assertMaxValue throws on invalid input', () => assert.throws(() => assertMaxValue(10, 5)))

  it('assertMinLength passes on valid input', () => assert.doesNotThrow(() => assertMinLength('abc', 3)))
  it('assertMinLength throws on invalid input', () => assert.throws(() => assertMinLength('ab', 3)))

  it('assertMaxLength passes on valid input', () => assert.doesNotThrow(() => assertMaxLength('abc', 5)))
  it('assertMaxLength throws on invalid input', () => assert.throws(() => assertMaxLength('abcdef', 5)))

  it('assertMinCount passes on valid input', () => assert.doesNotThrow(() => assertMinCount([1, 2, 3], 3)))
  it('assertMinCount throws on invalid input', () => assert.throws(() => assertMinCount([1], 3)))

  it('assertMaxCount passes on valid input', () => assert.doesNotThrow(() => assertMaxCount([1, 2], 3)))
  it('assertMaxCount throws on invalid input', () => assert.throws(() => assertMaxCount([1, 2, 3, 4], 3)))

  it('assertInArray passes on valid input', () => assert.doesNotThrow(() => assertInArray('foo', ['foo', 'bar'])))
  it('assertInArray throws on invalid input', () => assert.throws(() => assertInArray('x', ['foo', 'bar'])))

})
