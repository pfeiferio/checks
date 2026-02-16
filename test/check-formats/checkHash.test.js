import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

// Pfad anpassen!
import {checkHash, checkHashMd5, checkHashSha1, checkHashSha256} from '../../dist/check-formats/checkHash.js'

describe('checkHash', () => {

  describe('valid hashes', () => {
    it('accepts a valid hex string without length', () => {
      assert.equal(checkHash('deadbeef'), 'deadbeef')
    })

    it('accepts uppercase and returns lowercase', () => {
      assert.equal(checkHash('DEADBEEF'), 'deadbeef')
    })

    it('accepts mixed case and returns lowercase', () => {
      assert.equal(checkHash('DeAdBeEf'), 'deadbeef')
    })

    it('accepts valid hash with exact length', () => {
      assert.equal(checkHash('deadbeef', 8), 'deadbeef')
    })

    it('accepts all hex characters', () => {
      assert.doesNotThrow(() => checkHash('0123456789abcdef'))
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkHash(123),
        (err) => err.code === 'hash.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkHash(null),
        (err) => err.code === 'hash.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkHash(undefined),
        (err) => err.code === 'hash.expected'
      )
    })

    it('throws on object', () => {
      assert.throws(
        () => checkHash({}),
        (err) => err.code === 'hash.expected'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on non-hex string', () => {
      assert.throws(
        () => checkHash('xyz'),
        (err) => err.code === 'hash.invalidFormat'
      )
    })

    it('throws on string with spaces', () => {
      assert.throws(
        () => checkHash('dead beef'),
        (err) => err.code === 'hash.invalidFormat'
      )
    })

    it('throws on empty string', () => {
      assert.throws(
        () => checkHash(''),
        (err) => err.code === 'hash.invalidFormat'
      )
    })

    it('throws on non-hex chars even with correct length', () => {
      assert.throws(
        () => checkHash('xyz', 3),
        (err) => err.code === 'hash.invalidFormat'
      )
    })
  })

  describe('invalid length', () => {
    it('throws when value is too short', () => {
      assert.throws(
        () => checkHash('dead', 8),
        (err) => err.code === 'hash.invalidLength' && err.context.expected === 8
      )
    })

    it('throws when value is too long', () => {
      assert.throws(
        () => checkHash('deadbeefdeadbeef', 8),
        (err) => err.code === 'hash.invalidLength' && err.context.expected === 8
      )
    })
  })

})

describe('checkHashMd5', () => {
  const VALID_MD5 = 'd41d8cd98f00b204e9800998ecf8427e'

  it('accepts a valid md5 hash', () => {
    assert.equal(checkHashMd5(VALID_MD5), VALID_MD5)
  })

  it('throws on wrong length', () => {
    assert.throws(
      () => checkHashMd5('deadbeef'),
      (err) => err.code === 'hash.invalidLength' && err.context.expected === 32
    )
  })

  it('throws on invalid format', () => {
    assert.throws(
      () => checkHashMd5('x'.repeat(32)),
      (err) => err.code === 'hash.invalidFormat'
    )
  })
})

describe('checkHashSha1', () => {
  const VALID_SHA1 = 'da39a3ee5e6b4b0d3255bfef95601890afd80709'

  it('accepts a valid sha1 hash', () => {
    assert.equal(checkHashSha1(VALID_SHA1), VALID_SHA1)
  })

  it('throws on wrong length', () => {
    assert.throws(
      () => checkHashSha1('deadbeef'),
      (err) => err.code === 'hash.invalidLength' && err.context.expected === 40
    )
  })

  it('throws on invalid format', () => {
    assert.throws(
      () => checkHashSha1('x'.repeat(40)),
      (err) => err.code === 'hash.invalidFormat'
    )
  })
})

describe('checkHashSha256', () => {
  const VALID_SHA256 = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'

  it('accepts a valid sha256 hash', () => {
    assert.equal(checkHashSha256(VALID_SHA256), VALID_SHA256)
  })

  it('throws on wrong length', () => {
    assert.throws(
      () => checkHashSha256('deadbeef'),
      (err) => err.code === 'hash.invalidLength' && err.context.expected === 64
    )
  })

  it('throws on invalid format', () => {
    assert.throws(
      () => checkHashSha256('x'.repeat(64)),
      (err) => err.code === 'hash.invalidFormat'
    )
  })
})
