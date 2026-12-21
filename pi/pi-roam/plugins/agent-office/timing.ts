import type { RunState } from "@earendil-works/pi-roam/v1/sessions";

export type DeskTime = { readonly kind: "run" | "message" | "activity"; readonly at: number };

export function timingOf(run: RunState | undefined, recent: DeskTime | undefined): DeskTime | undefined {
	if (run?.kind === "busy" && run.work !== undefined) return { kind: "run", at: run.work.startedAt };
	return recent;
}

export function timeLabel(time: DeskTime, now: number): string {
	const seconds = Math.max(0, Math.floor((now - time.at) / 1000));
	const minutes = Math.floor(seconds / 60);
	const hours = Math.floor(minutes / 60);
	const days = Math.floor(hours / 24);
	if (days >= 7) return `${Math.floor(days / 7)}w`;
	if (days > 0) return `${days}d`;
	if (time.kind === "run") {
		if (hours > 0) return `${hours}h ${minutes % 60}m`;
		if (minutes > 0) return `${minutes}m ${String(seconds % 60).padStart(2, "0")}s`;
		return `${seconds}s`;
	}
	if (hours > 0) return `${hours}h`;
	if (minutes > 0) return `${minutes}m`;
	return "now";
}
