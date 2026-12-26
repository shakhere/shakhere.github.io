# DALE • Miami weekend planner

![Illustrated Miami skyline and lifeguard tower](coast.svg)

What can you do in Miami with your friends for $30 each? Choose a neighborhood or a day, save a few favorites and ask DALE to fill the remaining time. Every listing is fictional. This is a browser-only portfolio prototype developed with AI assistance.

## Run it

Open index.html directly, or run `python -m http.server 8000` and visit http://localhost:8000. No installation, tracking, API keys or account required. Only the venue links lead to a third party (Google Maps).

1. Select **Free** or **After 6 PM**, or search for a venue. Use the heart to bookmark an event. The Saved view can also be used as the candidate list.
2. Press **+** to lock in a stop. **Build my weekend** keeps your selections even when you change filters. Review the proposal before accepting it.
3. In **My plan**, remove a stop or copy the itinerary to a group chat. Favorites and plans use local browser storage. The plan rolls over on Monday in Miami. The catalog repeats every weekend, including elapsed times.

## How it works

- events.js is a trusted, hand-edited fixture. Days 0–2 correspond to Friday–Sunday. Times are minutes since midnight in Miami. Use unique titles because IDs derive from them. Never insert untrusted API data into the current templates.
- app.js handles filtering, accessible dialog controls, storage and clipboard fallback. style.css contains desktop and phone layouts.
- planner.js is independent of the DOM. Test with Node 22 or newer using `node --test`. GitHub Actions runs syntax and planner checks on pushes and pull requests.

### Scheduling choices

A greedy choice can fail. A free two-hour gallery visit can block two shorter nearby stops. DALE maximizes stop count and then minimizes total admission. It assumes a 15-minute gap within a neighborhood and 45 minutes between areas. Traffic, food, parking, time already elapsed and real availability are outside this model.

Subtract pinned costs and remove conflicting candidates. Sort remaining events chronologically. For each event and integer budget up to $500, store the best itinerary ending there. Extend each compatible earlier endpoint at the remaining budget. Keeping the endpoint matters because the transfer time depends on both locations. The previous endpoint suffices because all stops have positive durations and the travel buffers satisfy the triangle inequality.

For n candidates and B budget dollars, there are O(nB) states and O(n²B) predecessor checks. This small-catalog version stores paths and sums prices directly, taking up to O(n³B) time and O(n²B) space. For larger sets cache the scores and reconstruct the path via parent pointers.

### Correctness

The test enumerates 262,144 subsets of the 18-event fixture once. It compares the best count and lowest price at each budget from $0 to $500 against the dynamic program. Separate boundary tests cover transfer times and pins. The exhaustive comparison uses the same compatibility rule and tests the optimizer, not the realism of the travel estimates.

## Continue the project

Start with a failing test for adjustable travel buffers. Next add an optional maximum number of stops per day. Before using live listings, validate input, render text safely, handle cancellations and time zones, and link each event to its verified organizer. Keep credentials out of client files.

