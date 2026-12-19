# SQL Hero

[Play SQL Hero](https://sql-hero.com) · [Browse the source](./index.html)

Can you beat the NULL Dragon? SQL Hero is a browser game with 21 SQL questions across five boss battles. Each question gives you a table schema, a goal, and a query with a blank. Choose the missing SQL and get an explanation after each answer.

## Try a question

Given a table `heroes(id, hero_name, active)`, return only the names of active heroes.

```sql
SELECT hero_name
FROM heroes
_____ active = 1;
```

<details>
<summary>Which fits here, WHERE, HAVING, or FILTER?</summary>

`WHERE` filters individual rows. Here it keeps only heroes whose `active` value is 1.

</details>

## Choose a challenge

| Level | Boss | Skills |
| --- | --- | --- |
| SQL Hero | Syntax Slime | Selecting columns and filtering rows |
| SQL Pro | COUNT Cobra | Grouping and sorting results |
| SQL Wizard | NULL Dragon | Joins and missing values |
| SQL Master | Index Demon | Combining queries, conditional logic, and common table expressions |
| SQL Legend | Schema Star | Reasoning through subqueries |

The final level ends after one mistake. Answer positions shuffle on each attempt.

## Run locally

Open `index.html` in a browser on desktop or mobile. The game uses HTML, CSS, and vanilla JavaScript. It checks answers against an embedded question bank, so it runs without a database or package installation.

## How it works

The `levels` array defines the questions, explanations, and difficulty for each battle. At startup, `validateQuestionBank()` checks that every question has the required context and exactly one correct choice. To add a question, add an entry to the relevant level’s `quests` array, reload the page, and test both a correct and an incorrect answer.

## Typography

The Arcade theme uses [Jersey 10](fonts/Jersey10-Regular.woff2) by The Soft Type Project Authors under the [SIL Open Font License 1.1](fonts/OFL.txt). The font and license are embedded in `index.html` for offline use.

## Favicon

The [favicon gallery](favicons/README.md) includes all three designs, their source images and instructions for switching the browser icon.

## Deployment

Cloudflare Workers serves the static game at [sql-hero.com](https://sql-hero.com). The build command `mkdir -p dist && cp index.html dist/` copies just the game into the directory specified in `wrangler.jsonc`. The deployment command is `npx wrangler deploy`.
