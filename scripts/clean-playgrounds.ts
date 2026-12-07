import { readFileSync, writeFileSync } from "node:fs";
import { transformPlayground } from "../src/lib/transformPlayground";
import type { RawPlayground, Park } from "../src/types/park";
// 雜湊 將一段資料轉換成固定長度的識別字串。相同的輸入會得到相同的輸出。
import { createHash } from "node:crypto";

const countFields = [
	"組合遊具數量",
	"磨石滑梯數量",
	"鞦韆數量",
	"翹翹板數量",
	"搖搖樂數量",
	"攀爬組數量",
	"戲沙坑數量",
	"擺盪船索數量",
	"其他數量",
] as const;

function isValidCount(value: unknown): boolean {
	return (
		typeof value === "string" &&
		value.trim() !== "" &&
		Number.isInteger(Number(value)) &&
		Number(value) >= 0
	);
}

function hasValidEquipment(item: Record<string, unknown>): boolean {
	return countFields.every((field) => isValidCount(item[field]));
}

function isRawPlayground(item: unknown): item is RawPlayground {
	if (typeof item !== "object" || item === null || Array.isArray(item)) {
		return false;
	}
	const data = item as Record<string, unknown>;

	const hasValidBasicInfo =
		typeof data.公園名稱 === "string" &&
		typeof data.行政區 === "string" &&
		typeof data.管理單位 === "string";

	const hasValidCoordinates =
		typeof data.X坐標 === "string" && typeof data.Y坐標 === "string";

	return hasValidBasicInfo && hasValidCoordinates && hasValidEquipment(data);
}

//建立 generateParkId()
function generateParkId(key: string): string {
	const hash = createHash("sha256").update(key).digest("hex").slice(0, 12);

	return `park-${hash}`;
}

//讀取與驗證 JSON
const fileContent = readFileSync("data/raw/playgrounds.json", "utf-8");
const rawData: unknown = JSON.parse(fileContent);

if (!Array.isArray(rawData)) {
	throw new Error("原始資料不是陣列");
}

//找出驗證失敗的資料
const invalidParks = rawData.filter((item) => !isRawPlayground(item));

if (invalidParks.length > 0) {
	throw new Error("部分公園資料驗證失敗");
}

//去重
const rawPlaygrounds = rawData.filter(isRawPlayground);
const seen = new Set<string>();

const uniquePlaygrounds = rawPlaygrounds.filter((park) => {
	const key = JSON.stringify(park);

	if (seen.has(key)) {
		return false;
	}

	seen.add(key);
	return true;
});

//讀取第二份 JSON
const basicFile = readFileSync("data/raw/park-basic.json", "utf-8");
const basicData: unknown = JSON.parse(basicFile);
if (!Array.isArray(basicData)) {
	throw new Error("公園基本資料不是陣列");
}

type RawParkBasic = {
	pm_name: string;
	pm_regions: string;
	pm_location?: string | null;
	pm_Latitude?: unknown;
	pm_Longitude?: unknown;
};

function isRawParkBasic(item: unknown): item is RawParkBasic {
	if (typeof item !== "object" || item === null) return false;

	const row = item as Record<string, unknown>;
	return (
		typeof row.pm_name === "string" &&
		typeof row.pm_regions === "string" &&
		(row.pm_location == null || typeof row.pm_location === "string")
	);
}
function findBasicPark(park: RawPlayground): RawParkBasic | null {
	const district = normalizeDistrict(park.行政區);
	const name = park.公園名稱.trim();
	const lookupName = nameAliases.get(`${district}|${name}`) ?? name;

	const matches = basicParks.filter(
		(row) =>
			normalizeDistrict(row.pm_regions) === district &&
			row.pm_name.trim() === lookupName,
	);

	return matches.length === 1 ? matches[0] : null;
}

type MapPosition = { lat: number; lng: number };

function getMapPosition(park: RawParkBasic | null): MapPosition | null {
	const rawLat = park?.pm_Latitude;
	const rawLng = park?.pm_Longitude;

	if (typeof rawLat !== "string" || rawLat.trim() === "") return null;
	if (typeof rawLng !== "string" || rawLng.trim() === "") return null;

	const lat = Number(rawLat);
	const lng = Number(rawLng);

	if (!Number.isFinite(lat) || Math.abs(lat) > 90) return null;
	if (!Number.isFinite(lng) || Math.abs(lng) > 180) return null;

	return { lat, lng };
}

//在 map 前，定義怎麼找位置
const basicParks = basicData.filter(isRawParkBasic);
const normalizeDistrict = (value: string) => value.trim().replace(/區$/, "");

// 左邊是遊戲場資料的「行政區|名稱」，右邊是基本資料裡的名稱
const nameAliases = new Map([["南港|新勝兒童遊樂場", "新勝公園"]]);

// 依「行政區|公園名稱」分組
const parkGroups = new Map<string, RawPlayground[]>();

for (const row of uniquePlaygrounds) {
	const key = `${normalizeDistrict(row.行政區)}|${row.公園名稱.trim()}`;
	const group = parkGroups.get(key);

	if (group) {
		group.push(row);
	} else {
		parkGroups.set(key, [row]);
	}
}

//轉換並加入 ID
// 每一組輸出一座公園，保留各筆紀錄的座標與設施
const parks = Array.from(parkGroups, ([key, rows]) => {
	const firstRow = rows[0];
	const basicPark = findBasicPark(firstRow);
	const records = rows.map((row) => transformPlayground(row));

	return {
		...records[0],
		id: generateParkId(key),
		location: basicPark?.pm_location?.trim() || null,
		mapPosition: getMapPosition(basicPark),
		sourceRecords: records.map(({ coordinates, equipment }) => ({
			coordinates,
			equipment,
		})),
	} satisfies Park & {
		mapPosition: MapPosition | null;
		sourceRecords: Pick<Park, "coordinates" | "equipment">[];
	};
});

//輸出前 驗證 ID 是否重複
const ids = new Set(parks.map((park) => park.id));

if (ids.size !== parks.length) {
	throw new Error("公園 ID 有重複");
}

//輸出
const jsonContent = JSON.stringify(parks, null, 2);
writeFileSync("data/parks.json", jsonContent, "utf-8");

console.log(`成功輸出 ${parks.length} 筆公園資料`);