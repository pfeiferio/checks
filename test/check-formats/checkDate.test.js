import { strict as assert } from 'node:assert'
import { describe, it } from 'node:test'

import { checkDate } from '../../dist/check-formats/checkDate.js'
import { TEMPLATE_DATE, TEMPLATE_DATE_TIME, TEMPLATE_DATE_TIME_SHORT } from '../../dist/utils/utils.js'

describe('checkDate', () => {

  describe('valid dates (TEMPLATE_DATE)', () => {
    it('accepts YYYY-MM-DD and returns with time', () => {
      assert.equal(checkDate('2024-01-15'), '2024-01-15 00:00:00')
    })

    it('accepts end of year', () => {
      assert.equal(checkDate('2024-12-31'), '2024-12-31 00:00:00')
    })

    it('accepts start of year', () => {
      assert.equal(checkDate('2024-01-01'), '2024-01-01 00:00:00')
    })

    it('accepts leap day', () => {
      assert.equal(checkDate('2024-02-29'), '2024-02-29 00:00:00')
    })
  })

  describe('valid dates (TEMPLATE_DATE_TIME_SHORT)', () => {
    it('accepts YYYY-MM-DD hh:mm and returns with seconds', () => {
      assert.equal(checkDate('2024-01-15 08:30'), '2024-01-15 08:30:00')
    })

    it('accepts midnight short', () => {
      assert.equal(checkDate('2024-01-15 00:00'), '2024-01-15 00:00:00')
    })

    it('accepts end of day short', () => {
      assert.equal(checkDate('2024-01-15 23:59'), '2024-01-15 23:59:00')
    })
  })

  describe('valid dates (TEMPLATE_DATE_TIME)', () => {
    it('accepts YYYY-MM-DD hh:mm:ss', () => {
      assert.equal(checkDate('2024-01-15 08:30:45'), '2024-01-15 08:30:45')
    })

    it('accepts midnight full', () => {
      assert.equal(checkDate('2024-01-15 00:00:00'), '2024-01-15 00:00:00')
    })

    it('accepts end of day full', () => {
      assert.equal(checkDate('2024-01-15 23:59:59'), '2024-01-15 23:59:59')
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkDate(123),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkDate(null),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkDate(undefined),
        (err) => err.code === 'string.expected'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on too many spaces', () => {
      assert.throws(
        () => checkDate('2024-01-15 08:30 00'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on wrong date separator', () => {
      assert.throws(
        () => checkDate('2024/01/15'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on missing padding in month', () => {
      assert.throws(
        () => checkDate('2024-1-15'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on missing padding in day', () => {
      assert.throws(
        () => checkDate('2024-01-5'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on non-numeric date parts', () => {
      assert.throws(
        () => checkDate('abcd-01-15'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on non-numeric time parts', () => {
      assert.throws(
        () => checkDate('2024-01-15 ab:cd'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on missing padding in hours', () => {
      assert.throws(
        () => checkDate('2024-01-15 8:30'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on missing padding in minutes', () => {
      assert.throws(
        () => checkDate('2024-01-15 08:5'),
        (err) => err.code === 'date.invalidFormat'
      )
    })
  })

  describe('invalid values', () => {
    it('throws on invalid leap day', () => {
      assert.throws(
        () => checkDate('2023-02-29'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on month > 12', () => {
      assert.throws(
        () => checkDate('2024-13-01'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on day > 31', () => {
      assert.throws(
        () => checkDate('2024-01-32'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on hours > 23', () => {
      assert.throws(
        () => checkDate('2024-01-15 24:00'),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on minutes > 59', () => {
      assert.throws(
        () => checkDate('2024-01-15 08:60'),
        (err) => err.code === 'date.invalidFormat'
      )
    })
  })

  describe('templates', () => {
    it('throws on YYYY-MM-DD when only TEMPLATE_DATE_TIME allowed', () => {
      assert.throws(
        () => checkDate('2024-01-15', [TEMPLATE_DATE_TIME]),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('throws on YYYY-MM-DD hh:mm when only TEMPLATE_DATE allowed', () => {
      assert.throws(
        () => checkDate('2024-01-15 08:30', [TEMPLATE_DATE]),
        (err) => err.code === 'date.invalidFormat'
      )
    })

    it('accepts only TEMPLATE_DATE when specified', () => {
      assert.equal(checkDate('2024-01-15', [TEMPLATE_DATE]), '2024-01-15 00:00:00')
    })

    it('accepts only TEMPLATE_DATE_TIME_SHORT when specified', () => {
      assert.equal(checkDate('2024-01-15 08:30', [TEMPLATE_DATE_TIME_SHORT]), '2024-01-15 08:30:00')
    })

    it('accepts only TEMPLATE_DATE_TIME when specified', () => {
      assert.equal(checkDate('2024-01-15 08:30:45', [TEMPLATE_DATE_TIME]), '2024-01-15 08:30:45')
    })
  })

})
