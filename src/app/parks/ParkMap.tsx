"use client";

import { useState } from 'react'
import Link from "next/link";
import {
	APIProvider,
	AdvancedMarker,
	Map,
	Pin,
	InfoWindow,
} from "@vis.gl/react-google-maps";
import type { Park } from "@/src/types/park";
import { getAvailableEquipment } from "@/src/lib/getAvailableEquipment";
import { Badge } from "@/components/ui/badge";

type ParkMapProps = {
	parks: Pick<Park, "id" | "name" | "mapPosition" | "district" | "equipment">[];
	center?: { lat: number; lng: number };
	zoom?: number;
};

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function ParkMap({
	parks,
	center = { lat: 25.07, lng: 121.55 },
	zoom = 11,
}: ParkMapProps) {
	const [selectedId, setSelectedId] = useState<string | null>(null);
	// 每次渲染都從目前的 parks 找，篩選掉了就是 undefined
	const selectedPark = parks.find((park) => park.id === selectedId);
	const availableEquipment = selectedPark
		? getAvailableEquipment(selectedPark.equipment)
		: [];

	if (!apiKey) {
		return <p>目前無法載入地圖。</p>;
	}
	return (
		<APIProvider apiKey={apiKey}>
			<div data-cy="park-map" className="h-120 w-full">
				<Map mapId="DEMO_MAP_ID" defaultZoom={zoom} defaultCenter={center}>
					{parks.map((park) => {
						if (park.mapPosition === null) return null;

						return (
							<AdvancedMarker
								key={park.id}
								position={park.mapPosition}
								title={park.name}
								onClick={() => setSelectedId(park.id)}
							>
								<Pin
									background="#D9682B"
									borderColor="#e88f58"
									glyphColor="#ffceaf"
								/>
							</AdvancedMarker>
						);
					})}
					{selectedPark?.mapPosition && (
						<InfoWindow
							position={selectedPark.mapPosition}
							pixelOffset={[0, -40]}
							headerContent={
								<p className="text-heading font-bold">{selectedPark.name}</p>
							}
							onClose={() => setSelectedId(null)}
						>
							<div className="flex flex-col gap-2">
								{/* 設施 */}
								<div className="flex flex-wrap gap-1">
									{availableEquipment.map((item) => (
										<Badge key={item.name} variant="secondary">
											{item.name} × {item.count}
										</Badge>
									))}
								</div>
								<Link
									href={`/parks/${selectedPark.id}`}
									className="text-primary text-center font-normal underline underline-offset-2"
								>
									查看詳細
								</Link>
							</div>
						</InfoWindow>
					)}
				</Map>
			</div>
		</APIProvider>
	);
}
