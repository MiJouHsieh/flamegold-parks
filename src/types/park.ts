export type RawPlayground = {
  公園名稱: string;
  行政區: string;
  管理單位: string;
  組合遊具數量: string;
  磨石滑梯數量: string;
  鞦韆數量: string;
  翹翹板數量: string;
  搖搖樂數量: string;
  攀爬組數量: string;
  戲沙坑數量: string;
  擺盪船索數量: string;
  其他數量: string;
  X坐標: string;
  Y坐標: string;
};

export type Park = {
	id: string;
	name: string;
	district: string;
	managementUnit: string;
	equipment: Equipment;
	coordinates: {
		x: number;
		y: number;
	} | null;
	location: string | null;
	mapPosition: { lat: number; lng: number } | null;
};

export type Equipment = {
	combination: number;
	slide: number;
	swing: number;
	seesaw: number;
	rocking: number;
	climbing: number;
	sandbox: number;
	swingingRope: number;
	other: number;
};