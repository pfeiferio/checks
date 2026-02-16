import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkDuration} from '../../dist/check-formats/checkDuration.js'
import {TEMPLATE_DURATION, TEMPLATE_DURATION_SHORT} from '../../dist/utils/utils.js'

describe('checkDuration', () => {

  describe('valid durations (TEMPLATE_DURATION_SHORT)', () => {
    it('accepts hh:mm and returns seconds', () => {
      assert.equal(checkDuration('01:30'), 5400)
    })

    it('accepts 00:00', () => {
      assert.equal(checkDuration('00:00'), 0)
    })

    it('accepts 00:01', () => {
      assert.equal(checkDuration('00:01'), 60)
    })

    it('accepts hours > 23 (duration mode)', () => {
      assert.equal(checkDuration('25:00'), 90000)
    })
  })

  describe('valid durations (TEMPLATE_DURATION)', () => {
    it('accepts hh:mm:ss and returns seconds', () => {
      assert.equal(checkDuration('01:30:45'), 5445)
    })

    it('accepts 00:00:00', () => {
      assert.equal(checkDuration('00:00:00'), 0)
    })

    it('accepts 00:00:01', () => {
      assert.equal(checkDuration('00:00:01'), 1)
    })

    it('accepts hours > 23 with seconds', () => {
      assert.equal(checkDuration('25:00:00'), 90000)
    })
  })

  describe('negative durations', () => {
    it('accepts negative hh:mm', () => {
      assert.equal(checkDuration('-01:30'), -5400)
    })

    it('accepts negative hh:mm:ss', () => {
      assert.equal(checkDuration('-01:30:45'), -5445)
    })

    it('throws on -00:00', () => {
      assert.throws(
        () => checkDuration('-00:00'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkDuration(123),
        (err) => err.code === 'duration.expectedString'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkDuration(null),
        (err) => err.code === 'duration.expectedString'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkDuration(undefined),
        (err) => err.code === 'duration.expectedString'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on empty string', () => {
      assert.throws(
        () => checkDuration(''),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on missing padding in hours', () => {
      assert.throws(
        () => checkDuration('1:30'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on missing padding in minutes', () => {
      assert.throws(
        () => checkDuration('01:5'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on missing padding in seconds', () => {
      assert.throws(
        () => checkDuration('01:30:5'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on non-numeric values', () => {
      assert.throws(
        () => checkDuration('ab:cd'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on too many parts', () => {
      assert.throws(
        () => checkDuration('01:30:00:00'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })
  })

  describe('invalid values', () => {
    it('throws on minutes > 59', () => {
      assert.throws(
        () => checkDuration('01:60'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on seconds > 59', () => {
      assert.throws(
        () => checkDuration('01:30:60'),
        (err) => err.code === 'duration.invalidFormat'
      )
    })
  })

  describe('templates', () => {
    it('throws on hh:mm when only TEMPLATE_DURATION allowed', () => {
      assert.throws(
        () => checkDuration('01:30', [TEMPLATE_DURATION]),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('throws on hh:mm:ss when only TEMPLATE_DURATION_SHORT allowed', () => {
      assert.throws(
        () => checkDuration('01:30:00', [TEMPLATE_DURATION_SHORT]),
        (err) => err.code === 'duration.invalidFormat'
      )
    })

    it('accepts hh:mm when TEMPLATE_DURATION_SHORT specified', () => {
      assert.equal(checkDuration('01:30', [TEMPLATE_DURATION_SHORT]), 5400)
    })

    it('accepts hh:mm:ss when TEMPLATE_DURATION specified', () => {
      assert.equal(checkDuration('01:30:00', [TEMPLATE_DURATION]), 5400)
    })
  })

})
