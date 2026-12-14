import type { Park } from "@/src/types/park";
import type { ReportInput } from "@/src/types/report";

export type SavedReport = ReportInput & {
	id: string;
	parkId: Park["id"];
};

export function readReports(): SavedReport[] {
	const raw = localStorage.getItem("parks:reports");

	return raw === null ? [] : JSON.parse(raw);
}
