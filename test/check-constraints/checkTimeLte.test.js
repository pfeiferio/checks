import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'
import {checkTimeLte} from '../../dist/check-constraints/checkTimeLte.js'

describe('checkTimeLte', () => {

  describe('valid', () => {
    it('accepts time less than compareTime', () => {
      assert.equal(checkTimeLte('07:00', '08:00'), '07:00:00')
    })

    it('accepts time equal to compareTime', () => {
      assert.equal(checkTimeLte('08:00', '08:00'), '08:00:00')
    })

    it('accepts time with seconds equal to compareTime', () => {
      assert.equal(checkTimeLte('10:00:00', '10:00:00'), '10:00:00')
    })
  })

  describe('invalid', () => {
    it('throws when time is greater than compareTime', () => {
      assert.throws(
        () => checkTimeLte('10:00', '08:00'),
        (err) => err.code === 'time.lteFailed'
      )
    })

    it('throws on invalid value format', () => {
      assert.throws(
        () => checkTimeLte('8:00', '08:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on invalid compareTime format', () => {
      assert.throws(
        () => checkTimeLte('10:00', '8:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on non-string value', () => {
      assert.throws(
        () => checkTimeLte(null, '08:00'),
        (err) => err.code === 'time.expectedString'
      )
    })
  })

})
