"use client";

import { useState, type ComponentProps } from "react";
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
import type { ReportInput } from "@/src/types/report";
import {
	Alert,
	AlertAction,
	AlertDescription,
	AlertTitle,
} from "@/components/ui/alert";
import type { ReactNode } from "react";

type AvailableEquipment = {
	name: string;
	count: number;
};

type ReportDialogProps = {
	park: Park;
	availableEquipment: AvailableEquipment[];
	onAddReport: (input: ReportInput) => void;
};

type ReportAlertProps = {
  title: string;
  children: ReactNode;
  onConfirm?: () => void;
};

function ReportAlert({ title, children, onConfirm }: ReportAlertProps) {
	return (
		<Alert className="max-w-md ">
			<AlertTitle>{title}</AlertTitle>
			<AlertDescription>{children}</AlertDescription>
			{onConfirm && (
				<AlertAction>
					<Button type="button" onClick={onConfirm} size="lg" variant="default" className="hover:cursor-pointer">
						了解
					</Button>
				</AlertAction>
			)}
		</Alert>
	);
}

export default function ReportDialog({
	park,
	availableEquipment,
	onAddReport,
}: ReportDialogProps) {
	const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
	const [description, setDescription] = useState("");
	const [step, setStep] = useState<"closed" | "form" | "success">("closed");

	const [attemptedSubmit, setAttemptedSubmit] = useState(false);

	const trimmedDescription = description.trim();
	const missingEquipment = selectedEquipment.length === 0;
	const missingDescription = trimmedDescription === "";
	const isInvalid = missingEquipment && missingDescription;

	function handleEquipmentChange(name: string, checked: boolean) {
		setSelectedEquipment((previous) =>
			checked ? [...previous, name] : previous.filter((item) => item !== name),
		);
	}
	
	const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
		event.preventDefault();

		const trimmedDescription = description.trim();

		if (isInvalid) {
			setAttemptedSubmit(true);
			return;
		}

		onAddReport({
			equipment: selectedEquipment,
			description: trimmedDescription,
		});
		setSelectedEquipment([]);
		setDescription("")
		setAttemptedSubmit(false);
		setStep("success");
	};

	return (
			<Dialog
				open={step !== "closed"}
				onOpenChange={(nextOpen) => {
					if (nextOpen) setStep("form");
					else if (step === "form") setStep("closed");
				}}
			>
				<DialogTrigger className="w-full md:w-90 rounded-xl bg-[#ab6dc3] p-4 text-xl font-semibold text-white hover:cursor-pointer hover:bg-[#ab6dc3]/85 active:cursor-pointer">
					新增民眾回報
				</DialogTrigger>
				<DialogContent
					showCloseButton={step === "form"}
					className={
						step === "success"
							? "gap-0 rounded-3xl border-0 bg-[#fffaf0] p-6 text-[#173f39] sm:max-w-md sm:p-8"
							: "text-accent-foreground sm:max-w-2xl md:p-8"
					}
				>
					{step === "success" && (
						<>
							<DialogHeader className="gap-3 text-left">
								<DialogTitle className="text-3xl font-bold tracking-tight">
									已新增回報
								</DialogTitle>

								<DialogDescription className="text-base leading-7 text-[#405c55]">
									這筆回報已顯示在
									<span className="font-semibold">{park.name}</span>的頁面上。
									<br />
									若需要市府協助報修，請另外撥打{" "}
									<a
										href="tel:1999"
										className="font-semibold text-[#14665c] underline underline-offset-4"
									>
										1999
									</a>
									。
								</DialogDescription>
							</DialogHeader>

							<Button
								type="button"
								onClick={() => setStep("closed")}
								className="mt-6 min-h-11 w-full cursor-pointer rounded-full bg-[#14665c] px-8 text-base font-semibold text-white hover:bg-[#104f47] sm:w-auto sm:justify-self-end"
							>
								了解
							</Button>
						</>
					)}
					{step === "form" && (
						<>
							<DialogHeader>
								<DialogTitle className="text-3xl">設施損壞通報</DialogTitle>
								<DialogDescription className="text-base">
									請描述您發現的設施問題。
								</DialogDescription>
							</DialogHeader>

							{/* 之後放入 ReportForm */}
							<form className="space-y-2 text-xl" onSubmit={handleSubmit}>
								<div className="flex gap-4">
									<label htmlFor="park-name" className="font-semibold">
										公園名稱：
									</label>
									<input
										type="text"
										value={park.name}
										readOnly
										id="park-name"
									/>
								</div>
								<div>
									<h4 className="mb-2 font-semibold">受損設備：</h4>
									{availableEquipment.map((item) => {
										return (
											<div
												key={item.name}
												className="mb-5 flex items-center gap-3"
											>
												<input
													type="checkbox"
													id={item.name}
													className="h-6 w-6 rounded-full accent-purple-800/70"
													checked={selectedEquipment.includes(item.name)}
													onChange={(event) =>
														handleEquipmentChange(
															item.name,
															event.currentTarget.checked,
														)
													}
												/>
												<label htmlFor={item.name}>{item.name}</label>
											</div>
										);
									})}
									<p>已選設備：{selectedEquipment.join("、") || "尚未選擇"}</p>
								</div>
								<div>
									<textarea
										className="w-full rounded-sm border border-purple-800/50 p-2 placeholder:text-gray-400"
										placeholder="描述設施受損情況，例：靠近溜滑梯的黃色搖搖樂，右側把手會晃動。"
										name="description"
										value={description}
										onChange={(event) =>
											setDescription(event.currentTarget.value)
										}
									/>
								</div>
								{attemptedSubmit && isInvalid && (
									<ReportAlert title="回報表單尚未填寫">
										請選擇受損設備，或簡短描述你發現的問題，擇一填寫即可。
									</ReportAlert>
								)}
								<Button
									type="submit"
									variant="outline"
									className="mt-8 h-10 cursor-pointer rounded-xl bg-[#ab6dc3] p-4 text-base font-semibold text-white hover:bg-[#ab6dc3]/85 active:cursor-pointer"
									aria-label="Submit"
								>
									送出回報
								</Button>
							</form>
						</>
					)}
				</DialogContent>
			</Dialog>
	);
}
