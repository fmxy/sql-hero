import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const music = html.match(/<script id="night-watch">([\s\S]*?)<\/script>/)[1];
const { musicDuration, renderNightWatch } = runInNewContext(
    music + "\n({ musicDuration, renderNightWatch })",
    { performance, setTimeout, Math }
);

test("Night Watch loops for 80 seconds without clipping or a jump at the seam", async () => {
    assert.equal(musicDuration, 80);
    const sampleRate = 24000;
    const length = musicDuration * sampleRate;
    const channels = [new Float32Array(length), new Float32Array(length)];
    await renderNightWatch({ sampleRate, length, getChannelData: i => channels[i] });

    for (const samples of channels) {
        let peak = 0;
        for (const sample of samples) peak = Math.max(peak, Math.abs(sample));
        assert.ok(peak > 0.1 && peak < 1, `Unexpected peak of ${peak}`);
        assert.ok(Math.abs(samples[0] - samples.at(-1)) < 0.005);
    }
});
