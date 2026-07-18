/**
 * 约会信息配置
 * 邀请人可在此处自定义约会详情
 */
export interface DateConfig {
  inviter: string;
  invitee: string;
  inviteDate: string;
  time: string;
  content: string;
  customLocation: string;
  customFood: string;
  closingMessage: string;
  signature: string;
  amapKey: string;
}

export interface FoodOption {
  id: string;
  name: string;
  emoji: string;
}

export interface LocationOption {
  id: string;
  name: string;
  emoji: string;
}

export const dateConfig: DateConfig = {
  inviter: "你的他",
  invitee: "最爱的你",
  inviteDate: "2026.07.18",
  time: "2026年7月20日（周日）\n下午 5:30",
  content: "一起吃顿好吃的，然后慢慢散步聊聊天～",
  customLocation: "你说了算，我都听你的",
  customFood: "你选你选，我请客！",
  closingMessage: "已经开始期待见到你了",
  signature: "想和你一起吃饭的 · 他",
  amapKey: "",
};

export const foodOptions: FoodOption[] = [
  { id: "pizza", name: "披萨", emoji: "🍕" },
  { id: "sushi", name: "寿司", emoji: "🍣" },
  { id: "hotpot", name: "火锅", emoji: "🍲" },
  { id: "bbq", name: "烧肉", emoji: "🍖" },
  { id: "dimSum", name: "早茶", emoji: "🥟" },
  { id: "ramen", name: "拉面", emoji: "🍜" },
  { id: "malatang", name: "麻辣烫", emoji: "🥘" },
  { id: "crayfish", name: "小龙虾", emoji: "🦞" },
  { id: "other", name: "其他", emoji: "🍱" },
];

export const locationOptions: LocationOption[] = [
  { id: "cafe", name: "咖啡馆", emoji: "☕" },
  { id: "restaurant", name: "餐厅", emoji: "🍽️" },
  { id: "cinema", name: "电影院", emoji: "🎬" },
  { id: "park", name: "公园", emoji: "🌳" },
  { id: "mall", name: "商场", emoji: "🛍️" },
  { id: "beach", name: "海边", emoji: "🏖️" },
  { id: "gallery", name: "展览馆", emoji: "🖼️" },
  { id: "myPlace", name: "我家附近", emoji: "🏠" },
  { id: "other", name: "其他", emoji: "📍" },
];

/**
 * 拒绝按钮俏皮提示文案
 */
export const rejectMessages: string[] = [
  "再想想嘛~",
  "真的要拒绝我吗？",
  "不可以哦！",
  "哼，不许拒绝！",
  "再点我也没用~",
  "你舍得吗？❤",
  "我不管，你只能接受！",
  "拒绝无效，重新考虑一下？",
  "小傻瓜，怎么会想拒绝我呢~",
  "答案只有一个：接受 ❤",
];
