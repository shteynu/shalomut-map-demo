# Free legal alternatives for the paid and library-only methodology sources

Compiled 2026-11-26 for `sources-methodology.md` in this folder. It covers every
row whose Access is `paid` or `library`. There are **41** such rows, not about 62: the input
counts 34 open-access entries out of 75, and 75 − 34 = 41.

## How to read this

- **Outcome**
  - `same_text_free`: the same work is free and legal. The cell says whether that
    means the whole text or only a publisher sample chapter.
  - `substitute`: a different free work covers the same ground for an item writer
    or psychometric analyst.
  - `none`: there is no free equivalent. The cell says whether sources already in
    the input list replace it.
- **Verified**
  - **V**: I opened the page or PDF in this session and checked its title, authors
    and version.
  - **V (landing)**: I opened only a catalogue, product or abstract page.
  - **not opened**: the host blocked automated access (SSOAR's anti-bot page, a
    SAGE or UMass 403, an unreachable host). The copy is known only from OpenAlex
    metadata, which I did open (the OpenAlex API query is cited). Open it yourself
    before you rely on it.
- **"In list"** means a source that is already open-access in the input file, cited
  by its row id (for example 1.6 is Boateng et al.).
- **No shadow libraries.** No shadow-library or third-party upload is linked. The
  copies I rejected are listed at the end.

## Summary

| Outcome | Rows | Count |
|---|---|---|
| `same_text_free`, complete text | 6.1 (V); 4.7, 5.11, 3.10 (not opened) | 4 |
| `same_text_free`, publisher sample chapter only | 1.3, 1.4, 1.16, 3.5, 3.11, 4.5, 4.6, 5.4 (V); 1.1, 1.2 (sample PDFs listed on SAGE page, not opened) | 10 |
| `substitute` | 1.5, 1.10, 1.12, 1.13, 1.14, 1.19, 2.11, 3.3, 3.13, 3.14, 4.4, 5.1, 5.2, 5.3, 5.5, 5.9, 5.10 | 17 |
| `none` | 1.9, 2.5, 2.7, 3.4, 3.12, 4.3, 4.10, 4.11, 5.6, 5.12 | 10 |
| **Total** | | **41** |

All five ★ essentials are already open access, so none of them appears below.

**Important sources that remain paid in full.** For these the free option is a
sample chapter or a substitute, never the whole text:

- **Scale-development books:** DeVellis & Thorpe 2022, Furr 2011, Johnson & Morgan
  2016, Saris & Gallhofer 2014 and Tourangeau, Rips & Rasinski 2000.
- **Cognitive interviewing and pretesting:** Willis 2005 and Presser et al. 2004.
- **Survey design:** Dillman et al. 2014.
- **Cross-cultural books:** Harkness et al. 2003, Harkness et al. 2010, Johnson et
  al. 2019, van de Vijver & Leung 2021 and Hambleton et al. 2005.
- **CFA and SEM:** Brown 2015 and Kline 2023.
- **Journal articles:** Lambert & Newman 2023, Colquitt et al. 2019, Podsakoff et
  al. 2003, Chen 2007, Svetina et al. 2020, Weijters & Baumgartner 2012, Van
  Vaerenbergh & Thomas 2013, MacCallum et al. 1999 and Johanson & Brooks 2010.
- **Russian textbooks:** Митина 2011, Шмелёв 2013 and 2002, Бурлачук 2018 (only
  chapter 1 is free), and the Russian editions of Crocker & Algina and of
  Anastasi & Urbina.
- **Hebrew and Israeli sources:** Janda (Hebrew edition), Shye & Elizur 1994 and
  Beller et al. 2005.

**Notable findings for the input file**

- **5.11 Allalouf et al.** The NITE PDF linked in 5.11 (`e275_abstract.pdf`) is
  **not** the abstract of the 1999 paper. It is the abstract of Allalouf's
  follow-up study, *Retaining Translated Verbal Reasoning Items by Revising DIF
  Items*. That study revised the 1999 DIF items: of 37 revised items, 27 showed
  less DIF.
- **5.9 Janda.** The NITE guide below cites the Hebrew edition as **2002**. The
  Bar-Ilan syllabus says **2009**. The edition or year needs checking.
- **5.12 Beller et al.** The ETS record confirms pages **297–319** (22 pp.).
- **5.6 Anastasi & Urbina.** A search snippet for a piter.com page gave ISBN
  978-5-272-00106-1, 7th ed., 688 pp. The page itself returned 404, so this is
  unverified.
- **5.2 Шмелёв 2013.** The subtitle «Тестирование в образовании, прикладной
  психологии и управлении персоналом» (688 с.) appears in the reference lists of
  articles that cite the book. I saw this only in search snippets, so it is
  secondary evidence.

---

## 1. Scale development and item writing

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 1.1 | DeVellis & Thorpe 2022, *Scale Development* 5th ed. | `same_text_free` (sample only) + `substitute` | **Sample:** SAGE product page for the 5th ed., which lists free "Ch1: Overview" and "Ch2: Understanding the Latent Variable": https://in.sagepub.com/en-in/sas/scale-development/book269114 (the PDFs linked there were unreachable for my tool). The 4th-ed. page offers Chapters 1 and 6: https://in.sagepub.com/en-in/sas/scale-development/book246123. **Substitute:** Revelle's free draft e-book *An Introduction to Psychometric Theory with Applications in R*, chapters 1–8 (scale, factor models, reliability, IRT): https://personality-project.org/r/book/ | **Covers:** the sample covers the book's framing and latent-variable logic; Revelle covers the psychometric chapters (factor analysis, reliability, IRT). **Misses:** the step-by-step item-writing guidance and the new indices-vs-scales chapter. Boateng (1.6), Clark & Watson (1.7) and Hinkin (1.8) in the list already give the step sequence. | V (landing) for SAGE pages; V for Revelle |
| 1.2 | Furr 2011, *Scale Construction and Psychometrics…* | `same_text_free` (sample only) + `substitute` | **Sample:** SAGE page lists a free "Introduction": https://in.sagepub.com/en-in/ind/scale-construction-and-psychometrics-for-social-and-personality-psychology/book235407 (the PDF was unreachable). **Substitute:** Revelle chapters 6 (factor models), 7 (reliability) and 8 (IRT): https://personality-project.org/r/book/ | **Covers:** dimensionality, reliability, ω versus α and IRT, in more depth than Furr. **Misses:** Furr's short non-technical onboarding tone and his generalizability-theory section. | V (landing); V |
| 1.3 | Johnson & Morgan 2016, *Survey Scales* | `same_text_free` (sample only) + `substitute` | **Sample (Guilford):** the item-writing chapter (starts at p. 46; its introduction says "In Chapter 4, we present guidelines…"; contains do/don't item examples): https://www.guilford.com/excerpts/johnson9.pdf. **Substitute:** Pew Research Center, *Writing Survey Questions*: https://www.pewresearch.org/writing-survey-questions/ | **Covers:** the sample chapter is the item-writing rules themselves, the part the agent style guide needs most. Pew adds open versus closed questions, number of options, order effects and pretesting. **Misses:** the chapters on response scales, formatting, pilot and reporting. Menold & Bogner (2.4) and Krosnick & Presser (1.11) in the list cover response scales. | V; V |
| 1.4 | Saris & Gallhofer 2014, *Design, Evaluation, and Analysis of Questionnaires* 2nd ed. | `same_text_free` (sample only) + `substitute` | **Sample (Wiley):** Ch. 3, "Concepts-by-Postulation and Concepts-by-Intuition", 2nd ed.: https://catalogimages.wiley.com/images/db/pdf/9781118634615.excerpt.pdf. **Substitute:** Saris, W. E. (2012). Discussion: Evaluation procedures for survey questions. *Journal of Official Statistics, 28*(4), 537–551, publisher copy at Statistics Sweden: https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/discussion-evaluation-procedures-for-survey-questions.pdf. **Tool:** UPF's SQP page: https://www.upf.edu/web/survey/survey-quality-predictor-sqp-2022 | **Covers:** Ch. 3 is the first step of the concept-to-question procedure. The JOS paper summarises the three-step procedure, MTMM evidence and the SQP rationale, and compares 13 evaluation methods. The UPF page says SQP 2.1 is still hosted at UPF and that GESIS develops SQP 3.0 (I did not open the GESIS site). **Misses:** the book's full coding of question characteristics and the MTMM analysis chapters. | V; V; V (landing) |
| 1.5 | Tourangeau, Rips & Rasinski 2000, *The Psychology of Survey Response* | `substitute` | **1.** Tourangeau, R. (1984), "Cognitive sciences and survey methods", in Appendix A (Background Papers) of the National Research Council's *Cognitive Aspects of Survey Methodology: Building a Bridge Between Disciplines*, a free NAP OpenBook; NAP says a free PDF is available: https://www.nationalacademies.org/read/930/chapter/4 **2.** Schaeffer & Dykema 2011, *POQ* 75(5), PMC author manuscript: https://pmc.ncbi.nlm.nih.gov/articles/PMC4071995/ | **Covers:** the 1984 paper is where the four-stage model (comprehension, retrieval, judgment, response) comes from. The start page (p. 73) comes from a search result; the appendix opens at p. 71. Schaeffer & Dykema applies the model to question characteristics. **Misses:** the book's 2000-era evidence chapters (dates and durations, context effects, sensitive questions, mode). Cambridge has an excerpt PDF (https://assets.cambridge.org/97805215/76291/excerpt/9780521576291_excerpt.pdf), but its pages are scanned images, so I could not confirm which chapter it is. | V (OpenBook chapter page); V |
| 1.9 | Lambert & Newman 2023, *ORM* | `none` | No legal free copy. OpenAlex: closed. The iacmr.org PDF is a third-party association upload and is excluded. | **Replaceable by** Clark & Watson (1.7), Hinkin (1.8) and Boateng (1.6) in the list for the conceptualise → operationalise → validate rubric. | — |
| 1.10 | Colquitt, Sabey, Rodell & Hill 2019, *JAP* | `substitute` | Hinkin, T. R., & Tracey, J. B. (1999). An analysis of variance approach to content validation. *ORM, 2*(2), 175–186. Author post-print in Cornell eCommons: https://ecommons.cornell.edu/entities/publication/b4d474d3-3887-486b-8dcb-a2460af8bdcb | **Covers:** the procedure of raters matching items to focal and orbiting construct definitions, one of the two approaches Colquitt et al. benchmark. **Misses:** Colquitt's cut-offs from 112 scales and the Anderson & Gerbing indices. OpenAlex: Colquitt is closed; the iacmr.org copy is excluded. | V (repository record with post-print file) |
| 1.12 | Schaeffer & Dykema 2020, *Annual Review of Sociology* | `substitute` | **1.** Schaeffer, N. C., & Dykema, J. (2011). Questions for surveys: Current trends and future directions. *POQ, 75*(5), 909–961. PMC: https://pmc.ncbi.nlm.nih.gov/articles/PMC4071995/ **2.** The UW Survey Center page names it and Schaeffer & Presser 2003 as "freely available" earlier versions of the framework: https://uwsc.wisc.edu/uwscs-faculty-directors-advance-the-science-of-asking-questions/ | **Covers:** the 2011 paper sets out the same authors' decision-oriented framework of question characteristics (topic, type, response dimension, structure, form, categories, wording, implementation). **Misses:** the 2012–2019 experiments synthesised in 2020. Schaeffer & Presser 2003: I opened only the Annual Reviews abstract page (https://www.annualreviews.org/content/journals/10.1146/annurev.soc.29.110702.110112). OpenAlex shows the 2020 review as closed. | V; V |
| 1.13 | Willis 2005, *Cognitive Interviewing* | `substitute` | **1.** FCSM (2016), *Statistical Policy Working Paper 47: Evaluating Survey Questions: An Inventory of Methods*, US OMB: https://apps.bea.gov/icsp/fcsm/assets/docs/spwp47.pdf **2.** Yan, Kreuter & Tourangeau (2012), "Evaluating survey questions: A comparison of methods", *JOS* 28(4), publisher copy: https://www.scb.se/contentassets/ca21efb41fee47d293bbee5bf7be7fb3/evaluating-survey-questions-a-comparison-of-methods.pdf **3.** CDC/NCHS CCQDER overview: https://www.cdc.gov/nchs/ccqder/question-evaluation/cognitive-interviewing.html | **Covers:** with the GESIS *Cognitive Pretesting* guideline (1.15) and the CCSG Pretesting chapter (3.2) in the list, this covers probe design, sample sizes and how cognitive interviews compare with other pretest methods. **Misses:** Willis's worked probe scripts and interviewer-training detail. The free "Cognitive Interviewing: A How To Guide" PDFs found online are third-party copies (Apache Tika corpus, Scribd) and are excluded. | V; V; V (landing) |
| 1.14 | Presser et al. (Eds.) 2004, *Methods for Testing and Evaluating Survey Questionnaires* | `substitute` | FCSM SPWP 47 (2016) and Yan, Kreuter & Tourangeau (2012), as in 1.13. | **Covers:** an inventory and comparison of expert review, cognitive interviews, behaviour coding, latent-class and validity methods, which is the book's subject. **Misses:** the Harkness, Pennell & Schoua-Glusberg chapter on translation assessment; CCSG (3.2) and ESS R10 (3.6) in the list cover that. The POQ chapter-1 article (doi:10.1093/poq/nfh008) is closed per OpenAlex; the Peking University copy is excluded. | V |
| 1.16 | Dillman, Smyth & Christian 2014, *Tailored Design Method* 4th ed. | `same_text_free` (sample only) + `substitute` | **Sample (Wiley):** Ch. 1, "Sample Surveys in Our Electronic World", 4th ed.: https://catalogimages.wiley.com/images/db/pdf/9781118456149.excerpt.pdf. **Substitute:** Pew *Writing Survey Questions* (as in 1.3). | **Covers:** chapter 1 is an overview only. **Misses:** the visual-design, grid-versus-item-by-item and response-rate chapters the project needs. There is no free equivalent of the layout chapters. The GESIS guideline *Mixed-Device and Mobile Web Surveys* (Beuthner et al. 2019) is on SSOAR but was blocked for my tool, so I did not open it. | V; V |
| 1.19 | Podsakoff, MacKenzie, Lee & Podsakoff 2003, *JAP* | `substitute` | Podsakoff, P. M., Podsakoff, N. P., Williams, L. J., Huang, C., & Yang, J. (2024). Common method bias: It's bad, it's complex, it's widespread, and it's not easy to fix. *Annual Review of Organizational Psychology and Organizational Behavior, 11*. CC BY 4.0, publisher PDF: https://www.annualreviews.org/doi/pdf/10.1146/annurev-orgpsych-110721-040030 | **Covers:** an updated treatment by the same first author of the sources of method bias and of procedural remedies (different sources, temporal separation) and statistical ones. **Misses:** the 2003 paper's original tables, which are still the most-cited version. The 2003 paper is closed per OpenAlex; the IGES-hosted PDF is excluded. | V |

## 2. Response formats, acquiescence, reverse-keyed and mixed-polarity items

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 2.5 | Weijters & Baumgartner 2012, *JMR* | `none` | The Ghent repository record holds the full text, but it is marked "UGent only": https://biblio.ugent.be/publication/3121590 | **Replaceable by** Weijters, Baumgartner & Schillewaert 2013 (2.6, CORE), Suárez-Alvarez et al. (2.8), van Sonderen et al. (2.9) and Elek et al. 2025 (2.10) in the list. Elek et al. also covers the reversed-versus-negated distinction. | V (record) |
| 2.7 | Van Vaerenbergh & Thomas 2013, *IJPOR* | `none` | Ghent record, full text "UGent only": https://biblio.ugent.be/publication/3070575. The record settles the input's open question: **25(2), 195–217**. | **Partly replaceable by** 2.6 (acquiescence model) in the list, and by He & van de Vijver 2012 (see 3.13) on method bias in general; I did not check how far it covers specific response styles. Nothing free gives the full taxonomy of response styles. | V (record) |
| 2.11 | Kam & Meyer 2015, *ORM* | `substitute` | Ward, M. K., & Meade, A. W. (2023). Dealing with careless responding in survey data: Prevention, identification, and recommended best practices. *Annual Review of Psychology, 74*, 577–596. CC BY 4.0, publisher PDF: https://www.annualreviews.org/doi/pdf/10.1146/annurev-psych-040422-045007 | **Covers:** preventing and detecting careless responding (attention checks, indices) and best practice for screening pilot data. **Misses:** Kam & Meyer's workplace demonstration that positive and negative job-satisfaction factors can be artefacts. OpenAlex: closed. The Western University record is gone; the Curtin record is a submitted version with no file. | V |

## 3. Cross-cultural survey methods, translation and adaptation

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 3.3 | Harkness, van de Vijver & Mohler (Eds.) 2003, *Cross-Cultural Survey Methods* | `substitute` | **1.** He, J., & van de Vijver, F. J. R. (2012). Bias and equivalence in cross-cultural research. *Online Readings in Psychology and Culture, 2*(2). CC BY-NC-ND 3.0: https://scholarworks.gvsu.edu/orpc/vol2/iss2/8/ **2.** Iliescu 2017, Ch. 1 "What Is Test Adaptation?", free Cambridge excerpt: https://assets.cambridge.org/97811071/10120/excerpt/9781107110120_excerpt.pdf | **Covers:** with CCSG (3.2), ESS R10 (3.6) and Behr 2017 (3.7) in the list, this covers TRAPD in practice and the design choice between using an existing instrument and building a new one: adoption, adaptation and assembly, the free-text counterpart of "ask the same question" versus adapted or decentred design. **Misses:** Harkness's original "Questionnaire translation" chapter. A related free volume probably exists but was not opened: Harkness (Ed.) 1998, *Cross-Cultural Survey Equivalence* (ZUMA-Nachrichten Spezial 3), on SSOAR with the chapter "Questionnaires in translation" (Harkness & Schoua-Glusberg). SSOAR blocked my tool, so I have not checked this volume or its licence. | V; V |
| 3.4 | Harkness et al. (Eds.) 2010, *Survey Methods in Multinational, Multiregional, and Multicultural Contexts* | `none` | OpenAlex: closed. Wiley has an excerpt PDF, but it returned only the text "COPYRIGHTED MATERIAL", so its content could not be read: https://catalogimages.wiley.com/images/db/pdf/9780470177990.excerpt.pdf | **Replaceable by** CCSG (3.2), which is the 3MC guidance in operational form, and ESS R10 (3.6) in the list, plus He & van de Vijver 2012 (3.3) for comparability. | V (excerpt unreadable) |
| 3.5 | Johnson, Pennell, Stoop & Dorer (Eds.) 2019, *Advances in Comparative Survey Methods (3MC)* | `same_text_free` (sample only) + `substitute` | **Sample (Wiley):** Ch. 1, the editors' overview: https://catalogimages.wiley.com/images/db/pdf/9781118884980.excerpt.pdf. **Substitute, not opened:** Dorer, B. (2022 online; *Field Methods* 35(1), 33–47, 2023), "Advance translation—the remedy to improve translatability of source questionnaires?". OpenAlex lists it as CC BY at SAGE, but SAGE blocked automated access. | **Covers:** chapter 1 maps the post-2010 advances. **Misses:** the substantive chapters on translation, mixed mode and invariance. OpenAlex: the book is closed. | V; not opened (OpenAlex query: https://api.openalex.org/works?filter=doi:10.1177/1525822X211072343) |
| 3.10 | Behr & Shishido 2016, chapter in *SAGE Handbook of Survey Methodology* | `same_text_free` (probable; submitted version) | According to OpenAlex, SSOAR holds a deposit of the chapter (SSOAR document 83704, marked "submittedVersion"). SSOAR's anti-bot page blocked me, so I did not open the file or read its licence. OpenAlex query: https://api.openalex.org/works?search=%22translation%20of%20measurement%20instruments%20for%20cross-cultural%20surveys%22 | **Covers:** the same chapter, if the deposit is what OpenAlex says it is. **Otherwise** the GESIS guidelines 3.8 and 3.9 in the list cover the same ground. | not opened |
| 3.11 | Iliescu 2017, *Adapting Tests in Linguistic and Cultural Situations* | `same_text_free` (sample only) | Free Cambridge excerpt, Ch. 1 "What Is Test Adaptation?" (pp. 19–28): https://assets.cambridge.org/97811071/10120/excerpt/9781107110120_excerpt.pdf | **Covers:** translation versus adaptation; adoption, adaptation and assembly; when local development is realistic. **Misses:** the equivalence, bias-detection and norming chapters. | V |
| 3.12 | Hambleton, Merenda & Spielberger (Eds.) 2005 | `none` | Only an abstract was found for Hambleton & Patsula (1999), "Increasing the validity of adapted tests…", *Journal of Applied Testing Technology* 1(1) (ATP page): https://atpu.memberclicks.net/jatt-volume-1 | **Replaceable by** ITC 2017 (3.1), Allalouf et al. (5.11) and Iliescu Ch. 1 (3.11). Nothing free gives the volume's DIF-method chapters. | V (abstract) |
| 3.13 | van de Vijver & Leung 2021, *Methods and Data Analysis for Cross-Cultural Research* 2nd ed. | `substitute` | He & van de Vijver 2012, *ORPC* (as in 3.3): https://scholarworks.gvsu.edu/orpc/vol2/iss2/8/ | **Covers:** the same authors' framework: construct, method and item bias; construct, measurement-unit and full-score equivalence; how to reduce bias at the design, implementation and analysis stages. **Misses:** the book's chapters on analysis designs and statistical procedures. Putnick & Bornstein (4.1) and Leitgöb et al. (4.2) in the list fill the invariance side. | V |
| 3.14 | Dorer 2020, *Advance Translation…* (Frank & Timme) | `substitute` | **1.** The publisher page offers free downloads of the list of contents and the think-aloud-protocol appendices; the book itself is €98: https://www.frank-timme.de/en/programme/product/advance_translation_as_a_means_of_improving_source_questionnaire_translatability **2.** Dorer 2022/2023 *Field Methods* article (as in 3.5), the peer-reviewed article reporting the same study, CC BY per OpenAlex. | **Covers:** the article gives the study design and main finding (advance translation improves translatability for French and German). The ESS R10 guidelines (3.6) in the list give the procedure. **Misses:** the book's full analysis. | V (landing); article not opened |

## 4. Validation with pilot data: EFA/CFA, reliability, invariance, sample size

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 4.3 | Chen 2007, *SEM* | `none` | OpenAlex: closed. Its only listed copy is a dead U Delaware URL, and the HKU record has no file. | **Replaceable by** Putnick & Bornstein (4.1), which reports the usual ΔCFI, ΔRMSEA and ΔSRMR conventions, and by the semTools measurement-invariance documentation (4.4). Chen's simulation results for unequal group sizes are not free anywhere. | V (OpenAlex query: https://api.openalex.org/works?filter=doi:10.1080/10705510701301834) |
| 4.4 | Svetina, Rutkowski & Rutkowski 2020, *SEM* (ordinal invariance) | `substitute` | **1.** semTools `measEq.syntax` documentation. It implements ordinal invariance with Wu & Estabrook (2016) identification by default (`ID.cat = "Wu.Estabrook.2016"`), documents a threshold-first sequence and gives worked ordinal examples: https://rdrr.io/cran/semTools/man/measEq.syntax.html. Package page: https://cran.r-project.org/web/packages/semTools/index.html **2.** lavaan tutorial, "Multiple groups / Measurement invariance testing": https://lavaan.ugent.be/tutorial/groups.html | **Covers:** the exact lavaan/semTools workflow the paper illustrates. **Misses:** the paper's narrative guidance and the Mplus side. OpenAlex: closed. | V; V; V |
| 4.5 | Brown 2015, *CFA for Applied Research* 2nd ed. | `same_text_free` (sample only) + `substitute` | **Sample (Guilford):** Ch. 1 "Uses of Confirmatory Factor Analysis": https://www.guilford.com/excerpts/brown3.pdf. **Substitutes:** UCLA OARC seminar, "Confirmatory Factor Analysis (CFA) in R with lavaan" (identification, fit indices, two-factor and second-order models): https://stats.oarc.ucla.edu/r/seminars/rcfa/; lavaan tutorial: https://lavaan.ugent.be/tutorial/index.html; Rosseel 2012, "lavaan: An R package for SEM", *Journal of Statistical Software* 48(2), an open-access journal: https://www.jstatsoft.org/article/view/v048i02 | **Covers:** specification, identification, fit and higher-order models in R. **Misses:** Brown's treatment of method factors for reversed items, bifactor models and categorical invariance in a single text. Weijters et al. 2013 (2.6) covers the method factors and semTools (4.4) the categorical invariance. | V; V; V; V (journal page) |
| 4.6 | Kline 2023, *Principles and Practice of SEM* 5th ed. | `same_text_free` (sample only) + `substitute` | **Sample (Guilford):** the Introduction and Ch. 8 "Local Estimation and Piecewise SEM": https://www.guilford.com/excerpts/kline_introduction_ch8.pdf. **Free companion site:** R code and output for the whole book and by chapter, plus primers: https://www.guilford.com/companion-site/Principles-and-Practice-of-Structural-Equation-Modeling-Fifth-Edition/9781462551910 | **Covers:** the lavaan syntax for every example in the book, which can be run without the book. **Misses:** the explanatory chapters (reporting standards, multiple-group SEM, missing data). The lavaan, UCLA and semTools sources in 4.4 and 4.5 cover the mechanics. | V; V |
| 4.7 | Flora 2020, *AMPPS* (which ω to report) | `same_text_free` (probable, publisher version) + `substitute` | **Same text, not opened:** OpenAlex marks the article as OA ("hybrid", publishedVersion) with a publisher PDF at SAGE. SAGE and APS blocked automated access, so I could not open it or confirm the licence. OpenAlex query: https://api.openalex.org/works?filter=doi:10.1177/2515245920951747 **Verified substitutes:** semTools `compRelSEM` (ω from CFA parameters, categorical indicators via Green & Yang, ω-hierarchical for bifactor models): https://rdrr.io/cran/semTools/man/compRelSEM.html; Revelle, *Using R and the psych package to find ω* (25 Mar 2025): https://personality-project.org/r/psych/HowTo/omega.pdf | **Covers:** the substitutes give the R computations of ω-total, ω-hierarchical and categorical ω. **Misses:** Flora's decision guide for choosing among the ω variants. | not opened; V; V |
| 4.10 | MacCallum, Widaman, Zhang & Hong 1999, *Psych. Methods* | `none` | OpenAlex: closed. Its only listed copy is a course-page upload by a third party (excluded). | **Replaceable by** Wolf et al. 2013 (4.9) in the list, which makes the same point that the required N depends on loadings and the number of indicators. | — |
| 4.11 | Johanson & Brooks 2010, *EPM* | `none` | OpenAlex: closed. | **Replaceable by** Lakens 2022 (4.12) in the list for justifying the pilot N. | — |

## 5. Russian-language and Hebrew/Israeli sources

### Russian

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 5.1 | Митина 2011, *Разработка и адаптация психологических опросников* | `substitute` | **Book:** paid e-book on LitRes (237 pp., 2011); a free fragment was not confirmed: https://www.litres.ru/book/olga-valentinovna-miti/razrabotka-i-adaptaciya-psihologicheskih-oprosnikov-57032361/ **Substitutes (CyberLeninka, free):** **1.** Батурин Н. А., Мельникова Н. Н. (2009). «Технология разработки тестов: часть I», a 14-step, 8-stage process for building any psychodiagnostic instrument: https://cyberleninka.ru/article/n/tehnologiya-razrabotki-testov-chast-i; and «…часть II» (item writing, test assembly, consistency, discrimination), labelled CC BY: https://cyberleninka.ru/article/n/tehnologiya-razrabotki-testov-chast-ii. CyberLeninka lists the journal under its current title «Психология. Психофизиология». **2.** Завоеванная Н. С. (2021). «Измерение валидности как ключевой шаг в разработке психодиагностической методики», doi:10.24412/2303-9744-2021-4-12-24: https://cyberleninka.ru/article/n/izmerenie-validnosti-kak-klyuchevoy-shag-v-razrabotke-psihodiagnosticheskoy-metodiki **3.** Course page of HSE's research seminar «Разработка, адаптация и валидизация диагностических инструментов в психологии»: https://www.hse.ru/edu/courses/646483318 | **Covers:** Russian terminology and the step sequence for building a questionnaire. **Misses:** Митина's worked data exercises (item analysis, factor structure). Nothing free in Russian gives those in textbook form. | V (landing); V; V; V; V (landing) |
| 5.2 | Шмелёв 2013, *Практическая тестология* | `substitute` | Батурин & Мельникова 2009, parts I–II, and Завоеванная 2021 (as in 5.1). | **Covers:** test-construction stages and validity in Russian. **Misses:** Шмелёв's CTT and IRT chapters and the personnel-assessment framing. There is no free text by Шмелёв on this. Завоеванная 2021 cites the book in its reference list as «М.: Маска, 2013. 688 с.». | V |
| 5.3 | Шмелёв 2002, *Психодиагностика личностных черт* | `substitute` | Осин Е. Н. (2012). «Измерение позитивных и негативных эмоций: разработка русскоязычного аналога методики PANAS». *Психология. Журнал ВШЭ, 9*(4), 91–110. CC BY-NC-ND: https://cyberleninka.ru/article/n/izmerenie-pozitivnyh-i-negativnyh-emotsiy-razrabotka-russkoyazychnogo-analoga-metodiki-panas | **Covers:** building a Russian analogue rather than a literal translation, choosing between linguistic and psychological equivalence of wording, and CFA checks. This is the "natural Russian wording, not calques" point. **Misses:** Шмелёв's psychosemantic and lexical thesaurus approach. | V |
| 5.4 | Бурлачук 2018, *Психодиагностика* 2nd ed. | `same_text_free` (sample only) + `substitute` | **Sample (publisher Питер):** Ch. 1 «История психодиагностики. Введение» (ISBN prefix 978-5-91180-841; the fragment does not state the edition): https://storage.piter.com/upload/contents/978591180841/978591180841_p.pdf. **Paid:** LitRes, 2nd ed., 2018, 384 pp., online reading only: https://www.litres.ru/book/leonid-burlachuk/psihodiagnostika-uchebnik-dlya-vuzov-181636/ **Substitute:** Батурин & Мельникова 2009 (5.1). | **Covers:** the free chapter is history only. **Misses:** the test-construction, reliability and validity chapters; for the Russian terms use Батурин & Мельникова and Завоеванная. A full 2006-edition PDF on a Belarusian institute site is excluded as an apparent unauthorised upload. | V; V (landing) |
| 5.5 | Крокер & Алгина, *Введение в классическую и современную теорию тестов* (Russian edition) | `substitute` | **Russian:** Батурин & Мельникова 2009 (5.1) for item analysis, consistency and discrimination. **English:** Revelle ch. 7–8 (reliability, IRT): https://personality-project.org/r/book/ | **Covers:** partial coverage of the CTT vocabulary in Russian; Revelle gives full CTT and IRT in English. **Misses:** no free Russian textbook of CTT, IRT and DIF was found, and the Russian edition's year is still unverified. | V |
| 5.6 | Анастази & Урбина, *Психологическое тестирование* (Russian edition) | `none` | None found. The piter.com product page that a search snippet pointed to returned 404. | **Replaceable by** the AERA/APA/NCME Standards (1.17), in English, and the Бурлачук sample (5.4) in Russian. | — |

**Workplace-relevant Russian adaptation examples (free).** These are extra
reading, not replacements for a particular row:

- Кузнецова М. А., Васильева Т. П., Тырановец С. В. (2023). «Международные
  требования к порядку перевода и культурной адаптации универсального опросника
  COPSOQ III…». *Здоровье населения и среда обитания, 31*(1), 29–33. The paper
  covers the translation procedure for a workplace psychosocial questionnaire.
  https://cyberleninka.ru/article/n/mezhdunarodnye-trebovaniya-k-poryadku-perevoda-i-kulturnoy-adaptatsii-universalnogo-oprosnika-copsoq-iii-po-otsenke-psihosotsialnyh (V)
- Смольянов А. В. и др. (2025). «Опросник дизайна работы Work Design
  Questionnaire (WDQ): адаптация и проверка психометрических свойств
  русскоязычной версии». *Российский психологический журнал, 22*(2), 65–94. The
  paper discusses the limits of forward and back translation for a work-design
  instrument.
  https://cyberleninka.ru/article/n/oprosnik-dizayna-raboty-work-design-questionnaire-wdq-adaptatsiya-i-proverka-psihometricheskih-svoystv-russkoyazychnoy-versii (V)

### Hebrew / Israeli

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 5.9 | ג'אנדה, *מבחנים פסיכולוגיים: תיאוריה ומעשה* (האוניברסיטה הפתוחה) | `substitute` | **1.** NITE (המרכז הארצי לבחינות ולהערכה), *עקרונות והנחיות לכתיבת מבחנים אקדמיים*, Dec 2010, ISBN 978-965-502-158-5, hosted by Tel Aviv University: https://innovative-learning.tau.ac.il/sites/innovative-learning.tau.ac.il/files/media_server/innovative-learning/%D7%A2%D7%A7%D7%A8%D7%95%D7%A0%D7%95%D7%AA%20%D7%95%D7%94%D7%A0%D7%97%D7%99%D7%95%D7%AA%20%D7%9C%D7%9B%D7%AA%D7%99%D7%91%D7%AA%20%D7%9E%D7%91%D7%97%D7%A0%D7%99%D7%9D%20%D7%90%D7%A7%D7%93%D7%9E%D7%99%D7%99%D7%9D%20(%D7%94%D7%9E%D7%A8%D7%9B%D7%96%20%D7%94%D7%90%D7%A8%D7%A6%D7%99%20%D7%9C%D7%91%D7%97%D7%99%D7%A0%D7%95%D7%AA%20%D7%95%D7%9C%D7%94%D7%A2%D7%A8%D7%9B%D7%94).pdf **2.** ראמ"ה, Beller, M. (2007), slides «על התוקף של מבחנים רחבי היקף בחינוך» (a draft deck): https://meyda.education.gov.il/files/Rama/Validity_Beller_2007.pdf **3.** Bar-Ilan syllabus 60-301-01, which maps the textbook's chapters to topics: https://psychology.biu.ac.il/files/psychology/shared/60-301-01.pdf | **Covers:** Hebrew terminology (מהימנות, תוקף, תוקף תוכן, תוקף מתכנס/מבחין, DIF). The NITE guide has item-writing rules in Hebrew: avoid negation and double negation, and avoid wording biased across Arab and Jewish, or veteran and new-immigrant, groups. **Misses:** both documents are about achievement tests, not attitude questionnaires, and neither treats test construction at the textbook's length. | V; V; V (landing) |
| 5.10 | Shye & Elizur 1994, *Introduction to Facet Theory* | `substitute` | **1.** Hackett, P. M. W. (2016). Facet theory and the mapping sentence as hermeneutically consistent structured meta-ontology and structured meta-mereology. *Frontiers in Psychology, 7*, 471. CC BY: https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.00471/full **2.** Hackett & Lustig 2021, *An Introduction to Using Mapping Sentences* (Palgrave); paid, but the front matter and back matter download free: https://link.springer.com/book/10.1007/978-3-030-78582-6 | **Covers:** what a mapping sentence is (respondent, content facets and range in one prose sentence) and the facet-theory background. **Misses:** Hackett 2016 is philosophical and qualitative, and gives no worked guide to generating items from facets. That item-generation procedure stays paid in Shye & Elizur and in Hackett & Lustig. | V; V (landing) |
| 5.11 | Allalouf, Hambleton & Sireci 1999, *JEM* | `same_text_free` (probable, submitted version) | OpenAlex lists an OA author version in UMass Amherst ScholarWorks (College of Education Faculty Publication Series, CC BY-NC-ND, submittedVersion). The repository returned 403 to my tool, so I did not open the file. OpenAlex query: https://api.openalex.org/works?filter=doi:10.1111/j.1745-3984.1999.tb00553.x **Related, verified:** Allalouf's NITE abstract of the follow-up study: https://www.nite.org.il/wp-content/uploads/2018/06/e275_abstract.pdf | **Covers:** the same paper, if the deposit holds it. The NITE PDF is the follow-up study's abstract, not the 1999 paper's (see the Notable findings at the top). | not opened; V |
| 5.12 | Beller, Gafni & Hanani 2005, chapter in Hambleton et al. | `none` | ETS bibliographic record (pp. 297–319, 22 pp.; keywords include Hebrew, Arabic, the Psychometric Entrance Test and DIF): https://www.ets.org/research/policy_research_reports/publications/chapter/2005/cuqq.html | **Replaceable by** Allalouf et al. (5.11), Shalev et al. (5.13) and Lopatina et al. (5.14) in the list, for Israeli multi-language practice. A table of contents seen only in a search snippet gives the subtitle "The Israeli Case"; it is unverified. | V (landing) |

## 6. AI-assisted item generation

| Id | Source | Outcome | Free URL(s), with version | Covers / misses | Verified |
|---|---|---|---|---|---|
| 6.1 | Götz, Maertens, Loomba & van der Linden 2024, *Psych. Methods* | `same_text_free` (preprint) | PsyArXiv preprint m6s28 v1, posted 2021-06-14 and linked in its record to the journal DOI 10.1037/met0000540. The OSF API record I opened: https://api.osf.io/v2/preprints/m6s28/ ; preprint DOI given there: https://doi.org/10.31234/osf.io/m6s28 | **Covers:** the same study: the GPT-2 "Psychometric Item Generator" and its validation with N = 501 and N = 773. **Misses:** changes made during peer review, which the 2021 preprint predates. The OSF record names no licence; the preprint is free to read. | V (OSF record) |

---

## Copies I found and rejected

These are not author or publisher uploads, or they look like unauthorised copies:

- iacmr.org PDFs of Lambert & Newman 2023 (1.9) and Colquitt et al. 2019 (1.10):
  uploads by an academic association.
- iges.or.jp PDF and Scribd copies of Podsakoff et al. 2003 (1.19).
- oir.pku.edu.cn PDF of Presser et al. 2004, *POQ* (1.14).
- Apache Tika corpus and Scribd copies of Willis, *Cognitive Interviewing: A "How
  To" Guide* (1.13).
- download.e-bookshelf.de full-book PDFs of Saris & Gallhofer and of Presser et
  al.
- people.musc.edu course copy of MacCallum et al. 1999 (4.10).
- ipk.brsu.by full PDF of Бурлачук 2006.

## Access limits in this session

These hosts blocked automated access, so the matching rows are marked **not
opened**:

- SSOAR (anti-bot page).
- journals.sagepub.com and psychologicalscience.org.
- UMass ScholarWorks (403).
- SAGE sample-chapter PDF host (unreachable).
- PMC was reachable once and later returned a captcha.
