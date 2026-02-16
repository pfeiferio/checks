import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkIpV4} from '../../dist/check-formats/checkIpV4.js'

describe('checkIpV4', () => {

  describe('valid', () => {
    it('accepts a valid ipv4', () => {
      assert.equal(checkIpV4('192.168.1.1'), '192.168.1.1')
    })

    it('accepts all zeros', () => {
      assert.equal(checkIpV4('0.0.0.0'), '0.0.0.0')
    })

    it('accepts broadcast', () => {
      assert.equal(checkIpV4('255.255.255.255'), '255.255.255.255')
    })

    it('accepts loopback', () => {
      assert.equal(checkIpV4('127.0.0.1'), '127.0.0.1')
    })

    it('accepts single digit octets', () => {
      assert.equal(checkIpV4('1.2.3.4'), '1.2.3.4')
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkIpV4(123),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkIpV4(null),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkIpV4(undefined),
        (err) => err.code === 'string.expected'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on too few octets', () => {
      assert.throws(
        () => checkIpV4('192.168.1'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on too many octets', () => {
      assert.throws(
        () => checkIpV4('192.168.1.1.1'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on empty string', () => {
      assert.throws(
        () => checkIpV4(''),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on non-numeric octets', () => {
      assert.throws(
        () => checkIpV4('192.168.1.x'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on empty octet', () => {
      assert.throws(
        () => checkIpV4('192.168..1'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on leading zero', () => {
      assert.throws(
        () => checkIpV4('192.168.01.1'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on spaces', () => {
      assert.throws(
        () => checkIpV4('192.168.1. 1'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })

    it('throws on leading zeros in multiple octets', () => {
      assert.throws(
        () => checkIpV4('192.168.001.001'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })
  })

  describe('invalid values', () => {
    it('throws on octet > 255', () => {
      assert.throws(
        () => checkIpV4('192.168.1.256'),
        (err) => err.code === 'ipv4.invalidValue'
      )
    })

    it('throws on negative octet', () => {
      assert.throws(
        () => checkIpV4('192.168.1.-1'),
        (err) => err.code === 'ipv4.invalidFormat'
      )
    })
  })

})
