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
function generateParkId(park: RawPlayground): string {
	const key = [park.公園名稱, park.行政區, park.X坐標, park.Y坐標]
		.map((value) => value.trim())
		.join("|");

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

//轉換並加入 ID
const parks: Park[] = uniquePlaygrounds.map((park) => ({
	...transformPlayground(park),
	id: generateParkId(park),
}));

//輸出前 驗證 ID 是否重複
const ids = new Set(parks.map((park) => park.id));

if (ids.size !== parks.length) {
	throw new Error("公園 ID 有重複");
}

//輸出
const jsonContent = JSON.stringify(parks, null, 2);
writeFileSync("data/parks.json", jsonContent, "utf-8");

console.log(`成功輸出 ${parks.length} 筆公園資料`);
