import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import styles from "./office.module.css";
import { type DeskTime, timeLabel } from "./timing.ts";

const OfficeTime = createContext(0);

/** One clock for all labels. The sprite and session holds don't re-render on a tick. */
export function DeskClock({ children }: { readonly children: ReactNode }) {
	const [now, setNow] = useState(Date.now);
	useEffect(() => {
		const timer = setInterval(() => setNow(Date.now()), 1000);
		return () => clearInterval(timer);
	}, []);
	return <OfficeTime.Provider value={now}>{children}</OfficeTime.Provider>;
}

const timeNames = { run: "Run started", message: "Last message", activity: "Last activity" } as const;
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

export function DeskTimestamp({ id, time }: { readonly id: string; readonly time: DeskTime }) {
	const now = useContext(OfficeTime);
	const label = `${timeNames[time.kind]}: ${dateFormat.format(time.at)}`;
	return (
		<time className={styles.timestamp} id={id} dateTime={new Date(time.at).toISOString()} title={label}>
			<svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" shapeRendering="crispEdges">
				<path
					fill="currentColor"
					d="M2 0h6v1H2zM1 1h1v1H1zm7 0h1v1H8zM0 2h1v6H0zm9 0h1v6H9zM1 8h1v1H1zm7 0h1v1H8zM2 9h6v1H2zM4 2h1v4H4zm1 3h3v1H5z"
				/>
			</svg>
			<span aria-hidden="true">{timeLabel(time, now)}</span>
			<span className={styles.srOnly}>{label}</span>
		</time>
	);
}
