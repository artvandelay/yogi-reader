# Autobiography of a Yogi — reader

A page-by-page reader for the 1946 edition of *Autobiography of a Yogi* with a synced audiobook player.

Live: https://artvandelay.github.io/yogi-reader/

The page scans are public domain. **All audio in this repo is encrypted** (AES-256-CTR with a random data key,
wrapped with a PBKDF2-SHA256 / AES-GCM password key — see `keys.json`). It's decrypted only in your browser after
you enter the password; nothing playable is stored here.
