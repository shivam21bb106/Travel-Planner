# TripVibe

TripVibe is a frontend travel discovery app with a catalog of 52 Indian destinations.

## Local setup

Run the following from the project folder.

    npm install
    npm run dev

Use the address printed by Vite. Run npm run lint to check the source and npm run build to generate dist. Static hosts need an index.html fallback for browser routes such as /destinations/goa.

## Structure

- src/pages holds the landing page, quiz, results, Explore, destination details, roulette and Bucket List.
- src/TravelComponents.jsx contains the reusable filters, postcard cards and save controls.
- src/travel.js contains scoring, travel personality rules and shared travel options.
- src/destinations.json contains destination metadata. Each image and gallery entry points to a local public asset.
- src/TravelContext.jsx and src/useTravel.js manage browser-local preferences and favorites.

## Recommendations

The engine excludes over-budget destinations, then uses mood (30), type (15), budget suitability (15), duration (10), companions (10), month (10) and activities (10). Budget suitability rewards a price cushion of roughly 15% over the estimated trip cost, up to full credit. Activities earn credit in proportion to the selected activities a destination offers. Unanswered criteria and Anytime are removed from the denominator. Scores are rounded and the top six are returned. With no preferences, cards omit the score.

## Images and limitations

See IMAGE-CREDITS.md. Goa, Jaipur, Manali and Kasol have local destination photos. Other destination cards and detail headers request a Commons cover photo as they approach the viewport. The original SVG postcards serve as fallbacks. Destination pages load up to six additional images from Wikimedia Commons by searching for named attractions and the destination. Gallery captions link to each original file and its Creative Commons license. Photos depend on Commons coverage and connectivity. Each destination also has a fact stored with its catalog entry. Budget, season and itinerary data are editorial starting points. Budgets may exclude travel from your origin. Favorites and quiz answers are saved in the browser where they were entered.
