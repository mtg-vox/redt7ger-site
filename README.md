# RED T7GER Website

Official website for RED T7GER at [redt7ger.com](https://redt7ger.com). Built with Vite, React, and TypeScript.

## About

RED T7GER is a dark rap-rock, trap-metal, and EDM crossover artist. This site features the official artist identity, streaming links, social links, press, and approved artwork.

## Google Analytics

The homepage and artist history page use the dedicated RED T7GER GA4 web stream (`G-NFK5805491`). The Google tag loads by default on the production domain and honors saved opt-outs. There is no popup; visitors can opt out in [Privacy & Terms](https://redt7ger.com/privacy.html#analytics). In the stream's Enhanced Measurement settings, keep page loads and outbound clicks enabled and the other options off, including form interactions.

After deploying, open `https://redt7ger.com` in a browser that has not opted out and check the RED T7GER property's Realtime report for the visit. Local builds do not send live analytics events.

Run the analytics preference tests with `node --test scripts/test-analytics.mjs`.