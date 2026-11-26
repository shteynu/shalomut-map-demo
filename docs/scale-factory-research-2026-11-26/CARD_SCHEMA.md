# Scale catalog card — schema (draft v0)

One YAML file per scale: `cards/<id>.yaml`. Every factual field carries its
evidence. Unknown is a valid value; a guess is not.

```yaml
id: smbm                      # kebab-case, stable
name: Shirom-Melamed Burnout Measure
abbreviation: SMBM
authors: [Shirom A., Melamed S.]
original_publication:
  citation: "Shirom & Melamed (2006). ... Journal, vol(issue), pages."
  doi_or_url: "https://doi.org/..."
construct: "What it measures, one or two sentences."
does_not_measure: "Closest thing people confuse it with, if any."
subscales:                    # [] if unidimensional
  - {name: Physical fatigue, items: 6}
items_total: 14
short_forms:                  # [] if none
  - {name: "...", items: 8, citation: "...", url: "..."}
response_format:
  points: 7
  anchors: "1 = never/almost never ... 7 = always/almost always"
  type: frequency             # frequency | agreement | intensity | other
instruction_time_frame: "over the past 30 workdays"   # verbatim if possible
validated_population: "Occupation/country/sample size of the original validation"
reliability_original: "alpha range per subscale, as reported"
estimated_minutes: 3
languages:
  en:
    status: original          # original | validated | translated_unvalidated | not_found
    citation: "..."
    url: "..."
    notes: "sample, reliability, measurement invariance if reported"
  he:
    status: ...
    citation: ...
    url: ...
    notes: ...
  ru:
    status: ...
    citation: ...
    url: ...
    notes: ...
license:
  commercial_use: free | free_with_permission | paid | research_only | unclear
  permission_required: true | false | unclear
  owner_or_contact: "Who grants it"
  terms_url: "Where the terms are stated"
  terms_quote: "Short quote of the actual terms, if found"
item_text_availability: "Where the item texts are published; DO NOT copy item texts here"
notes: "Anything a methodologist must know: known defects, factor-structure disputes, keying (all positive?), overlap with other scales."
confidence: high | medium | low      # overall, for this card
sources: ["every URL actually opened"]
open_questions: ["what could not be verified"]
```

Rules
- Do not copy item texts of any scale into the card (copyright). Point to where they are.
- A language status of `validated` needs a citation to a psychometric validation
  study of that language version (not merely a study that used a translation).
  A study that used a translation without validating it is `translated_unvalidated`.
- `license` is the hardest and most important field. Prefer the owner's own page
  or the original paper's permission statement. If you cannot find it, say `unclear`.
- Every claim must be traceable to a URL in `sources`. Do not fill fields from memory.
