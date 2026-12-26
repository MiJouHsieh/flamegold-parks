import type { Park } from "@/src/types/park";
import Link from "next/link";
import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";
import { IoArrowForward, IoCheckmarkSharp, IoFlag } from "react-icons/io5";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
	CardFooter,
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

type PaginationSectionProps = {
	currentPage: number;
	totalPages: number;
	onPageChange: (page: number) => void;
};
type ParkCardProps = {
	park: Park;
	isLiked: boolean;
	isReported: boolean;
	isVisited: boolean;
	onToggleLike: () => void;
};
type ParkListProps = {
	parks: Park[];
	currentPage: number;
	onPageChange: (page: number) => void;
	onResetFilters: () => void;

	likedIds: Park["id"][];
	onToggleLike: (id: Park["id"]) => void;

	reportedIds: Park["id"][];

	visitedIds: Park["id"][];
};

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

function ParkCard({
	park,
	isLiked,
	onToggleLike,
	isVisited,
	isReported,
}: ParkCardProps) {
	const availableEquipment = getAvailableEquipment(park.equipment);

	return (
		<Card
			data-cy="park-card"
			className="hover:bg-accent group/item relative hover:cursor-pointer"
		>
			<button
				type="button"
				aria-label={`喜歡${park.name}`}
				aria-pressed={isLiked}
				onClick={onToggleLike}
				className="text-lantern absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full focus-visible:outline-2"
			>
				{isLiked ? <IoMdHeart size={20} /> : <IoMdHeartEmpty size={20} />}
			</button>
			<Link href={`/parks/${park.id}`}>
				<CardHeader className="pr-14">
					<CardTitle data-cy="park-name">{park.name}</CardTitle>
					<CardDescription>
						<span data-cy="park-district" className="block">
							{park.district}區
						</span>
						<span className="block">{park.location}</span>
					</CardDescription>
				</CardHeader>
				<CardContent className="mt-2 flex flex-wrap gap-2">
					{/* 設施 */}
					{availableEquipment.map((item) => (
						<Badge
							data-cy="park-equipment-name"
							key={item.name}
							variant="secondary"
						>
							{item.name} × {item.count}
						</Badge>
					))}
				</CardContent>

				<hr className="my-4" />

				<CardFooter className="flex flex-wrap items-center gap-2">
					<div className="flex flex-wrap gap-2">
						{isVisited && (
							<Badge className="text-accent-foreground bg-accent border-amber-400">
								<IoCheckmarkSharp />
								已去過
							</Badge>
						)}

						{isReported && (
							<Badge className="border-[#a4694d] bg-amber-50 text-[#a4694d]">
								<IoFlag />
								已回報
							</Badge>
						)}
					</div>

					<p className="text-foreground/70 ml-auto flex shrink-0 items-center md:invisible md:group-focus-within/item:visible md:group-hover/item:visible">
						查看詳細資訊
						<IoArrowForward className="transition-transform duration-200 group-hover/item:translate-x-1" />
					</p>
				</CardFooter>
			</Link>
		</Card>
	);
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
								data-cy={`pagination-page-${page}`}
								aria-current={currentPage === page ? "page" : undefined}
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

export default function ParkList({
	parks,
	currentPage,
	onPageChange,
	onResetFilters,
	likedIds,
	onToggleLike,
	reportedIds,
	visitedIds,
}: ParkListProps) {
	//計算頁數 當頁資料
	const itemsPerPage = 9;
	const totalPages = Math.ceil(parks.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const currentParks = parks.slice(startIndex, startIndex + itemsPerPage);

	//空結果畫面、卡片區和 PaginationSection
	return (
		<>
			<div
				data-cy="park-list"
				className="bg-muted-foreground/10 scrollbar-thumb-secondary-foreground border-border h-120 w-full min-w-0 overflow-y-auto rounded-xl border p-1 md:h-[50%]"
			>
				{parks.length === 0 ? (
					<div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
						<p data-cy="park-empty-state" className="text-lg font-medium">
							找不到符合條件的公園
						</p>
						<p className="text-muted-foreground text-sm">
							找不到符合條件的公園，請試試其他搜尋條件。
						</p>
						<Button
							variant="default"
							data-cy="reset-filters"
							className="border-primary hover:bg-primary-hover bg-primary mt-2 cursor-pointer rounded-b-3xl p-4 text-white hover:text-white"
							onClick={onResetFilters}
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
									key={park.id}
									isLiked={likedIds.includes(park.id)}
									onToggleLike={() => onToggleLike(park.id)}
									isReported={reportedIds.includes(park.id)}
									isVisited={visitedIds.includes(park.id)}
								/>
							);
						})}
					</div>
				)}
			</div>
			<PaginationSection
				currentPage={currentPage}
				totalPages={totalPages}
				onPageChange={onPageChange}
			/>
		</>
	);
}
