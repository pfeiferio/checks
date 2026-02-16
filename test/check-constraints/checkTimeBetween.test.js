import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkTimeBetween} from '../../dist/check-constraints/checkTimeBetween.js'
import {TEMPLATE_TIME, TEMPLATE_TIME_SHORT} from '../../dist/utils/utils.js'

describe('checkTimeBetween', () => {

  describe('valid (inclusive, default)', () => {
    it('accepts time within range', () => {
      assert.equal(checkTimeBetween('10:00', '08:00', '12:00'), '10:00:00')
    })

    it('accepts time equal to min', () => {
      assert.equal(checkTimeBetween('08:00', '08:00', '12:00'), '08:00:00')
    })

    it('accepts time equal to max', () => {
      assert.equal(checkTimeBetween('12:00', '08:00', '12:00'), '12:00:00')
    })

    it('accepts time with seconds within range', () => {
      assert.equal(checkTimeBetween('10:00:30', '08:00:00', '12:00:00'), '10:00:30')
    })

    it('accepts time equal to min with seconds', () => {
      assert.equal(checkTimeBetween('08:00:00', '08:00:00', '12:00:00'), '08:00:00')
    })

    it('accepts time equal to max with seconds', () => {
      assert.equal(checkTimeBetween('12:00:00', '08:00:00', '12:00:00'), '12:00:00')
    })
  })

  describe('valid (exclusive)', () => {
    it('accepts time within range exclusive', () => {
      assert.equal(checkTimeBetween('10:00', '08:00', '12:00', [TEMPLATE_TIME_SHORT, TEMPLATE_TIME], false), '10:00:00')
    })
  })

  describe('out of range (inclusive)', () => {
    it('throws when time is before min', () => {
      assert.throws(
        () => checkTimeBetween('07:00', '08:00', '12:00'),
        (err) => err.code === 'time.outOfRange'
      )
    })

    it('throws when time is after max', () => {
      assert.throws(
        () => checkTimeBetween('13:00', '08:00', '12:00'),
        (err) => err.code === 'time.outOfRange'
      )
    })
  })

  describe('out of range (exclusive)', () => {
    it('throws when time equals min', () => {
      assert.throws(
        () => checkTimeBetween('08:00', '08:00', '12:00', [TEMPLATE_TIME_SHORT, TEMPLATE_TIME], false),
        (err) => err.code === 'time.outOfRange'
      )
    })

    it('throws when time equals max', () => {
      assert.throws(
        () => checkTimeBetween('12:00', '08:00', '12:00', [TEMPLATE_TIME_SHORT, TEMPLATE_TIME], false),
        (err) => err.code === 'time.outOfRange'
      )
    })
  })

  describe('invalid value', () => {
    it('throws on invalid time format', () => {
      assert.throws(
        () => checkTimeBetween('8:00', '08:00', '12:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on invalid min format', () => {
      assert.throws(
        () => checkTimeBetween('10:00', '8:00', '12:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on invalid max format', () => {
      assert.throws(
        () => checkTimeBetween('10:00', '08:00', '12:0'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on non-string value', () => {
      assert.throws(
        () => checkTimeBetween(null, '08:00', '12:00'),
        (err) => err.code === 'time.expectedString'
      )
    })
  })
})
