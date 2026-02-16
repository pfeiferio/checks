import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

// Pfad anpassen!
import {checkUrl, checkUrlRaw} from '../../dist/check-formats/checkUrl.js'

describe('checkUrlRaw', () => {

  describe('valid Urls', () => {
    it('accepts a simple https Url', () => {
      assert.equal(checkUrlRaw('https://example.com'), 'https://example.com/')
    })

    it('accepts a simple http Url', () => {
      assert.equal(checkUrlRaw('http://example.com'), 'http://example.com/')
    })

    it('accepts Url with path', () => {
      assert.equal(checkUrlRaw('https://example.com/foo/bar'), 'https://example.com/foo/bar')
    })

    it('accepts Url with query string', () => {
      assert.equal(checkUrlRaw('https://example.com?foo=bar'), 'https://example.com/?foo=bar')
    })

    it('accepts Url with port', () => {
      assert.equal(checkUrlRaw('https://example.com:8080/path'), 'https://example.com:8080/path')
    })

    it('accepts Url with hash', () => {
      assert.equal(checkUrlRaw('https://example.com#section'), 'https://example.com/#section')
    })

    it('accepts ftp when in allowedProtocols', () => {
      assert.equal(checkUrlRaw('ftp://files.example.com', ['ftp']), 'ftp://files.example.com/')
    })

    it('accepts Url instance', () => {
      const Url = new URL('https://example.com/path')
      assert.equal(checkUrlRaw(Url), 'https://example.com/path')
    })

    it('accepts allowedProtocols with trailing colon', () => {
      assert.doesNotThrow(() => checkUrlRaw('https://example.com', ['https:']))
    })

    it('accepts allowedProtocols without trailing colon', () => {
      assert.doesNotThrow(() => checkUrlRaw('https://example.com', ['https']))
    })
  })

  describe('missing protocol', () => {
    it('throws on Url without protocol', () => {
      assert.throws(
        () => checkUrlRaw('example.com'),
        (err) => err.code === 'url.missingProtocol'
      )
    })

    it('throws on www Url without protocol', () => {
      assert.throws(
        () => checkUrlRaw('www.example.com'),
        (err) => err.code === 'url.missingProtocol'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on triple slash', () => {
      assert.throws(
        () => checkUrlRaw('https:///foo'),
        (err) => err.code === 'url.invalid'
      )
    })

    it('throws on empty string', () => {
      assert.throws(
        () => checkUrlRaw(''),
        (err) => err.code === 'url.missingProtocol'
      )
    })

    it('throws on random string', () => {
      assert.throws(
        () => checkUrlRaw('not a Url at all'),
        (err) => err.code === 'url.missingProtocol'
      )
    })

    it('throws on invalid ipv6', () => {
      assert.throws(
        () => checkUrlRaw('http://[invalid'),
        (err) => err.code === 'url.invalid'
      )
    })

    it('throws on missing host', () => {
      assert.throws(
        () => checkUrlRaw('http://'),
        (err) => err.code === 'url.invalid'
      )
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkUrlRaw(123),
        (err) => err.code === 'url.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkUrlRaw(null),
        (err) => err.code === 'url.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkUrlRaw(undefined),
        (err) => err.code === 'url.expected'
      )
    })

    it('throws on object', () => {
      assert.throws(
        () => checkUrlRaw({}),
        (err) => err.code === 'url.expected'
      )
    })
  })

  describe('protocol whitelist', () => {
    it('throws when protocol not in allowedProtocols', () => {
      assert.throws(
        () => checkUrlRaw('ftp://example.com', ['http', 'https']),
        (err) => err.code === 'url.invalidProtocol'
      )
    })

    it('accepts any protocol when allowedProtocols is undefined', () => {
      assert.doesNotThrow(() => checkUrlRaw('ftp://example.com'))
      assert.doesNotThrow(() => checkUrlRaw('ws://example.com'))
      assert.doesNotThrow(() => checkUrlRaw('custom://example.com'))
    })
  })

  describe('normalization', () => {
    it('returns normalized href', () => {
      // Url-API normalisiert trailing slash
      assert.equal(checkUrlRaw('https://example.com'), 'https://example.com/')
    })

    it('returns normalized encoded characters', () => {
      assert.equal(
        checkUrlRaw('https://example.com/path with spaces'),
        'https://example.com/path%20with%20spaces'
      )
    })
  })

})

describe('checkUrl', () => {

  describe('valid', () => {
    it('accepts https url', () => {
      assert.equal(checkUrl('https://example.com'), 'https://example.com/')
    })

    it('accepts http url', () => {
      assert.equal(checkUrl('http://example.com'), 'http://example.com/')
    })

    it('accepts https url with path', () => {
      assert.equal(checkUrl('https://example.com/foo/bar'), 'https://example.com/foo/bar')
    })

    it('accepts https url with port', () => {
      assert.equal(checkUrl('https://example.com:8080'), 'https://example.com:8080/')
    })

    it('accepts URL instance', () => {
      assert.equal(checkUrl(new URL('https://example.com')), 'https://example.com/')
    })
  })

  describe('invalid protocol', () => {
    it('throws on ftp', () => {
      assert.throws(
        () => checkUrl('ftp://example.com'),
        (err) => err.code === 'url.invalidProtocol'
      )
    })

    it('throws on ws', () => {
      assert.throws(
        () => checkUrl('ws://example.com'),
        (err) => err.code === 'url.invalidProtocol'
      )
    })

    it('throws on javascript', () => {
      assert.throws(
        () => checkUrl('javascript:alert(1)'),
        (err) => err.code === 'url.missingProtocol'
      )
    })
  })

  describe('missing protocol', () => {
    it('throws on url without protocol', () => {
      assert.throws(
        () => checkUrl('example.com'),
        (err) => err.code === 'url.missingProtocol'
      )
    })

    it('throws on www url without protocol', () => {
      assert.throws(
        () => checkUrl('www.example.com'),
        (err) => err.code === 'url.missingProtocol'
      )
    })
  })
})
