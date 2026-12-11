# Amazon Review Intelligence Kit

Turn any Amazon product's customer reviews into a complete **Market Research, Competitor Intelligence, Product Development, and Listing Optimization System** — using one free browser script and one structured 140-phase AI prompt.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Scraper-Vanilla%20JS%20(Zero%20Deps)-f7df1e.svg)](scraper/amazon-review-scraper.js)
[![Framework](https://img.shields.io/badge/AI%20Prompt-140%20Phases%20%7C%2072%20Sections-10b981.svg)](prompts/amazon-intelligence-prompt.md)
[![YouTube](https://img.shields.io/badge/YouTube-Hazem%20El%20Shtry-FF0000.svg?logo=youtube&logoColor=white)](https://www.youtube.com/@HazemElShtry)

> **Video Tutorial:** Watch the full step-by-step walkthrough on YouTube — [Watch the Tutorial]([ADD_YOUTUBE_VIDEO_LINK_HERE])

---

## Why This Kit Exists

Instead of paying for expensive product research tools or manually reading through hundreds of reviews, this open-source workflow lets marketers, Amazon sellers, brand owners, and product researchers extract structured review data in minutes and run a deep, evidence-backed analysis that delivers **5 core outcomes**:

1. **True Customer Understanding** — Jobs-to-Be-Done, real-world use cases, customer segments, purchase drivers, and exact Voice-of-Customer (VoC) language.
2. **Defect & Quality Analysis** — Structured defect taxonomy, time-to-failure patterns (DOA vs. long-term durability), quality consistency, and 1–2 star root causes.
3. **Competitor & Market Gaps** — Multi-product benchmarking, category-wide pain points, competitor vulnerabilities, and white-space opportunities.
4. **Product Development & Supplier Plan** — Prioritized product requirements, supplier questions, pre-shipment QC checklists, red-team critique, and pre-mortem risk analysis.
5. **Amazon Listing & Ad Optimization** — Listing gap analysis, bullet-point and image-stack blueprints, FAQ mining, qualitative search intent clusters, and evidence-based ad angles.

---

## Repository Structure

| Path | Description |
| :--- | :--- |
| `README.md` | Complete setup guide, step-by-step tutorial, AI tips, and troubleshooting |
| [`scraper/amazon-review-scraper.js`](scraper/amazon-review-scraper.js) | Client-side JavaScript review scraper with a draggable in-page UI and one-click CSV export |
| [`prompts/amazon-intelligence-prompt.md`](prompts/amazon-intelligence-prompt.md) | Full 140-phase / 72-section Amazon Review, Competitor & Market Intelligence Engine prompt |
| [`LICENSE`](LICENSE) | MIT License |

---

## Prerequisites

Before you start, make sure you have:

- **A desktop web browser** (Google Chrome, Microsoft Edge, or Brave).
- **An active Amazon account** signed in on `amazon.com` (Amazon requires you to be signed in to open full product review pages).
- **Amazon site language set to English** so the scraper accurately detects page buttons, star ratings, dates, and countries.
  - *Note:* Even if individual customer reviews are written in other languages, the AI prompt automatically understands, translates semantically, and normalizes them into English for analysis.
- **An AI assistant** (Gemini, ChatGPT, Claude, etc.) that supports file uploads.

---

## Step-by-Step Guide

### Step 1: Open the Product's Full Reviews Page

1. Go to [amazon.com](https://www.amazon.com) and confirm you are **signed in** and your language is set to **English**.
2. Open any product listing you want to research.
3. Click the **number of ratings/reviews** near the product title.
4. Scroll down and click **"See more reviews"** to open the dedicated reviews page.

### Step 2: Run the Scraper in Browser DevTools

1. Open Developer Tools by **right-clicking** anywhere on the page and selecting **Inspect** (or press `Ctrl + Shift + I` / `F12` on Windows, `Cmd + Option + I` on macOS).
2. Switch to the **Console** tab and click **Clear** (the clear console icon) for a clean workspace.
3. Open [`scraper/amazon-review-scraper.js`](scraper/amazon-review-scraper.js) and copy the entire script.
4. Click inside the Console, paste the code with `Ctrl + V` (`Cmd + V` on macOS), and press **Enter**.

> **Browser Paste Protection Notice:** If Chrome or Edge displays a warning blocking pasted code, type `allow pasting` into the Console and press **Enter**. Then paste the script again (`Ctrl + V`) and press **Enter**.

### Step 3: Scrape and Export Reviews to CSV

1. After ~2 seconds, the floating **Amazon Scraper** window will appear in the top-right corner of the page.
2. Close the DevTools / Inspect panel to free up screen space, and drag the orange **Amazon Scraper** header anywhere convenient.
3. Click **▶️ Start Scraping** to begin automatically paging through and collecting reviews.
4. When scraping completes, click **OK** on the confirmation popup.
5. Click **💾 Export CSV** to download your dataset.

#### Exported CSV Schema

The exported `.csv` file is UTF-8 encoded (with BOM for Excel compatibility) and contains 8 columns:

| Column | Description | Example |
| :--- | :--- | :--- |
| `Review ID` | Unique Amazon DOM identifier (used for deduplication) | `R3ABC123XYZ` |
| `User Name` | Reviewer display name | `Alex M.` |
| `Rating` | Numeric star rating extracted from the review | `4.0` |
| `Review Title` | Cleaned review headline | `Great sound, tight fit` |
| `Review Body` | Cleaned full review text | `Battery lasts all week...` |
| `Review Date` | Parsed publication date | `March 31, 2026` |
| `Review Country` | Marketplace country parsed from the date line | `United States` |
| `Verified Purchase` | Whether the review has Amazon's Verified Purchase badge | `Yes` / `No` |

### Step 4: Format the CSV in Excel (Optional)

If you want to inspect the raw data in Microsoft Excel before uploading it to AI:

1. Open the downloaded `.csv` file in Excel.
2. Press `Ctrl + A` to select all cells.
3. Go to **Home → Format → AutoFit Column Width** to make every column clean and readable.

### Step 5: Run the AI Market Intelligence Analysis

1. Open your preferred AI tool (Gemini, ChatGPT, or Claude).
2. Upload your exported `.csv` file(s).
3. Copy the full prompt from [`prompts/amazon-intelligence-prompt.md`](prompts/amazon-intelligence-prompt.md), paste it into the chat, and run it.

---

## Pro Tip: Multi-Product & Competitor Analysis

You do **not** have to stop at a single product. The prompt automatically detects your dataset structure and switches between **5 intelligence modes**:

| Mode | When to Use It | What You Upload |
| :--- | :--- | :--- |
| **Mode A — Single Product** | Deep-dive into one listing's strengths, defects, and listing fixes | 1 CSV file |
| **Mode B — Competitor Intelligence** | Reverse-engineer a single competitor's vulnerabilities | 1 competitor CSV (labeled as competitor) |
| **Mode C — Multiple Competitors** | Map market standards, category-wide failures, and white space | 2–5 competitor CSV files |
| **Mode D — Our Product vs. Competitors** | Find where you win, lose, and can differentiate defensibly | Your product CSV + competitor CSVs |
| **Mode E — Niche / Market Intelligence** | Build a full category opportunity brief before launching | Multiple top listings in a niche |

Simply scrape 2–3 competing products (or your own product alongside competitors), upload all CSV files together in one prompt, and label which file is yours if running Mode D.

---

## Choosing an AI Plan & Running in Batches

Because the prompt executes **140 analytical phases** and outputs a **72-section structured report**, it requires strong reasoning capacity and a large context/output window:

- **Paid / Pro AI Plans (Recommended):** Best for running all 140 phases and generating the full 72-section report in a single pass with maximum analytical depth.
- **Free AI Plans (Batching Method):** Free tiers may hit message or output limits before finishing all 72 sections. To avoid truncation, upload your CSV(s) with the full prompt and add this instruction at the top:

```text
Follow the full prompt below, but execute it in 4 batches so nothing is skipped or truncated.
Start with Batch 1 (Phases 0–35) only, then stop and wait for me to say "Continue".
```

Then reply with:
- **Batch 2:** `Continue with Phases 36–70.`
- **Batch 3:** `Continue with Phases 71–105.`
- **Batch 4:** `Continue with Phases 106–140 and deliver the complete Final Deliverable Structure.`

---

## How the Scraper Works (Technical Overview)

For developers and learners inspecting [`scraper/amazon-review-scraper.js`](scraper/amazon-review-scraper.js):

- **Self-Contained IIFE:** Wrapped in an Immediately Invoked Function Expression (`'use strict'`) so it never pollutes the global `window` scope.
- **Automatic Deduplication:** Stores reviews in a JavaScript `Map` keyed by each review card's unique `id`, preventing duplicate rows across dynamic page loads.
- **Dual Pagination Support:** Automatically handles both Amazon's newer `"Show 10 more reviews"` button (`a[data-hook="show-more-button"]`) and the classic pagination bar (`#cm_cr-pagination_bar`).
- **Local & International Ratings:** Extracts star ratings from both domestic (`review-star-rating`) and international (`cmps-review-star-rating`) review cards.
- **Polite Rate Limiting:** Waits a randomized `1.5–3.0 seconds` between page requests to avoid hammering Amazon's servers.
- **Clean Text & CSV Escaping:** Clones DOM nodes to strip hidden accessibility tags/icons, converts `<br>` tags to spaces, escapes double quotes per RFC 4180, and prepends a UTF-8 BOM (`\uFEFF`) so Excel renders international characters cleanly.

---

## Important Limitations & Responsible Use

- **Reviews Are Qualitative Intelligence, Not Sales Data:** This system analyzes strictly what customers actually wrote. It does **not** estimate sales velocity, revenue, conversion rate, profit margins, or keyword search volume. Always pair these insights with dedicated sales and keyword research tools before making sourcing or launch decisions.
- **Educational & Personal Research Use:** This script runs locally in your own browser and sends no data to external servers. Use it responsibly, avoid aggressive automated scraping, and comply with Amazon's Terms of Service and applicable laws.
- **Ethical Review Policy:** Never use review intelligence for fake reviews, review manipulation, or unsubstantiated marketing/medical claims.

---

## Troubleshooting

| Issue | Cause | Fix |
| :--- | :--- | :--- |
| Console blocks pasting code | Browser anti-self-XSS protection | Type `allow pasting`, press **Enter**, then paste again |
| Scraper window does not appear | Script takes 2 seconds to mount, or wrong page | Wait 2 seconds and confirm you clicked **"See more reviews"** |
| Ratings or dates show `N/A` | Amazon UI is not in English | Switch Amazon's site language to **English** and refresh |
| Scraper stops early | Amazon rate-limiting or end of available review pages | Wait a moment, or export what was collected (Amazon limits how many review pages are visible per sort/filter) |
| AI stops before finishing all 72 sections | Free-tier output or usage limit reached | Use the 4-batch prompt method shown above |

---

## Connect & More Free Tools

Created by **Hazem El Shtry**

- **YouTube:** [Hazem El Shtry](https://www.youtube.com/@HazemElShtry) — AI workflows, automation, and free tools
- **Telegram Community:** [@HazemElShtryCommunity](https://t.me/HazemElShtryCommunity) — New video alerts, prompts, scripts, and resources

If this kit saved you hours of manual research, consider starring this repository and subscribing on YouTube!

---

## License

This project is licensed under the [MIT License](LICENSE) — free to use, modify, and share with attribution.
