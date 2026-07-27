# Web Verifier Skill Test Solution

## Overview
This package implements three verifier modules:
1. **URL Verifier (`task1_url.js`)**: Decodes URL queries and checks for required search qualifiers regardless of ordering or percent-encoding.
2. **Live DOM Verifier (`task2_dom.js`)**: Uses Playwright to load Wikipedia pages and extract heading titles and location details from infobox tables.
3. **Snapshot DOM Verifier (`task3_snapshot.js`)**: Uses Cheerio to parse static HTML strings, extracting custom data-attributes (`data-price`, `data-city`, `data-bedrooms`) and evaluating property listing constraints.

## Setup & Running
1. Run `npm install`
2. Run `npx playwright install` (for Task 2)
3. Execute test functions directly using Node.js.