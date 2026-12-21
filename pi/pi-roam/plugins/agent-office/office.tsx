import { PI_WORKSPACE, type RolePlaceRow, RolePlaces, sessionOf } from "@earendil-works/pi-roam/v1";
import { CodingApp } from "@earendil-works/pi-roam/v1/coding";
import { SessionWorkspace } from "@earendil-works/pi-roam/v1/sessions";
import { PageConnection, useHeld, useLinks, useRegistry } from "@earendil-works/pi-roam/v1/web";
import { useMainConversation, useSessionAgent } from "@earendil-works/pi-roam/v1/web/sessions";
import { useState } from "react";
import { poseOf } from "./activity.ts";
import { Desk } from "./desk.tsx";
import { DeskClock } from "./desk-clock.tsx";
import styles from "./office.module.css";
import { timingOf } from "./timing.ts";
import { useWaiting } from "./waiting.ts";

const SESSION_PLACES = {
	under: PI_WORKSPACE,
	kind: SessionWorkspace.name,
	containers: false,
	makes: "",
	activity: true,
};
const DESKS_PER_PAGE = 12;

export function Office() {
	const connection = useRegistry(PageConnection);
	const connected = connection === undefined || connection === "connected";
	const sessions = useHeld(RolePlaces, SESSION_PLACES, ["list"]);
	const waiting = useWaiting(connected);
	const [idleLimit, setIdleLimit] = useState(DESKS_PER_PAGE);
	const rows = sessions.kind === "ready" ? sessions.held.data.list.rows : [];
	const onDuty = rows.filter(
		(row) => row.activity?.attention === "working" || waiting.conversations.has(sessionOf(row.workspace)),
	);
	const onDutyIds = new Set(onDuty.map((row) => row.workspace));
	const offDuty = rows.filter((row) => !onDutyIds.has(row.workspace));
	offDuty.sort((a, b) => (b.activity?.touchedAt ?? 0) - (a.activity?.touchedAt ?? 0));
	const desks = [...onDuty, ...offDuty.slice(0, idleLimit)];
	// Changes in activity change who is visible, but don't move people who already have a desk.
	desks.sort(
		(a, b) => (a.activity?.madeAt ?? 0) - (b.activity?.madeAt ?? 0) || a.workspace.localeCompare(b.workspace),
	);
	const more = offDuty.length - idleLimit;

	return (
		<div className={styles.office}>
			<div className={styles.floorplan}>
				<header className={styles.header}>
					<div>
						<div className={styles.eyebrow}>PI ROAM / OPERATIONS</div>
						<h1>Agent Office</h1>
					</div>
					<output className={styles.signal} data-connected={connected}>
						<span aria-hidden="true" /> {connected ? "Live" : "Reconnecting"}
					</output>
				</header>
				<section className={styles.room} aria-label="Office floor">
					<div className={styles.wall} aria-hidden="true">
						<div className={styles.window}>
							<i />
							<i />
							<i />
							<i />
						</div>
						<div className={styles.plaque}>THE OFFICE</div>
						<div className={styles.window}>
							<i />
							<i />
							<i />
							<i />
						</div>
					</div>
					<div className={styles.floor}>
						{!connected ? (
							<p className={styles.empty}>Reconnecting to Roam…</p>
						) : sessions.kind === "loading" ? (
							<output className={styles.empty}>Opening the office…</output>
						) : sessions.kind !== "ready" ? (
							<output className={styles.empty}>Sessions are unavailable.</output>
						) : desks.length === 0 ? (
							<p className={styles.empty}>No sessions yet. Start one in Coding to see its agent here.</p>
						) : (
							<DeskClock>
								{desks.map((row) => (
									<SessionDesks
										key={row.workspace}
										row={row}
										waiting={waiting.conversations.get(sessionOf(row.workspace))}
									/>
								))}
							</DeskClock>
						)}
					</div>
					{connected && more > 0 && (
						<div className={styles.more}>
							<button type="button" onClick={() => setIdleLimit((limit) => limit + DESKS_PER_PAGE)}>
								Show more idle desks ({more})
							</button>
						</div>
					)}
				</section>
				<footer className={styles.footer}>
					<ul className={styles.legend} aria-label="Agent activity key">
						<li data-pose="typing">Generating</li>
						<li data-pose="walking">Running tools</li>
						<li data-pose="waiting">Waiting for you</li>
						<li data-pose="sleeping">Idle</li>
					</ul>
					{waiting.failed && <output>Inbox unavailable. Waiting badges may be missing.</output>}
				</footer>
			</div>
		</div>
	);
}

function SessionDesks({
	row,
	waiting,
}: {
	readonly row: RolePlaceRow;
	readonly waiting?: ReadonlySet<string> | undefined;
}) {
	const session = sessionOf(row.workspace);
	const agent = useSessionAgent(session, ["conversations", "subagents"]);
	const main = useMainConversation(session);
	const links = useLinks();
	if (agent.kind !== "ready" || main.kind !== "ready") return null;
	const { conversations, subagents } = agent.held.data;
	const target = { kind: "workspace", workspace: session } as const;
	const destination = { kind: "app", app: CodingApp } as const;
	const href = links.href(target, destination);
	const name = row.name || "Untitled session";
	const mainInfo = conversations.rows.find((item) => item.conversation === main.main);
	const lastMessage =
		row.activity && row.activity.touchedAt !== row.activity.madeAt ? row.activity.touchedAt : undefined;
	const project = row.path.length > 2 ? row.path.at(-2)?.name : undefined;
	return (
		<>
			<Desk
				id={session}
				name={name}
				context={project ?? "Main agent"}
				href={href}
				pose={poseOf(mainInfo?.run, waiting?.has(main.main) === true)}
				timing={timingOf(
					mainInfo?.run,
					lastMessage === undefined ? undefined : { kind: "message", at: lastMessage },
				)}
			/>
			{subagents.rows.map((sub) => (
				<Desk
					key={sub.conversation}
					id={`${session}/${sub.conversation}`}
					name={sub.name}
					context={name}
					href={href}
					pose={poseOf(sub.run, waiting?.has(sub.conversation) === true)}
					timing={timingOf(
						sub.run,
						sub.lastActivityAt > 0 ? { kind: "activity", at: sub.lastActivityAt } : undefined,
					)}
				/>
			))}
		</>
	);
}
