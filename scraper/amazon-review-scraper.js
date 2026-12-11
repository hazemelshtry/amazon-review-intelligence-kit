(function() {
    'use strict';

    let scrapedReviews = new Map();

    let uiContainer, reviewCounterElement, startScrapingButton, stopScrapingButton, exportButton, resetButton;
    let isScrapingActive = false;

    const REVIEW_CARD_SELECTOR = '[data-hook="review"]';
    const USER_NAME_SELECTOR = '.a-profile-name';
    // Reviews from the local marketplace use "review-star-rating", foreign ones "cmps-review-star-rating".
    const RATING_SELECTOR = '[data-hook="review-star-rating"] .a-icon-alt, [data-hook="cmps-review-star-rating"] .a-icon-alt';
    const REVIEW_TITLE_SELECTOR = '[data-hook="review-title"]';
    const REVIEW_BODY_SELECTOR = '[data-hook="review-body"]';
    const REVIEW_DATE_SELECTOR = '[data-hook="review-date"]';
    const VERIFIED_PURCHASE_SELECTOR = '[data-hook="avp-badge"]';
    // "Show 10 more reviews" appends to the same page; the classic pager replaces it.
    const SHOW_MORE_BUTTON_SELECTOR = 'a[data-hook="show-more-button"]';
    const NEXT_PAGE_BUTTON_SELECTOR = '#cm_cr-pagination_bar .a-last:not(.a-disabled) a';

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    function createUIPanel() {
        if (document.getElementById('scraper-panel-amazon')) return;

        uiContainer = document.createElement('div');
        uiContainer.id = 'scraper-panel-amazon';
        Object.assign(uiContainer.style, {
            position: 'fixed', top: '20px', right: '20px', zIndex: '2147483647',
            backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)', fontFamily: 'Arial, sans-serif', width: '260px', color: '#0f1111'
        });

        const header = document.createElement('div');
        header.id = 'scraper-header';
        header.textContent = 'Amazon Scraper';
        Object.assign(header.style, {
            cursor: 'move', background: '#FF9900', color: 'white', padding: '10px',
            borderTopLeftRadius: '8px', borderTopRightRadius: '8px', textAlign: 'center', fontWeight: 'bold'
        });

        const body = document.createElement('div');
        Object.assign(body.style, { padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' });

        const counterDiv = document.createElement('div');
        Object.assign(counterDiv.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '16px' });
        const counterLabel = document.createElement('strong');
        counterLabel.textContent = 'Reviews Scraped:';
        reviewCounterElement = document.createElement('strong');
        reviewCounterElement.id = 'review-counter';
        reviewCounterElement.textContent = '0';
        counterDiv.append(counterLabel, reviewCounterElement);

        const scrollDiv = document.createElement('div');
        Object.assign(scrollDiv.style, { display: 'flex', gap: '8px' });
        startScrapingButton = document.createElement('button');
        startScrapingButton.id = 'start-scrape-btn';
        startScrapingButton.textContent = '▶️ Start Scraping';
        startScrapingButton.style.flex = '1';
        stopScrapingButton = document.createElement('button');
        stopScrapingButton.id = 'stop-scrape-btn';
        stopScrapingButton.textContent = '⏹️ Stop Scraping';
        Object.assign(stopScrapingButton.style, { flex: '1', display: 'none' });
        scrollDiv.append(startScrapingButton, stopScrapingButton);

        const actionDiv = document.createElement('div');
        Object.assign(actionDiv.style, { display: 'flex', gap: '8px' });
        exportButton = document.createElement('button');
        exportButton.id = 'export-btn';
        exportButton.textContent = '💾 Export CSV';
        exportButton.style.flex = '1';
        resetButton = document.createElement('button');
        resetButton.id = 'reset-btn';
        resetButton.textContent = '🔄 Reset';
        resetButton.style.flex = '1';
        actionDiv.append(exportButton, resetButton);

        body.append(counterDiv, scrollDiv, actionDiv);
        uiContainer.append(header, body);
        document.body.appendChild(uiContainer);

        startScrapingButton.addEventListener('click', startAutoPaging);
        stopScrapingButton.addEventListener('click', stopAutoPaging);
        exportButton.addEventListener('click', exportToCSV);
        resetButton.addEventListener('click', resetScraper);

        makeDraggable(uiContainer);
    }

    function makeDraggable(element) {
        let offsetX, offsetY, isDragging = false;
        const header = element.querySelector('#scraper-header');
        if (!header) return;
        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            offsetX = e.clientX - element.offsetLeft;
            offsetY = e.clientY - element.offsetTop;
            document.body.style.userSelect = 'none';
        });
        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                element.style.left = `${e.clientX - offsetX}px`;
                element.style.top = `${e.clientY - offsetY}px`;
                element.style.right = 'auto';
            }
        });
        document.addEventListener('mouseup', () => {
            isDragging = false;
            document.body.style.userSelect = '';
        });
    }

    const getCards = () => document.querySelectorAll(REVIEW_CARD_SELECTOR);
    const getFirstReviewId = () => getCards()[0]?.id || '';

    async function waitFor(condition, timeoutMs) {
        const start = Date.now();
        while (Date.now() - start < timeoutMs) {
            if (condition()) return true;
            await sleep(300);
        }
        return false;
    }

    async function startAutoPaging() {
        if (isScrapingActive) return;
        isScrapingActive = true;
        console.log("Auto-paging started...");
        startScrapingButton.style.display = 'none';
        stopScrapingButton.style.display = 'block';

        let finishedNaturally = false;

        while (isScrapingActive) {
            scrapeVisibleReviews();

            const button = document.querySelector(SHOW_MORE_BUTTON_SELECTOR) || document.querySelector(NEXT_PAGE_BUTTON_SELECTOR);
            if (!button) {
                console.log("No 'Show more' / 'Next page' button found. Scraping finished.");
                finishedNaturally = true;
                break;
            }

            const countBefore = getCards().length;
            const firstIdBefore = getFirstReviewId();
            console.log("Loading more reviews...");
            button.click();

            // Either new cards were appended (Show more) or the page content was replaced (classic pager).
            const changed = await waitFor(
                () => getCards().length > countBefore || getFirstReviewId() !== firstIdBefore,
                15000
            );
            if (!changed) {
                console.log("Nothing new loaded after clicking (timeout). Stopping.");
                break;
            }
            // Randomised pause to be gentle on the site.
            await sleep(1500 + Math.random() * 1500);
        }

        scrapeVisibleReviews();
        const stoppedByUser = !isScrapingActive;
        stopAutoPaging(true);
        if (finishedNaturally && !stoppedByUser) {
            alert(`Scraping finished. ${scrapedReviews.size} reviews collected.`);
        }
    }

    function stopAutoPaging(silent) {
        isScrapingActive = false;
        if (silent !== true) console.log("Auto-paging stopped by user.");
        startScrapingButton.style.display = 'block';
        stopScrapingButton.style.display = 'none';
    }

    // Text of an element without hidden (aok-hidden) parts, star icons and with <br> turned into spaces.
    function cleanText(element) {
        if (!element) return "";
        const clone = element.cloneNode(true);
        clone.querySelectorAll('.aok-hidden, .a-icon-alt, i, style, script').forEach(n => n.remove());
        clone.querySelectorAll('br').forEach(br => br.replaceWith(' '));
        return clone.textContent.replace(/\s+/g, ' ').trim();
    }

    function scrapeVisibleReviews() {
        const reviewElements = getCards();

        reviewElements.forEach(reviewElement => {
            try {
                const reviewId = reviewElement.id;
                if (!reviewId || scrapedReviews.has(reviewId)) {
                    return;
                }

                const userName = reviewElement.querySelector(USER_NAME_SELECTOR)?.textContent.trim() || "N/A";

                const ratingText = reviewElement.querySelector(RATING_SELECTOR)?.textContent.trim() || "";
                const ratingMatch = ratingText.match(/([\d.]+)\s+out of/);
                const rating = ratingMatch ? ratingMatch[1] : "N/A";

                const reviewTitle = cleanText(reviewElement.querySelector(REVIEW_TITLE_SELECTOR));
                const reviewBody = cleanText(reviewElement.querySelector(REVIEW_BODY_SELECTOR));

                // "Reviewed in Canada on 31 March 2026" -> country + date
                const rawDate = reviewElement.querySelector(REVIEW_DATE_SELECTOR)?.textContent.trim() || "";
                const dateMatch = rawDate.match(/Reviewed in (?:the )?(.+?) on (.+)$/i);
                const reviewCountry = dateMatch ? dateMatch[1] : "N/A";
                const reviewDate = dateMatch ? dateMatch[2] : (rawDate || "N/A");

                const verifiedPurchase = reviewElement.querySelector(VERIFIED_PURCHASE_SELECTOR) ? "Yes" : "No";

                scrapedReviews.set(reviewId, {
                    reviewId,
                    userName,
                    rating,
                    reviewTitle,
                    reviewBody,
                    reviewDate,
                    reviewCountry,
                    verifiedPurchase
                });

            } catch (error) {
                console.error("Error scraping a review element:", error, reviewElement);
            }
        });

        console.log(`Found ${reviewElements.length} review cards on page. Total scraped: ${scrapedReviews.size}`);
        updateCounter();
    }

    function updateCounter() {
        if (reviewCounterElement) {
            reviewCounterElement.textContent = scrapedReviews.size;
        }
    }

    function exportToCSV() {
        if (scrapedReviews.size === 0) {
            alert("No reviews to export. Please scrape some first.");
            return;
        }
        const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
        const headers = ['Review ID', 'User Name', 'Rating', 'Review Title', 'Review Body', 'Review Date', 'Review Country', 'Verified Purchase'];
        const rows = Array.from(scrapedReviews.values()).map(review => [
            q(review.reviewId),
            q(review.userName),
            review.rating,
            q(review.reviewTitle),
            q(review.reviewBody),
            q(review.reviewDate),
            q(review.reviewCountry),
            q(review.verifiedPurchase)
        ].join(','));

        const csvContent = "\uFEFF" + [headers.join(','), ...rows].join('\n');

        let productName = document.querySelector('[data-hook="product-link"]')?.textContent.trim()
            || document.title.replace(/^Amazon\.com:\s*(Customer reviews:\s*)?/i, '');
        let sanitizedFilename = productName.replace(/[^a-z0-9\s-]/gi, '').replace(/[\s-]+/g, '_').slice(0, 60);
        if (!sanitizedFilename) {
            sanitizedFilename = 'Amazon_Reviews';
        }
        const finalFilename = `${sanitizedFilename}_${new Date().toISOString().slice(0,10)}.csv`;

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", finalFilename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    function resetScraper() {
        if (confirm("Are you sure you want to delete all scraped reviews?")) {
            scrapedReviews.clear();
            updateCounter();
            console.log("Scraper has been reset.");
        }
    }

    setTimeout(createUIPanel, 2000);

})();