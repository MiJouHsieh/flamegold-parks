import Link from "next/link";
import parks from "@/data/parks.json";
import { notFound } from "next/navigation";
import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";
import { RiArrowLeftSLine } from "react-icons/ri";

import { Badge } from "@/components/ui/badge";
import ParkReportsSection from "@/src/app/parks/ParkReportsSection";

function ParkMap() {
	return <div>ParkMap</div>;
}

type ParkDetailProps = {
	params: Promise<{ id: string }>;
};

export default async function ParkDetailPage({ params }: ParkDetailProps) {
	const { id } = await params;
	const park = parks.find((parkItem) => parkItem.id === id);
	if (!park) {
		notFound();
	}

	const availableEquipment = getAvailableEquipment(park.equipment);

	return (
		<main className="text-accent-foreground mx-auto flex h-full min-h-dvh w-full flex-col items-center justify-start gap-4 lg:w-[80%]">
			<div className="border-secondary flex h-full w-full flex-col gap-4 border-2 p-6 md:p-8">
				<Link
					href="/parks"
					className="flex min-w-auto items-center justify-self-start rounded-sm p-1 text-green-900"
				>
					<RiArrowLeftSLine />
					返回公園列表
				</Link>

				<h1 className="text-4xl">{park.name}</h1>
				<h3 className="text-xl">{park.district}區</h3>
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
			<ParkMap />
			<div>
				需要市府協助檢修？ 可撥打 1999，或前往
				<Link href="https://1999.gov.taipei/Front/main">臺北市陳情系統</Link>
				反映設施問題。
			</div>
		</main>
	);
}
