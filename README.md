# SQL Hero

**[Play SQL Hero in your browser](https://sql-hero.com)**

SQL Hero is a pixel-art game where you fight monsters by completing SQL queries. Start with the Syntax Slime, take on the NULL Dragon, or jump straight to the Schema Star if you’re feeling brave.

[![SQL Wizard faces the NULL Dragon in a challenge to find missing email addresses with SQL](docs/gameplay.jpg)](https://sql-hero.com/)

## How to play

Pick a boss. Each turn gives you a goal and a query with a piece missing. Choose the SQL that fills the gap.

- Get it right and the boss loses health.
- Get it wrong and you lose health. If you survive, you get another shot at the same query.
- After every answer, a short explanation tells you why it works or where you went wrong.

Choose **Classic** for 21 questions or **Advanced** for 15 more. Each set has five bosses, and you can start anywhere. In either set, a single mistake against the Schema Star ends the run.

Use the music note at the bottom of the screen to play or pause *Night Watch*, the game’s original soundtrack. The speaker turns battle sounds on or off. Both start off.

## Try a turn

The `heroes` table has three columns, `id`, `hero_name`, and `active`. Active heroes have an `active` value of `1`. Which keyword filters the results to active heroes?

```sql
SELECT hero_name
FROM heroes
_____ active = 1;
```

<details>
<summary>Choose WHERE, HAVING, or FILTER, then reveal the answer</summary>

**WHERE** filters individual rows. Here it keeps only active heroes. `HAVING` filters groups, and `FILTER` limits which rows contribute to an aggregate such as `COUNT`.

</details>

## Choose your opponent

| Level | Boss | Classic | Advanced |
| --- | --- | --- | --- |
| SQL Hero | Syntax Slime | Selecting columns and filtering rows | Combining filters, lists and patterns |
| SQL Pro | COUNT Cobra | Counting, grouping and sorting | Counting unique values and filtering averages |
| SQL Wizard | NULL Dragon | Joins, missing values and duplicates | Counting matches, outer joins and NULLIF |
| SQL Master | Index Demon | Combining queries, conditional logic and common table expressions | Conditional sums, nested aggregation and NULL in NOT IN |
| SQL Legend | Schema Star | Subqueries, ranges and pattern matching | Ranking ties, partitioning and rolling totals |

## Behind the game

SQL Hero turns a familiar programming task into a puzzle. You read a query, work out what it should return, and find the missing piece. Each turn focuses on one SQL decision, and the boss’s health bar shows how far you’ve come.

The game is built with HTML, CSS, and vanilla JavaScript. [The game code](index.html) includes the questions, answer explanations, and battle logic. Everything runs in the browser using a built-in answer key. Cloudflare serves the game at [sql-hero.com](https://sql-hero.com).

You’ll also find the [pixel-art portraits](portraits/) and [favicon designs](favicons/) in this repository. The arcade lettering uses [Jersey 10](fonts/Jersey10-Regular.woff2) by The Soft Type Project Authors under the [SIL Open Font License](fonts/OFL.txt).

## Checking the questions

Open `index.html` directly to play. To check the answer key with Node.js 24 or newer, run `node --test` from the repository root. No package install is needed.

The tests run each completed query against its sample tables in an in-memory SQLite database. They check column names, rows, duplicates and any requested ordering. They also flag incorrect options that return the same rows on the sample data. This checks the examples in SQLite only. The game itself runs without a database.
