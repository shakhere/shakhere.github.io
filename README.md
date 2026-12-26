# Shakir Brizuela · Software projects

[Portfolio and live demos](https://shakhere.github.io/)

Computer science student at Florida International University in Miami. I'm interested in software engineering internships for Summer 2027, especially web applications, algorithms and automated testing.

## [DALE](dale/)

A weekend planner for Miami. Given a budget, travel times and must-see events, the planner maximizes the number of stops and breaks ties by price. The event catalog is fictional.

- [Scheduling algorithm](dale/planner.js) · [Regression tests](dale/planner.test.js)
- The reference implementation enumerates 262,144 event subsets to check the optimizer across 9,519 scenarios.

## [Wayfind](wayfind/)

A six-trial experiment comparing subway signs. It balances direction and layout, measures response time and wrong turns, and exports a CSV.

- [Experiment logic](wayfind/study.js) · [Study tests](wayfind/study.test.js)
- 100 simulated sessions check trial balance. They do not establish which design people prefer.

## [Shortlist](shortlist/)

A résumé editor, keyword comparison tool and application tracker. Its ten transparent rules give writing feedback. The score does not estimate interview odds.

- [Scoring logic](shortlist/review.js) · [Boundary tests](shortlist/review.test.js)
- Data persists in local browser storage. No external AI service or API keys are needed.

## Run locally

Use Node.js 22 and Python 3. No packages to install.

```sh
node --test
python -m http.server 8000
```

Open http://localhost:8000. Use the project links on the home page to open each demo. GitHub Actions checks JavaScript syntax and runs the tests on pushes and pull requests.
