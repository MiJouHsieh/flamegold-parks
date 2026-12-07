import Link from "next/link";
import parks from "@/data/parks.json";
import { notFound } from "next/navigation";
import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";
import { RiArrowLeftSLine } from "react-icons/ri";

import { Badge } from "@/components/ui/badge";
import ParkReportsSection from "@/src/app/parks/ParkReportsSection";

import ParkMap from "@/data/ParkMap";

type ParkDetailProps = {
	params: Promise<{ id: string }>;
};

export function generateStaticParams() {
	return parks.map((park) => ({ id: park.id }));
}

export default async function ParkDetailPage({ params }: ParkDetailProps) {
	const { id } = await params;
	const park = parks.find((parkItem) => parkItem.id === id);
	if (!park) {
		notFound();
	}

	const availableEquipment = getAvailableEquipment(park.equipment);

	return (
		<main className="text-accent-foreground mx-auto flex h-full min-h-dvh w-full flex-col items-center justify-start gap-4 p-6 lg:w-[80%]">
			<div className="border-secondary flex h-full w-full flex-col gap-4 border-2 p-0 md:p-8">
				<Link
					href="/parks"
					className="flex min-w-auto items-center justify-self-start rounded-sm p-1 text-green-900"
				>
					<RiArrowLeftSLine />
					返回公園列表
				</Link>

				<h1 className="text-4xl">{park.name}</h1>
				<h3 className="text-base">{park.district}區</h3>
				<h4 className="text-xl">
					{park.location?.trim() || "目前沒有地址資料"}
				</h4>
				<hr />

				{/* 設施 */}
				<h3 className="text-xl">遊樂設施</h3>
				<div className="flex gap-2">
					{availableEquipment.map((item) => (
						<Badge
							key={item.name}
							variant="secondary"
							className="flex flex-row p-5 text-base"
						>
							{item.name} × {item.count}
						</Badge>
					))}
				</div>
				<hr />
				<ParkReportsSection
					key={park.id}
					park={park}
					availableEquipment={availableEquipment}
				/>
				{/* map */}
			</div>
			
			{park.mapPosition ? (
				<ParkMap
					key={park.id}
					name={park.name}
					position={park.mapPosition}
				/>
			) : (
				<p>目前沒有這座公園的定位資料。</p>
			)}

			<div className="bg-secondary-foreground/10 flex flex-col gap-4 rounded-sm p-4 text-base">
				<p>
					若需要市府協助報修，請撥打{" "}
					<a
						href="tel:1999"
						className="font-semibold text-[#14665c] underline underline-offset-4"
					>
						1999
					</a>{" "}
					或前往
					<Link
						href="https://1999.gov.taipei/Front/main"
						className="font-semibold text-[#14665c] underline underline-offset-4"
					>
						臺北市陳情系統
					</Link>
					反應設施問題。
				</p>
				<p>
					遊具資料來源：
					<Link
						href="https://data.taipei/dataset/detail?id=68afe2b1-fe17-45a7-a9c9-d8b4919b32c0"
						className="font-semibold text-[#14665c] underline underline-offset-4"
					>
						臺北市政府工務局公園路燈工程管理處
					</Link>
				</p>
			</div>
		</main>
	);
}
