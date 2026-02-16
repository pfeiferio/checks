import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'
import {checkTimeGte} from '../../dist/check-constraints/checkTimeGte.js'

describe('checkTimeGte', () => {

  describe('valid', () => {
    it('accepts time greater than compareTime', () => {
      assert.equal(checkTimeGte('10:00', '08:00'), '10:00:00')
    })

    it('accepts time equal to compareTime', () => {
      assert.equal(checkTimeGte('08:00', '08:00'), '08:00:00')
    })

    it('accepts time with seconds equal to compareTime', () => {
      assert.equal(checkTimeGte('10:00:00', '10:00:00'), '10:00:00')
    })
  })

  describe('invalid', () => {
    it('throws when time is less than compareTime', () => {
      assert.throws(
        () => checkTimeGte('07:00', '08:00'),
        (err) => err.code === 'time.gteFailed'
      )
    })

    it('throws on invalid value format', () => {
      assert.throws(
        () => checkTimeGte('8:00', '08:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on invalid compareTime format', () => {
      assert.throws(
        () => checkTimeGte('10:00', '8:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on non-string value', () => {
      assert.throws(
        () => checkTimeGte(null, '08:00'),
        (err) => err.code === 'time.expectedString'
      )
    })
  })

})
