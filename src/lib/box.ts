const CDN = "https://lf-aihub.douyinpic.com/obj/developer/card_7724351860064586496_ext";
const IMG = `${CDN}/imagex-q75`;

export type BoxItem = {
  id: string;
  code: string;
  name: string;
  tone: string;
  line: string;
  badge: string;
  hidden: boolean;
  image: string;
};

export const SERIES_NAME = "花绒精灵";
export const SERIES_TOTAL = 7;

// 6 款常规 + 1 款隐藏，只做展示性图鉴，不涉及售卖、兑换或概率说明
export const BOX_ITEMS: BoxItem[] = [
  {
    id: "S1",
    code: "S1",
    name: "晨露",
    tone: "白梅 · 露水釉",
    line: "花冠上还挂着一点晨露，走路很轻",
    badge: "S",
    hidden: false,
    image: `${IMG}/da92cc7651bb.png`,
  },
  {
    id: "S2",
    code: "S2",
    name: "薄雾",
    tone: "雾紫 · 纱罗纹",
    line: "说话声音很轻，喜欢在雾里站一会",
    badge: "R",
    hidden: false,
    image: `${IMG}/fa19e9de91c2.png`,
  },
  {
    id: "S3",
    code: "S3",
    name: "晚霞",
    tone: "蜜桃 · 落霞粉",
    line: "裙摆会沾一点晚霞的颜色",
    badge: "R",
    hidden: false,
    image: `${IMG}/fb51e50c18d6.png`,
  },
  {
    id: "S4",
    code: "S4",
    name: "晴雪",
    tone: "银月 · 初雪白",
    line: "雪落在肩上也不躲，笑起来很亮",
    badge: "A",
    hidden: false,
    image: `${IMG}/84e0a0f3a1a6.png`,
  },
  {
    id: "S5",
    code: "S5",
    name: "灯芯",
    tone: "琥珀 · 暖灯金",
    line: "手里总提着一盏小灯，走夜路不慌",
    badge: "A",
    hidden: false,
    image: `${IMG}/3c0d181029aa.png`,
  },
  {
    id: "S6",
    code: "S6",
    name: "绯樱",
    tone: "樱粉 · 落瓣纹",
    line: "路过树下一定要停一下，捡几片花瓣",
    badge: "R",
    hidden: false,
    image: `${IMG}/32088fc641bb.png`,
  },
  {
    id: "SSS",
    code: "SSS",
    name: "鎏金",
    tone: "隐藏款 · 金箔浮雕",
    line: "整只盒子换成金色，出现得很少",
    badge: "S",
    hidden: true,
    image: `${CDN}/c9de243d444a.png`,
  },
];

export const REGULAR_ITEMS = BOX_ITEMS.filter((item) => !item.hidden);

export function findBox(id?: string) {
  return BOX_ITEMS.filter((item) => item.id === id)[0];
}

export function revealLabel(item: BoxItem) {
  return item.hidden ? `${item.name} · 隐藏款` : `${item.code} · ${item.name}`;
}
