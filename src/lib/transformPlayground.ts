import type { RawPlayground, Park } from "../types/park";

export function transformPlayground(raw: RawPlayground): Park {
  return {
    name: raw.公園名稱,
    district: raw.行政區,
    managementUnit: raw.管理單位,
    equipment: {
      combination: Number(raw.組合遊具數量),
      slide: Number(raw.磨石滑梯數量),
      swing: Number(raw.鞦韆數量),
      seesaw: Number(raw.翹翹板數量),
      rocking: Number(raw.搖搖樂數量),
      climbing: Number(raw.攀爬組數量),
      sandbox: Number(raw.戲沙坑數量),
      swingingRope: Number(raw.擺盪船索數量),
      other: Number(raw.其他數量),
    },
    coordinates:
      raw.X坐標 !== "" && raw.Y坐標 !== ""
        ? {
            x: Number(raw.X坐標),
            y: Number(raw.Y坐標),
          }
        : null,
  };
}