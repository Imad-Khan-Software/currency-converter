# Global Currency Converter 🌍💱

A fast, highly scalable, and fully responsive currency conversion web application. This project uses dynamic client-side logic to provide instantaneous exchange rate updates between global currencies with clean UI flag synchronization.

LIVE DEMO: https://imad-khan-software.github.io/currency-converter/

## 🚀 Key Features

* **Real-Time Exchange Rates:** Built with an asynchronous API engine that queries live currency data arrays dynamically.
* **Smart Flag Synchronization:** Features instant cross-referencing with a dedicated configuration map (`currencyCountries.js`) to switch country flags smoothly whenever a user changes the currency selection.
* **Fail-Safe Validation:** Form inputs are equipped with logical safety constraints to automatically handle empty values or negative numbers gracefully.
* **Mobile-Responsive Architecture:** Designed from the ground up to scale perfectly from small mobile screens up to desktop views with fluid custom layouts.

## 🛠️ Built With

* **HTML5:** Semantic form inputs, custom container divisions, and structured dropdown selectors.
* **CSS3:** Custom styles utilizing structural design parameters, consistent hover elements, absolute positioning alignments, and dynamic viewports.
* **JavaScript (ES6+):** Asynchronous functions (`async/await`), event listeners, and scalable configuration modules handling live state computations.

## 📂 File Structure

* `index.html` - Main application dashboard layout structure.
* `style.css` - Custom responsive layout rules, responsive scaling, and color aesthetics.
* `currencyCountries.js` - Global dictionary map linking ISO currency keys with physical country codes.
* `app.js` - Core application logic handling structural loops, API requests, and flag adjustments.
