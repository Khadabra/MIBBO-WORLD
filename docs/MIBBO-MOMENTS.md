# MIBBO MOMENTS V1

**Status:** SPEC --- DRAFT FOR REVIEW\
**Project:** MIBBO WORLD\
**Scope:** Website feature\
**Phase:** MIBBO World Build 02\
**Predecessor:** MIBBO LOG V1\
**Purpose:** Define the visual archive layer for small moments in
MIBBO's life.

------------------------------------------------------------------------

## 1. PURPOSE

MIBBO MOMENTS is a small visual archive of things that happen to MIBBO.

MIBBO LOG records observations in text.

MIBBO MOMENTS records situations visually.

The feature exists to make MIBBO WORLD feel more like a living IP
without turning the website into a content platform, CMS, gallery
marketplace, or social network.

### Core idea

> little things that happened.

A Moment should feel like the visitor briefly caught MIBBO existing
somewhere.

The feature must reinforce:

-   MIBBO is a character first.
-   MIBBO is calm, deadpan, and slightly stupid.
-   MIBBO observes more than he explains.
-   MIBBO DOES NOT PANIC.
-   The world around MIBBO can be chaotic.
-   Small situations can be funny without being forced.

------------------------------------------------------------------------

## 2. POSITION IN THE MIBBO ECOSYSTEM

MIBBO WORLD currently has several distinct layers:

  Layer             Purpose
  ----------------- ----------------------------------------
  Landing / About   Introduces MIBBO
  World             Shows the kind of world MIBBO inhabits
  The Rule          Establishes the core character rule
  MIBBO LOG         Textual observations / archive
  MIBBO MOMENTS     Visual situations / archive
  X                 MIBBO reacts to the outside world

MIBBO MOMENTS must complement these layers rather than duplicate them.

### Important distinction

**MIBBO LOG** \> "MIBBO noticed something."

**MIBBO MOMENTS** \> "Something happened to MIBBO."

**X** \> "MIBBO reacted to something happening in the world."

These can overlap conceptually, but they should not automatically mirror
one another.

------------------------------------------------------------------------

## 3. V1 GOAL

V1 should provide a simple, polished, static visual archive.

The visitor should be able to:

1.  Understand what MIBBO MOMENTS is immediately.
2.  Browse a small collection of visual moments.
3.  Recognize MIBBO in every moment.
4.  Read a short deadpan caption.
5.  Move between moments without friction.
6.  Use the feature comfortably on desktop and mobile.

### V1 is successful if

A visitor can see a Moment and think:

> "Yep. That feels like MIBBO."

------------------------------------------------------------------------

## 4. NON-GOALS

MIBBO MOMENTS V1 must NOT become:

-   a CMS
-   a database-backed system
-   a user upload system
-   an NFT gallery
-   a marketplace
-   a social feed
-   a comment system
-   a likes/favorites system
-   a moderation dashboard
-   an authentication system
-   an analytics dashboard
-   a crypto/token feature
-   a community submission portal
-   an infinite-scroll content platform

Do not add infrastructure for hypothetical future needs.

------------------------------------------------------------------------

## 5. CONTENT PRINCIPLES

Every Moment should satisfy most of these principles:

### 5.1 Small

The event does not need to be important.

Examples:

-   waiting for a bus
-   sitting alone
-   staring at a screen
-   being slightly late
-   standing in a room
-   watching internet chaos
-   doing nothing
-   being confused by something ordinary

### 5.2 Visual

The image must add something.

If the idea is equally strong as plain text, it probably belongs in
MIBBO LOG or X instead.

### 5.3 Deadpan

The humor should come from the situation and MIBBO's reaction.

Do not explain the joke.

### 5.4 Calm

MIBBO should almost never look overly excited, terrified, angry, or
dramatic.

Chaos may exist around him.

MIBBO remains MIBBO.

### 5.5 Minimal

One strong visual is better than many mediocre visuals.

Avoid visual clutter.

------------------------------------------------------------------------

## 6. CONTENT CATEGORIES

V1 uses three categories.

### IRL

Everyday physical situations.

Examples:

-   bus stop
-   bedroom
-   supermarket
-   desk
-   waiting room
-   rainy street

Tone: \> ordinary, relatable, quietly funny.

### INTERNET

Situations caused by internet culture or digital chaos.

Examples:

-   MIBBO looking at an absurd thread
-   notifications everywhere
-   an argument happening on screen
-   MIBBO observing online chaos

Tone: \> detached observer.

### WORLD

Small pieces of MIBBO's fictional/world context.

Examples:

-   MIBBO's usual spot
-   strange places MIBBO visits
-   recurring environmental details
-   small unexplained situations

Tone: \> understated worldbuilding.

Do not turn WORLD into lore exposition.

------------------------------------------------------------------------

## 7. DATA MODEL

V1 should use local static TypeScript data.

Recommended file:

`src/data/mibboMoments.ts`

Recommended type:

``` ts
export type MibboMomentCategory = 'IRL' | 'INTERNET' | 'WORLD'

export interface MibboMoment {
  id: string
  title: string
  category: MibboMomentCategory
  caption: string
  image: string
  date?: string
}
```

### Data rules

-   IDs must be stable and unique.
-   Category must use the approved values.
-   Captions should normally be 1--2 short sentences.
-   Images must be local project assets.
-   No remote image dependency.
-   No API fetching.
-   No generated random content.
-   No client-side persistence.

------------------------------------------------------------------------

## 8. INITIAL CONTENT

V1 should launch with a small curated set.

Target:

**6--10 Moments**

Do not inflate the collection merely to make the page look full.

Recommended starting distribution:

-   3--4 IRL
-   2--3 INTERNET
-   1--3 WORLD

Every image should be reviewed for consistency with the approved MIBBO
character.

### Example concepts

#### 01 --- THE BUS WAS LATE

Category: IRL

Caption: \> MIBBO waited.

#### 02 --- NOTHING HAPPENED

Category: IRL

Caption: \> it was nice.

#### 03 --- THE INTERNET

Category: INTERNET

Caption: \> everyone is arguing again.

#### 04 --- 3:17 PM

Category: IRL

Caption: \> MIBBO was here.

#### 05 --- TOO MANY TABS

Category: INTERNET

Caption: \> this seems unnecessary.

#### 06 --- SOMEWHERE

Category: WORLD

Caption: \> MIBBO knows this place.

These are content-direction examples, not mandatory final copy.

------------------------------------------------------------------------

## 9. PAGE / SECTION STRUCTURE

MIBBO MOMENTS should be a dedicated section or page that feels native to
the existing MIBBO website.

Recommended structure:

``` text
MIBBO MOMENTS

little things that happened.

[ moment grid ]

[ optional simple navigation ]

small footer / continuation
```

Do not introduce a large hero section.

Do not make the feature visually louder than the main MIBBO identity.

------------------------------------------------------------------------

## 10. DESKTOP LAYOUT

Recommended:

-   centered content container
-   generous whitespace
-   2--3 column visual grid
-   consistent card proportions
-   clear category labels
-   short captions
-   subtle borders
-   restrained motion

Cards should feel editorial rather than like product cards.

### Card hierarchy

1.  Image
2.  Category / metadata
3.  Title
4.  Caption

Do not add:

-   price
-   likes
-   share count
-   timestamps unless they contribute to the Moment
-   social metrics

------------------------------------------------------------------------

## 11. MOBILE LAYOUT

Mobile is a first-class layout, not a compressed desktop.

Recommended:

-   single-column cards
-   comfortable horizontal padding
-   readable captions
-   touch-friendly interactions
-   no hover-dependent information
-   images retain their intended composition

Avoid:

-   tiny text
-   cramped two-column cards
-   horizontal overflow
-   overly tall empty spaces
-   touch targets smaller than practical

------------------------------------------------------------------------

## 12. INTERACTION

V1 interaction should remain simple.

Possible approved interaction:

-   subtle hover movement
-   subtle image scale
-   card focus state
-   optional click-to-expand/detail treatment if genuinely useful

Do NOT add:

-   autoplay carousels
-   heavy parallax
-   cursor effects
-   excessive spring animations
-   3D interactions
-   sound
-   background video
-   infinite scrolling

The user should be able to browse the feature without learning how it
works.

------------------------------------------------------------------------

## 13. MOTION

Motion is supporting behavior, not the feature.

Use existing project motion conventions where available.

Animations should:

-   be short
-   be subtle
-   preserve layout stability
-   respect `prefers-reduced-motion`

Do not introduce a new animation library for this feature.

If reduced motion is enabled, the feature must remain fully usable.

------------------------------------------------------------------------

## 14. VISUAL DIRECTION

MIBBO MOMENTS must inherit the established visual language.

### Character

-   minimalist sage-green MIBBO
-   dark outline
-   tiny body
-   simple face
-   deadpan expression
-   minimal detail

### Environment

-   simple
-   quiet
-   editorial
-   slightly strange
-   restrained palette
-   generous whitespace

### Avoid

-   neon crypto aesthetics
-   gradients everywhere
-   excessive glassmorphism
-   cyberpunk styling
-   generic startup illustrations
-   AI-generated visual overload
-   excessive shadows
-   3D glossy renders
-   NFT marketplace aesthetics

------------------------------------------------------------------------

## 15. IMAGE RULES

Images are the heart of the feature, but quantity is not the goal.

### Good image

A visitor can understand the situation quickly.

### Bad image

The image requires a paragraph to explain what is funny.

### Strong rule

> If removing the caption makes the image completely meaningless,
> reconsider the image.

The caption should sharpen the moment, not rescue it.

------------------------------------------------------------------------

## 16. ACCESSIBILITY

The feature must maintain the website's accessibility standards.

Requirements:

-   meaningful image `alt` text
-   keyboard-accessible interactive elements
-   visible focus states
-   sufficient text contrast
-   semantic headings
-   no information communicated only through hover
-   reduced-motion support

If a card is not interactive, do not make it behave like a button.

------------------------------------------------------------------------

## 17. RESPONSIVE QA

Test at minimum:

### Desktop

-   1440px
-   1280px
-   1024px

### Mobile

-   390px
-   375px
-   360px

Check:

-   no overflow
-   no clipped text
-   image composition
-   card spacing
-   navigation
-   typography
-   focus behavior
-   reduced motion
-   section height
-   loading/build behavior

------------------------------------------------------------------------

## 18. TECHNICAL CONSTRAINTS

MIBBO MOMENTS V1 must be additive.

### Allowed

-   new data file
-   new component
-   new local assets
-   minimal CSS additions
-   minimal App integration
-   minimal navigation integration if necessary

### Not allowed without explicit reason

-   changing build tooling
-   changing framework
-   changing routing architecture
-   adding a database
-   adding an API
-   adding authentication
-   adding CMS dependencies
-   adding a new animation library
-   replacing existing UI libraries
-   rewriting existing components
-   changing MIBBO LOG architecture

------------------------------------------------------------------------

## 19. FILE BOUNDARY

### Expected new files

``` text
src/data/mibboMoments.ts
src/components/MibboMoments.tsx
```

Assets may be added under the existing project asset structure.

### Potentially modified

``` text
src/App.tsx
src/index.css
src/components/Navbar.tsx
```

Only modify these if required for integration.

### Protected

Do not modify the behavior/content architecture of:

``` text
src/components/MibboLog.tsx
src/data/mibboLogs.ts
```

MIBBO LOG V1 is LOCKED.

Also avoid unnecessary changes to:

``` text
Hero.tsx
MibboSvg.tsx
AboutSection.tsx
WorldSection.tsx
RuleSection.tsx
EnterSection.tsx
Footer.tsx
```

unless a concrete integration issue requires it.

------------------------------------------------------------------------

## 20. NAVIGATION

If MIBBO MOMENTS is a standalone route/page, the navigation label should
be simple:

> MOMENTS

If it is implemented as a section on the existing page, use a simple
anchor.

Do not add multiple new navigation items for future concepts.

Do not add:

-   COMMUNITY
-   TOKEN
-   WALLET
-   ROADMAP
-   LORE
-   MARKET
-   DAO

at this stage.

------------------------------------------------------------------------

## 21. CONTENT RELATIONSHIP WITH X

MIBBO MOMENTS must not become an X mirror.

A Moment may originate from an X idea, but it should only be archived
visually when the visual adds value.

Decision:

``` text
Something happened
       ↓
Is the idea strongest as text?
       ├── YES → X / MIBBO LOG
       └── NO
            ↓
Does visual make it stronger?
       ├── YES → MIBBO MOMENT
       └── NO → nothing
```

This keeps the website curated.

------------------------------------------------------------------------

## 22. CONTENT RELATIONSHIP WITH MIBBO LOG

Do not automatically publish the same observation in both systems.

### Example

If MIBBO notices:

> "the internet is arguing again."

That is probably a LOG entry.

If we create a strong visual of MIBBO sitting beside a laptop while
chaos happens around him, it may become a Moment.

Same universe.

Different expression.

------------------------------------------------------------------------

## 23. COMMUNITY FUTURE

MIBBO MOMENTS V1 is created and curated by the project.

Do not build community submissions yet.

Future possibility:

``` text
MIBBO MOMENTS
      ↓
community creates MIBBO
      ↓
MIBBO notices
      ↓
selected community moments
```

This should only be implemented after there is genuine community
behavior worth supporting.

------------------------------------------------------------------------

## 24. PERFORMANCE

The feature should remain lightweight.

Requirements:

-   local assets
-   optimized image dimensions
-   avoid unnecessarily huge source images
-   lazy-load images where appropriate
-   avoid large animation dependencies
-   avoid layout shift
-   preserve current page performance

Do not add infrastructure solely for image optimization if the existing
build already handles the assets adequately.

------------------------------------------------------------------------

## 25. SECURITY / PRIVACY

V1 has no user-generated input and therefore should not introduce:

-   forms
-   user accounts
-   uploads
-   external content APIs
-   personal data collection

No new secrets or environment variables should be required.

------------------------------------------------------------------------

## 26. SEO / SEMANTIC CONTENT

Use one clear heading for the feature.

Suggested:

> MIBBO MOMENTS

Supporting copy:

> little things that happened.

Use semantic HTML.

Do not keyword-stuff the page.

MIBBO is an IP, not an SEO content farm.

------------------------------------------------------------------------

## 27. ACCEPTANCE CRITERIA

MIBBO MOMENTS V1 is complete only when all are true:

### Product

-   [ ] Feature has a clear purpose.
-   [ ] Visitor immediately understands what a Moment is.
-   [ ] Initial collection is curated.
-   [ ] Moments feel recognizably MIBBO.
-   [ ] Feature does not duplicate MIBBO LOG.

### Design

-   [ ] Existing MIBBO visual language is preserved.
-   [ ] Desktop layout is clean.
-   [ ] Mobile layout is clean.
-   [ ] Whitespace remains intentional.
-   [ ] Cards do not look like ecommerce cards.

### Interaction

-   [ ] Navigation is intuitive.
-   [ ] Interactive elements work with keyboard.
-   [ ] Hover is not required to understand content.
-   [ ] Motion is subtle.
-   [ ] Reduced-motion mode works.

### Technical

-   [ ] Data is local/static.
-   [ ] No database/API/authentication added.
-   [ ] No unnecessary dependencies added.
-   [ ] Existing MIBBO LOG remains unchanged.
-   [ ] Existing sections remain stable.
-   [ ] Production build succeeds.

### Quality

-   [ ] No console errors introduced.
-   [ ] No broken images.
-   [ ] No horizontal overflow.
-   [ ] No obvious layout shift.
-   [ ] No accidental mobile regression.
-   [ ] No crypto/token language introduced.
-   [ ] No generic startup/Web3 language introduced.

------------------------------------------------------------------------

## 28. QA CHECKLIST

Before commit:

### Visual

-   [ ] Open homepage.
-   [ ] Open Moments section/page.
-   [ ] Inspect every image.
-   [ ] Inspect every caption.
-   [ ] Compare with approved MIBBO character.
-   [ ] Check spacing and typography.

### Responsive

-   [ ] Desktop 1440px.
-   [ ] Desktop 1280px.
-   [ ] Tablet-ish 1024px.
-   [ ] Mobile 390px.
-   [ ] Mobile 375px.
-   [ ] Mobile 360px.

### Accessibility

-   [ ] Keyboard navigation.
-   [ ] Focus visibility.
-   [ ] Image alt text.
-   [ ] Heading hierarchy.
-   [ ] Reduced motion.

### Regression

-   [ ] Hero still works.
-   [ ] Hero interaction still works.
-   [ ] World section still works.
-   [ ] Rule section still works.
-   [ ] MIBBO LOG still works.
-   [ ] Enter section still works.
-   [ ] Footer still works.
-   [ ] X link still works.

### Build

-   [ ] Production build succeeds.
-   [ ] Production server starts.
-   [ ] No new warnings that indicate a real issue.

------------------------------------------------------------------------

## 29. GIT / CHANGE BOUNDARY

The implementation should remain a focused feature commit.

Recommended commit:

``` text
feat: add MIBBO Moments section
```

Do not combine unrelated refactors.

Do not bundle token work.

Do not bundle content-engine tooling.

Do not bundle unrelated visual redesign.

------------------------------------------------------------------------

## 30. AGENT BEHAVIOR

Any coding agent implementing this specification must:

1.  Read `AGENTS.md` first.
2.  Read the relevant MIBBO SSOT documents.
3.  Inspect the current implementation before editing.
4.  Treat this document as the feature specification.
5.  Reuse existing components and styling conventions.
6.  Make the smallest safe change set.
7.  Avoid speculative architecture.
8.  Keep MIBBO LOG V1 locked.
9.  Run build/QA before declaring completion.
10. Report exactly what changed.
11. Report files modified.
12. Report validation performed.
13. Do not commit unless explicitly instructed.

------------------------------------------------------------------------

## 31. CLINE / REVIEWER ROLE

Cline should not implement the feature concurrently with Codex.

Recommended role:

> reviewer / QA auditor

Cline should check:

-   adherence to this specification
-   adherence to `AGENTS.md`
-   MIBBO visual consistency
-   responsive behavior
-   accessibility
-   regression risk
-   unnecessary dependencies
-   unnecessary file changes
-   MIBBO LOG remains unchanged

If Cline finds issues, it should report them first rather than
independently redesigning the feature.

------------------------------------------------------------------------

## 32. FUTURE EXPANSION --- NOT V1

Possible future directions:

-   individual Moment detail views
-   community-created Moments
-   MIBBO sightings
-   creator tools
-   seasonal Moments
-   animated Moments
-   richer world connections

None of these are part of V1.

They must be evaluated later based on actual MIBBO culture and user
behavior.

------------------------------------------------------------------------

## 33. GOLDEN RULE

MIBBO MOMENTS should never feel like:

> "we needed another website section."

It should feel like:

> "oh. this is where MIBBO keeps little things that happened."

That distinction matters.

------------------------------------------------------------------------

# MIBBO MOMENTS V1 --- LOCKED SPEC

### Core

**Purpose:** visual archive of small moments in MIBBO's life.

**Format:** curated, static, local.

**Categories:** IRL / INTERNET / WORLD.

**Target:** 6--10 initial Moments.

**Architecture:** additive.

**Infrastructure:** none beyond existing project.

**Tone:** quiet, weird, deadpan, observational.

**Visual:** minimal MIBBO, restrained environment, strong composition.

**Interaction:** subtle.

**Community submissions:** not in V1.

**Crypto/token features:** not in V1.

**MIBBO LOG:** unchanged and locked.

**Success condition:**

> A visitor sees a Moment and immediately feels that it could only
> belong to MIBBO.
