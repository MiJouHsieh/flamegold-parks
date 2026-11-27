import parks from "@/data/parks.json";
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

import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

import { Badge } from "@/components/ui/badge";

type ParkCardProps = {
	park: Park;
};

const districts = [
	{ label: "全部行政區", value: "全部行政區" },
	{ label: "北投區", value: "北投區" },
	{ label: "中正區", value: "中正區" },
	{ label: "中山區", value: "中山區" },
	{ label: "大同區", value: "大同區" },
	{ label: "士林區", value: "士林區" },
	{ label: "萬華區", value: "萬華區" },
	{ label: "大安區", value: "大安區" },
	{ label: "信義區", value: "信義區" },
	{ label: "松山區", value: "松山區" },
	{ label: "文山區", value: "文山區" },
	{ label: "內湖區", value: "內湖區" },
	{ label: "南港區", value: "南港區" },
];

function InputSearch() {
	return (
		<div className="w-full">
			<label className="text-secondary-foreground mb-2 font-bold">
				搜尋公園名稱
			</label>
			<InputGroup className="border-secondary h-11 w-full rounded-full px-3">
				<InputGroupInput id="park-search" placeholder="例如：松德公園" />
				<InputGroupAddon>
					<IoSearch className="text-muted-foreground" />
				</InputGroupAddon>
			</InputGroup>
		</div>
	);
}

function SelectDistrict() {
	return (
		<Select>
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

function ParkCard({ park }: ParkCardProps) {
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

export default function ParksPage() {

	return (
		<main className="mx-auto flex w-[80%] flex-col gap-y-4 pt-10">
			<h1 className="text-3xl">探索臺北親子公園</h1>
			<p className="text-base">依照地點與設施尋找適合的公園</p>
			<div className="flex flex-col justify-between gap-4 rounded-xl border bg-white/20 p-4 md:flex-row md:items-end">
				<div className="w-full md:flex-1">
					<InputSearch />
				</div>
				<div className="w-full md:flex-1">
					<SelectDistrict />
				</div>
			</div>
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{parks.slice(0, 12).map((park) => {
					return (
						<ParkCard
							park={park}
							key={`${park.name}-${park.district}-${park.coordinates?.x}-${park.coordinates?.y}`}
						/>
					);
				})}
			</div>
			<PaginationSection />
		</main>
	);
}
