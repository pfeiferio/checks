import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'
import {checkTimeGt} from '../../dist/check-constraints/checkTimeGt.js'

describe('checkTimeGt', () => {

  describe('valid', () => {
    it('accepts time greater than compareTime', () => {
      assert.equal(checkTimeGt('10:00', '08:00'), '10:00:00')
    })

    it('accepts time with seconds greater than compareTime', () => {
      assert.equal(checkTimeGt('10:00:01', '10:00:00'), '10:00:01')
    })

    it('accepts short format', () => {
      assert.equal(checkTimeGt('09:00', '08:00'), '09:00:00')
    })
  })

  describe('invalid', () => {
    it('throws when time equals compareTime', () => {
      assert.throws(
        () => checkTimeGt('08:00', '08:00'),
        (err) => err.code === 'time.gtFailed'
      )
    })

    it('throws when time is less than compareTime', () => {
      assert.throws(
        () => checkTimeGt('07:00', '08:00'),
        (err) => err.code === 'time.gtFailed'
      )
    })

    it('throws on invalid value format', () => {
      assert.throws(
        () => checkTimeGt('8:00', '08:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on invalid compareTime format', () => {
      assert.throws(
        () => checkTimeGt('10:00', '8:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on non-string value', () => {
      assert.throws(
        () => checkTimeGt(null, '08:00'),
        (err) => err.code === 'time.expectedString'
      )
    })
  })

})
