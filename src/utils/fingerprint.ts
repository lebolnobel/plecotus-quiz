export function generateFingerprint() {
  const userAgent = navigator.userAgent;
  const platform = navigator.platform;
  const language = navigator.language;

  const fingerprintString = `${userAgent}|${platform}|${language}}`;
  const fingerprint = hashString(fingerprintString);

  return fingerprint;
}

export function hashString(str: string) {
  let hash = 0,
    i,
    chr;
  if (str.length === 0) return hash;
  for (i = 0; i < str.length; i++) {
    chr = str.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
}
