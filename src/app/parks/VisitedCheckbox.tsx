"use client";

import { useLocalStorage } from "@/src/hooks/useLocalStorage";
import type { Park } from "@/src/types/park";

type VisitedCheckboxProps = {
	parkId: Park["id"];
};

export default function VisitedCheckbox({ parkId }: VisitedCheckboxProps) {
	const [visitedIds, saveVisitedIds] =
		useLocalStorage<Park["id"]>("parks:visited");

	const isVisited = visitedIds.includes(parkId);

	function handleVisitedChange(checked: boolean) {
		const next = checked
			? [...new Set([...visitedIds, parkId])]
			: visitedIds.filter((id) => id !== parkId);

		saveVisitedIds(next);
	}

	return (
		<div className="mb-5 flex items-center gap-3">
			<input
				type="checkbox"
				id="visit"
				className="accent-flamegold h-6 w-6 cursor-pointer rounded-full"
				checked={isVisited}
				onChange={(event) => handleVisitedChange(event.currentTarget.checked)}
			/>
			<label htmlFor="visit" className="cursor-pointer">
				已去過此公園
			</label>
		</div>
	);
}
