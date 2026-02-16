import {strict as assert} from 'node:assert'
import {describe, it} from 'node:test'

import {checkMinValue} from '../../dist/check-constraints/checkMinValue.js'

describe('checkMinValue', () => {

  describe('valid', () => {
    it('accepts value greater than min', () => {
      assert.equal(checkMinValue(15, 10), 15)
    })

    it('accepts value equal to min', () => {
      assert.equal(checkMinValue(10, 10), 10)
    })

    it('accepts zero', () => {
      assert.equal(checkMinValue(0, 0), 0)
    })

    it('accepts negative value equal to min', () => {
      assert.equal(checkMinValue(-5, -5), -5)
    })

    it('accepts float', () => {
      assert.equal(checkMinValue(1.6, 1.5), 1.6)
    })

    it('accepts float equal to min', () => {
      assert.equal(checkMinValue(1.5, 1.5), 1.5)
    })
  })

  describe('invalid', () => {
    it('throws when value is less than min', () => {
      assert.throws(
        () => checkMinValue(9, 10),
        (err) => err.code === 'number.minValue' && err.context.min === 10
      )
    })

    it('throws when value is one below min', () => {
      assert.throws(
        () => checkMinValue(9, 10),
        (err) => err.code === 'number.minValue'
      )
    })

    it('throws when negative value is below negative min', () => {
      assert.throws(
        () => checkMinValue(-6, -5),
        (err) => err.code === 'number.minValue' && err.context.min === -5
      )
    })

    it('throws when float is below min', () => {
      assert.throws(
        () => checkMinValue(1.4, 1.5),
        (err) => err.code === 'number.minValue'
      )
    })
  })

  describe('invalid type', () => {
    it('throws on string', () => {
      assert.throws(
        () => checkMinValue('10', 10),
        (err) => err.code === 'number.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkMinValue(null, 10),
        (err) => err.code === 'number.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkMinValue(undefined, 10),
        (err) => err.code === 'number.expected'
      )
    })

    it('throws on array', () => {
      assert.throws(
        () => checkMinValue([], 10),
        (err) => err.code === 'number.expected'
      )
    })
  })

})
