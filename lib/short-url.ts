export function encodeShortCode(id: string) {
  return Buffer.from(id, 'utf8').toString('base64url');
}

export function decodeShortCode(code: string) {
  try {
    const id = Buffer.from(code, 'base64url').toString('utf8');
    return id && encodeShortCode(id) === code ? id : null;
  } catch {
    return null;
  }
}
