export type BoxItem = {
  id: string;
  code: string;
  name: string;
  tone: string;
  line: string;
  badge: string;
  hidden: boolean;
};

export const SERIES_NAME = "花绒精灵";
export const SERIES_TOTAL = 7;

// 6 款常规 + 1 款隐藏，全部只做展示性收集，不涉及售卖、兑换或概率说明
export const BOX_ITEMS: BoxItem[] = [
  {
    id: "S1",
    code: "S1",
    name: "晨露",
    tone: "白梅 · 露水釉",
    line: "花冠上还挂着一点晨露，走路很轻",
    badge: "S",
    hidden: false,
  },
  {
    id: "S2",
    code: "S2",
    name: "薄雾",
    tone: "雾紫 · 纱罗纹",
    line: "说话声音很轻，喜欢在雾里站一会",
    badge: "R",
    hidden: false,
  },
  {
    id: "S3",
    code: "S3",
    name: "晚霞",
    tone: "蜜桃 · 落霞粉",
    line: "裙摆会沾一点晚霞的颜色",
    badge: "R",
    hidden: false,
  },
  {
    id: "S4",
    code: "S4",
    name: "晴雪",
    tone: "银月 · 初雪白",
    line: "雪落在肩上也不躲，笑起来很亮",
    badge: "A",
    hidden: false,
  },
  {
    id: "S5",
    code: "S5",
    name: "灯芯",
    tone: "琥珀 · 暖灯金",
    line: "手里总提着一盏小灯，走夜路不慌",
    badge: "A",
    hidden: false,
  },
  {
    id: "S6",
    code: "S6",
    name: "绯樱",
    tone: "樱粉 · 落瓣纹",
    line: "路过树下一定要停一下，捡几片花瓣",
    badge: "R",
    hidden: false,
  },
  {
    id: "SSS",
    code: "SSS",
    name: "鎏金",
    tone: "隐藏款 · 金箔浮雕",
    line: "整只盒子换成金色，出现得很少",
    badge: "S",
    hidden: true,
  },
];

export const REGULAR_ITEMS = BOX_ITEMS.filter((item) => !item.hidden);

export function isBoxId(value?: string) {
  return BOX_ITEMS.some((item) => item.id === value);
}

export function findBox(id?: string) {
  return BOX_ITEMS.filter((item) => item.id === id)[0];
}

export function revealLabel(item: BoxItem) {
  return item.hidden ? `${item.name} · 隐藏款` : `${item.code} · ${item.name}`;
}
