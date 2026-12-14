import parks from "@/data/parks.json";
import ParkExplorer from "@/src/app/parks/ParkExplorer";

export default function Home() {
	return (
		<div className="px-edge flex min-h-dvh w-full flex-col items-center justify-center gap-8 py-8 md:px-8">
			{/* 背景層 */}
			<div
				aria-hidden="true"
				className="pointer-events-none fixed inset-0 z-0 bg-[url('/images/mobile-park-bg.webp')] bg-cover bg-center bg-no-repeat opacity-40 md:bg-[url('/images/tablet-park-bg.webp')] lg:bg-[url('/images/lg-park-bg.webp')]"
			/>
			{/* 內容層 */}
			<div className="relative z-10 flex w-full flex-col items-center justify-center gap-8 md:px-8">
				<h1 className="text-heading dark:text-heading max-w-xs text-3xl leading-10 font-semibold tracking-tight">
					探索臺北市親子公園
				</h1>
				<p>隨四季換色的台灣欒樹，陪你找下一座想去的公園</p>
				<ParkExplorer parks={parks} />
			</div>
		</div>
	);
}
