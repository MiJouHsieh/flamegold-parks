"use client";

import { useState } from "react";
import Link from "next/link";

import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";
import type { Park } from "@/src/types/park";
import { IoSearch, IoClose, IoArrowForward } from "react-icons/io5";

import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
	InputGroupButton,
} from "@/components/ui/input-group";

import { Button } from "@/components/ui/button";

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
	SelectLabel,
} from "@/components/ui/select";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

type ParkCardProps = {
	park: Park;
};

type InputSearchProps = {
	value: string;
	onChange: (value: string) => void;
};

type SelectDistrictProps = {
	value: string;
	onValueChange: (value: string) => void;
};
type PaginationSectionProps = {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
};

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
			<label className="text-secondary-foreground mb-2 font-bold">
				搜尋公園名稱
			</label>
			<InputGroup className="border-secondary h-11 w-full rounded-full px-3">
				<InputGroupInput
					className="placeholder:text-muted-foreground/50"
					id="park-search"
					placeholder="例如：松德公園"
					value={value}
					onChange={(event) => onChange(event.target.value)}
				/>
				<InputGroupAddon>
					<IoSearch className="text-muted-foreground" />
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
			<label
				htmlFor="district-select"
				className="text-secondary-foreground mb-2 font-bold"
			>
				行政區
			</label>
			<SelectTrigger
				id="district-select"
				className="border-secondary w-full rounded-full border px-3 data-[size=default]:h-11"
			>
				<SelectValue placeholder="選擇行政區" />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectLabel>行政區</SelectLabel>
					{districts.map((district) => (
						<SelectItem key={district.value} value={district.value}>
							{district.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}

function getVisiblePages(
	currentPage: number,
	totalPages: number,
): (number | "...")[] {
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, index) => index + 1);
	}

	if (currentPage <= 3) {
		return [1, 2, 3, 4, "...", totalPages];
	}

	if (currentPage >= totalPages - 2) {
		return [
			1,
			"...",
			totalPages - 3,
			totalPages - 2,
			totalPages - 1,
			totalPages,
		];
	}

	return [
		1,
		"...",
		currentPage - 1,
		currentPage,
		currentPage + 1,
		"...",
		totalPages,
	];
}

function PaginationSection({
	currentPage,
	totalPages,
	onPageChange,
}: PaginationSectionProps) {
	const visiblePages = getVisiblePages(currentPage, totalPages);

	if (totalPages <= 1) return null;

	return (
		<Pagination className="py-4">
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious
						href="#"
						aria-disabled={currentPage === 1}
						className={
							currentPage === 1 ? "pointer-events-none opacity-50" : ""
						}
						onClick={(event) => {
							event.preventDefault();

							if (currentPage > 1) {
								onPageChange(currentPage - 1);
							}
						}}
					/>
				</PaginationItem>

				{visiblePages.map((page, index) => {
					if (page === "...") {
						return (
							<PaginationItem key={`ellipsis-${index}`}>
								<PaginationEllipsis />
							</PaginationItem>
						);
					}

					return (
						<PaginationItem key={page}>
							<PaginationLink
								href="#"
								isActive={currentPage === page}
								onClick={(event) => {
									event.preventDefault();
									if (typeof page === "number") {
										onPageChange(page);
									}
								}}
							>
								{page}
							</PaginationLink>
						</PaginationItem>
					);
				})}

				<PaginationItem>
					<PaginationNext
						href="#"
						aria-disabled={currentPage === totalPages}
						className={
							currentPage === totalPages ? "pointer-events-none opacity-50" : ""
						}
						onClick={(event) => {
							event.preventDefault();

							if (currentPage < totalPages) {
								onPageChange(currentPage + 1);
							}
						}}
					/>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}

export function ParkCard({ park }: ParkCardProps) {
	const availableEquipment = getAvailableEquipment(park.equipment);

	return (
		<Card className="hover:bg-accent/50 group/item hover:cursor-pointer">
			<Link href={`/parks/${park.id}`}>
				<CardHeader>
					<CardTitle>
						{park.name}
					</CardTitle>
					<CardDescription>
						{park.district}區<p>{park.location}</p>
					</CardDescription>
				</CardHeader>
				<CardContent className="mt-2 flex flex-wrap gap-2">
					{/* 設施 */}
					{availableEquipment.map((item) => (
						<Badge key={item.name} variant="secondary">
							{item.name} × {item.count}
						</Badge>
					))}
				</CardContent>
				<p className="text-foreground/70 visible mt-4 mr-5 flex place-items-end items-center justify-self-end text-end md:invisible md:group-hover/item:visible">
					查看詳細資訊
					<IoArrowForward className="transition-transform duration-200 group-hover/item:translate-x-1" />
				</p>
			</Link>
		</Card>
	);
}

export default function ParkList({ parks }: { parks: Park[] }) {
	// 計算 filteredParks
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedDistrict, setSelectedDistrict] = useState("全部行政區");

	const filteredParks = parks.filter((park) => {
		const matchesName = park.name.includes(searchQuery.trim());
		const matchesDistrict =
			selectedDistrict === "全部行政區" || park.district === selectedDistrict;

		return matchesName && matchesDistrict;
	});

	//分頁狀態
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 9;

	//計算頁數 當頁資料
	const totalPages = Math.ceil(filteredParks.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const currentParks = filteredParks.slice(
		startIndex,
		startIndex + itemsPerPage,
	);

	function handleResetFilters() {
		setSearchQuery("");
		setSelectedDistrict("全部行政區");
		setCurrentPage(1);
	}

	return (
		<>
			<div className="flex flex-col justify-between gap-4 rounded-xl border bg-white/20 p-4 md:flex-row md:items-end">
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
			<p className="text-secondary-foreground pl-4 text-base font-bold">
				共 {filteredParks.length} 座公園
			</p>
			<div className="bg-accent-foreground/5 scrollbar-thumb-secondary -mx-1 h-120 overflow-y-auto rounded-xl p-1 md:h-[50%]">
				{filteredParks.length === 0 ? (
					<div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
						<p className="text-lg font-medium">找不到符合條件的公園</p>
						<p className="text-muted-foreground text-sm">
							試試其他關鍵字，或調整行政區篩選條件。
						</p>
						<Button
							variant="outline"
							className="border-primary hover:bg-primary/70 mt-2 cursor-pointer rounded-b-3xl p-4"
							onClick={handleResetFilters}
						>
							清除所有篩選
						</Button>
					</div>
				) : (
					<div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{currentParks.map((park) => {
							return (
								<ParkCard
									park={park}
									key={`${park.name}-${park.district}-${park.coordinates?.x}-${park.coordinates?.y}`}
								/>
							);
						})}
					</div>
				)}
			</div>
			<PaginationSection
				currentPage={currentPage}
				totalPages={totalPages}
				onPageChange={setCurrentPage}
			/>
		</>
	);
}
