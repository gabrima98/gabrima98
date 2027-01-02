
# GABRIMA98 — Design System

## 1. Overview

- Project: GABRIMA98
- Concept: Developer Journey
- Theme: Pixel Developer + RPG
- Language: English
- Art Style: 16-bit Pixel Art
- Animation Level: Moderate
- Personality: Creative, professional and gamer

### Tagline

Building software. Leveling up. One commit at a time.

## 2. Design Principles

- Maintain a consistent pixel art identity.
- Balance creativity and professionalism.
- Prioritize readability and accessibility.
- Use subtle animations.
- Display real GitHub statistics and achievements.
- Support GitHub light and dark themes.
- Avoid unnecessary visual clutter.

## 3. Color Palette

| Token | Color | Usage |
| --- | --- | --- |
| Background | #0D1117 | Main background |
| Surface | #161B22 | Cards and panels |
| Primary | #8B5CF6 | Borders and highlights |
| Secondary | #C4B5FD | Titles and accents |
| Accent | #4ADE80 | Status and progress |
| Text | #E6EDF3 | Primary text |
| Muted | #8B949E | Secondary text |
| Gold | #FACC15 | Achievements |

## 4. Typography

| Font | Usage |
| --- | --- |
| Press Start 2P | Pixel art titles |
| Pixelify Sans | Section headings |
| JetBrains Mono | Technical information |

Custom fonts must be embedded or rendered into visual
assets because GitHub README files do not support
custom CSS.

## 5. Player Avatar

The avatar represents Gabriel Martins.

### Visual Characteristics

- Short-to-medium wavy dark brown hair.
- Shorter sides and textured, voluminous top.
- Beard and mustache.
- Dark sunglasses with purple reflections.
- Black hoodie.
- Purple neon rim lighting.
- Confident and relaxed expression.
- Consistent 16-bit pixel art style.

### Official Reference

`assets/avatars/player-avatar.png`

All future character assets must preserve the
appearance, proportions and visual identity
of the approved player avatar.


### Outfit & Fashion

The character's outfit is inspired by trap music
and contemporary streetwear fashion.

- Oversized black hoodie.
- Light lavender-gray baggy cargo pants.
- Japanese-inspired oni and dragon graphics.
- Purple decorative accents.
- Black, white and purple high-top sneakers.
- Relaxed and confident posture.

### Full Body Reference

`assets/avatars/player-full-body.png`


### Coding Mode

- Preserve the official player appearance.
- Plain oversized black hoodie without graphics.
- Black and purple gaming headset without logos.
- Black and purple gaming chair without logos.
- Purple RGB mechanical keyboard.
- Three-quarter side perspective.
- Consistent 16-bit pixel art style.
- Transparent background.

### Coding Mode Reference

`assets/avatars/player-coding.png`

### Required Variations

### Required Variations

- [x] Portrait.
- [x] Full body.
- [x] Coding mode.


## 6. Main Banner

A cozy developer workspace featuring the official
player avatar in coding mode.

### Visual Characteristics

- Panoramic 3:1 composition.
- Consistent 16-bit pixel art style.
- Purple and blue ambient lighting.
- Rainy nighttime city skyline.
- Three-monitor development workstation.
- Code editor, terminal and dashboard interfaces.
- Purple RGB mechanical keyboard and mouse.
- Black and purple gaming chair without logos.
- Black and purple headset without logos.
- Books, plants and ambient decorative lighting.
- Natural character positioning facing the monitors.

### Design Restrictions

- No text overlays.
- No brand logos.
- No coffee mugs.
- No mascots until separately approved.
- Preserve the official character identity.

### Official Reference

`assets/banners/main-banner.png`

## 7. Profile Sections

1. Welcome Screen
2. Player Profile
3. Skill Inventory
4. Career Journey
5. Active Quests
6. Completed Quests
7. Achievements
8. Activity Log
9. Connect With Me

### Section Headers

- Eight standalone vector SVG headers.
- Intrinsic dimensions: 1200 × 104 px.
- Transparent outer edges and dark RPG panels.
- Stepped purple frames with neon accents.
- Original 7×7 bitmap lettering converted into
  vector paths.
- Custom pixel icons, mountain silhouettes
  and diamond ornaments.
- Generated locally without external fonts or assets.

Generator: `scripts/generate-section-headers.ts`

Output directory: `assets/sections/`

## 8. Asset Guidelines

| Asset | Format | Recommended Size |
| --- | --- | --- |
| Main banner | PNG | 1200 x 400 |
| Player portrait | PNG | 256 x 256 |
| Full body avatar | PNG | 256 x 512 |
| Section headers | SVG | 1200 x 104 |
| Skill icons | SVG / PNG | 64 x 64 |
| Achievement icons | SVG / PNG | 64 x 64 |
| Animated assets | GIF / SVG | Variable |
| Decorative icons | SVG | 64 x 64 |

### Decorative Icons

- Nine standalone RPG SVG icons.
- Intrinsic dimensions: 64 × 64 px.
- Original 52 × 52 pixel sprite artwork
  converted to vector paths.
- Shared stepped purple frame.
- Purple, gold and green color palette.
- Transparent exterior and dark interior panel.
- No visible text labels or external assets.

Generator: `scripts/generate-icons.ts`

Output directory: `assets/icons/`

### Naming Convention

Use lowercase kebab-case for all assets.

Examples:

- main-banner.png
- player-avatar.png
- player-full-body.png
- skill-inventory.svg
- quest-log.svg
- contribution-snake.svg

## 9. Animation Guidelines

- Prefer seamless loops.
- Avoid flashing effects.
- Keep animations lightweight.
- Preserve readability.
- Provide static alternatives when possible.

## 10. Technical Constraints

The GitHub Profile README supports Markdown and
a restricted subset of HTML.

Custom JavaScript and CSS are not supported.

Dynamic content must be generated externally
or through GitHub Actions.

## 11. Design Status

- [x] Theme defined
- [x] Color palette defined
- [x] Visual concept approved
- [x] Official avatar created
- [x] Main banner created
- [ ] Section assets created
- [ ] Mascot defined
- [ ] Final visual validation
