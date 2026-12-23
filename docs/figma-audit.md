# DNA Originals — Figma Audit Report

- **Source Figma file:** `Denim & Archives` (`fileKey`: `kuXWTMqkRjY6RtOqATlHVh`)
- **Pages in document:** `0:1` (`Page 1`), `114:23` (`Page 2`, empty)
- **Write policy:** Read-only inspection via Figma MCP (`get_metadata`, `get_design_context`, `get_screenshot`). Neither original Figma frame was edited.
- **Note on Figma selection:** Node `109:1062` (*"Want more? Say less."*) is selected inside Design 02 (`2:382`).

---

## 1. Frame Inventory (Desktop & Mobile)

| Direction | Root Node | Frame Name | Artboard Size | Mobile Frame in Figma? |
| --- | --- | --- | --- | --- |
| **Design 01** | `96:1438` | `Denim & Archives` | `1920 × 9273 px` | **None** (no 375–430px artboard exists on `Page 1` or `Page 2`) |
| **Design 02** | `2:382` | `Denim & Archives` | `1920 × 10834 px` | **None** (no 375–430px artboard exists on `Page 1` or `Page 2`) |

> **Audit note:** Both Figma artboards are desktop-only `1920px` frames. `Page 1` contains other exploratory drafts (`32:32`, `21:1209`, `89:1294`, `22:974`, `86:930`, `103:2813`, `21:36`), none of which are mobile frames. Mobile (`390px` preview) behavior must be derived from the desktop frames + confirmed with the client/designer before implementation.

---

## 2. Design 01 — Deep Audit (`96:1438`, `1920 × 9273`)

Visual theme: **Editorial campaign-led storytelling** with alternating full-bleed dark-scrimmed photography, crisp `3:4` model/on-body product grids, split Lookbook, asymmetric Visual Journal, and zero border-radius on cards/buttons.

### 2.1 Section Sequence (`y = 0` to `9273`)

| # | Section | Node ID | Bounds (`y`, `W × H`) | Key Contents |
| --- | --- | --- | --- | --- |
| 1 | Announcement Bar | `96:1444` | `y=0`, `1920 × 32` | Red `#CD3035` bar: `"Free U.S. shipping on orders $75+"` |
| 2 | Transparent Header | `96:1446`, `96:1475` | `y=50..133`, `1520 × 66` inside `200px` margins | Left nav (`New Arrivals`, `Shop`, `Campaign`, `About`), centered white DNA logo (`240 × 66`), right icon buttons (`Search`, `Account`, `Shopping bag` + red `0` badge), subtle `1px` bottom rule (`#FFFFFF38`) |
| 3 | Hero | `96:1441`, `96:1472`, `103:3169`, `96:1473`, `96:1474` | `y=0`, `1920 × 1011.33` | Full-bleed rack/models photo (`_DSC4644 (1) 1`), top linear fade (`96:1442`), bottom black gradient (`y=158`, `1920 × 853` → `#000000CC`), bottom-left display heading `"ORIGINAL BY NATURE"` (`#DEF2FF`), bottom-right editorial paragraph |
| 4 | Product Grid 1 — *The Originals* | `103:3172` (`96:1477`, `103:3171`) | `y=1278.9`, `1792 × 735.5` (`62.4px` side inset) | Kicker `"39 PIECES"`, heading `"THE ORIGINALS"`, red `"VIEW ALL"` button, 4-column product grid (`432.14 × 576.18` `3:4` images, bottom-inside `"QUICK ADD · M"` bar, `"NEW"` red pill on card 1) |
| 5 | Full-Bleed Campaign — *Not Your Average* | `96:1604` | `y=2264.4`, `1920 × 873` | Full-bleed convertible/duo photo, dark radial/bottom vignette, centered-bottom `"CAMPAIGN 01"`, `"NOT YOUR AVERAGE"`, red `"SHOP THE EDIT"` CTA |
| 6 | Product Grid 2 — *More Originals* | `110:22` (`96:1537`) | `y=3387.4`, `1917 × 830` | Kicker `"THE CURRENT EDIT"`, heading `"MORE ORIGINALS"` (with `ORIGINALS` highlighted in `#CD3035`), red `"EXPLORE COLLECTIONS"` button, 4-column `3:4` product cards (`431.25 × 575`) with red numbered badges `"1"`, `"2"`, `"3"` on cards 2–4 |
| 7 | Split Editorial — *Shop the Look* | `96:1616` | `y=4467.4`, `1920 × 1018` | Left (`1075 × 1018`) full-bleed duo photo; right (`712 × 859`) `"STYLED TOGETHER"`, `"SHOP THE LOOK"` (`THE LOOK` in `#CD3035`), short copy, 2 small square/landscape mini look cards (`Archive Crest Tee · Price TBC`, `Core Crest Hoodie · Price TBC`) |
| 8 | Full-Bleed Story — *Originals in Motion* | `96:1636` (`96:1637`) | `y=5485.5`, `1920 × 873` | Full-bleed convertible model photo, `"THROUGH OUR LENS"`, `"ORIGINALS IN MOTION"`, red `"DISCOVER THE STORY"` CTA |
| 9 | 3-Column Category Triptych | `96:1648` | `y=6358.5`, `1920 × 624.9` | 3 equal `640 × 625` edge-to-edge tiles: `HOODIES`, `T-SHIRTS`, `FEMME` — each with `"SHOP CATEGORY"` eyebrow + red `"SHOP NOW"` CTA |
| 10 | Visual Journal — *Out in the World* | `103:3019` | `y=7233.4`, `1920 × 1199.6` | Kicker `"AN ONGOING VISUAL JOURNAL"`, `"OUT IN THE WORLD"` (`WORLD` in `#CD3035`), `"DISCOVER ORIGINALS"` CTA, 3-column staggered photo grid (`556 × 741`, `656 × 875`, `556 × 741`) captioned `01 / Personal style`, `02 / Individual expression`, `03 / expression` |
| 11 | Newsletter — *Want More? Say Less.* | `103:3051` | `y=8413.9`, `1920 × 380.6` | Steel-blue `#446982` full-bleed band, left `"THE DNA LIST"`, `"WANT MORE? SAY LESS."`, subtitle; right bottom-bordered email input (`"Email address"`) + red `"SIGN UP"` button |
| 12 | Footer | `103:3070` | `y=8794.1`, `1920 × 479` | Dark `#1B1714` band, white DNA logo + Miami tagline + 3 link columns (`Shop`, `Customer care`, `Follow`), giant muted wordmark `"DNA. ORIGINALS"` (`#D74E3C` dot), bottom copyright bar + red `"BACK TO TOP ↑"` pill |

### 2.2 Design 01 Tokens & Components

- **Colors:**
  - Page canvas: `#EDE7D4` (warm cream)
  - Primary dark ink: `#372A25` (espresso brown; muted meta `#372A259E`, `#716C64`, `#6E6A63`)
  - Accent red: `#CD3035` (and `#CD3035EB` on category/journal CTAs; `#D74E3C` on footer wordmark dot)
  - Newsletter surface: `#446982`
  - Footer surface: `#1B1714` (divider `#544F49`, links `#C9C3BA`, meta `#BC B6AD`)
  - Image placeholders / card backdrops: `#D9D1BD`, `#E4E0D8`
  - Hero display headline: `#DEF2FF`
  - Quick-add overlay bar: `#372A25F2` with `#EDE7D4` text
- **Typography:**
  - Display headings: `Archivo Black` (`70.78px` hero, `89.6px` full-bleed campaigns, `52px` section/category titles, `~48–74px` mixed-scale headings)
  - Body / UI / Nav / Buttons: `Arial` (`Regular`, `Bold`, `Black` — `10px–13px` uppercase tracked labels/buttons; `~12–13px` card titles; `~28px` card prices)
  - Hero supporting copy: `Nomina Trial Medium` (`16px`)
  - Footer mega-wordmark: `Arial Black` (`170px`)
- **Spacing & Grid:**
  - Artboard width `1920px`; header inset `200px` (`1520px` container); product & journal rails inset `~62.5–64px` (`1792px` container); ~`250px` vertical breathing gaps between sections (`~2014 → 2264`, `~3137 → 3387`, `~4217 → 4467`, `~6983 → 7233`).
  - Product grid: 4 equal columns (`~432px` wide, `~21px` gap), `3:4` aspect ratio (`432 × 576`), sharp `0px` corners, bottom gradient scrim inside product cards for `"QUICK ADD · M"` readability.
- **Buttons:** Sharp rectangular (`0px` radius), `#CD3035` fill, white uppercase `Arial Black` (`~12–13px`, `1.34–1.41px` tracking), ~`50–52px` height.
- **Product Card Inventory (Design 01):**
  - *The Originals:* `DNA Stitch Cropped T-Shirt` (Chalk, `$50`, `NEW` badge), `DNA Stitch Dunk Short` (Cement Grey, `$65`), `The Source Hoodie` (Palo Azul, `$85`), `The Source Hoodie` (Olive Smoke, `$85`)
  - *More Originals:* `The Source Tee` (Astro Grey, `$65`), `Not Your Average Baby Tee` (Washed Navy, `$38`, badge `1`), `The Source Tee` (Rust Rose, `$65`, badge `2`), `The Source Tee` (Charcoal Smoke, `$65`, badge `3`)
  - *Shop the Look:* `Archive Crest Tee · Price TBC`, `Core Crest Hoodie · Price TBC`

---

## 3. Design 02 — Deep Audit (`2:382`, `1920 × 10834`)

Visual theme: **Merchandise-carousel & category-led commerce** with centered hero CTA, flat-lay product cutouts on rounded cream tiles (`#FFF8E3`), wishlist hearts, red circular `+` quick-add buttons, horizontal carousel overflow with a red progress bar, and alternating full-bleed collection banners + product rails.

### 3.1 Section Sequence (`y = 0` to `10834`)

| # | Section | Node ID | Bounds (`y`, `W × H`) | Key Contents |
| --- | --- | --- | --- | --- |
| 1 | Transparent Header | `21:1119`, `21:1145`, `57:26` | `y=45..111`, `1520 × 66` inside `200px` margins | **No announcement bar.** Left nav (`New In`, `About`, `shop ⌄`, `collections ⌄`), centered white DNA logo (`240 × 66`), right text+icon controls (`SEARCH`, `CART`) |
| 2 | Hero | `55:4`, `15:26`, `32:5`, `90:669` | `y=0`, `1920 × 1004` | Convertible model photo (`_DSC4394 (1) 2`) + `60%` black tint (`#00000099`), centered `"ORIGINAL BY NATURE"` (`104.19px` `Archivo Black`, `#DEF2FF`) + centered red rounded CTA `"SHOP COLLECTION"` (`280 × 51`, `4px` radius) |
| 3 | Product Carousel 1 — *Latest Collection* | `109:878` | `y=1184.5`, `2106 × 752.5` (`200px` left inset, overflows right edge) | Two-line `"LATEST COLLECTION"` (`Archivo Bold` `68.63px`), right `"SHOP COLLECTION"` (`232 × 51`, `4px` radius), 5 visible flat-lay cards (`361 × 504`, `25–26px` gap, 5th card bleeds off-screen right), bottom `1px` track (`1920px`) with `1046px` `#CD3035` active bar |
| 4 | 3-Column Category Triptych | `90:569` | `y=2187`, `1927 × 951` | Edge-to-edge editorial portraits (`634 × 951`, `658 × 951`, `635 × 951`): `T-SHIRTS`, `HOODIES`, `GRAPHIC ESSENTIALS` (bottom-centered `Archivo Black` `60.74px`, no buttons) |
| 5 | Collection Story 1 — *The Original Tees* + Rail | `109:873` (`109:872` + `109:868`) | `y=3388..4956` | Full-bleed rack banner (`1920 × 901`, `"THE ORIGINAL TEES"`, `"SHOP T-SHIRTS"`), followed `100px` below by a 5-card overflowing tee carousel + red progress bar |
| 6 | Collection Story 2 — *The Original Hoodies* + Rail | `109:877` (`109:876` + `109:866`) | `y=5206..6774` | Full-bleed sofa duo banner (`1924 × 901`, `"THE ORIGINAL HOODIES"`, `"SHOP THE COLLECTION"`), followed `100px` below by a 5-card overflowing hoodie carousel + red progress bar |
| 7 | Collection Story 3 — *Graphic Essentials* + Rail | `109:966`, `109:970`, `109:881..109:1010`, `109:956` | `y=7040..8592` | Full-bleed duo banner (`1920 × 900`, `"GRAPHIC ESSENTIALS"`, `"SHOP THE COLLECTION"`), followed `125px` below by a 5-card overflowing graphic tee carousel + red progress bar |
| 8 | Visual Journal — *Out in the World* | `109:1027` | `y=8794`, `1920 × 1199.6` | Identical layout & assets to Design 01 Section 10 |
| 9 | Newsletter — *Want More? Say Less.* | `109:1057` | `y=9974.5`, `1920 × 380.6` | Identical layout & copy to Design 01 Section 11 |
| 10 | Footer | `109:1072` | `y=10354.7`, `1920 × 479` | Identical layout & copy to Design 01 Section 12 |

### 3.2 Design 02 Tokens & Components

- **Colors:**
  - Page canvas: `#EDE7D4`
  - Product card surface: `#FFF8E3` with `0.7px` `#E8E8E8` border
  - Primary text in product cards: `#000000`; section/journal headings: `#372A25`; muted `#716C64`, `#6E6A63`
  - Accent red: `#CD3035` (CTAs, circular `+` quick-add buttons, carousel progress line, heart outline stroke)
  - Shared bottom bands: `#446982` (newsletter), `#1B1714` (footer), `#DEF2FF` (hero headline)
- **Typography:**
  - Nav & Banner CTAs: `Nomina Trial Medium` (`14.93px` nav, `14.67px` SEARCH/CART, `17px–20px` CTAs)
  - Hero & Banner Display: `Archivo Black` (`104.19px` hero, `68.17px` collection banners, `60.74px` triptych titles)
  - `"LATEST COLLECTION"` heading: `Archivo Bold` (`68.63px`)
  - Product names: `B612 Regular` (`20px`, black)
  - Product prices: `Avenir LT Pro 55 Roman` (`25px`, black)
  - Bottom bands (Journal, Newsletter, Footer): `Archivo Black` + `Arial` (same as Design 01)
- **Spacing & Grid:**
  - `200px` left/right grid margin (`1520px` main content width); carousels start at `x=200px` and bleed off the right viewport edge (`x=1745..2106px`)
  - Product cards: `361 × 504px` total (`361 × 384px` `#FFF8E3` image box with `9px` radius — except card 5 in Latest Collection has `4px` radius — `40 × 40px` red `+` circle bottom-right, outline heart top-right, `26px` gap, `45px` below image to title, `20px` gap to price).
- **Buttons:** Rounded rectangular (`4px` radius), `#CD3035` fill, white uppercase `Nomina Trial Medium` (`17px–20px`, `51px` height).

---

## 4. Asset Inventory

All static assets referenced by `get_design_context` were downloaded locally into `/public/assets/design-01` and `/public/assets/design-02` (zero failed downloads, zero temporary Figma URLs in code).

- **Design 01 (`/public/assets/design-01` — 28 files + `manifest.json`):**
  - **24 PNGs:** Hero (`dsc-464411.png`), Logo (`4-white-dna-12.png`, `4096×4096` sprite/pad — cropped in Figma), 8 product photos (`1365×2047`, `1400×1812`, `1582×2048`), 2 Shop-the-Look mini cards, 4 campaign/editorial banners (`section.png`, `image-dna-originals-styled-look-beside-ablack-vintage-vehicle.png`, `dsc-442911.png`, `dsc-439411.png`, `link.png`), 3 category portraits, 3 Visual Journal portraits.
  - **4 SVGs:** `frame-12.svg` (hero top hairline/overlay artifact), `icon.svg` (search), `icon-1.svg` (account), `icon-2.svg` (bag).
- **Design 02 (`/public/assets/design-02` — 40 files + `manifest.json`):**
  - **25 PNGs:** Hero (`dsc-439412.png`), Logo (`4-white-dna-12.png`), 12 flat-lay product cutouts (`1200×1200` / `1200×1161` on `#FFF8E3`), 3 triptych portraits, 3 collection banners (`dsc-464412.png`, `image-34.png`, `dsc-452113.png`), 3 Visual Journal portraits.
  - **15 SVGs:** `vector.svg` (nav dropdown chevron), `icon.svg` (search), `icon-1.svg` (cart), `akar-icons-heart*.svg` (5 wishlist heart icons), `group-19..25.svg` (7 red `+` quick-add buttons).

---

## 5. Missing Assets, Figma Anomalies & Unclear Interactions

Before building the high-fidelity pages, please review and confirm the following findings:

1. **Missing Mobile Frames (Both Designs):** Neither Design 01 nor Design 02 includes a mobile (`390px`) artboard in Figma. Mobile header drawer, typography scale, product grid/carousel wrapping, split-section stacking, and spacing must be confirmed in the implementation plan before coding.
2. **Missing Custom Font Files:** Both designs use `Nomina Trial` (`Medium`), and Design 02 also uses `Avenir LT Pro` (`55 Roman`). Neither font is on Google Fonts or in `E:\Moiz\DNA`. (`Archivo Black`, `Archivo`, and `B612` are available on Google Fonts; `Arial` is a system/fallback stack.) Please provide `.woff2`/`.ttf` files for `Nomina Trial` and `Avenir LT Pro`, or approve fallback fonts (`Archivo` / `DM Sans` / `Nunito Sans`).
3. **Design 01 — Off-Canvas & Overlay Artifacts:**
   - `96:1442` (`Frame 12`) sits at `x=1937` with a rotated SVG (`frame-12.svg`) near the top hero edge (`y=-11`). Confirm whether this should be ignored/excluded.
   - `96:1472` and `103:3169` are **two stacked duplicate** gradient scrims (`1920 × 853`) over the hero photo. Confirm whether the final opacity should match the single or doubled visual darkness seen in the Figma render.
   - `96:1475` (`Header`) is an empty `1920 × 10px` bordered frame floating at `y=123` below the header. Confirm whether it is intended as a full-width `1px` bottom border on the header bar.
4. **Design 01 — Missing Interaction Specs & Placeholder Copy:**
   - **Product Hover:** No secondary/on-model hover frames exist inside the Figma file (unlike the earlier HTML prototype). Should cards subtly zoom on hover or crossfade to alternate product photos if supplied?
   - **Quick Add / Bag / Search / Account:** No Quick-View modal, Cart Drawer, Search overlay, or Account modal frames exist in Figma. Confirm whether clicking `QUICK ADD · M` should increment the bag badge immediately (with a toast) or open a size/cart drawer.
   - **Shop the Look (`96:1616`):** The two product captions read `"Archive Crest Tee · Price TBC"` and `"Core Crest Hoodie · Price TBC"`. Confirm whether to keep `"Price TBC"` literally for client fidelity or substitute confirmed pricing.
   - **Visual Journal Caption 03 (`103:3047`):** Reads `"03 / expression"` (lowercase, truncated compared to `"02 / Individual expression"`). Confirm whether to keep verbatim or restore `"03 / Individual expression"`.
   - **Badges `1`, `2`, `3` on *More Originals*:** Cards 2–4 carry red square badges `1`, `2`, `3` in the top-left corner (`96:1565`, `96:1579`, `96:1593`). Confirm whether these are intentional rank/look indicators to keep verbatim.
5. **Design 02 — Product Card Copy/Image Mismatches & Price Formatting:**
   - **Latest Collection Card 4 & Card 5 (`90:481`, `90:482`):** Both show a sleeveless graphic tank/tee image (`image-26.png`), yet the text reads `"DNA Signature Hoodie - Cream"` (`$65.00`). Card 5 is also an exact duplicate of Card 4 (`4px` radius instead of `9px`).
   - **The Original Tees Card 3 & Card 4 (`90:614`, `90:659`):** Exact duplicate cards (`"The Source Tee - CHARCOAL SMOKE"` / `$65.00`).
   - **The Original Hoodies Card 3 & Card 4 (`109:795`, `109:851`):** Exact duplicate cards (`"The Source Hoodie - PALO AZUL"` / `$85.00`).
   - **Inconsistent Price Syntax:** `"75$"` and `"45$"` (trailing `$`) appear alongside `"$65.00"` and `"$85.00"` (leading `$` with decimals). Confirm whether to preserve these Figma typos verbatim for pixel-faithful review or normalize them.
   - **Dropdowns & Modals (`shop ⌄`, `collections ⌄`, `SEARCH`, `CART`, Heart, `+`):** No open mega-menu, search, cart drawer, or wishlist state frames exist in Figma.
6. **Shared Bottom Sections:** Notice that sections `Out in the world` (`103:3019` / `109:1027`), `Want more? Say less.` (`103:3051` / `109:1057`), and `Footer` (`103:3070` / `109:1072`) are nearly identical across both Figma frames, except Design 01's footer `"Shipping & returns"` link is stacked/positioned slightly differently in code inspection — visually identical in both screenshots.
