# Link Tidy

A tiny, offline URL cleaner and UTM campaign-link builder. No installation, external dependencies, network calls, accounts, storage, or analytics.

## Use it

1. Download or clone this repository.
2. Open `index.html` in a browser.
3. Paste a complete HTTP(S) URL. Clean familiar tracking parameters or add source, medium and campaign tags.
4. Copy the result. Other query parameters, their original encoding, and URL fragments are kept.

The tool removes `utm_*` and a small, explicit list of known click IDs (not arbitrary query parameters). It refuses common signed/access-controlled URLs and embedded credentials, but cannot recognize every vendor's signature scheme. Never assume that a modified URL will work: check it before sharing. It does not fetch or certify destination URLs. Clipboard access may depend on your browser; the result can always be selected and copied manually.

## Test

With Node.js installed, run `node test.cjs`. The tests exercise the same transformation functions embedded in the HTML, including duplicate parameters, encoding, fragments, rejected credentials, and campaign tags.

## Scope

A single static HTML file, an automated test script and this guide. No backend needed.

