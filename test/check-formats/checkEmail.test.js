import { strict as assert } from 'node:assert'
import { describe, it } from 'node:test'

import { checkEmail } from '../../dist/check-formats/checkEmail.js'

describe('checkEmail', () => {

  describe('valid emails', () => {
    it('accepts a simple email', () => {
      assert.equal(checkEmail('user@example.com'), 'user@example.com')
    })

    it('accepts email with subdomain', () => {
      assert.equal(checkEmail('user@mail.example.com'), 'user@mail.example.com')
    })

    it('accepts email with plus', () => {
      assert.equal(checkEmail('user+tag@example.com'), 'user+tag@example.com')
    })

    it('accepts email with dots in local part', () => {
      assert.equal(checkEmail('first.last@example.com'), 'first.last@example.com')
    })

    it('accepts email with numbers', () => {
      assert.equal(checkEmail('user123@example123.com'), 'user123@example123.com')
    })

    it('accepts email with hyphens in domain', () => {
      assert.equal(checkEmail('user@my-domain.com'), 'user@my-domain.com')
    })

    it('accepts uppercase email', () => {
      assert.equal(checkEmail('User@Example.COM'), 'User@Example.COM')
    })

    it('accepts short but valid email', () => {
      assert.equal(checkEmail('a@b.de'), 'a@b.de')
    })
  })

  describe('invalid type', () => {
    it('throws on number', () => {
      assert.throws(
        () => checkEmail(123),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on null', () => {
      assert.throws(
        () => checkEmail(null),
        (err) => err.code === 'string.expected'
      )
    })

    it('throws on undefined', () => {
      assert.throws(
        () => checkEmail(undefined),
        (err) => err.code === 'string.expected'
      )
    })
  })

  describe('length', () => {
    it('throws when too short', () => {
      assert.throws(
        () => checkEmail('a@b.c'),
        (err) => err.code === 'email.length' && err.context.min === 6 && err.context.max === 255
      )
    })

    it('throws when too long', () => {
      const email = 'a'.repeat(244) + '@example.com' // 256 Zeichen
      assert.throws(
        () => checkEmail(email),
        (err) => err.code === 'email.length'
      )
    })
  })

  describe('invalid format', () => {
    it('throws on missing @', () => {
      assert.throws(
        () => checkEmail('userexample.com'),
        (err) => err.code === 'email.invalidFormat'
      )
    })

    it('throws on multiple @', () => {
      assert.throws(
        () => checkEmail('user@@example.com'),
        (err) => err.code === 'email.invalidFormat'
      )
    })

    it('throws on missing domain', () => {
      assert.throws(
        () => checkEmail('user1@'),
        (err) => err.code === 'email.invalidFormat'
      )
    })

    it('throws on missing local part', () => {
      assert.throws(
        () => checkEmail('@example.com'),
        (err) => err.code === 'email.invalidFormat'
      )
    })

    it('throws on missing tld', () => {
      assert.throws(
        () => checkEmail('user@example'),
        (err) => err.code === 'email.invalidFormat'
      )
    })

    it('throws on space in email', () => {
      assert.throws(
        () => checkEmail('user @example.com'),
        (err) => err.code === 'email.invalidFormat'
      )
    })

    it('throws on double dot in local part', () => {
      assert.throws(
        () => checkEmail('user..name@example.com'),
        (err) => err.code === 'email.invalidFormat'
      )
    })
  })

  describe('local part length', () => {
    it('throws when local part exceeds 64 characters', () => {
      const localPart = 'a'.repeat(65)
      assert.throws(
        () => checkEmail(`${localPart}@example.com`),
        (err) => err.code === 'email.localPartTooLong' && err.context.max === 64
      )
    })

    it('accepts local part of exactly 64 characters', () => {
      const localPart = 'a'.repeat(64)
      assert.doesNotThrow(() => checkEmail(`${localPart}@example.com`))
    })
  })

  describe('domain part length', () => {
    it('throws when a domain label exceeds 63 characters', () => {
      const label = 'a'.repeat(64)
      assert.throws(
        () => checkEmail(`user@${label}.com`),
        (err) => err.code === 'email.domainPartTooLong' && err.context.max === 63
      )
    })

    it('accepts domain label of exactly 63 characters', () => {
      const label = 'a'.repeat(63)
      assert.doesNotThrow(() => checkEmail(`user@${label}.com`))
    })
  })

})
