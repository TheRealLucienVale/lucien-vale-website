# Lucien Vale — Multi-page Author Website

This is the multi-page version of the Lucien Vale author website. Each navigation item opens its own dedicated HTML page; the homepage contains short introductions linking to those pages.

## Pages

- `index.html` — home / landing page with summaries and links to every section
- `about.html` — author statement, writing philosophy, recurring themes
- `poetry.html` — poetry archive
- `literature.html` — *The Shape of What Remains* collection page
- `newsletter.html` — newsletter information
- `contact.html` — direct correspondence

## Assets and shared files

- `assets/LVlogo.jpg` — Lucien Vale logo
- `assets/the-shape-of-what-remains-cover.jpg` — approved book cover
- `styles.css` — shared responsive design and visual system
- `script.js` — mobile navigation and configurable links
- `site-config.js` — social and purchase link settings
- `sitemap.xml`, `robots.txt` — search-engine files

## Preview locally

Unzip the folder and open `index.html` in a browser. For the best preview, use a local server or the VS Code Live Server extension.

## Before publishing

1. Confirm `instagramUrl` in `site-config.js` points to the official author Instagram account.
2. Add the live book retailer URL to `bookPurchaseUrl` when available.
3. Choose and connect a newsletter provider before accepting subscriptions. The newsletter page currently explains the newsletter but does not collect email addresses.
4. A contact form is not connected; the Contact page uses the direct email link `contact@reallucienvale.com`.
5. Upload the contents of this folder to the website root so `index.html` and the other page files sit at the root, and the `assets` folder remains alongside them.

The website is static HTML, CSS, and JavaScript. No build step or framework is required.


## Recent visual refinements
- Larger teal/mint navigation links in the header and footer.
- Homepage opens with the Lucien Vale author name and introductory statement.
- The debut book feature now appears below the homepage section summaries.
