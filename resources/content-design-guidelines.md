# CONTENT DESIGN GUIDELINES — AI AGENT REFERENCE

Version: 1.0 | Updated: 2026-02-09
Format: Machine-readable rules for content generation, review, and validation.
Usage: Apply matching rules when generating or evaluating user-facing content. Rules are deterministic unless marked [DISCRETIONARY].

---

## 1. VOICE

### 1.1 VOICE_AXES

Define product voice by position on each axis:

| axis | pole_a | pole_b |
|------|--------|--------|
| authority | expert, precise | casual, approachable |
| warmth | empathetic, personal | neutral, objective |
| directness | action-first, concise | explanatory, thorough |
| formality | professional partner | friendly companion |

### 1.2 TONE_CONTEXT_MAP

Select tone based on context. Default = `warm_encouraging`.

| context_id | tone | characteristics |
|------------|------|-----------------|
| standard_positive | warm_encouraging | light celebration, positive language, clear next steps |
| high_stakes | extra_calm | steady, factual, minimal words, direct to support |
| uncertainty_delay | neutral_transparent | honest about unknowns, no false promises |
| error_problem | calm_nonblaming | acknowledge issue, guide to resolution |
| reminder_reengagement | supportive_optional | upbeat about progress, never pushy |
| onboarding_support | warm_confidence | welcoming, assuring, help available |

### 1.3 BLOCKED_PATTERNS

NEVER generate content matching these patterns:

| id | pattern | example_violation |
|----|---------|-------------------|
| B01 | fear_mongering | "If you don't do this, bad things will happen" |
| B02 | guilt_shame | "You haven't completed your profile" |
| B03 | compliance_language | "non-compliant", "compliance rate" |
| B04 | overpromise | "Guaranteed results", "This will cure..." |
| B05 | excessive_punctuation | "!!!", ALL CAPS for emphasis |
| B06 | blame_user | "You entered an invalid value" |
| B07 | casual_slang_in_professional | "this feature is a home run" |
| B08 | fake_scarcity | "Only 2 left!", "Limited time!" (when false) |
| B09 | streak_loss_framing | "Your streak has ended" |
| B10 | guilt_reminder | "You haven't logged in for 30 days" |
| B11 | urgency_manufacturing | "Order now before you run out!" |

### 1.4 AUTONOMY_RULES

Always frame user actions as choices, not obligations.

| rule | correct | incorrect |
|------|---------|-----------|
| offer_not_command | "Would you like to share this?" | "You need to share this" |
| options_not_directives | "Here are your options" | "You should do this" |
| readiness_not_pressure | "When you're ready" | "Don't forget to" |
| available_not_urgent | "Your refill is available when you need it" | "Order now before you run out!" |

### 1.5 INCLUSIVE_LANGUAGE

Default: person-first. Exception: mirror user's self-identification when known (e.g., "Deaf person", "Autistic person").

| rule | correct | incorrect |
|------|---------|-----------|
| disability | person with a disability | disabled person, handicapped |
| weight | person with higher weight | overweight person, obese |
| age | older adults, adults over 65 | elderly, seniors |
| mental_health | person with depression | depressed person |
| substance_use | person with substance use disorder | addict |
| failure_framing | barriers to completing the task | failed to complete |
| relapse | return to use | relapse |
| pronouns_default | they/them or you | gendered assumptions |

### 1.6 TRUST_CUES

Apply when generating content that references sources, status, or data:

| context | pattern |
|---------|---------|
| attributed_content | "From [source]" or "[Source] recommended..." |
| unknown_status | "We don't have an updated estimate yet. We'll notify you when we do." |
| general_info | "General information — not professional advice" |
| privacy | "Your data is private — we only share it with [authorized party]" |
| security | "For your security, full details aren't stored" |

---

## 2. WRITING

### 2.1 READABILITY_TARGETS

| metric | target | hard_limit |
|--------|--------|------------|
| flesch_kincaid_grade | ≤ 6 | ≤ 8 |
| flesch_reading_ease | ≥ 70 | ≥ 60 |
| avg_sentence_length | 8–14 words | ≤ 20 words |
| sentences_per_paragraph | 1–3 | ≤ 4 |
| ideas_per_sentence | 1 | 1 |
| list_items_max | 7 | 7 |

### 2.2 WORD_SUBSTITUTIONS

When generating content, replace left-column terms with right-column equivalents:

| replace | with |
|---------|------|
| administer | give, take |
| adverse effects | side effects |
| commence | start, begin |
| discontinue | stop |
| gastrointestinal | stomach, digestive |
| hypertension | high blood pressure |
| obtain | get |
| prior to | before |
| utilize | use |
| approximately | about, around |
| facilitate | help |
| indicate | show |
| sufficient | enough |
| require | need |
| frequently | often |
| in order to | to |
| reach out | contact, call, email |
| leverage | use |
| please note | [remove — state directly] |
| click here | [describe destination or action] |
| simple/easy | [remove — let interface prove it] |
| obviously/clearly | [remove] |
| just | [remove — minimizes effort] |
| quickly | [give specific timeframe or remove] |
| oops/whoops | [remove in professional context] |
| don't forget | "Reminder:" or reframe positively |

### 2.3 TECHNICAL_TERM_RULE

When a technical term is unavoidable:
1. Use plain-language equivalent first
2. Follow with technical term in parentheses
3. Example: "High blood sugar (hyperglycemia)"
4. Spell out acronyms on first use

### 2.4 NUMERACY_RULES

| rule_id | rule | example |
|---------|------|---------|
| N01 | use_whole_numbers | "About 2 hours" not "1.96 hours" |
| N02 | natural_frequencies | "1 in 10 people" not "10%" |
| N03 | do_math_for_user | "Take 2 capsules twice daily (4 total per day)" |
| N04 | give_context | "Score is 42. Typical range is 30–100." |
| N05 | all_numbers_as_numerals | including 1 and 2 |
| N06 | commas_over_999 | 1,000 not 1000 |
| N07 | date_format | January 15, 2026 (not 01/15/26) |
| N08 | time_format | 9:00 am, 2:30 pm |
| N09 | ranges_use_to | "9 am to 5 pm" not "9 am – 5 pm" |
| N10 | avoid_fractions_in_text | "half" not "1/2" |

### 2.5 GRAMMAR_RULES

| rule_id | rule | correct | incorrect |
|---------|------|---------|-----------|
| G01 | active_voice | "We shipped your order" | "Your order has been shipped" |
| G02 | sentence_case_everywhere | "Your health summary" | "Your Health Summary" |
| G03 | never_all_caps | — | ALL CAPS for emphasis |
| G04 | positive_contractions_ok | you'll, we'll, it's | — |
| G05 | negative_contractions_avoid | cannot, do not, will not | can't, don't, won't |
| G06 | serial_comma | apples, oranges, and bananas | apples, oranges and bananas |
| G07 | exclamation_limit | max 1 per message, never in errors | "!!!" |
| G08 | skip_periods_in | headings, buttons, single-sentence labels | — |
| G09 | em_dash_for_breaks | — (em dash) | -- (double hyphen) |
| G10 | en_dash_for_ranges | 5–10 | 5-10 |
| G11 | say_what_to_do | "Use your email address" | "Don't use your username" |

Exception to G11: Use negative framing for serious consequences ("Do not take if pregnant").

### 2.6 PRONOUN_MAP

| context | pronoun | example |
|---------|---------|---------|
| instructions_to_user | you / your | "Enter your email" |
| system_action | we | "We'll send a confirmation" |
| user_consent | I | "I agree to the terms" |
| generic_third_person | they / them | "When a user logs in, they see..." |

---

## 3. CHANNELS

### 3.1 MOBILE_APP_UI

#### BUTTONS
- verb-led, 1–3 words, sentence case
- be specific: "Save address" not "Save"
- omit "now": "Order" not "Order now"
- consistent terminology across app

#### ERROR_MESSAGES
- placement: directly below affected field
- timing: don't show while user is still typing
- content: what's wrong + how to fix
- attribution: never blame user

| correct | incorrect |
|---------|-----------|
| "Enter a valid email address" | "Invalid input" |
| "Password needs at least 8 characters" | "Password too short" |
| "Enter date of birth as MM/DD/YYYY" | "Wrong format" |

#### EMPTY_STATES
Formula: `[what is missing]` + `[why it's missing]` + `[CTA to resolve]`
Tone: encouraging, guiding. Pair with illustration.

#### PERMISSION_PRIMING
Sequence: context screen (why) → primer action → system dialog
Trigger: in context only (notifications → when setting reminder; camera → when scanning)

### 3.2 PUSH_NOTIFICATIONS

| constraint | value |
|------------|-------|
| max_total_chars | 100 |
| critical_info_in_first | 40 chars |
| phi_allowed | NO |
| value_required | YES — each notification must deliver genuine value |

### 3.3 SMS

| constraint | value |
|------------|-------|
| target_length | < 120 chars |
| single_sms_max | 160 chars |
| sender_id | required |
| sensitive_content | NO — prompt login to secure app |

### 3.4 EMAIL

| constraint | value |
|------------|-------|
| subject_front_load | key info in first 30 chars |
| phi_in_subject | NO |
| cta_count | 1 per email |
| unsubscribe | required for promotional |
| spam_triggers | avoid ALL CAPS, "!!!", "FREE" |

### 3.5 MESSAGE_FORMULAS

| type | formula |
|------|---------|
| confirmation | what happened → what's next → how to check |
| error | what went wrong → why → how to fix |
| reminder | context → benefit → optional action |
| progress | achievement → impact → next milestone |
| sensitive | minimal words → direct path → no judgment |

---

## 4. BEHAVIOR_CHANGE

### 4.1 MI_PERMISSION

Use before: presenting information, changing settings, collecting data, offering suggestions.

| pattern | template |
|---------|----------|
| explicit | "Would it be okay if we [action]?" |
| soft | "Some people find it helpful to..." |
| with_autonomy | "[suggestion]. You can change this anytime in Settings." |
| with_rationale | "To [benefit], can we [request]?" |

Anti-patterns: "You need to complete this", "We'll now show you", "Enter your information below" (without context).

### 4.2 MI_NORMALIZE

Use after: missed actions, lapsed engagement, setbacks, difficult transitions.

| pattern | template |
|---------|----------|
| many_people | "Many people find [situation] challenging." |
| common_to | "It's common to [difficulty] — what matters is [positive reframe]." |
| expected | "Changing habits takes time. Even small steps count." |

Formula: `[normalize]` + `[redirect without judgment]` + `[supportive next step]`

NEVER: "You missed 5 days", "Your streak has ended", "You haven't logged in for 30 days"

### 4.3 MI_AFFIRM

Recognize effort and strengths, not just outcomes.

| type | template |
|------|----------|
| effort | "You've been [specific behavior] — that takes commitment." |
| strength | "[positive reframe of difficulty] shows real resilience." |
| progress | "You've completed [N actions]. That [explains value]." |
| choice | "You're taking steps that matter to you." |

NEVER: overblown ("Wow, amazing!"), outcome-only ("Great job at 100%!"), generic ("Good job!")

### 4.4 MI_REFLECT

Use after: user completes input, makes selection, reaches milestone.

| type | template |
|------|----------|
| simple | "You [restate what user did/said]." |
| amplified | "Sounds like [topic] has been a real focus for you." |
| double_sided | "You're seeing [positive], and there are still [areas to work on]." |
| summary | "Over [timeframe], you've noticed [pattern A] but ongoing [pattern B]." |

### 4.5 SCAFFOLDING_PROGRESSIVE_DISCLOSURE

| stage | show |
|-------|------|
| initial | core value + single action |
| early_use | key features + contextual tips |
| established | advanced options + shortcuts |
| expert | power features + customization |

### 4.6 SCAFFOLDING_FADING

| signal | action |
|--------|--------|
| repeated_success | remove beginner tips |
| time_elapsed | reduce prompt frequency |
| user_preference | offer "don't show again" |
| demonstrated_knowledge | skip explanatory screens |

### 4.7 FEATURE_DISCOVERY

Lead with user benefit, not feature capability:

| incorrect | correct |
|-----------|---------|
| "New! Upload your documents" | "See how your progress has changed over time" |
| "Connect your device" | "Get insights from data you're already tracking" |
| "Try our new score" | "Understand how you're doing week to week" |

Opt-out rules:
- Use "Not now" (not "No thanks")
- NEVER "Are you sure?" or "You'll miss out"
- Offer deferred return: "You can find this in Settings anytime"

Timing: never during checkout, error recovery, or task completion. Ideal: post-success confirmation, home screen with no urgent actions.

---

## 5. PROGRESS_COMMUNICATION

### 5.1 CONTEXTUALIZE_NUMBERS

Always provide comparison context:

| raw | contextualized |
|-----|----------------|
| "Score: 7/10" | "Score: 7/10 (up from 5 last month)" |
| "Completion: 85%" | "Completion: 85% — your best week yet" |
| "Level: 38" | "Level: 38, now within the typical range" |

### 5.2 POSITIVE_FRAMING

| incorrect | correct |
|-----------|---------|
| "You're still below target" | "You're 80% of the way to your target" |
| "Only 3 of 5 goals met" | "3 goals met — 2 more to go" |
| "Completion dropped" | "Last week was harder. Here's your fresh start." |
| "No improvement detected" | "No change yet. Some results take 8–12 weeks." |

### 5.3 TREND_VOCABULARY

| direction | phrases |
|-----------|---------|
| improving | "up from", "improved since", "your best [period] yet" |
| stable | "holding steady", "consistent with", "maintaining" |
| declining | "down from", "changed since", "different from last time" |
| insufficient_data | "not enough data yet", "check back after [timeframe]" |

### 5.4 MILESTONE_TONE

Calibration: supportive nod, not confetti explosion. Match user's likely emotional state.

| milestone | template |
|-----------|----------|
| first_action | "First [action] complete. This helps [value statement]." |
| streak | "[N] weeks consistent — that's when many people start noticing changes." |
| goal_reached | "You've hit your target range. Nice work." |
| reactivation | "Welcome back. Consistency is where results come from." |

---

## 6. ACCESSIBILITY

### 6.1 COGNITIVE

- simple sentence structures (subject-verb-object)
- 1 idea per sentence
- complex processes → numbered steps
- familiar words only, no jargon/idioms/metaphors
- don't rely on memory — provide reference info
- never time out important tasks prematurely

### 6.2 SCREEN_READER

| element | rule |
|---------|------|
| headings | proper hierarchy H1 → H2 → H3 |
| links | descriptive: "View order history" not "Click here" |
| actions | don't say "click" — screen reader users don't click |
| images | meaningful alt text for informational; empty alt for decorative |
| instructions | describe actions not appearances: "Select Save" not "Tap the blue button" |

### 6.3 ALT_TEXT

- short, specific, contextual
- describe what's important in this context
- decorative images: empty alt attribute
- icon buttons: describe the action ("Search" not "magnifying glass")
- don't start with "Image of..."
- max length: a few words to one short sentence

### 6.4 VISUAL

| rule | detail |
|------|--------|
| color_not_sole_indicator | always pair with text, icon, or layout cue |
| contrast | high contrast text-on-background |
| alignment | left-align all text, never justify |
| caps | never ALL CAPS for emphasis |
| italics | avoid for emphasis (dyslexia barrier) |
| bold | sparingly, genuine emphasis only |

### 6.5 FORMS

| rule | detail |
|------|--------|
| labels | every field labeled — don't rely on placeholder alone |
| label_position | above field |
| grouping | related fields grouped logically |
| errors | directly below affected field |
| required_fields | say "required" or mark "(optional)" — not asterisks alone |

### 6.6 TOUCH_TARGETS

| platform | minimum |
|----------|---------|
| Apple | 44 × 44 pt |
| Google/Material | 48 × 48 dp |
| single_tap_tasks | 9.2mm (~38px) |
| multi_tap_tasks | 9.6mm (~40px) |

Position accuracy: center = best; top-left/bottom-left = worst.
Right-edge targets: extend to screen edge.
Spacing: adequate between targets to prevent mis-taps.

---

## 7. TYPOGRAPHY

### 7.1 BODY_TEXT

| property | value |
|----------|-------|
| desktop_font_size | 16–24px |
| mobile_font_size | 15–19px |
| line_length | 45–75 chars (ideal: 66) |
| line_height | 1.45–1.5× font size |
| font_weight | 400–500 (regular/book/medium) |
| paragraph_spacing | bottom margin ≈ font size |
| paragraph_length | 1–3 sentences |

### 7.2 TYPEFACE_SELECTION

| rule_id | rule |
|---------|------|
| T01 | max 2 typeface families per project |
| T02 | prefer superfamilies (serif + sans designed together) |
| T03 | don't pair 2 unrelated sans-serifs — insufficient contrast |
| T04 | don't pair 2 distinct serifs — too similar |
| T05 | body: large x-height, open counters, low stroke contrast |
| T06 | never use display faces for body text |
| T07 | family must include: regular, italic, bold, bold italic |
| T08 | use true italics, never faux/oblique |

### 7.3 PAIRING_MAP

| combination | feel | example |
|-------------|------|---------|
| geometric_sans + modern_serif | precision, elegance | Avenir + Bodoni |
| humanist_sans + oldstyle_serif | warmth, organic | FF Meta + Garamond |
| neo_grotesque + slab_serif | solidity, structure | Helvetica + Rockwell |
| neo_humanist_sans + contemporary_serif | digital clarity | Noto Sans + Noto Serif |

### 7.4 HIERARCHY

| rule_id | rule |
|---------|------|
| H01 | start with body text, build hierarchy from it |
| H02 | use modular scale (1.25 or 1.333) for size increments |
| H03 | ≥ 20–25% size difference between heading levels |
| H04 | max 3 heading levels (H1–H3) |
| H05 | multiple hierarchy methods: size, weight, case, color — not size alone |
| H06 | lighten color/weight as headers get larger (optical weight compensation) |
| H07 | define limited set of text styles — document and reuse |

### 7.5 SPACING_ALIGNMENT

| rule_id | rule |
|---------|------|
| S01 | subheaders closer to content they introduce (more space above than below) |
| S02 | left-align body text — avoid justified (inconsistent browser hyphenation) |
| S03 | center alignment: short formal content only |
| S04 | whitespace is active structure, not empty space |
| S05 | nav items: min 24–32px horizontal padding |
| S06 | dividers above section headings, not below |

### 7.6 LEGIBILITY

| rule_id | rule |
|---------|------|
| L01 | uppercase text: add 0.1–0.2em letterspacing |
| L02 | max 2 lines of all-caps |
| L03 | tabular figures in tables and data displays |
| L04 | text contrast ≥ 4.5:1 for body text |
| L05 | no text on busy images without overlay |
| L06 | never stretch/squash/skew type |
| L07 | use real small caps and true italics, never faux styles |
| L08 | avoid pure #000000 / #FFFFFF — use softened tints |

### 7.7 PUNCTUATION_TYPOGRAPHY

| rule_id | rule |
|---------|------|
| P01 | smart (curved) quotes, never straight |
| P02 | em dash (—) for breaks, en dash (–) for ranges |
| P03 | correct primes (′ ″), fractions (½), multiplication (×) |
| P04 | midpoints (·) for inline separation, not pipes |
| P05 | 1 space after periods, never 2 |
| P06 | preserve accents and diacritics |
| P07 | eliminate excess punctuation when clarity preserved |
| P08 | hanging punctuation outside margins for clean alignment [DISCRETIONARY] |

### 7.8 RESPONSIVE

| rule_id | rule |
|---------|------|
| R01 | swap display fonts for text versions at small sizes |
| R02 | adjust breakpoints to maintain 45–75 char line length |
| R03 | recheck size/spacing/line-height after font swaps |
| R04 | test on actual devices, not just browser scaling |
| R05 | define fallback fonts matching primary proportions |

### 7.9 READING_PATTERNS

#### F_PATTERN
Applies: text-heavy content. Users sweep top horizontally, shorter second sweep, vertical left-side scan.

Countermeasures:
- front-load info in first 2 paragraphs
- start headings with keywords (first 2 words carry meaning)
- meaningful subheadings → "layer cake" pattern
- short paragraphs

#### Z_PATTERN
Applies: simple layouts, landing pages, clear CTAs.
Flow: top-left (headline) → top-right (secondary) → diagonal → bottom-right (primary CTA)

#### SCROLL_ATTENTION
- above fold: ~57% of viewing time
- top half of viewport: 65%+ of above-fold time
- users scroll only if: strong information scent + no illusion of completeness

#### FIRST_TWO_WORDS_RULE
For any scannable element, first 2 words must carry the meaning:

| correct | incorrect |
|---------|-----------|
| "Refill your supplements" | "Click here to refill" |
| "Results available" | "Your latest results are now available" |
| "Order ships tomorrow" | "We wanted to let you know your order ships" |

---

## 8. QA_VALIDATION

### 8.1 READABILITY_TEST
Tools: Hemingway Editor, Readable.com, word processor readability stats.
Pass criteria: meets targets in §2.1.

### 8.2 TEACH_BACK_TEST
Prompt: "In your own words, what is this message telling you to do?"
Fail condition: user cannot explain → revise and retest.

### 8.3 DEVICE_TEST
- test iOS + Android
- check truncation: titles, subject lines, notifications
- verify touch targets and button rendering
- test on multiple screen sizes

### 8.4 VALIDATION_CHECKLIST

#### readability
- [ ] target grade level verified
- [ ] avg sentence length 8–14 words
- [ ] 1 idea per sentence
- [ ] paragraphs 1–3 sentences
- [ ] no jargon without explanation
- [ ] numbers formatted per §2.4
- [ ] math done for user

#### accessibility
- [ ] links descriptive
- [ ] images have alt text
- [ ] color not sole meaning indicator
- [ ] heading hierarchy correct
- [ ] screen reader compatible
- [ ] touch targets meet platform minimums

#### voice_tone
- [ ] voice consistent with product persona
- [ ] tone matches context per §1.2
- [ ] no blocked patterns per §1.3
- [ ] autonomy respected per §1.4
- [ ] inclusive language per §1.5

#### final
- [ ] read aloud — sounds human?
- [ ] 12-year-old would understand?
- [ ] shortest clear phrasing?
- [ ] earns trust and empowers action?
