"use client";

import {
	APIProvider,
	AdvancedMarker,
	Map,
	Pin,
} from "@vis.gl/react-google-maps";
import type { Park } from "@/src/types/park";

type ParkMapProps = {
	parks: Pick<Park, "id" | "name" | "mapPosition">[];
	center?: { lat: number; lng: number };
	zoom?: number;
};

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function ParkMap({
	parks,
	center = { lat: 25.07, lng: 121.55 },
	zoom = 11,
}: ParkMapProps) {
	if (!apiKey) {
		return <p>目前無法載入地圖。</p>;
	}
	return (
		<APIProvider apiKey={apiKey}>
			<div className="h-120 w-full">
				<Map mapId="DEMO_MAP_ID" defaultZoom={zoom} defaultCenter={center}>
					{parks.map((park) => {
						if (park.mapPosition === null) return null;

						return (
							<AdvancedMarker
								key={park.id}
								position={park.mapPosition}
								title={park.name}
							>
								<Pin
									background="#D9682B"
									borderColor="#e88f58"
									glyphColor="#ffceaf"
								/>
							</AdvancedMarker>
						);
					})}
				</Map>
			</div>
		</APIProvider>
	);
}
