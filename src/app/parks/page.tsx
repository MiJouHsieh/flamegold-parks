import parks from "@/data/parks.json";
import ParkList from "@/src/app/parks/ParkList";

export default function ParksPage() {
	return (
		<main className="mx-auto flex w-[80%] flex-col gap-y-4 pt-10">
			<h1 className="text-3xl">探索臺北親子公園</h1>
			<p className="text-base">依照地點與設施尋找適合的公園</p>
			<ParkList parks={parks} />
		</main>
	);
}
