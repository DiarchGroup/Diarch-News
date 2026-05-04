# Diarch News — Sanity Studio Worker Guide

> **How to use this guide:** Keep this open in a separate tab while working in Sanity Studio. Each section matches a content type. Jump to the section you need.

**Studio URL:** `https://diarch.news/studio`

---

## Table of Contents

1. [Opening Sanity Studio](#1-opening-sanity-studio)
2. [Publishing an Article](#2-publishing-an-article)
3. [Uploading a Video](#3-uploading-a-video)
4. [Managing Authors](#4-managing-authors)
5. [Managing Sections & Topics](#5-managing-sections--topics)
6. [Hindi Content Workflow](#6-hindi-content-workflow)
7. [Common Mistakes & FAQ](#7-common-mistakes--faq)

---

## 1. Opening Sanity Studio

1. Open your browser (Chrome recommended).
2. Go to `https://diarch.news/studio`
3. Log in with your Sanity account credentials (provided by your admin).
4. The Studio dashboard opens with a left sidebar listing all content types.

[Screenshot: Studio dashboard with left sidebar]

> 💡 **Tip:** Bookmark the Studio URL so you can access it quickly every day.

---

## 2. Publishing an Article

### Step 1 — Create a new article

1. Click **Article** in the left sidebar.
2. Click the **compose/pencil icon** (top of the list) to open a blank article form.

[Screenshot: Article list with compose icon highlighted]

---

### Step 2 — Fill in the Title

| Field | What it does | Required? |
|-------|-------------|-----------|
| Title | The headline shown on the website | ✅ Yes |

- Type the full news headline.
- Keep it factual and under 100 characters.

[Screenshot: Title field filled in]

---

### Step 3 — Generate the Slug

| Field | What it does | Required? |
|-------|-------------|-----------|
| Slug | The URL path of the article (e.g., `/pm-modi-visits-varanasi`) | ✅ Yes |

1. After typing the title, click the **Generate** button next to the Slug field.
2. The slug auto-fills from the title.

> ⚠️ **Warning:** Never skip this step. Without a slug, the article cannot be published correctly.

[Screenshot: Slug field with Generate button]

---

### Step 4 — Write the Excerpt

| Field | What it does | Required? |
|-------|-------------|-----------|
| Excerpt | Short summary (max 300 characters) shown in article cards | ✅ Yes |

- Write 1–2 sentences summarising the article.
- Check the character count shown below the field — do not exceed 300.

[Screenshot: Excerpt field with character count]

---

### Step 5 — Write the Body

| Feature | How to use |
|---------|-----------|
| Bold | Select text → click **B** |
| Italic | Select text → click **I** |
| Heading H2 | Use 'Normal' dropdown → select H2 |
| Heading H3 | Use 'Normal' dropdown → select H3 |
| Quote | Use 'Normal' dropdown → select Quote |
| Bullet list | Click the bullet list icon |
| Numbered list | Click the numbered list icon |
| Insert image | Click **+** between paragraphs → Image → Upload |

> 💡 **Tip:** For inline images, always fill in the **Alt Text** field. This is important for accessibility and Google search.

[Screenshot: Body editor with toolbar highlighted]

---

### Step 6 — Upload Hero Image

| Field | What it does | Required? |
|-------|-------------|-----------|
| Hero Image | Main article image at the top and in social previews | Recommended |
| Alt Text | Describes the image for screen readers and SEO | ✅ Yes (if image uploaded) |
| Caption | Optional credit or description below the image | No |

1. Click **Upload** in the Hero Image field.
2. Select your image file (JPG, PNG, WebP).
3. After upload, click on the most important part of the image to set the **hotspot** (usually a person's face).
4. Fill in **Alt Text**.

[Screenshot: Hero image with hotspot circle visible]

> ⚠️ **Warning:** If the image is larger than 5 MB, it may take 30–60 seconds to upload. Wait for the upload to finish before publishing.

---

### Step 7 — Select Author, Section, and Topics

| Field | What it does | Required? |
|-------|-------------|-----------|
| Author | Links the article to the journalist | ✅ Yes |
| Section | Main category (India, Sports, Business, etc.) | ✅ Yes |
| Topics | Tags for the article (Elections, Cricket, etc.) | No |

- Click each field and start typing to search.
- Author and Section must already exist. If they don't, ask your admin.
- You can add multiple Topics by clicking **Add item** multiple times.

[Screenshot: Author/Section/Topics fields with dropdown visible]

---

### Step 8 — Set Flags

| Field | What it does | Default |
|-------|-------------|---------|
| isFeatured | Shows article in Featured section on homepage | Off |
| isBreaking | Adds BREAKING NEWS label to article | Off |

- Toggle **isFeatured** ON for top stories of the day.
- Toggle **isBreaking** ON only for urgent breaking news.

[Screenshot: Toggle switches]

---

### Step 9 — Set Published At and Reading Time

| Field | What it does | Required? |
|-------|-------------|-----------|
| Published At | Date and time of publication | ✅ Yes |
| Reading Time | Estimated reading time in minutes | No |

1. Click **Published At** and pick the date and time.
2. For Reading Time, divide word count by 200. (500 words ≈ 3 min)

---

### Step 10 — Fill SEO Fields (optional but important)

| Field | What it does | Ideal length |
|-------|-------------|-------------|
| SEO Title | Headline for Google search results | 50–70 characters |
| SEO Description | Summary for Google search results | 120–160 characters |
| OG Image | Image shown when sharing on WhatsApp/Twitter | Same size as Hero Image |

> 💡 **Tip:** If you leave OG Image blank, the Hero Image is used automatically.

[Screenshot: SEO fields section]

---

### Step 11 — Select Language

| Field | What it does | Required? |
|-------|-------------|-----------|
| Language | en = English, hi = Hindi | ✅ Yes |

Select **en** for English articles or **hi** for Hindi articles.

→ For Hindi articles, continue to [Section 6: Hindi Content Workflow](#6-hindi-content-workflow).

---

### Step 12 — Publish

1. Review all fields. Required fields show a red indicator if empty.
2. Click **Publish** (top right of the form).

> ⚠️ **Warning:** Clicking **Save** only saves a draft — the article is NOT visible on the website. You must click **Publish** to make it live.

[Screenshot: Publish button highlighted at top right]

✅ Article is now live on the website.

---

## 3. Uploading a Video

### Step 1 — Create new video

1. Click **Video** in the left sidebar.
2. Click the compose icon to open a blank video form.

---

### Step 2 — Fill basic fields

| Field | What it does | Required? |
|-------|-------------|-----------|
| Title | Video headline | ✅ Yes |
| Slug | URL path — click Generate | ✅ Yes |
| Thumbnail | Preview image for the video | ✅ Yes |

Upload the thumbnail image and add alt text.

---

### Step 3 — Add the video

**Option A — Upload video file (Mux):**
1. Click **Upload video** in the Mux Video field.
2. Select your MP4 file.
3. Wait for the progress bar to complete.

**Option B — YouTube / Vimeo embed:**
1. Copy the full URL from YouTube or Vimeo.
2. Paste it into the **Embed URL** field.

> 💡 **Tip:** Use Option B if the video is already on YouTube — no upload needed.

---

### Step 4 — Fill remaining fields

| Field | What it does | Required? |
|-------|-------------|-----------|
| Duration | Video length in seconds | ✅ Yes |
| Section | Category the video belongs to | No |
| Topics | Tags | No |
| Published At | Date and time | ✅ Yes |
| Description | Short description of the video | No |

Click **Publish** when done.

---

## 4. Managing Authors

> 💡 Create an author profile before assigning them to articles.

1. Click **Author** → compose icon.
2. Fill in:

| Field | What it does | Required? |
|-------|-------------|-----------|
| Name | Full name of journalist | ✅ Yes |
| Slug | Click Generate | ✅ Yes |
| Role | e.g., 'Senior Reporter' | No |
| Bio | Short biography | No |
| Avatar | Profile photo | No |
| Social Links | Twitter, LinkedIn, Email URLs | No |

3. Click **Publish**.

[Screenshot: Author form]

---

## 5. Managing Sections & Topics

### Sections
Sections are main categories (India, World, Business, Sports, etc.). These are usually managed by admins. Do not create or delete sections without permission.

If you need to update a section description or color, click the section, make changes, click Publish.

| Field | What it does |
|-------|-------------|
| Name | Section name |
| Slug | URL slug — Generate from name |
| Description | Short description |
| Color | Hex color code e.g., `#E3120B` |
| Order | Display order — lower = appears first |

### Topics

Topics are tags applied to articles and videos.

**To create a new topic:**
1. Click **Topic** → compose icon.
2. Fill in Name → Generate slug → optionally add Description.
3. Toggle **isTrending** ON if this is a hot topic right now.
4. Click **Publish**.

[Screenshot: Topic form with isTrending toggle]

---

## 6. Hindi Content Workflow

### Setting language to Hindi

1. In the article form, scroll to the **Language** field.
2. Select **hi** (Hindi).

[Screenshot: Language dropdown showing 'hi' selected]

### Hindi Category field

After selecting Hindi, a new field **Hindi Category** appears:

| Option | Meaning |
|--------|---------|
| राष्ट्रीय | National |
| राज्य | State |
| खेल | Sports |
| मनोरंजन | Entertainment |
| व्यापार | Business |
| तकनीक | Technology |
| विदेश | International |

Select the most appropriate category and click **Publish**.

> ⚠️ **Warning:** The Hindi Category field only appears when Language is set to 'hi'. If you don't see it, check the Language field first.

---

## 7. Common Mistakes & FAQ

### Common Mistakes

| Mistake | Fix |
|---------|-----|
| Forgot to generate slug | Click Generate next to the Slug field before publishing |
| Article not showing on website | Check if you clicked Publish, not just Save |
| Can't find author in dropdown | Author doesn't exist yet — create it in the Author section first |
| Hindi Category not showing | Make sure Language is set to 'hi', not 'en' |
| Image upload stuck | File may be too large — try compressing below 5 MB |
| Red error on required field | Fill in all fields marked with a red asterisk before publishing |

---

### FAQ

**Q: Can I edit a published article?**
A: Yes. Find the article, make your changes, and click Publish again. The updated version goes live immediately.

**Q: Can I unpublish an article?**
A: Yes. Open the article, click the three-dot menu (⋯) near the Publish button, and select 'Unpublish'.

**Q: How do I find an existing article?**
A: Click Article in the left sidebar. Use the search bar at the top of the screen to search by title.

**Q: Can I schedule an article to publish later?**
A: Set the **Published At** date to a future date, but note you still need to click Publish. The article will appear on the website immediately when you publish — the date is for display purposes.

**Q: I accidentally published the wrong content. What do I do?**
A: Open the article and click Unpublish immediately. Then make corrections and republish.

**Q: Who do I contact if I'm stuck?**
A: Contact your editor-in-chief or system admin.

---

*Last updated: May 2026 | Diarch News*
