# KUCARS Website

Jekyll site for the KU Center for Autonomous Robotic Systems.

**Live site:** [https://kucars.ae](https://kucars.ae)  
**Repository:** [github.com/kucars/kucars.ae](https://github.com/kucars/kucars.ae)

## How the site is organized

| What | Where |
|------|--------|
| Home page | `index.md` |
| Static pages (About, People, …) | `pages/*.md` |
| News posts | `_news/*.md` |
| Research projects | `_projects/*.md` |
| Lists & site config data | `_data/*.yml` |
| HTML templates | `_layouts/`, `_includes/` |
| CSS, JS, images | `assets/` |

Structured content (people, publications, facilities, sponsors, themes) lives in YAML so it is easy to edit without touching HTML.

**Keep content and formatting apart.** Words, names, links and photos belong in `_data/`, `pages/`, `_news/` and `_projects/`. HTML and CSS belong in `_layouts/`, `_includes/` and `assets/css/`. An ordinary content update should never change a file in those last three.

## Run locally

```bash
bundle install
bundle exec jekyll serve --livereload
```

Open [http://127.0.0.1:4000](http://127.0.0.1:4000).

To preview with production URL settings:

```bash
JEKYLL_ENV=production bundle exec jekyll serve
```

## Publish changes

Anything that reaches `main` goes live within a few minutes. Work on a branch so someone can check it first.

**Small edits, in the browser**

1. On GitHub, open the file and click the pencil.
2. Make the change and click **Commit changes**.
3. Choose **Create a new branch** and open a pull request.
4. Once it is approved, click **Merge**.

To add a photo, open its folder and choose **Add file**, then **Upload files**.

**Bigger edits, on your computer**

```bash
git checkout main && git pull
git checkout -b short-name-of-change
# edit, then check with: bundle exec jekyll serve
git add -A && git commit -m "What changed"
git push -u origin short-name-of-change
```

Then open a pull request into `main`.

**After merging:** wait for a green tick under **Actions**, then check https://kucars.ae. If the build fails, the previous site stays online.

**To undo a change:** open the merged pull request, click **Revert**, and merge the new pull request.

**In `.yml` files,** copy an existing entry and keep its spacing exactly. Use spaces, never tabs. Put quotes around text that contains a colon.

---

## Update people

**File:** `_data/people.yml`

People are grouped by section. Each group has a `title` and a `people` list:

```yaml
faculty:
  title: Faculty
  people:
    - name: Dr. Example Name
      profile: https://www.ku.ac.ae/college-people/example-name
      role: Associate Professor
      unit: Computer Science
      photo: /assets/images/people/example.jpg   # optional
```

**Groups shown on the People page:** `leadership`, `faculty`, `researchers`, `students`, `alumni`

**To add someone:** add an entry to the right group. People with a `photo` appear as portraits. Researchers, students and alumni without one appear in the list of names below. Every faculty member needs a photo.

**When someone leaves:** move their entry to `alumni`, or delete it. Leave their papers in `publications.yml`.

**Photos:** square, at least 480 x 480 pixels, in `assets/images/people/`, named like `first-last.jpg`.

**If the director changes:** update `leadership` in `people.yml`, and `contact` in `_data/center.yml`, which fills the footer and the Contact page.

**To add a new group:** add it to `people.yml`, then add a section for it in `_layouts/people.html`.

Fields:

| Field | Required | Notes |
|-------|----------|-------|
| `name` | yes | Display name |
| `profile` | no | Link to KU profile (opens in new tab) |
| `role` | no | e.g. Postdoctoral Fellow |
| `unit` | no | Department or lab |
| `photo` | no | Path under `assets/images/` |

---

## Update research projects

**Folder:** `_projects/`

Each project is one Markdown file. The filename becomes the URL slug:  
`_projects/msap.md` → `/research/projects/msap/`

**Front matter example:**

```yaml
---
title: MSAP
theme: autonomous-multi-robot-systems
order: 1
subtitle: Short project tagline
summary: One-line description shown in project listings.
team:
  pi:
    name: Principal Investigator Name
    role: Full Professor
    dept: EECS
  co_investigators:
    - name: Co-PI Name
      email: name@ku.ac.ae
sponsors:
  - Sponsor Name
collaborators:
  - Partner Name
images:
  - src: /assets/images/research/autonomous-vehicles/example.png
    caption: Optional caption
video: "https://www.youtube.com/embed/VIDEO_ID"
---
```

Body text below the front matter is the full project description (Markdown).

**`theme` must match a theme slug** in `_data/research/themes.yml`:

- `computer-vision-intelligent-perception`
- `autonomous-multi-robot-systems`
- `intelligent-industrial-field-robotics`
- `embodied-ai-collaborative-robotics`


**`order`** controls sort order within a theme (lower numbers first).

Put images in `assets/images/research/<theme>/`.

---

## Update research themes (labs)

Theme metadata is in **`_data/research/themes.yml`** (title, description, focus areas, hero image, order).

Theme landing pages with extra content are in **`pages/research/<slug>.md`**, for example:

```yaml
---
title: Autonomous and Multi-Robot Systems
layout: research-theme
theme_slug: autonomous-multi-robot-systems
permalink: /research/autonomous-multi-robot-systems/
---
```

The `theme_slug` must match the `slug` in `themes.yml`. Add Markdown below the front matter for theme-specific content.

---

## Update news

**Folder:** `_news/`

Create a new file named `YYYY-MM-DD-short-slug.md`:

```yaml
---
title: Article headline
date: 2026-01-20
source: Publication or outlet name
source_url: "https://example.com/original-article"
image: /assets/images/news/my-image.jpg
summary: Short excerpt for listings and SEO.
---

Full article body in Markdown.
```

Add the image to `assets/images/news/`. If no image is set, the site uses the default from `_data/center.yml` (`news_default_image`).

**Bulk import from KU:** optional script (requires network):

```bash
python3 scripts/import_ku_news.py
```

---

## Update publications

**File:** `_data/publications.yml`

Two sections: `patents` and `publications`.

**Patent entry:**

```yaml
- title: Patent title
  authors: Author One, Author Two
  status: Submitted for filing
  year: 2024
  reference: KU file no. 2024-001
```

**Publication entry:**

```yaml
- citation: >-
    Full bibliographic citation as a single string.
  doi: https://doi.org/10.xxxx/xxxxx
  year: 2024
```

Add new items at the top of the relevant list to show them first (or reorder as needed).

---

## Update facilities

**File:** `_data/facilities.yml`

```yaml
- name: Lab display name
  location: Room code or building
  theme: Theme 1 Lab
  research_theme: autonomous-multi-robot-systems
  description: Short lab description.
  image: /assets/images/facilities/example.png
```

`research_theme` links the card to `/research/<slug>/`. The facilities grid is rendered by `_includes/facilities.html` on `pages/facilities.md`.

---

## Add a picture or clip inside a page

In any page, project or news file, on a line of its own:

```liquid
{% include figure.html src="/assets/images/news/example.jpg" alt="What the picture shows" caption="Caption text" %}
{% include clip.html video="/assets/video/example.mp4" poster="/assets/images/video/example.jpg" %}
```

---

## Update the robot clips on the Facilities page

**File:** `_data/robot_clips.yml`

1. Prepare a short clip: 5 to 12 seconds, MP4 (H.264), 1280 x 720, under 5 MB.
2. Save one still from it as a JPG with the same name.
3. Upload the clip to `assets/video/` and the still to `assets/images/video/`.
4. In `_data/robot_clips.yml`, copy a block and change the title, text and file names.

Clips appear in the order they are listed, and the first is shown large. The rest sit three to a row, so 7 or 10 clips fill the page neatly.

---

## Update sponsors & partnerships

**File:** `_data/sponsors.yml`

- `approach` — bullet list for the partnership model section.
- `themes` — theme-level partners; each theme links to a research lab via `research_theme`.
- `external_sponsors` — simple name list (if used elsewhere).

```yaml
themes:
  - title: Theme 1
    research_theme: autonomous-multi-robot-systems
    partners:
      - name: Partner Organization
        summary: Short description of the collaboration.
```

---

## Update site-wide content (home, header, navigation)

| Content | File |
|---------|------|
| Center name, logos, home metrics, teasers | `_data/center.yml` |
| Main navigation | `_data/navigation.yml` |
| Home hero images, one per theme | `_data/hero.yml` + images in `assets/images/banners/` |
| Home featured projects | `_data/featured.yml` |
| Partner logos | `_data/partner_logos.yml` |
| Media coverage | `_data/media.yml` |
| About page story, vision, mission, timeline | `_data/about.yml` |
| About page intro | `pages/about.md` |
| About page photos | `photos` and `doors` in `_data/about.yml` |
| Facilities page cover photos | `_data/facilities_cover.yml` |
| Facilities strip on the home page | `home_facilities` in `_data/center.yml` |
| Footer and Contact page details | `address` and `contact` in `_data/center.yml` |
| Numbers on the home page (faculty, students) | `facts` in `_data/center.yml`; update when people change |
| Collaborators list | `_data/research/collaborators.yml` |

**Logos** live in `assets/images/` (`ku-logo.png`, `ku-wordmark.png`, etc.). Paths are referenced from `center.yml`.

**Custom domain:** `CNAME` contains `kucars.ae`. Site URL is set in `_config.yml` (`url: "https://kucars.ae"`).

---

## Images

| Use | Location |
|-----|----------|
| Logos & branding | `assets/images/` |
| Home hero banners | `assets/images/banners/` |
| News | `assets/images/news/` |
| Facilities | `assets/images/facilities/` |
| Research / projects | `assets/images/research/<theme>/` |

Use site-root paths in YAML and Markdown, e.g. `/assets/images/news/example.jpg` (leading slash, no `assets` in the repo path when editing files).

Prefer `.jpg` or `.png`. Keep file sizes reasonable for web (hero images ~1200–2000 px wide).

---

## Optional import scripts

Scripts in `scripts/` can pull content from the legacy KU site. They are **not** run automatically on deploy.

```bash
# Import news posts from ku.ac.ae into _news/
python3 scripts/import_ku_news.py

# Import research themes/projects from ku.ac.ae
python3 scripts/import_ku_research.py

# Regenerate _projects/*.md from scripts/generate_projects.py data
python3 scripts/generate_projects.py
```

Review imported output before committing — manual edits in `_projects/` and `_news/` may be overwritten if you re-run importers.

---

## Project structure (for developers)

```
├── _config.yml          # Site settings, collections, defaults
├── _data/               # YAML content
├── _includes/           # Reusable HTML fragments
├── _layouts/            # Page layouts
├── _news/               # News collection
├── _projects/           # Research project collection
├── assets/css/site.css  # All styles
├── assets/js/           # JavaScript
├── assets/images/       # Media
├── pages/               # Top-level pages & research theme pages
├── index.md             # Home page
└── .github/workflows/   # GitHub Pages deployment
```

**Collections** (defined in `_config.yml`):

- `news` → `/news/:year/:month/:day/:title/`
- `projects` → `/research/projects/:name/`
- `pages` → `/:path/`

---

## Troubleshooting

| Problem | Check |
|---------|--------|
| Site not updating after push | GitHub **Actions** tab — workflow must succeed |
| Broken styles on live site | `_config.yml` `url` / `baseurl`; rebuild via push to `main` |
| New project not listed | `theme` slug matches `themes.yml`; `order` field set |
| Person not on People page | Entry is under the correct group in `people.yml`, with the same spacing as its neighbours |
| Image missing | Path starts with `/assets/...` and file exists in `assets/images/` |

For local build errors, run `bundle install` and `bundle exec jekyll build` to see the full error message.
