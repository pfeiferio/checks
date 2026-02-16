import {ValidationError} from "@pfeiferio/check-primitives";

export function checkUrl(value: unknown): string {
  return checkUrlRaw(value, [
    'http',
    'https',
  ])
}

export function checkUrlRaw(
  value: unknown,
  allowedProtocols?: string[]
): string {
  let str: string

  if (value instanceof URL) {
    str = value.href
  } else if (typeof value === 'string') {
    str = value
  } else {
    throw new ValidationError('url.expected')
  }

  if (!str.includes('://')) {
    throw new ValidationError('url.missingProtocol')
  }

  let url: URL
  try {
    url = new URL(str)
  } catch {
    throw new ValidationError('url.invalid')
  }

  if (!str.startsWith(`${url.protocol}//${url.host}`)) {
    throw new ValidationError('url.invalid')
  }

  const normalizedProtocols = allowedProtocols?.map(p =>
    p.endsWith(':') ? p : `${p}:`
  )

  if (normalizedProtocols != null && !normalizedProtocols.includes(url.protocol)) {
    throw new ValidationError('url.invalidProtocol', {
      allowed: allowedProtocols,
      actual: url.protocol.replace(':', '')
    })
  }

  return url.href
}
