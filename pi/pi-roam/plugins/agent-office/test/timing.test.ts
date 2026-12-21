import assert from "node:assert/strict";
import { test } from "node:test";
import type { EpochMs } from "@earendil-works/pi-roam/v1";
import { timeLabel, timingOf } from "../timing.ts";

test("live desks time the current run; other desks age their last message", () => {
	const message = { kind: "message", at: 1000 } as const;
	const active = timingOf(
		{ kind: "busy", work: { startedAt: 2000 as EpochMs, rounds: 0, step: { kind: "tools", names: ["read"] } } },
		message,
	);
	assert.deepEqual(active, { kind: "run", at: 2000 });
	assert.equal(timeLabel(active!, 65_000), "1m 03s");
	assert.equal(timeLabel(active!, 1000), "0s");
	assert.equal(timingOf({ kind: "idle" }, message), message);
	assert.equal(timingOf({ kind: "idle" }, undefined), undefined);
	assert.equal(timeLabel(message, 1000 + 86_400_000), "1d");
	assert.equal(timeLabel(message, 1000 + 14 * 86_400_000), "2w");
});
