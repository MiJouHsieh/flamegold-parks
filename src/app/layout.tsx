import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://flamegold-parks-mjh.vercel.app"),
	title: {
		default: "Flamegold Parks｜臺北市親子公園地圖",
		template: "%s｜Flamegold Parks",
	},
	description: "找臺北市親子公園、查遊樂設施，出門前先看有沒有設施損壞回報。",
	openGraph: {
		title: "Flamegold Parks｜臺北市親子公園地圖",
		description: "找臺北市親子公園、查遊樂設施，出門前先看有沒有設施損壞回報。",
		url: "/",
		siteName: "Flamegold Parks",
		locale: "zh_TW",
		type: "website",
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="zh-Hant-TW"
			className={cn(
				"h-full",
				"antialiased",
				geistSans.variable,
				geistMono.variable,
				"font-sans",
				inter.variable,
			)}
		>
			<body className="flex min-h-full flex-col">
				<main className="min-h-[90vh]">{children}</main>
			</body>
		</html>
	);
}
