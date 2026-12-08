import { kdfIterations } from '../data/puzzle';

const b64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function decrypt(password: string, blob: string): Promise<string | null> {
  try {
    const [salt, iv, ct] = blob.split('.').map(b64);
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: kdfIterations, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct));
  } catch {
    return null;
  }
}

export function getSolved(): number[] {
  try { return JSON.parse(localStorage.getItem('puzzle-solved') || '[]'); } catch { return []; }
}

export function markSolved(level: number) {
  const solved = getSolved();
  if (!solved.includes(level)) solved.push(level);
  try { localStorage.setItem('puzzle-solved', JSON.stringify(solved)); } catch {}
  window.dispatchEvent(new Event('puzzle-solved'));
}
