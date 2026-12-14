"use client";

import type { Park } from "@/src/types/park";

const filters = [
	{
		label: "全部",
		image: "/icons/park-all.webp",
		ring: "aria-pressed:ring-tangerine",
	},
	{
		label: "未去過",
		image: "/icons/park-unvisited.webp",
		ring: "aria-pressed:ring-leaf",
	},
	{
		label: "已去過",
		image: "/icons/park-visited.webp",
		ring: "aria-pressed:ring-flamegold",
	},
	{
		label: "喜歡",
		image: "/icons/park-favorite.webp",
		ring: "aria-pressed:ring-lantern",
	},
	{
		label: "已回報",
		image: "/icons/park-reported.webp",
		ring: "aria-pressed:ring-capsule",
	},
] as const;

export type ParkFilterValue = (typeof filters)[number]["label"];

type ParkFilterProps = {
	activeFilter: ParkFilterValue;
	parksByFilter: Record<ParkFilterValue, Park[]>;
	onFilterChange: (value: ParkFilterValue) => void;
};

export default function ParkFilter({
	activeFilter,
	parksByFilter,
	onFilterChange,
}: ParkFilterProps) {

	return (
		<div className="flex w-full flex-col gap-4">
			<div
				role="group"
				aria-label="篩選地圖上的公園"
				className="flex flex-nowrap justify-center gap-3 sm:gap-8"
			>
				{filters.map(({ label, image, ring }) => (
					<div
						className="text-secondary-foreground flex flex-col items-center"
						key={label}
					>
						<button
							type="button"
							aria-label={`篩選：${label}`}
							aria-pressed={activeFilter === label}
							onClick={() => onFilterChange(label)}
							style={{ backgroundImage: `url("${image}")` }}
							className={`${ring} size-12 rounded-full bg-contain bg-center bg-no-repeat hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 aria-pressed:ring-2 sm:size-20`}
						/>
						<span>{label}</span>
						<span>{parksByFilter[label].length}</span>
					</div>
				))}
			</div>
		</div>
	);
}
