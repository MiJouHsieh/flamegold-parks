import Link from "next/link";

export default function NotFound() {
	return (
		<div>
			<h2>404</h2>
			<p>找不到此公園</p>
			<Link href="/parks">返回公園列表</Link>
		</div>
	);
}
