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
		<Alert className="bg-muted w-full p-3 text-base max-[360px]:text-sm">
			<AlertTitle>{title}</AlertTitle>
			<AlertDescription className="text-base max-[360px]:text-sm">
				{children}
			</AlertDescription>
			{onConfirm && (
				<AlertAction>
					<Button
						type="button"
						onClick={onConfirm}
						size="lg"
						variant="default"
						className="hover:cursor-pointer"
					>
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
		setDescription("");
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
			<DialogTrigger
				data-cy="park-report-button"
				className="bg-capsule hover:bg-capsule/90 focus:border-flamegold w-full rounded-xl border-4 p-4 text-xl font-semibold text-white hover:cursor-pointer active:cursor-pointer md:w-90"
			>
				回報設施問題
			</DialogTrigger>
			<DialogContent
				showCloseButton={step === "form"}
				className={`max-h-[85dvh] overflow-y-auto text-base ${
					step === "success"
						? "text-muted-foreground gap-0 rounded-3xl border-0 bg-[#fffaf0] p-6 sm:max-w-md sm:p-8"
						: "text-accent-foreground sm:max-w-2xl md:p-8"
				}`}
			>
				{step === "success" && (
					<>
						<DialogHeader className="text-capsule gap-3 text-left">
							<DialogTitle
								data-cy="report-success-title"
								className="text-3xl font-bold tracking-tight max-[360px]:text-2xl"
							>
								已儲存設施問題紀錄
							</DialogTitle>

							<DialogDescription className="text-base leading-7 max-[360px]:text-sm max-[360px]:leading-6">
								這筆回報已顯示在
								<span className="font-semibold">{park.name}</span>的頁面上。
								<br />
								若需要市府協助報修，請另外撥打{" "}
								<a
									href="tel:1999"
									className="font-semibold underline underline-offset-4"
								>
									1999
								</a>
								。
							</DialogDescription>
						</DialogHeader>

						<Button
							data-cy="report-success-confirm"
							type="button"
							onClick={() => setStep("closed")}
							className="hover:bg-capsule/85 bg-capsule mt-6 min-h-11 w-full cursor-pointer rounded-full px-8 text-base font-semibold text-white sm:w-auto sm:justify-self-end"
						>
							了解
						</Button>
					</>
				)}
				{step === "form" && (
					<>
						<DialogHeader>
							<DialogTitle className="text-3xl max-[360px]:text-2xl">
								設施問題回報
							</DialogTitle>
							<DialogDescription className="text-base max-[360px]:text-sm">
								請描述您發現的設施問題。
							</DialogDescription>
						</DialogHeader>

						{/* 之後放入 ReportForm */}
						<form
							data-cy="report-form"
							className="space-y-2"
							onSubmit={handleSubmit}
						>
							<div className="flex items-start gap-2 sm:gap-4">
								<span className="shrink-0 font-semibold whitespace-nowrap">
									公園名稱：
								</span>
								<span className="min-w-0">{park.name}</span>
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
												data-cy="report-equipment-checkbox"
												type="checkbox"
												id={item.name}
												className="h-6 w-6 rounded-full accent-[#a4694d]"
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
								<p className="font-semibold">
									已選設備：{selectedEquipment.join("、") || "尚未選擇"}
								</p>
							</div>
							<div>
								<textarea
									data-cy="report-description"
									className="w-full rounded-sm border border-[#c28775] p-2 text-base placeholder:text-base placeholder:text-gray-400 max-[360px]:placeholder:text-sm"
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
								data-cy="report-submit-button"
								type="submit"
								variant="outline"
								className="hover:bg-capsule/85 bg-capsule mt-8 h-10 cursor-pointer rounded-xl p-4 text-base font-semibold text-white hover:text-white active:cursor-pointer max-[360px]:mt-4"
								aria-label="Submit"
							>
								儲存回報
							</Button>
						</form>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
