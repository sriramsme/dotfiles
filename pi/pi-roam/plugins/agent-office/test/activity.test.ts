import assert from "node:assert/strict";
import { test } from "node:test";
import type { EpochMs } from "@earendil-works/pi-roam/v1";
import type { RunState } from "@earendil-works/pi-roam/v1/sessions";
import { poseOf } from "../activity.ts";

test("only generation types and only live tools walk", () => {
	const run = (step: NonNullable<Extract<RunState, { kind: "busy" }>["work"]>["step"]): RunState => ({
		kind: "busy",
		work: { startedAt: 1 as EpochMs, rounds: 0, step },
	});
	assert.equal(poseOf(run({ kind: "thinking" }), false), "typing");
	assert.equal(poseOf(run({ kind: "tools", names: ["read"] }), false), "walking");
	assert.equal(poseOf(run({ kind: "compacting" }), false), "working");
	assert.equal(poseOf({ kind: "busy" }, false), "working");
	assert.equal(poseOf({ kind: "idle" }, false), "sleeping");
	assert.equal(poseOf({ kind: "stopped" }, false), "stopped");
	assert.equal(poseOf({ kind: "failed", reason: "example" }, false), "failed");
	assert.equal(poseOf(run({ kind: "tools", names: ["ask"] }), true), "waiting");
	assert.equal(poseOf({ kind: "idle" }, true), "waiting");
});
