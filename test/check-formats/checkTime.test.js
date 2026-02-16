import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkTime} from '../../dist/check-formats/checkTime.js'

describe('checkTime', () => {

  describe('valid times', () => {
    it('accepts hh:mm and returns hh:mm:ss', () => {
      assert.equal(checkTime('08:30'), '08:30:00')
    })

    it('accepts hh:mm:ss and returns hh:mm:ss', () => {
      assert.equal(checkTime('08:30:45'), '08:30:45')
    })

    it('accepts midnight', () => {
      assert.equal(checkTime('00:00'), '00:00:00')
    })

    it('accepts end of day', () => {
      assert.equal(checkTime('23:59:59'), '23:59:59')
    })

    it('accepts single digit hour padded', () => {
      assert.equal(checkTime('01:00'), '01:00:00')
    })

    it('accepts zero seconds', () => {
      assert.equal(checkTime('12:00:00'), '12:00:00')
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkTime(123),
        (err) => err.code === 'time.expectedString'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkTime(null),
        (err) => err.code === 'time.expectedString'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkTime(undefined),
        (err) => err.code === 'time.expectedString'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on empty string', () => {
      assert.throws(
        () => checkTime(''),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on missing padding', () => {
      assert.throws(
        () => checkTime('8:30'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on missing padding in minutes', () => {
      assert.throws(
        () => checkTime('08:5'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on missing padding in seconds', () => {
      assert.throws(
        () => checkTime('08:05:5'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on too many parts', () => {
      assert.throws(
        () => checkTime('08:30:00:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on non-numeric values', () => {
      assert.throws(
        () => checkTime('ab:cd'),
        (err) => err.code === 'time.invalidFormat'
      )
    })
  })

  describe('invalid values', () => {
    it('throws on hours > 23', () => {
      assert.throws(
        () => checkTime('24:00'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on minutes > 59', () => {
      assert.throws(
        () => checkTime('08:60'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on seconds > 59', () => {
      assert.throws(
        () => checkTime('08:30:60'),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on negative time', () => {
      assert.throws(
        () => checkTime('-08:30'),
        (err) => err.code === 'time.invalidFormat'
      )
    })
  })

  describe('templates', () => {
    it('throws on hh:mm when only TEMPLATE_TIME allowed', () => {
      assert.throws(
        () => checkTime('08:30', ['hh:mm:ss']),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('throws on hh:mm:ss when only TEMPLATE_TIME_SHORT allowed', () => {
      assert.throws(
        () => checkTime('08:30:00', ['hh:mm']),
        (err) => err.code === 'time.invalidFormat'
      )
    })

    it('accepts hh:mm when TEMPLATE_TIME_SHORT allowed', () => {
      assert.equal(checkTime('08:30', ['hh:mm']), '08:30:00')
    })

    it('accepts hh:mm:ss when TEMPLATE_TIME allowed', () => {
      assert.equal(checkTime('08:30:00', ['hh:mm:ss']), '08:30:00')
    })
  })

})
