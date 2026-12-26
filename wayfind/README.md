# Wayfind

An AI-assisted extension of a human-computer interaction analysis of wayfinding in New York. The station and destinations are simulated. This is a prototype for comparing two sign designs.

Open index.html in a browser. No dependencies or build required. Use left, up or right arrows or click the direction. Results stay in memory until reset. Download the CSV before closing the tab.

## Design

Each run alternates the two layouts with a random starting layout. Each layout includes one correct response in each direction. Labels and destinations vary across runs. The grouped design changes spatial order, emphasis and arrow placement together. Six decisions are a demonstration, not evidence of an effect or its cause. Practice, tab switching and device differences can affect timing.

## Files

- study.js generates trials, computes scoring and exports milliseconds to CSV.
- app.js handles the timer, feedback and keyboard interaction.
- index.html contains layout and styling. station.svg is an original illustration.
- Run node --test using Node 22 to check balance, scoring and CSV structure.

For a follow-up study, vary just one visual feature, rotate matched tasks between layouts and recruit consenting volunteers. Avoid recording identifying information.
