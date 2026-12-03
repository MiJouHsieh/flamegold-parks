import parks from "@/data/parks.json";
import { notFound } from "next/navigation";
import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";

import { Badge } from "@/components/ui/badge";
import ReportDialog from "@/src/app/parks/ReportDialog";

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
			<div className="border-secondary flex h-full flex-col gap-4 border-2 p-6">
				<h1 className="text-4xl">{park.name}</h1>
				<p className="text-xl">{park.district}區</p>
				{/* 設施 */}
				<div className="flex gap-2">
					{availableEquipment.map((item) => (
						<Badge
							key={item.name}
							variant="secondary"
							className="p-5 text-base"
						>
							{item.name} × {item.count}
						</Badge>
					))}
				</div>
			</div>
			<ParkMap />
			<ReportDialog park={park} availableEquipment={availableEquipment} />
		</main>
	);
}
