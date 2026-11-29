"use client";

import { useState } from "react";

import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";
import type { Park } from "@/src/types/park";
import { IoSearch } from "react-icons/io5";

import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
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

function PaginationSection() {
	return (
		<Pagination className="py-6">
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious href="#" />
				</PaginationItem>
				<PaginationItem>
					<PaginationLink href="#">1</PaginationLink>
				</PaginationItem>
				<PaginationItem>
					<PaginationLink href="#" isActive>
						2
					</PaginationLink>
				</PaginationItem>
				<PaginationItem>
					<PaginationLink href="#">3</PaginationLink>
				</PaginationItem>
				<PaginationItem>
					<PaginationEllipsis />
				</PaginationItem>
				<PaginationItem>
					<PaginationNext href="#" />
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}

export function ParkCard({ park }: ParkCardProps) {
	const availableEquipment = getAvailableEquipment(park.equipment);

	return (
		<Card className="hover:bg-border/40 hover:cursor-pointer">
			<CardHeader>
				<CardTitle>{park.name}</CardTitle>
				<CardDescription>{park.district}區</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-wrap gap-2">
				{/* /* 之後呈現遊戲設施 */}
				{availableEquipment.map((item) => (
					<Badge key={item.name} variant="secondary">
						{item.name} × {item.count}
					</Badge>
				))}
			</CardContent>
		</Card>
	);
}

export default function ParkList({ parks }: { parks: Park[] }) {
	// 在這裡計算 filteredParks
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedDistrict, setSelectedDistrict] = useState("全部行政區");

	const filteredParks = parks.filter((park) => {
		const matchesName = park.name.includes(searchQuery.trim());
		const matchesDistrict =
			selectedDistrict === "全部行政區" || park.district === selectedDistrict;

		return matchesName && matchesDistrict;
	});

	console.log(
		selectedDistrict,
		parks.find((park) => park.name === "松德公園")?.district,
	);

	return (
		<>
			<div className="flex flex-col justify-between gap-4 rounded-xl border bg-white/20 p-4 md:flex-row md:items-end">
				<div className="w-full md:flex-1">
					<InputSearch value={searchQuery} onChange={setSearchQuery} />
				</div>
				<div className="w-full md:flex-1">
					<SelectDistrict
						value={selectedDistrict}
						onValueChange={setSelectedDistrict}
					/>
				</div>
			</div>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{filteredParks.slice(0, 12).map((park) => {
					return (
						<ParkCard
							park={park}
							key={`${park.name}-${park.district}-${park.coordinates?.x}-${park.coordinates?.y}`}
						/>
					);
				})}
			</div>
			<PaginationSection />
		</>
	);
}
