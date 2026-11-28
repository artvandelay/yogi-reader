# Autobiography of a Yogi — reader

A page-by-page reader for the 1946 edition of *Autobiography of a Yogi* with a synced audiobook player.

Live: https://github.jigarkdoshi.com/yogi-reader/

The page scans are public domain. **All audio in this repo is encrypted** and is decrypted only in your
browser after you enter the password; nothing playable is stored here.

- Audio files (`*.enc`): AES-256-CTR with a random 256-bit data key and a per-file counter block
  (listed in `keys.json`). CTR mode gives confidentiality only; there is no per-file integrity tag.
- The data key is wrapped with AES-256-GCM under a key derived from the password with
  PBKDF2-SHA256 (1,000,000 iterations, random salt), also in `keys.json`.
- The optional login hint is the `hint` field in `keys.json` (empty string hides it).

## Offline use

The site is an installable web app (`manifest.json`, `sw.js`). Open it, add it to the Home Screen, unlock, and use
the download button in the top bar to save chapters (or everything, ~570 MB) on the device. Downloads are the same
encrypted files and stay encrypted in the browser's Cache Storage; they are decrypted in memory only. To ship a new
app version, bump `SHELL` in `sw.js` (downloads live in a separate cache, `data-v1`, and survive updates).
