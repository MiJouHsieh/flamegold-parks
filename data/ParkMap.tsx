"use client";

import { APIProvider, AdvancedMarker, Map } from "@vis.gl/react-google-maps";

type ParkMapProps = {
	name: string;
	position: { lat: number; lng: number };
};

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function ParkMap({ name, position }: ParkMapProps) {
	if (!apiKey) {
		return <p>目前無法載入地圖。</p>;
	}
	return (
		<APIProvider apiKey={apiKey}>
			<div className="h-80 w-full">
				<Map mapId="DEMO_MAP_ID" defaultZoom={16} defaultCenter={position}>
					<AdvancedMarker position={position} title={name} />
				</Map>
			</div>
		</APIProvider>
	);
}
