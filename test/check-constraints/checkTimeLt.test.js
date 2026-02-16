import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'
import {checkTimeLt} from '../../dist/check-constraints/checkTimeLt.js'

describe('checkTimeLt', () => {

  describe('valid', () => {
    it('accepts time less than compareTime', () => {
      assert.equal(checkTimeLt('07:00', '08:00'), '07:00:00')
    })

    it('accepts time with seconds less than compareTime', () => {
      assert.equal(checkTimeLt('10:00:00', '10:00:01'), '10:00:00')
    })

    it('accepts short format', () => {
      assert.equal(checkTimeLt('07:00', '09:00'), '07:00:00')
    })
  })

  describe('invalid', () => {
    it('throws when time equals compareTime', () => {
      assert.throws(
        () => checkTimeLt('08:00', '08:00'),
        (err) => err.code === 'time.ltFailed'
      )
    })

    it('throws when time is greater than compareTime', () => {
      assert.throws(
        () => checkTimeLt('10:00', '08:00'),
        (err) => err.code === 'time.ltFailed'
      )
    })

    it('throws on invalid value format', () => {
      assert.throws(
        () => checkTimeLt('8:00', '08:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on invalid compareTime format', () => {
      assert.throws(
        () => checkTimeLt('07:00', '8:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on non-string value', () => {
      assert.throws(
        () => checkTimeLt(null, '08:00'),
        (err) => err.code === 'time.expectedString'
      )
    })
  })

})
