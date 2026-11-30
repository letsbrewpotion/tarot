# TAROT by potion

A 78-card line-art tarot deck in gold and purple, with animals in place of every human figure. It comes as a one-card draw page with a **built-in deck studio**, so you can edit cards and add new ones yourself without touching any code.

## What's in the folder

| Path | What it is |
|---|---|
| `site/index.html` | **The page.** A one-card draw for visitors, plus the deck studio for you. It's one self-contained file: open it, host it or share it. |
| `export/potion-tarot-figma.svg` | All 78 original cards and the 3 backs on one sheet, each a named group. Drag into Figma. |
| `export/potion-tarot-cards-svg.zip` | 81 separate SVGs at 70 × 120 mm. |
| `references/` | Your original style references, template and approved sample. |
| `CLAUDE.md` | **Handoff brief for another Claude or a developer.** Design rules, how the code works. |
| `src/`, `build.py`, `tools/` | Source code. You only need these if you or a developer change how the page works. |

---

## Editing and adding cards yourself

### 1. Open the studio
- **On your computer:** double-click `site/index.html`. An **Edit deck** button appears in the top-right corner. (It only shows when you open the file from your computer, so visitors to your website won't see it.)
- **On your live website:** add `#edit` to the address, e.g. `https://potiontarot.netlify.app/#edit`.
- **In Claude:** the published page shows **Edit deck** to you as the owner.

### 2. Make changes
- **Edit a card:** tap any card to change its number, name, meaning or message. The preview updates as you type.
- **Add a card:** press **+ New card**. Then:
  - Pick a **card style**: Major Arcana, Wands, Cups, Swords or Pentacles. This sets the window shape, corner symbols and badge colour.
  - Give it a **number** (optional Roman numeral, e.g. XXII), a **name**, a **meaning** and a **message**.
  - For the **illustration**, either reuse one of the deck's 78 illustrations or **upload your own image**:
    - *Fill the window* suits full pictures.
    - *Fit inside* suits line art with a transparent background. A transparent PNG or an SVG matches the deck's style best.
- **Take a card out of the draw** without deleting it: untick *Include this card in the draw*.
- **Delete** your own cards, or **restore the original words** on built-in cards.
- **Download SVG** gives you any card, including new ones, as an SVG for Figma or print.

### 3. Save
- **On your computer or website:** press **Save file**. Your browser downloads a new `index.html` with all your changes inside it. **Replace the old file with it** (and re-upload it to your website, see below). Your browser may call it `index (1).html`; just rename it to `index.html`.
- **In Claude:** press **Save**. The page updates itself for everyone who has the link. Use **Download for website** to get the file for your site.
- Unsaved work is kept as a draft in your browser. If you close the page by accident, the studio offers to restore it next time.

> Tip: keep a backup copy of your current `index.html` before replacing it.

---

## Make it public

You only need **one file: `site/index.html`**. It has no server, database or login, so any static host works.

### Option A: Netlify Drop (quickest, about 2 minutes)
1. Go to **https://app.netlify.com/drop** and drag the `site` folder onto the page.
2. You get a live link straight away. Make a free account to keep it and give it a nicer name (Site settings → Change site name).
3. **To update after editing:** open your site in Netlify → **Deploys**, then drag the `site` folder (with your new `index.html`) onto it.

### Option B: GitHub Pages (free, good for regular updates)
1. Create a free account at https://github.com and click **New repository** (e.g. `potion-tarot`, set to Public).
2. Click **Add file → Upload files** and upload `index.html`.
3. Go to **Settings → Pages**, choose *Deploy from a branch*, then `main` and `/ (root)`, and **Save**.
4. After a minute or two it's live at `https://<your-username>.github.io/potion-tarot/`.
5. **To update:** **Add file → Upload files**, upload the new `index.html` (it replaces the old one) and commit.

### Your own domain (optional)
Buy a domain (e.g. `potiontarot.com`). In your host's **Domain settings**, add it and copy the DNS record it shows (usually one CNAME). HTTPS is set up automatically.

### Before you go public: checklist
- **Fonts and privacy (GDPR):** the page loads fonts from Google Fonts, which shares visitors' IP addresses with Google. For EU visitors, consider self-hosting the fonts (Cinzel, Cormorant Garamond and Jost are free under the SIL Open Font License). Check with your Data Privacy Officer if this is published under, or alongside, any company name.
- **Analytics and cookies:** none are included. If you add any, you'll need a privacy and cookie notice.
- **Ownership and branding:** make sure you hold the rights to the "potion" name and logo, and to any images you upload. If this is connected to your employer in any way, check with Legal or Brand first.
- **Review the content:** the card art, meanings and messages were AI-assisted. Read through them before release.
- **The studio is public-safe:** anyone who adds `#edit` can only change their own copy in their own browser. Nobody but you can change your live site.

---

## Hand it to another Claude
Attach this folder (zipped) to a new conversation and start with: *"Read CLAUDE.md first. This is my Potion Tarot project. I want to …"*. If you've edited cards in the studio, include your latest `index.html` and say so. CLAUDE.md explains how to carry those edits into a rebuild.
