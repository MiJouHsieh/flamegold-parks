"use client";

import { useState } from "react";
import { useLocalStorage } from "@/src/hooks/useLocalStorage";
import type { SavedReport } from "@/src/lib/reportStorage";

import { IoSearch, IoClose } from "react-icons/io5";

import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupButton,
} from "@/components/ui/input-group";

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
	SelectLabel,
} from "@/components/ui/select";

import ParkList from "@/src/app/parks/ParkList";

import type { Park, Equipment } from "@/src/types/park";
import { IoGridSharp } from "react-icons/io5";
import { HiMapPin } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import ParkFilter, { type ParkFilterValue } from "@/src/ParkFilter";
import ParkMap from "@/src/app/parks/ParkMap";
import { equipmentLabels } from "@/src/lib/getAvailableEquipment";

type InputSearchProps = {
	value: string;
	onChange: (value: string) => void;
};

type SelectDistrictProps = {
	value: string;
	onValueChange: (value: string) => void;
};

type EquipmentFilterValue = keyof Equipment | "all";

const districts = [
	{ label: "全部行政區", value: "全部行政區" },
	{ label: "北投區", value: "北投" },
	{ label: "中正區", value: "中正" },
	{ label: "中山區", value: "中山" },
	{ label: "大同區", value: "大同" },
	{ label: "士林區", value: "士林" },
	{ label: "萬華區", value: "萬華" },
	{ label: "大安區", value: "大安" },
	{ label: "信義區", value: "信義" },
	{ label: "松山區", value: "松山" },
	{ label: "文山區", value: "文山" },
	{ label: "內湖區", value: "內湖" },
	{ label: "南港區", value: "南港" },
];

function InputSearch({ value, onChange }: InputSearchProps) {
	return (
		<div className="w-full">
			<label className="text-heading mb-2 font-bold" htmlFor="park-search">
				搜尋公園名稱
			</label>
			<InputGroup className="border-border h-11 w-full rounded-full px-3">
				<InputGroupInput
					data-cy="park-search-input"
					className="placeholder:text-sub"
					id="park-search"
					placeholder="例如：松德公園"
					value={value}
					onChange={(event) => onChange(event.target.value)}
				/>
				<InputGroupAddon>
					<IoSearch className="text-sub" />
				</InputGroupAddon>
				{value !== "" && (
					<InputGroupAddon align="inline-end">
						<InputGroupButton
							type="button"
							size="icon-sm"
							aria-label="清除搜尋關鍵字"
							onClick={() => onChange("")}
							className="cursor-pointer"
						>
							<IoClose />
						</InputGroupButton>
					</InputGroupAddon>
				)}
			</InputGroup>
		</div>
	);
}

function SelectDistrict({ value, onValueChange }: SelectDistrictProps) {
	return (
		<Select
			value={value}
			onValueChange={(nextValue) => onValueChange(nextValue ?? "全部行政區")}
		>
			<label htmlFor="district-select" className="text-heading mb-2 font-bold">
				行政區
			</label>
			<SelectTrigger
				id="district-select"
				className="border-border w-full rounded-full border px-3 data-[size=default]:h-11"
			>
				<SelectValue placeholder="選擇行政區" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>行政區</SelectLabel>
					{districts.map((district) => (
						<SelectItem
							data-cy="district-option"
							key={district.value}
							value={district.value}
						>
							{district.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}

export default function ParkExplorer({ parks }: { parks: Park[] }) {
	// 計算 filteredParks
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedDistrict, setSelectedDistrict] = useState("全部行政區");
	const [selectedEquipment, setSelectedEquipment] =
		useState<EquipmentFilterValue>("all");

	//分頁狀態
	const [currentPage, setCurrentPage] = useState(1);

	const [likedIds, saveLikedIds] = useLocalStorage<Park["id"]>("parks:liked");
	const [visitedIds] = useLocalStorage<Park["id"]>("parks:visited");
	const [allReports] = useLocalStorage<SavedReport>("parks:reports");
	const reportedIds = [...new Set(allReports.map((report) => report.parkId))];

	const [view, setView] = useState<"map" | "list">("list");
	const [activeFilter, setActiveFilter] = useState<ParkFilterValue>("全部");

	const filteredParks = parks.filter((park) => {
		const matchesName = park.name.includes(searchQuery.trim());
		const matchesDistrict =
			selectedDistrict === "全部行政區" || park.district === selectedDistrict;
		const matchesEquipment =
			selectedEquipment === "all" || park.equipment[selectedEquipment] > 0;

		return matchesName && matchesDistrict && matchesEquipment;
	});
	const selectedEquipmentLabel =
		selectedEquipment === "all"
			? "全部遊具"
			: equipmentLabels[selectedEquipment];

	//篩選邏輯
	const parksByFilter: Record<ParkFilterValue, Park[]> = {
		全部: filteredParks,
		未去過: filteredParks.filter((park) => !visitedIds.includes(park.id)),
		已去過: filteredParks.filter((park) => visitedIds.includes(park.id)),
		喜歡: filteredParks.filter((park) => likedIds.includes(park.id)),
		已回報: filteredParks.filter((park) => reportedIds.includes(park.id)),
	};

	const visibleParks = parksByFilter[activeFilter];

	function handleFilterChange(value: ParkFilterValue) {
		setActiveFilter(value);
		setCurrentPage(1);
	}

	function handleEquipmentChange(value: EquipmentFilterValue) {
		setSelectedEquipment(value);
		setCurrentPage(1);
	}

	function handleResetFilters() {
		setSearchQuery("");
		setSelectedDistrict("全部行政區");
		setActiveFilter("全部");
		setSelectedEquipment("all");
		setCurrentPage(1);
	}

	// 點愛心時，把同一份結果存入 localStorage 並更新畫面
	function handleToggleLike(id: Park["id"]) {
		const next = likedIds.includes(id)
			? likedIds.filter((likedId) => likedId !== id)
			: [...likedIds, id];

		saveLikedIds(next);
	}

	return (
		<>
			<div className="border-border bg-card flex w-full flex-col gap-4 rounded-xl border p-4">
				<div className="flex flex-col justify-between gap-2 md:flex-row">
					<div className="w-full md:flex-1">
						<InputSearch
							value={searchQuery}
							onChange={(value) => {
								setSearchQuery(value);
								setCurrentPage(1);
							}}
						/>
					</div>
					<div className="w-full md:flex-1">
						<SelectDistrict
							value={selectedDistrict}
							onValueChange={(value) => {
								setSelectedDistrict(value);
								setCurrentPage(1);
							}}
						/>
					</div>
				</div>
				<div className="flex flex-wrap justify-center gap-2">
					<Button
						type="button"
						data-cy="equipment-filter-all"
						variant={selectedEquipment === "all" ? "default" : "outline"}
						aria-pressed={selectedEquipment === "all"}
						onClick={() => handleEquipmentChange("all")}
					>
						全部遊具
					</Button>
					{Object.entries(equipmentLabels).map(([key, label]) => (
						<Button
							key={key}
							data-cy={`equipment-filter-${key}`}
							type="button"
							variant={selectedEquipment === key ? "default" : "outline"}
							aria-pressed={selectedEquipment === key}
							onClick={() => handleEquipmentChange(key as keyof Equipment)}
						>
							{label}
						</Button>
					))}
				</div>
			</div>

			<ParkFilter
				activeFilter={activeFilter}
				parksByFilter={parksByFilter}
				onFilterChange={handleFilterChange}
			/>
			<div role="group" aria-label="公園顯示方式" className="flex gap-5">
				<Button
					type="button"
					className="hover:border-primary-hover cursor-pointer p-6"
					variant={view === "list" ? "default" : "outline"}
					aria-pressed={view === "list"}
					onClick={() => setView("list")}
				>
					<IoGridSharp aria-hidden="true" />
					列表
				</Button>

				<Button
					type="button"
					className="hover:border-primary-hover cursor-pointer p-6"
					variant={view === "map" ? "default" : "outline"}
					aria-pressed={view === "map"}
					onClick={() => setView("map")}
				>
					<HiMapPin aria-hidden="true" />
					地圖
				</Button>
			</div>
			<p>目前選擇：{selectedEquipmentLabel}</p>
			<p
				data-cy="park-count"
				className="text-secondary-foreground text-base font-bold"
			>
				共找到 {visibleParks.length} 座公園
			</p>

			{view === "map" ? (
				<ParkMap parks={visibleParks} zoom={12} />
			) : (
				<ParkList
					parks={visibleParks}
					currentPage={currentPage}
					onPageChange={setCurrentPage}
					onResetFilters={handleResetFilters}
					likedIds={likedIds}
					onToggleLike={handleToggleLike}
					reportedIds={reportedIds}
					visitedIds={visitedIds}
				/>
			)}
		</>
	);
}
