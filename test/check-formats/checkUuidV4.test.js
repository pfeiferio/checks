import { strict as assert } from 'node:assert'
import { describe, it } from 'node:test'

import { checkUuidV4 } from '../../dist/check-formats/checkUuidV4.js'

describe('checkUuidV4', () => {

  describe('valid uuids', () => {
    it('accepts a valid uuid v4', () => {
      assert.equal(
        checkUuidV4('550e8400-e29b-41d4-a716-446655440000'),
        '550e8400-e29b-41d4-a716-446655440000'
      )
    })

    it('accepts uppercase and returns lowercase', () => {
      assert.equal(
        checkUuidV4('550E8400-E29B-41D4-A716-446655440000'),
        '550e8400-e29b-41d4-a716-446655440000'
      )
    })

    it('accepts mixed case and returns lowercase', () => {
      assert.equal(
        checkUuidV4('550e8400-E29B-41d4-A716-446655440000'),
        '550e8400-e29b-41d4-a716-446655440000'
      )
    })

    it('accepts all valid variants (8,9,a,b)', () => {
      assert.doesNotThrow(() => checkUuidV4('550e8400-e29b-41d4-8716-446655440000'))
      assert.doesNotThrow(() => checkUuidV4('550e8400-e29b-41d4-9716-446655440000'))
      assert.doesNotThrow(() => checkUuidV4('550e8400-e29b-41d4-a716-446655440000'))
      assert.doesNotThrow(() => checkUuidV4('550e8400-e29b-41d4-b716-446655440000'))
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkUuidV4(123),
        (err) => err.code === 'uuid.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkUuidV4(null),
        (err) => err.code === 'uuid.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkUuidV4(undefined),
        (err) => err.code === 'uuid.expected'
      )
    })

    it('throws on object', () => {
      assert.throws(
        () => checkUuidV4({}),
        (err) => err.code === 'uuid.expected'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on empty string', () => {
      assert.throws(
        () => checkUuidV4(''),
        (err) => err.code === 'uuid.invalidFormat'
      )
    })

    it('throws on missing hyphens', () => {
      assert.throws(
        () => checkUuidV4('550e8400e29b41d4a716446655440000'),
        (err) => err.code === 'uuid.invalidFormat'
      )
    })

    it('throws on wrong hyphen positions', () => {
      assert.throws(
        () => checkUuidV4('550e840-0e29b-41d4-a716-446655440000'),
        (err) => err.code === 'uuid.invalidFormat'
      )
    })

    it('throws on non-hex characters', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-41d4-a716-44665544000z'),
        (err) => err.code === 'uuid.invalidFormat'
      )
    })

    it('throws on too short', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-41d4-a716'),
        (err) => err.code === 'uuid.invalidFormat'
      )
    })
  })

  describe('invalid version', () => {
    it('throws on uuid v1', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-11d4-a716-446655440000'),
        (err) => err.code === 'uuid.invalidVersion' && err.context.expected === 4
      )
    })

    it('throws on uuid v3', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-31d4-a716-446655440000'),
        (err) => err.code === 'uuid.invalidVersion' && err.context.expected === 4
      )
    })

    it('throws on uuid v5', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-51d4-a716-446655440000'),
        (err) => err.code === 'uuid.invalidVersion' && err.context.expected === 4
      )
    })
  })

  describe('invalid variant', () => {
    it('throws on invalid variant', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-41d4-c716-446655440000'),
        (err) => err.code === 'uuid.invalidVariant'
      )
    })

    it('throws on variant 0', () => {
      assert.throws(
        () => checkUuidV4('550e8400-e29b-41d4-0716-446655440000'),
        (err) => err.code === 'uuid.invalidVariant'
      )
    })
  })

})
