// Run with Node 24+ from the project root using node --test.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const bank = html.match(/<script id="question-bank">([\s\S]*?)<\/script>/)[1];
const levels = structuredClone(runInNewContext(bank + "\n[...classicLevels, ...advancedLevels]"));

function createTables(db, tables) {
    for (const [name, [columns, ...rows]] of Object.entries(tables)) {
        const fields = columns.map(column => '"' + column + '"');
        db.exec(`CREATE TABLE "${name}" (${fields.join(", ")})`);
        const placeholders = columns.map(() => "?").join(", ");
        const insert = db.prepare(`INSERT INTO "${name}" VALUES (${placeholders})`);
        for (const row of rows) insert.run(...row);
    }
}

function execute(db, sql) {
    const statement = db.prepare(sql);
    statement.setReturnArrays(true);
    return [statement.columns().map(column => column.name), ...statement.all()];
}

// SQL only guarantees row order with ORDER BY. Keep duplicate rows in either case.
function comparable(rows, ordered) {
    const keys = rows.map(row => JSON.stringify(row));
    return ordered ? keys : keys.sort();
}

for (const level of levels) {
    for (const quest of level.quests) {
        test(`${level.bossName} — ${quest.dialogue}`, () => {
            const db = new DatabaseSync(":memory:");
            try {
                createTables(db, quest.tables);
                const [columns, ...rows] = quest.result;
                const ordered = /\bORDER BY\b/i.test(quest.query);
                const expected = comparable(rows, ordered);
                assert.equal(new Set(quest.choices.map(c => c.text)).size, quest.choices.length);
                for (const choice of quest.choices) {
                    const sql = quest.query.replace("_____", choice.text);
                    if (choice.correct) {
                        const [header, ...actual] = execute(db, sql);
                        assert.deepEqual(header, columns, sql);
                        assert.deepEqual(comparable(actual, ordered), expected, sql);
                    } else {
                        // Some distractors are invalid SQL. Valid ones must give different rows.
                        let alternative;
                        try {
                            alternative = execute(db, sql);
                        } catch (error) {
                            if (error.code !== "ERR_SQLITE_ERROR") throw error;
                            continue;
                        }
                        assert.notDeepEqual(comparable(alternative.slice(1), ordered), expected, sql);
                    }
                }
            } finally {
                db.close();
            }
        });
    }
}
