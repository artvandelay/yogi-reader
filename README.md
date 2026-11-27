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
