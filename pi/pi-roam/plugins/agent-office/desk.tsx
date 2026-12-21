import { useId } from "react";
import { type Pose, poseLabel } from "./activity.ts";
import { DeskTimestamp } from "./desk-clock.tsx";
import styles from "./office.module.css";
import type { DeskTime } from "./timing.ts";

const paint = ["#79c8a1", "#ed9b83", "#a8a2ee", "#f7ca79", "#7ecde1", "#eaa3cd"] as const;
const skin = ["#f4bd92", "#bd805f", "#e1a778", "#996448"] as const;
const hair = ["#392c3e", "#503846", "#814a41", "#242e40"] as const;

function shade(id: string) {
	let index = 0;
	for (const character of id) index = (Math.imul(index, 31) + character.charCodeAt(0)) >>> 0;
	return index;
}

export function Desk({
	id,
	name,
	context,
	href,
	pose,
	timing,
}: {
	readonly id: string;
	readonly name: string;
	readonly context: string;
	readonly href: string;
	readonly pose: Pose;
	readonly timing: DeskTime | undefined;
}) {
	const timeId = useId();
	const color = shade(id);
	const shirt = paint[color % paint.length];
	const face = skin[(color >>> 3) % skin.length];
	const fringe = hair[(color >>> 5) % hair.length];
	return (
		<a
			className={styles.desk}
			href={href}
			data-pose={pose}
			aria-describedby={timing === undefined ? undefined : timeId}
			aria-label={`${name}, ${context}: ${poseLabel[pose]}. Open session.`}
		>
			<div className={styles.scene}>
				<svg
					className={styles.pixel}
					aria-hidden="true"
					viewBox="0 0 128 88"
					width="256"
					height="176"
					shapeRendering="crispEdges"
				>
					{/* Rug, plant, and workbench */}
					<path fill="#232c35" d="M16 44h96v35H16z" />
					<path fill="#414252" d="M18 42h92v35H18z" />
					<path fill="#555268" d="M22 46h84v27H22z" />
					<path fill="#676079" d="M24 48h80v2H24zm0 21h80v2H24z" />
					<path fill="#213335" d="M95 35h18v6H95z" />
					<path fill="#ce8360" d="M97 28h13v9H97z" />
					<path fill="#edab7b" d="M96 27h15v3H96z" />
					<path fill="#43836e" d="M102 15h3v12h-3zm-7 3h6v4h-6zm11-5h5v6h-5z" />
					<path fill="#80b99b" d="M94 15h6v4h-6zm11-5h5v5h-5z" />
					<path fill="#27292e" d="M22 41h69v9H22zm7 9h5v10h-5zm51 0h5v10h-5z" />
					<path fill="#79544e" d="M24 39h65v9H24zm5 9h5v9h-5zm51 0h5v9h-5z" />
					<path fill="#ad7b61" d="M22 36h69v7H22z" />
					<path fill="#d49c73" d="M22 36h69v2H22z" />
					<path fill="#242831" d="M38 19h30v14H38zm11 14h8v5h-8z" />
					<path fill="#67757b" d="M36 16h30v16H36z" />
					<path fill="#152b33" d="M38 18h26v12H38z" />
					<path className={styles.screen} fill="#8fd8ad" d="M41 21h10v2H41zm4 4h14v2H45z" />
					<path fill="#343a46" d="M42 39h19v4H42z" />
					<path fill="#acbbc1" d="M43 39h17v2H43z" />
					<path fill="#e7bc91" d="M76 30h6v6h-6zm6 1h2v3h-2z" />
					<path fill="#583e42" d="M77 30h4v1h-4z" />
					{/* Each sprite has its own palette and animates independently. */}
					<g className={styles.sprite}>
						<path fill="#292b38" opacity=".54" d="M43 69h24v4H43z" />
						<g className={styles.body}>
							<path fill="#262c3b" d="M47 62h16v6H47z" />
							<path className={styles.leftFoot} fill="#20252e" d="M46 66h8v5h-8z" />
							<path className={styles.rightFoot} fill="#20252e" d="M56 66h8v5h-8z" />
							<path fill={shirt} d="M48 52h14v3h3v8H45v-8h3z" />
							<path fill="#fff" opacity=".25" d="M50 54h10v2H50z" />
							<path className={styles.leftHand} fill={face} d="M44 58h4v5h-4z" />
							<path className={styles.rightHand} fill={face} d="M62 58h4v5h-4z" />
							<path fill={face} d="M48 40h14v12H48zm-2 4h2v5h-2zm16 0h2v5h-2z" />
							<path fill={fringe} d="M49 36h12v2h3v7h-4v-4h-8v2h-6v-5h3z" />
							<path className={styles.eyes} fill="#272735" d="M50 45h2v2h-2zm8 0h2v2h-2z" />
							<path className={styles.closedEyes} fill="#593f47" d="M49 46h3v1h-3zm8 0h3v1h-3z" />
							<path fill="#884b4d" d="M54 49h3v1h-3z" />
						</g>
					</g>
					{pose === "waiting" && (
						<g className={styles.bubble}>
							<path fill="#373148" d="M59 15h23v15H69l-8 6v-6h-2z" />
							<path fill="#ffe2a4" d="M61 17h19v11H68l-5 4v-4h-2z" />
							<path fill="#654a42" d="M64 22h2v2h-2zm5 0h2v2h-2zm5 0h2v2h-2z" />
						</g>
					)}
					{pose === "sleeping" && (
						<path
							className={styles.sleep}
							fill="#c8b9eb"
							d="M64 32h6v2h-2v2h-2v2h4v2h-7v-2h1v-2h2v-2h-2zm9-9h7v2h-2v2h-2v2h4v2h-8v-2h2v-2h2v-2h-3z"
						/>
					)}
				</svg>
			</div>
			<div className={styles.deskLabel}>
				<div className={styles.name} title={name}>
					{name}
				</div>
				<div className={styles.context} title={context}>
					{context}
				</div>
				<div className={styles.detail}>
					<div className={styles.status}>{poseLabel[pose]}</div>
					{timing !== undefined && <DeskTimestamp id={timeId} time={timing} />}
				</div>
			</div>
		</a>
	);
}
