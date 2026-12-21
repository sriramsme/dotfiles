// Maps Roam's reported run state and requests to office poses, without reading transcripts.
import type { RunState } from "@earendil-works/pi-roam/v1/sessions";

export type Pose = "typing" | "walking" | "working" | "waiting" | "sleeping" | "stopped" | "failed";

export function poseOf(run: RunState | undefined, waiting: boolean): Pose {
	if (waiting) return "waiting";
	switch (run?.kind) {
		case "busy":
			switch (run.work?.step.kind) {
				case "thinking":
					return "typing";
				case "tools":
					return "walking";
				default:
					return "working";
			}
		case "stopped":
			return "stopped";
		case "failed":
			return "failed";
		default:
			return "sleeping";
	}
}

export const poseLabel: Readonly<Record<Pose, string>> = {
	typing: "Generating",
	walking: "Running tools",
	working: "Working",
	waiting: "Waiting for your input",
	sleeping: "Idle",
	stopped: "Stopped",
	failed: "Run failed",
};
