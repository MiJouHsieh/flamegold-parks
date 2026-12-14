import Link from "next/link";

export default function NotFound() {
	return (
		<main className="mx-auto flex min-h-dvh flex-col items-center justify-center gap-4 text-green-900">
			<h2 className="text-6xl font-bold">404</h2>
			<p className="text-xl font-semibold">找不到此公園</p>
			<p className="text-muted-foreground">
				您查詢的公園可能不存在，或網址有誤。請返回公園列表繼續探索。
			</p>
			<Link
				href="/"
				className="bg-primary hover:bg-primary-hover rounded-xl p-4 text-white"
			>
				返回公園列表
			</Link>
		</main>
	);
}
