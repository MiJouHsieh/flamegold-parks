"use client";

import type { Park } from "@/src/types/park";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type AvailableEquipment = {
	name: string;
	count: number;
};

type ReportDialogProps = {
	park: Park;
	availableEquipment: AvailableEquipment[];
};

export default function ReportDialog({
	park,
	availableEquipment,
}: ReportDialogProps) {
	return (
		<Dialog>
			<DialogTrigger className="w-full items-center rounded-xl bg-[#ab6dc3] p-4 text-xl font-semibold text-white hover:cursor-pointer hover:bg-[#ab6dc3]/85 active:cursor-pointer md:w-80">
				設施損壞通報
			</DialogTrigger>

			<DialogContent className="text-accent-foreground sm:max-w-2xl md:p-8">
				<DialogHeader>
					<DialogTitle className="text-3xl">設施損壞通報</DialogTitle>
					<DialogDescription className="text-base">
						請描述您發現的設施問題。
					</DialogDescription>
				</DialogHeader>

				{/* 之後放入 ReportForm */}
				<form className="space-y-2 text-xl">
					<div className="flex gap-4">
						<label htmlFor="park-name" className="font-semibold">
							公園名稱：
						</label>
						<input type="text" defaultValue={park.name} id="park-name" />
					</div>
					<div>
						<h4 className="mb-2 font-semibold">受損設備：</h4>
						{availableEquipment.map((item) => {
							return (
								<div key={item.name} className="mb-5 flex items-center gap-3">
									<input
										type="checkbox"
										id={item.name}
										className="h-6 w-6 rounded-full accent-purple-800/70"
									/>
									<label htmlFor={item.name}>{item.name}</label>
								</div>
							);
						})}
					</div>
					<div>
						<textarea
							className="w-full rounded-sm border border-purple-800/50 p-2 placeholder:text-gray-400"
							placeholder="描述設施受損情況"
							name="description"
						/>
					</div>
					<Button
						variant="outline"
						className="mt-8 h-10 cursor-pointer rounded-xl bg-[#ab6dc3] p-4 text-base font-semibold text-white hover:bg-[#ab6dc3]/85 active:cursor-pointer"
						aria-label="Submit"
					>
						送出回報
					</Button>
				</form>
			</DialogContent>
		</Dialog>
	);
}
