# SPORTS ZONE — Static Frontend E-Commerce Website

**Tagline:** PLAY HARD. TRAIN SMART. LIVE STRONG.

A complete, responsive **14-page frontend-only** sports e-commerce storefront built exclusively with **HTML5, CSS3, Bootstrap 5.3, JavaScript, Bootstrap Icons, Font Awesome, LocalStorage, and Google Fonts**. No backend, Python, Django, or database required.

## Pages Included (14)
1. `index.html` – Home (Hero, 10 Categories, Trending, Best Sellers, New Arrivals, Special Offers, Brands, Why Choose Us, Testimonials, Blog Previews, Quick AEO FAQ, Newsletter)
2. `shop.html` – All Products (Search, Category, Brand, Price, Size, Color filters + Sorting + Compact Grid toggle)
3. `categories.html` – All 10 Sports Categories + Comparison Table
4. `product-details.html` – Image Gallery, Size/Color Selection, Qty Stepper, Add to Cart, Buy Now, Specs, Reviews, FAQs, Related Products
5. `cart.html` – LocalStorage Cart, Quantity Stepper, Subtotal/Shipping Calculation, Demo Coupon Codes (`PLAY10`, `FIT15`, `WELCOME200`, `PRO20`)
6. `checkout.html` – Validated Delivery Form & Demo Payment Selection (strictly frontend demo — no payment details collected)
7. `order-confirmation.html` – Printable Demo Order Confirmation Receipt
8. `wishlist.html` – LocalStorage Wishlist with Move-to-Cart
9. `login.html` – Dual-Tab Login & Registration UI (no plaintext passwords stored in LocalStorage)
10. `about.html` – Brand Story, Editorial Standards, Contributors
11. `contact.html` – Validated Demo Contact Form & Store Info
12. `blog.html` – 6 Complete Buying Guides (Cricket, Running Shoes, Gym Accessories, Football, Sports Accessories, Home Gym)
13. `faq.html` – Live-Searchable AEO FAQ Hub with `FAQPage` JSON-LD
14. `policies.html` – Privacy, Shipping, Returns & Terms with Sticky TOC

## Brand Colors
- Midnight Black: `#101820`
- Electric Lime: `#A3FF12`
- White: `#FFFFFF`
- Light Grey: `#F3F5F4`
- Sport Orange: `#FF6B35`
- Text: `#20252B`

## Stage 9: GitHub Pages & Custom Domain Deployment Guide

1. **Create GitHub Repository**
   - Push the contents of `sports-zone/` to a public repository (e.g., `sports-zone`).
   ```bash
   git init
   git add .
   git commit -m "Initial SPORTS ZONE 14-page static storefront"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sports-zone.git
   git push -u origin main
   ```
2. **Enable GitHub Pages**
   - Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
   - Select `main` and `/ (root)`, then Save.
3. **Connect Custom Domain (GoDaddy / Namecheap)**
   - In GitHub Pages Settings → **Custom domain**, enter `www.yourdomain.com` (creates a `CNAME` file).
   - At your registrar DNS panel, add:
     - Four `A` records for `@`:
       - `185.199.108.153`
       - `185.199.109.153`
       - `185.199.110.153`
       - `185.199.111.153`
     - One `CNAME` record for `www` → `<your-username>.github.io.`
   - Wait for DNS propagation and enable **Enforce HTTPS**.
4. **Update Canonical & SEO URLs**
   - Replace `https://www.sportszone-demo.example` across HTML `<link rel="canonical">`, `robots.txt`, and `sitemap.xml` with your live domain.
5. **Connect Google Search Console & GA4**
   - Uncomment the `google-site-verification` meta tag in `index.html` and paste your Search Console token, then submit `/sitemap.xml`.
   - Uncomment the GA4 snippet in `index.html` (and copy to other pages as desired) replacing `G-XXXXXXXXXX` with your Measurement ID.

> **Important Demo Disclaimer:** All product SKUs, pricing, reviews, checkout submissions, and login flows are illustrative frontend demonstrations. Before accepting real orders or customer accounts, connect a secure HTTPS backend, real authentication, and a certified payment gateway.
