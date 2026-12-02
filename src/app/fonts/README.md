# Fonts

## `noto-sans-hebrew-variable.woff2`

`Noto Sans Hebrew`, variable, `wght` 100–900 and `wdth` 62.5–100, version
3.001. 58 744 bytes, SHA-256
`ad6faab91ef16d6eb82a30a4849b824e23226b8f5bc61445cb3b054cfe966af8`.

It is the build Google Fonts itself publishes, taken from the upstream project
rather than from the CDN:

```
https://raw.githubusercontent.com/notofonts/notofonts.github.io/main/fonts/NotoSansHebrew/googlefonts/variable-ttf/NotoSansHebrew%5Bwdth,wght%5D.ttf
```

and compressed to WOFF2 with nothing else done to it — no subsetting, no axis
pinning, no re-hinting:

```python
from fontTools.ttLib import TTFont

font = TTFont("NotoSansHebrew[wdth,wght].ttf")
font.flavor = "woff2"
font.save("noto-sans-hebrew-variable.woff2")
```

`fontTools[woff]` is not a dependency of this project and must not become one.
The conversion is a one-off; the result is the artefact under version control.

## Why the file is here rather than fetched

`src/app/layout.tsx` used to call `next/font/google`, which downloads the
stylesheet and five `.woff2` subsets during `next build`. That put
`fonts.gstatic.com` on the critical path of every build — local, CI and the
Vercel deployment — and on 2026-08-12 a runner was served a stale stylesheet
whose five files had all been replaced. Every one returned 404 and the build
failed on `Module not found: Can't resolve
'@vercel/turbopack-next/internal/font/google/font'`, which says nothing about
fonts or networks. `npm run lint:fonts` now fails if `next/font/google` comes
back.

The five subsets were split by `unicode-range` so a page loads only the ranges
it uses. This one file is their union: every codepoint the three non-empty
subsets carried (Hebrew 148, Latin 208, Latin Extended 114) is present, and the
two remaining subsets — Cyrillic and Greek — were 1 196-byte stubs, because
Noto Sans Hebrew has no glyphs for either. `next/font/local` cannot express
`unicode-range` per source file, and a product that renders Hebrew and digits
side by side was fetching the Hebrew and Latin subsets on every page anyway.

## Organic design-system fonts

Loaded locally through `next/font/local` alongside `Noto Sans Hebrew` (which
remains in place both as the Classic design-system face and as the fallback
when `NEXT_PUBLIC_DESIGN_SYSTEM=classic` is set). Because `Caprasimo` and
`Figtree` carry Latin and digit glyphs without Hebrew, they pair with
`Varela Round` (rounded Hebrew headings) and `Assistant` (Hebrew body text):

| File | Family | Role | Weights | Bytes | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `caprasimo-latin.woff2` | `Caprasimo` | Display digits & Latin headings | `400` | 20 772 | `8be0594f223844d398b066640ab4303555978a8a72c6558ff769251007bd431a` |
| `varela-round-hebrew.woff2` | `Varela Round` | Hebrew headings | `400` | 4 856 | `95b006d0ffb94d6aba0e31a20a7beda9560b6aa7b4186565bccc7bdb63711407` |
| `figtree-latin-variable.woff2` | `Figtree` | Body digits & Latin | `400 700` | 20 184 | `8330490a01c60c196eae00b823de8102275aaa5862e7b76a7af21b8745338928` |
| `assistant-hebrew-variable.woff2` | `Assistant` | Hebrew body copy | `400 700` | 7 336 | `4889f1d1e6c849b92b35142a21e301dea7082c79ed5cc33f3bbd482d2b65b083` |

## Replacing it

Re-run the two steps above against a newer upstream tag, then update the
version, byte count and hash in this file. Check the result before committing:

```bash
npm run lint:fonts && npm run build
```
