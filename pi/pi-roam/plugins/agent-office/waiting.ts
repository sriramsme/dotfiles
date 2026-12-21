// Follow the signed-in person's actionable Inbox. Keep only session/conversation IDs, never request contents.
import { type RequestId, RequestInbox, type SessionId } from "@earendil-works/pi-roam/v1";
import { useAction, useHeld } from "@earendil-works/pi-roam/v1/web";
import { useEffect, useState } from "react";

const NO_REQUESTS: ReadonlyMap<SessionId, ReadonlySet<string>> = new Map();

export function useWaiting(connected: boolean) {
	const inbox = useHeld(RequestInbox, connected ? {} : undefined, ["revision"]);
	const held = inbox.kind === "ready" ? inbox.held : undefined;
	const revision = held?.data.revision;
	const { overlap } = useAction(held);
	const [latest, setLatest] = useState<{
		revision: string;
		conversations: typeof NO_REQUESTS;
		failed: boolean;
	}>();

	useEffect(() => {
		if (held === undefined || revision === undefined) return;
		let current = true;
		queueMicrotask(() => {
			if (!current) return;
			void overlap(async (ctx) => {
				const conversations = new Map<SessionId, Set<string>>();
				let after: RequestId | undefined;
				do {
					const page = await held.plain.actionablePage({ after, limit: 50 }, ctx);
					for (const { conversation } of page.rows) {
						if (conversation === undefined) continue;
						let keys = conversations.get(conversation.session);
						if (keys === undefined) {
							keys = new Set();
							conversations.set(conversation.session, keys);
						}
						keys.add(conversation.key);
					}
					after = page.next;
				} while (after !== undefined && current);
				return conversations;
			}).then((reply) => {
				if (!current) return;
				setLatest({
					revision,
					conversations: reply.kind === "done" ? reply.value : NO_REQUESTS,
					failed: reply.kind !== "done",
				});
			});
		});
		return () => {
			current = false;
		};
	}, [held, revision, overlap]);

	const snapshot = revision !== undefined && latest?.revision === revision ? latest : undefined;
	return {
		conversations: snapshot?.conversations ?? NO_REQUESTS,
		failed: inbox.kind === "failed" || inbox.kind === "unavailable" || snapshot?.failed === true,
	};
}
