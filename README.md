# Lucien Vale — Author Website

A responsive, static author website for **reallucienvale.com**, designed in a modern literary style with deep emerald, midnight teal, soft mint, and restrained crimson accents.

## What's included

- `index.html` — complete single-page author website
- `styles.css` — responsive visual design
- `script.js` — mobile navigation and link configuration
- `site-config.js` — update your official social and purchase links
- `robots.txt` and `sitemap.xml` — basic search-engine files

## Preview locally

1. Unzip the folder.
2. Open `index.html` in a browser.
3. For the best preview, use a local server or the VS Code Live Server extension.

No build step, framework, paid theme, or subscription is required.

## Before publishing

1. Open `site-config.js`.
2. Replace `instagramUrl` with your actual author Instagram profile URL.
3. When your book listing is live, add the purchase URL to `bookPurchaseUrl`.
4. Update the book section's purchase/update button in `index.html` to point to the real listing.
5. Review the author copy and poem excerpt. The excerpt currently uses the opening four lines of "With You."
6. Replace the CSS-created book-cover mockup with the final approved cover image when ready.

The site intentionally does not invent a biography, retailer listing, email address, reviews, or testimonials.

## Free hosting: Cloudflare Pages

This is a plain HTML/CSS/JS site. Cloudflare Pages can host it without a build command.

### Option A — GitHub-connected deployment

1. Create a free GitHub account if needed.
2. Create a new repository, for example `lucien-vale-website`.
3. Upload the contents of this folder to the repository root (the `index.html` file must be at the root).
4. In Cloudflare, open **Workers & Pages** and create a Pages project using **Import an existing Git repository**.
5. Select the repository.
6. For a plain static site, use no framework preset, no build command, and set the output directory to `/` (the repository root).
7. Deploy. Cloudflare will provide a temporary `*.pages.dev` address.

### Connect the GoDaddy domain

For the root domain `reallucienvale.com`, Cloudflare Pages requires the domain to be added as a Cloudflare zone and its authoritative nameservers changed to Cloudflare.

1. Add `reallucienvale.com` to your Cloudflare account.
2. Cloudflare will scan/import existing DNS records. Review them carefully.
3. **Before changing nameservers, preserve any existing email-related DNS records** (MX, SPF, DKIM, DMARC and any verification records). Do not delete them.
4. Cloudflare will show two assigned nameservers. In GoDaddy, open the domain's DNS/nameserver settings and replace the current nameservers with the exact two Cloudflare provides.
5. Wait for Cloudflare to confirm the nameserver change.
6. In your Pages project, open **Custom domains** → **Set up a custom domain** and add `reallucienvale.com`.
7. Repeat for `www.reallucienvale.com` if you want both versions to work; choose one canonical version and configure a redirect for the other.

Do not copy nameservers from an example or another account. Use only the values Cloudflare assigns to your domain.

### Important domain/email note

Changing nameservers does **not** transfer domain ownership or registration away from GoDaddy. GoDaddy remains your registrar and renewal billing remains with GoDaddy. DNS hosting moves to Cloudflare. If you use GoDaddy email or any other email service on this domain, preserve its DNS records before switching.

## Ongoing cost

Cloudflare Pages has a free tier suitable for this static site. Your domain registration/renewal remains a separate GoDaddy expense. Optional paid services such as email hosting, newsletter delivery, or e-commerce are not included.

## Suggested next improvements

- Add the final book-cover artwork.
- Add the live book purchase link.
- Add the confirmed author Instagram URL.
- Add a privacy-conscious newsletter signup only after selecting a provider.
- Add a separate Poetry archive as more work is approved for publication.


## Editorial structure update

The site now follows the original Airo website's content structure while retaining the existing dark emerald visual system:
- About / author statement
- On Writing
- Recurring Themes
- Poetry Archive
- The Literature / collection story and reader invitation
- Newsletter
- Contact

The archive currently includes the nine poem titles and excerpts legible in the supplied screenshots. Add the remaining titles and approved excerpts from the full original archive when available.

The newsletter and website contact form are not connected to a service yet. The contact section uses the published direct email link. Connect a mailing-list provider before enabling subscriptions.
