import type { Equipment } from "../types/park";

export const equipmentLabels = {
	combination: "組合遊具",
	slide: "磨石滑梯",
	swing: "鞦韆",
	seesaw: "翹翹板",
	rocking: "搖搖樂",
	climbing: "攀爬組",
	sandbox: "戲沙坑",
	swingingRope: "擺盪船索",
	other: "其他",
} as const;

export const getAvailableEquipment = (equipment: Equipment) => {
	return Object.entries(equipment)
		.filter(([, count]) => count > 0)
		.map(([key, count]) => ({
			name: equipmentLabels[key as keyof typeof equipmentLabels],
			count,
		}));
};
