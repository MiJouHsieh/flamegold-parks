"use client";
import { useState } from "react";

import ReportDialog from "@/src/app/parks/ReportDialog";
import { IoIosArrowDown } from "react-icons/io";

import { LuTriangleAlert } from "react-icons/lu";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";

import type { Park } from "@/src/types/park";
import type { ReportInput } from "@/src/types/report";

type AvailableEquipment = {
	name: string;
	count: number;
};
type ReportDialogProps = {
	park: Park;
	availableEquipment: AvailableEquipment[];
};

export default function ParkReportsSection({
	park,
	availableEquipment,
}: ReportDialogProps) {
	const [reports, setReports] = useState<(ReportInput & { id: string })[]>([]);

	function handleAddReport(input: ReportInput) {
		const newReport = { ...input, id: crypto.randomUUID() };
		setReports((previous) => [...previous, newReport]);
	}

	return (
		<>
			<h3 className="text-xl">設施異常回報</h3>
			{reports.length === 0 && (
				<p className="text-muted-foreground text-base">目前沒有回報資料</p>
			)}
			{reports.map((report) => (
				<Collapsible
					key={report.id}
					className="data-[state=open]:bg-muted group/report rounded-md"
				>
					<Card className="bg-accent/80 hover:bg-accent/50 group/item mx-auto w-full max-w-3xl text-base hover:cursor-pointer">
						<CardHeader>
							<div className="flex justify-between">
								<CardTitle className="flex place-items-start items-center gap-2 justify-self-start text-base">
									<LuTriangleAlert />
									{report.equipment.length > 0 &&
										`${report.equipment.join("、")}－`}
									民眾回報
								</CardTitle>

								<CollapsibleTrigger
									render={
										<Button
											variant="ghost"
											type="button"
											className="hover:cursor-pointer"
										/>
									}
								>
									<span className="group-data-[open]/report:hidden">
										展開回報詳情
									</span>
									<span className="hidden group-data-[open]/report:inline">
										收合回報詳情
									</span>
									<IoIosArrowDown
										aria-hidden="true"
										className="transition-transform group-data-[open]/report:rotate-180"
									/>
								</CollapsibleTrigger>
							</div>
						</CardHeader>

						<CardContent>
							<CardDescription className="line-clamp-1 text-base group-data-[open]/report:hidden">
								{report.description}
							</CardDescription>

							<CollapsibleContent className="flex w-full flex-col items-start text-sm">
								<CardDescription className="text-base whitespace-pre-wrap">
									{report.description}
								</CardDescription>
							</CollapsibleContent>
						</CardContent>
					</Card>
				</Collapsible>
			))}

			<hr />
			<div className="flex justify-center">
				<ReportDialog
					park={park}
					availableEquipment={availableEquipment}
					onAddReport={handleAddReport}
				/>
			</div>
		</>
	);
}
