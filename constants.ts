import { Question, AnimalResult, MarketingAssets } from './types';

export const APP_TITLE = "異世界求生記";
export const APP_SUBTITLE = "你是哪種「職場壓力型動物」？";
export const PRODUCT_URL = "https://bit.ly/4roR6Nn";

// 12 Situational Questions based on the new spec
export const QUESTIONS: Question[] = [
  {
    id: 1,
    scenario: "你一覺醒來發現自己身處陌生森林，你的第一個念頭是？",
    options: [
      { text: "「太酷了！先探索周遭環境。」", score: 1 },
      { text: "「我該如何找到食物和水？」", score: 3 },
      { text: "「我怎麼會在這裡？只想找個地方先躺下。」", score: 5 },
    ],
  },
  {
    id: 2,
    scenario: "面對突發的 Deadline（異世界魔王來襲），你會怎麼做？",
    options: [
      { text: "像水流繞過石頭，保持平靜處理。", score: 1 },
      { text: "感到焦慮，但能透過休息調整。", score: 3 },
      { text: "像引爆鞭炮，心跳加速、難以專注。", score: 5 },
    ],
  },
  {
    id: 3,
    scenario: "當夜晚來臨，森林裡傳來未知聲響，你會怎麼做？",
    options: [
      { text: "保持警惕，但能平靜地準備休息。", score: 1 },
      { text: "焦慮地緊盯著周圍，難以入眠。", score: 3 },
      { text: "乾脆整晚保持清醒，因為知道自己睡不著。", score: 5 },
    ],
  },
  {
    id: 4,
    scenario: "你發現自己獲得了一項「異世界技能」，它可能是？",
    options: [
      { text: "「體力無限」或「快速學習能力」。", score: 1 },
      { text: "「與人溝通的魅力」或「快速治癒外傷」。", score: 3 },
      { text: "「快速入眠的能力」或「隱形能力」。", score: 5 },
    ],
  },
  {
    id: 5,
    scenario: "遇到魔物時，你的戰鬥風格傾向是？",
    options: [
      { text: "冷靜分析弱點，精確打擊。", score: 1 },
      { text: "感到恐懼，但會邊喊邊衝，用蠻力應對。", score: 3 },
      { text: "傾向躲在隊友身後，希望戰鬥快點結束。", score: 5 },
    ],
  },
  {
    id: 6,
    scenario: "經過一場惡戰，你需要多久恢復體力？",
    options: [
      { text: "隔天就能滿血復活。", score: 1 },
      { text: "必須好好睡一整天，但身體仍感痠痛。", score: 3 },
      { text: "身體恢復緩慢，小傷口也會拖很久。", score: 5 },
    ],
  },
  {
    id: 7,
    scenario: "你會優先尋找哪種裝備？",
    options: [
      { text: "能提升速度或力量的裝備。", score: 1 },
      { text: "能立即帶來飽足感的珍貴食物或飲料。", score: 3 },
      { text: "能提升防禦力，或讓自己隱藏起來的裝備。", score: 5 },
    ],
  },
  {
    id: 8,
    scenario: "當事情發展不如預期時，你會怎麼做？",
    options: [
      { text: "立即調整計畫，找出替代方案。", score: 1 },
      { text: "感到沮喪、煩躁，可能會對隊友抱怨。", score: 3 },
      { text: "壓抑下來，假裝沒事，但內心感到極度內耗。", score: 5 },
    ],
  },
  {
    id: 9,
    scenario: "關於「人際關係」？ (進入異世界村落，你如何與村民互動？)",
    options: [
      { text: "主動交流情報，建立互信。", score: 1 },
      { text: "擔心被欺騙，不斷觀察和測試對方。", score: 3 },
      { text: "避免不必要的接觸，覺得應付人很累。", score: 5 },
    ],
  },
  {
    id: 10,
    scenario: "你認為自己最需要克服的「弱點」是？",
    options: [
      { text: "經驗不足或技能不夠。", score: 1 },
      { text: "容易情緒化或過度緊張。", score: 3 },
      { text: "總覺得身體很沉重或缺乏動力。", score: 5 },
    ],
  },
  {
    id: 11,
    scenario: "你身上帶的補給品快用完了，你會？",
    options: [
      { text: "嚴格規劃配給，尋找新來源。", score: 1 },
      { text: "感到強烈的焦慮，忍不住想馬上用掉剩下的。", score: 3 },
      { text: "覺得反正都要死了，乾脆一次用完。", score: 5 },
    ],
  },
  {
    id: 12,
    scenario: "你的「週末行程」偏好？ (在異世界獲得難得的休息日)",
    options: [
      { text: "安排戶外活動或學習新事物。", score: 1 },
      { text: "必須睡到中午，才能勉強恢復一點體力。", score: 3 },
      { text: "只想躺平，但躺著時思緒仍在工作。", score: 5 },
    ],
  },
];

// 8 Animal Results based on score ranges (Total 12-60)
// Ranges: 12-17, 18-23, 24-29, 30-35, 36-41, 42-47, 48-53, 54-60
export const ANIMAL_RESULTS: AnimalResult[] = [
  {
    name: "佛系水豚 (Zen Capybara)",
    range: [12, 17],
    imageUrl: "https://i.postimg.cc/pdsYXSL3/Gemini-Generated-Image-hdraiehdraiehdra.png",
    diagnosis: "「心靈防禦滿點，任何攻擊都無效。」S 級心靈大師。",
    warning: "你的皮質醇極低，對壓力免疫。但過度安逸可能讓你對危險失去警覺，錯過升級機會。",
    solution: "保持現狀，或者用【南非醉茄】作為日常保養，維持最佳狀態。",
    bestFriend: "樂天柴犬",
    cta: "保持最佳狀態！立即領取專屬保養神裝。"
  },
  {
    name: "樂天柴犬 (Happy Shiba)",
    range: [18, 23],
    imageUrl: "https://i.postimg.cc/FHZ0D630/Gemini-Generated-Image-walhadwalhadwalh.png",
    diagnosis: "「精力充沛，工作就是遊戲。」陽光型冒險者。",
    warning: "你能從工作中找到樂趣，但偶爾的體力透支會累積，別讓熱情燒過頭導致突然熄火。",
    solution: "【南非醉茄】能幫你儲存備用能量，讓你不怕臨時加班的挑戰，續航力更持久。",
    bestFriend: "佛系水豚",
    cta: "能量不中斷！領取你的異世界續航藥水。"
  },
  {
    name: "緊繃貓頭鷹 (Tense Owl)",
    range: [24, 29],
    imageUrl: "https://i.postimg.cc/FRfcFsqk/Gemini-Generated-Image-7d4oeb7d4oeb7d4o.png",
    diagnosis: "「眾人皆睡我獨醒。」大腦停不下來的高智商法師。",
    warning: "你的「GABA 放鬆訊號」快速耗竭，導致你雖然能入睡，但睡眠品質極淺，像電腦沒有完全關機一樣。",
    solution: "你需要【GABA】作為大腦的停止鍵，提供極速放鬆信號；搭配【南非醉茄】建立長期抗壓體質。",
    bestFriend: "苦命老牛",
    cta: "按下大腦停止鍵！領取貓頭鷹專屬安睡裝備。"
  },
  {
    name: "驚弓之鹿 (Startled Deer)",
    range: [30, 35],
    imageUrl: "https://i.postimg.cc/jd6fS18F/Gemini-Generated-Image-una2hhuna2hhuna2.png",
    diagnosis: "「剛才有什麼聲音！？」高敏感的偵查兵。",
    warning: "急性焦慮頻發，神經隨時緊繃。一點風吹草動就會引發 GABA 水平驟降，導致心悸與不安。",
    solution: "你需要【GABA】隨身急救，快速撫平突如其來的驚慌；並用【南非醉茄】長期穩定神經。",
    bestFriend: "武裝刺蝟",
    cta: "別再自己嚇自己！領取你的定心丸與勇氣護盾。"
  },
  {
    name: "武裝刺蝟 (Armored Hedgehog)",
    range: [36, 41],
    imageUrl: "https://i.postimg.cc/rpsRgwqH/Gemini-Generated-Image-h6t6uhh6t6uhh6t6.png",
    diagnosis: "「別靠近我！」外表強硬的防禦型戰士。",
    warning: "為了生存你時刻豎起尖刺，長期防禦姿態讓皮質醇居高不下，容易導致全身慢性發炎與痠痛。",
    solution: "【南非醉茄】能有效降低防禦性皮質醇，幫你卸下沈重的武裝，讓你不需要時刻處於「戰或逃」的狀態。",
    bestFriend: "驚弓之鹿",
    cta: "卸下防備也能生存！試試這款減壓防禦藥水。"
  },
  {
    name: "苦命老牛 (Weary Ox)",
    range: [42, 47],
    imageUrl: "https://i.postimg.cc/bNPGWTyX/Gemini-Generated-Image-gh2o2tgh2o2tgh2o.pngF",
    diagnosis: "「我一個人扛就行。」責任感過重的團隊坦克。",
    warning: "典型的慢性疲勞症候群。你默默耕耘，但皮質醇長期過高已開始侵蝕你的免疫系統與記憶力。",
    solution: "【南非醉茄】是你的生命之水，能從根源調節壓力荷爾蒙，修復你長期耗損的腎上腺。",
    bestFriend: "緊繃貓頭鷹",
    cta: "隊長，該補血了！領取你的體力恢復神裝。"
  },
  {
    name: "暴躁樹懶 (Grumpy Sloth)",
    range: [48, 53],
    imageUrl: "https://i.postimg.cc/HLFn20Zb/Gemini-Generated-Image-8sifzi8sifzi8sif.png",
    diagnosis: "「我不是懶，是能量耗盡。」慢性皮質醇過高的 S 級探險家。",
    warning: "你的皮質醇長期飆升，導致白天無力、晚上卻在半夜 3 點驚醒，像體內有警報器響個不停。",
    solution: "你需要【南非醉茄】幫皮質醇降速，從根源退出備戰模式；搭配【GABA】協助啟動放鬆開關。",
    bestFriend: "驚弓之鹿",
    cta: "終結慢性疲勞！立即領取樹懶專屬復活藥水。"
  },
  {
    name: "闇黑巨龍 (Dark Dragon)",
    range: [54, 60],
    imageUrl: "https://i.postimg.cc/X7xvh61p/Gemini-Generated-Image-oqxju3oqxju3oqxj.png",
    diagnosis: "「我要燒光這一切！」壓力破表的毀滅級魔王。",
    warning: "警告！你正處於極度危險的 Burnout 邊緣，情緒調節系統失靈，隨時可能發生身心崩潰。",
    solution: "這是緊急情況！立刻使用【GABA】進行情緒急救滅火，並長期服用【南非醉茄】重建崩塌的壓力調節系統。",
    bestFriend: "暴躁樹懶",
    cta: "這是你的緊急滅火器！30天無感全額退費。"
  },
];

export const MARKETING_ASSETS: MarketingAssets = {
  adCopy: `【🔥 年度最準！免費測驗】你不是睡不好，只是不知道你的壓力是哪種「動物」在搞鬼！
.
你的睡眠問題，是來自「皮質醇慢性疲勞」還是「GABA 急性焦慮」？
別再只吃單一成分！
.
🐲 找出你是「暴躁樹懶」還是「緊繃貓頭鷹」
🛡️ 領取專屬的治本+治標雙效壓力調適解方！
.
👉 點擊立即啟程診斷，獲得你的異世界專屬裝備！
#心理測驗 #異世界 #職場生存 #壓力山大 #GABA #南非醉茄`,
  promoTagline: "🛡️ 30 天有感保證。無效？全額退款！我們對產品的科學基礎深具信心。立即領取專屬優惠，開啟你的壓力調適新旅程！"
};