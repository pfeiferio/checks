import { strict as assert } from 'node:assert'
import { describe, it } from 'node:test'

import { checkMinCount } from '../../dist/check-constraints/checkMinCount.js'

describe('checkMinCount', () => {

  describe('valid', () => {
    it('accepts array with more elements than min', () => {
      assert.deepEqual(checkMinCount([1, 2, 3, 4], 3), [1, 2, 3, 4])
    })

    it('accepts array with exactly min elements', () => {
      assert.deepEqual(checkMinCount([1, 2, 3], 3), [1, 2, 3])
    })

    it('accepts empty array with min of 0', () => {
      assert.deepEqual(checkMinCount([], 0), [])
    })

    it('accepts array of strings', () => {
      assert.deepEqual(checkMinCount(['a', 'b'], 2), ['a', 'b'])
    })

    it('accepts array of objects', () => {
      const arr = [{ id: 1 }, { id: 2 }]
      assert.deepEqual(checkMinCount(arr, 2), arr)
    })
  })

  describe('invalid', () => {
    it('throws when array has fewer elements than min', () => {
      assert.throws(
        () => checkMinCount([1, 2], 3),
        (err) => err.code === 'array.minCount' && err.context.min === 3
      )
    })

    it('throws when array has one too few elements', () => {
      assert.throws(
        () => checkMinCount([1, 2], 3),
        (err) => err.code === 'array.minCount'
      )
    })

    it('throws when array is empty and min is 1', () => {
      assert.throws(
        () => checkMinCount([], 1),
        (err) => err.code === 'array.minCount' && err.context.min === 1
      )
    })
  })

  describe('invalid type', () => {
    it('throws on string', () => {
      assert.throws(
        () => checkMinCount('foo', 3),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws on number', () => {
      assert.throws(
        () => checkMinCount(123, 3),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkMinCount(null, 3),
        (err) => err.code === 'array.expected'
      )
    })

    it('throws on object', () => {
      assert.throws(
        () => checkMinCount({}, 3),
        (err) => err.code === 'array.expected'
      )
    })
  })

})
