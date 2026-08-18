# MIBBO WEBSITE BLUEPRINT

**Status:** APPROVED BUILD BLUEPRINT  
**Version:** V1  
**Parent Documents:** MIBBO-CONSTITUTION.md, MIBBO-BRAND.md, MIBBO-CHARACTER.md, MIBBO-LORE.md, MIBBO-VOICE.md, MIBBO-CONTENT.md, MIBBO-WEBSITE.md

---

## 1. PURPOSE

The MIBBO WORLD website is the official home of MIBBO.

X is the discovery channel. The website is where a visitor understands what MIBBO is and begins to enter MIBBO WORLD.

Core feeling:

> You accidentally found MIBBO's little corner of the internet.

The site must feel like an original internet character/IP site, not a cryptocurrency landing page.

## 2. PRIMARY OBJECTIVE

Convert:

**DISCOVERY → RECOGNITION → CURIOSITY → CONNECTION**

A first-time visitor should quickly understand:
1. This is MIBBO.
2. MIBBO is a weird little guy.
3. MIBBO stays calm while the world gets chaotic.
4. MIBBO WORLD is the larger universe/community.
5. There is somewhere to continue exploring.

## 3. V1 INFORMATION ARCHITECTURE

V1 should be a focused single-page experience:

```text
NAVIGATION
    ↓
HERO
    ↓
WHO IS MIBBO?
    ↓
MIBBO WORLD
    ↓
THE RULE
    ↓
ENTER MIBBO WORLD
    ↓
FOOTER
```

Do not create multiple pages unless there is a clear content requirement.

## 4. NAVIGATION

Desktop:
- MIBBO wordmark/simple identity on the left
- MIBBO
- WORLD
- X on the right

Mobile:
- Compact navigation
- No mega-menu

A subtle sticky navigation is acceptable if it improves usability.

## 5. HERO

### Purpose

Immediately establish MIBBO and the site's personality.

### Visual

MIBBO is the primary visual element. Use the approved master character. Do not redesign the character for the hero.

### Copy

Primary:

> **just a weird little guy.**

Secondary:

> **the internet is chaotic. MIBBO is not. 😐**

Supporting:

> welcome to MIBBO WORLD.

### CTA

Primary:

> **enter MIBBO WORLD**

Secondary:

> **follow MIBBO on X**

Do not use Buy, Buy Token, Get $MIBBO, or Connect Wallet.

## 6. WHO IS MIBBO?

### Heading

> **who is MIBBO?**

### Copy

> MIBBO is a weird little guy.
>
> He lives somewhere between everyday life and whatever is happening on the internet.
>
> Things get weird.
>
> MIBBO stays calm.

Keep this section short.

Use a clean MIBBO illustration. Avoid large blocks of text.

## 7. MIBBO WORLD

### Heading

> **welcome to MIBBO WORLD.**

### Copy direction

> A mostly normal world where things are slightly wrong.
>
> The internet gets louder.
> The situations get stranger.
> MIBBO remains MIBBO.

Do not turn this into a lore encyclopedia.

Use small environmental details, subtle visual jokes, or simple scenes.

## 8. THE RULE

Give this section strong visual emphasis.

> **MIBBO DOES NOT PANIC.**

Optional supporting line:

> whatever happens, MIBBO is probably fine.

## 9. ENTER MIBBO WORLD

### Heading

> **anyway, welcome.**

### Supporting copy

> MIBBO is already out there.

### CTA

> **find MIBBO on X**

Add Discord/Telegram only when a real community exists.

Do not show empty community links merely to make the project look bigger.

## 10. FOOTER

Keep it minimal:
- MIBBO
- MIBBO WORLD
- X
- © MIBBO WORLD

## 11. VISUAL DIRECTION

Overall:

**MINIMAL + WEIRD + CALM**

Background:
- Off-white
- Soft neutral
- Very light warm-gray

Character:
- Muted sage-green
- Clean dark outline
- Minimal shading

Typography:
- Highly readable
- Modern
- Simple
- Slightly editorial
- Not overly futuristic

Use generous whitespace.

Avoid generic Web3 typography and visual language.

## 12. MOTION

Motion supports personality rather than technical spectacle.

Good:
- Very subtle floating movement
- Gentle character movement
- Small hover interactions
- Soft section transitions
- Slightly unexpected micro-interactions

Avoid:
- Particle explosions
- Excessive parallax
- Constant movement
- Glitch effects everywhere
- Neon crypto animations
- Animation that delays content

Rule:

> If the animation is more interesting than MIBBO, the animation is too much.

## 13. RESPONSIVE DESIGN

Support:
- Desktop
- Laptop
- Tablet
- Mobile

Mobile priority:
1. MIBBO recognition
2. Headline
3. Brand message
4. CTA
5. Simple navigation

Do not simply shrink desktop. Recompose sections where necessary.

## 14. ACCESSIBILITY

Minimum requirements:
- Readable text contrast
- Keyboard-accessible controls
- Visible focus states
- Semantic headings
- Alt text for meaningful images
- Respect reduced-motion preferences
- Clear button labels

## 15. TECHNICAL DIRECTION

Recommended:
- React
- Vite
- TypeScript
- Modern CSS / Tailwind when appropriate
- Lightweight animation only when needed

Avoid unnecessary dependencies.

The implementation must remain easy for another developer or AI agent to understand.

## 16. ASSET RULES

Recommended:

```text
public/
└── assets/
    ├── character/
    ├── illustrations/
    ├── branding/
    └── icons/
```

Do not overwrite master character assets. Create derivatives/copies for website-specific compositions.

## 17. CRYPTO BOUNDARY

V1 is intentionally NOT a token website.

Do not include:
- Tokenomics
- Contract address
- Buy button
- Presale
- Wallet connection
- Price chart
- Market cap
- Liquidity claims
- Profit claims
- Fake roadmap
- Fake partnerships
- Fake holder counts
- Fake community numbers

Token information can be introduced later when strategically appropriate.

## 18. CONTENT RULES

Website copy must follow `MIBBO-VOICE.md`.

Do not write like:
- A corporate brand
- A crypto promoter
- A motivational influencer
- An AI-generated meme account

Prefer:
- Short
- Calm
- Casual
- Dry
- Slightly strange
- Human

Do not explain every joke.

## 19. SEO / SHARING BASICS

V1 should have:
- Meaningful page title
- Meta description
- Open Graph title
- Open Graph description
- Social preview image
- Favicon
- Canonical URL once the production domain exists

Suggested title:

> MIBBO WORLD — just a weird little guy.

Suggested description:

> MIBBO is a weird little guy living calmly in a chaotic internet.

Do not use token-focused SEO language.

## 20. PERFORMANCE

The website should:
- Load quickly
- Optimize images
- Avoid unnecessarily large assets
- Avoid blocking animations
- Keep JavaScript reasonable
- Work well on average mobile connections

Visual quality must not come from excessive asset weight.

## 21. TRUST

Never fabricate:
- Analytics numbers
- Social proof
- Partner logos
- Testimonials
- Community statistics

The website should be honest about the project's current stage.

## 22. FUTURE-READY AREAS

Possible later additions:
- MIBBO lore archive
- Community gallery
- Fan art
- Creator tools
- Character archive
- Community hub
- Token information
- Interactive MIBBO experiences

These are NOT required for V1.

## 23. DEFINITION OF DONE

### Brand
- MIBBO is immediately recognizable.
- Character matches the locked master.
- Visual system matches brand documents.

### UX
- Visitor understands MIBBO within seconds.
- Navigation is obvious.
- CTAs work.
- Mobile experience is strong.

### Content
- Copy matches MIBBO voice.
- No unnecessary lore dump.
- No crypto-first messaging.

### Technical
- Production build succeeds.
- No major console errors.
- Responsive layouts work.
- Images are optimized.
- Accessibility basics are implemented.

### Trust
- No fake claims.
- No fake community metrics.
- No token hype.

## 24. AI BUILD INSTRUCTIONS

Any AI building the website must first read:
1. `/docs/MIBBO-CONSTITUTION.md`
2. `/docs/MIBBO-BRAND.md`
3. `/docs/MIBBO-CHARACTER.md`
4. `/docs/MIBBO-LORE.md`
5. `/docs/MIBBO-VOICE.md`
6. `/docs/MIBBO-CONTENT.md`
7. `/docs/MIBBO-WEBSITE.md`
8. `/AGENTS.md`
9. This blueprint

These documents are the project's source of truth.

Do not invent major brand decisions. Do not redesign MIBBO. Do not introduce crypto-first UI.

If a request conflicts with the Constitution, stop and explain the conflict.

## 25. CREATIVE NORTH STAR

The finished website should not feel like:

> “Here is another memecoin.”

It should feel like:

> **“Wait... what is this little guy?”**

That curiosity is the beginning of MIBBO WORLD.
