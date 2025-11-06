ITpath Market — Frontend Prototype (Separated files)
Files included:
- index.html         -> main HTML (links styles.css and app.js)
- styles.css         -> vanilla CSS (uses two primary colors: white and #00bfff)
- app.js             -> vanilla JavaScript (no frameworks)
- README.md          -> this file

What I added
- Separated files for production readiness.
- Mock bank payment details (demo Stanbic Bank Uganda account info) and a mock flow for mobile money and bank transfer.
- Improved responsiveness via CSS media queries and tuned image sizes.
- WhatsApp floating link (replace the placeholder number in index.html with your number).
- Prices displayed in UGX (Ugandan shillings).

How to run
1. Unzip the package.
2. Open index.html in a browser. No server required for the demo.
3. To test bank payment mock: choose 'Bank Payment' at checkout — a reference code will be generated and you may (optionally) upload a receipt file (it won't be transmitted anywhere in this demo).

Notes & next steps
- This is a frontend demo only — no backend/payment gateway is integrated.
- If you want a production-ready checkout you can:
  - Integrate a real Mobile Money API (requires provider access / MNO onboarding).
  - Integrate a payment gateway that supports UGX (e.g., Flutterwave, Paystack — check support and compliance).
  - Add server-side order persistence, receipts, and secure file uploads.

Added:
- Category thumbnails in assets/categories/ (10 images)
- Brand icon in assets/brand_icon.jpg

- Developers (ITpath) Mutalya Ronnie & Elisha Odong @itpath.netlify.app
