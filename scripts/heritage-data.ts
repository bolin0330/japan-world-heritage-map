import type { Heritage } from '../src/types/heritage.ts'

// 登錄年、登錄基準、座標的核對頁面就是每筆的 unescoUrl。
// UNESCO 官網會擋自動讀取，所以資料取自各筆註明的來源，標 TODO 的需要人工核對。
// 介紹為自行撰寫的摘要，完整內容在 Phase 5 補上。

export const heritageData: Heritage[] = [
  {
    // 登錄年、基準、座標：https://en.wikipedia.org/wiki/Shiretoko_National_Park（座標已目視核對）
    // TODO: verify 登錄年與基準
    id: 'shiretoko',
    whcId: 1193,
    name: { zh: '知床', en: 'Shiretoko', ja: '知床' },
    description: {
      zh: '位於北海道東北端的半島與周邊海域，以海洋與陸地相互影響的生態系，以及棕熊、虎頭海鵰等野生動物聞名。',
      en: 'A peninsula and its surrounding sea at the north-eastern tip of Hokkaido, known for its linked marine and land ecosystems and for wildlife such as brown bears and Steller’s sea eagles.',
    },
    category: 'natural',
    region: 'main',
    lat: 44.1,
    lng: 145.183333,
    inscribedYear: 2005,
    criteria: ['ix', 'x'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1193',
  },
  {
    // 登錄年、基準、座標：https://en.wikipedia.org/wiki/Shirakami-Sanchi
    // TODO: verify 登錄年、基準、座標（Wikidata 另有一組座標 40.450278, 140.198611）
    id: 'shirakami-sanchi',
    whcId: 663,
    name: { zh: '白神山地', en: 'Shirakami-Sanchi', ja: '白神山地' },
    description: {
      zh: '橫跨青森縣與秋田縣的山地，保存著大片未經開發的日本山毛櫸原生林。',
      en: 'A mountain area across Aomori and Akita Prefectures that preserves a large virgin forest of Japanese beech.',
    },
    category: 'natural',
    region: 'main',
    lat: 40.47,
    lng: 140.13,
    inscribedYear: 1993,
    criteria: ['ix'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/663',
  },
  {
    // 座標：https://www.wikidata.org/wiki/Q874027（已目視核對）
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink3
    // TODO: verify 構成資產的英文名稱
    id: 'kyoto',
    whcId: 688,
    name: {
      zh: '古都京都的文化財',
      en: 'Historic Monuments of Ancient Kyoto (Kyoto, Uji and Otsu Cities)',
      ja: '古都京都の文化財（京都市、宇治市、大津市）',
    },
    description: {
      zh: '分布在京都市、宇治市與大津市的 17 處寺院、神社與城郭，呈現日本古都的木造建築與庭園文化。',
      en: 'Seventeen temples, shrines and a castle in Kyoto, Uji and Otsu that show the wooden architecture and garden culture of Japan’s former capital.',
    },
    category: 'cultural',
    region: 'main',
    lat: 35.060278,
    lng: 135.752778,
    inscribedYear: 1994,
    criteria: ['ii', 'iv'],
    components: [
      {
        zh: '賀茂別雷神社（上賀茂神社）',
        en: 'Kamowakeikazuchi-jinja (Kamigamo Shrine)',
        ja: '賀茂別雷神社（上賀茂神社）',
      },
      {
        zh: '賀茂御祖神社（下鴨神社）',
        en: 'Kamomioya-jinja (Shimogamo Shrine)',
        ja: '賀茂御祖神社（下鴨神社）',
      },
      { zh: '教王護國寺（東寺）', en: 'Kyo-o-gokoku-ji (To-ji)', ja: '教王護国寺（東寺）' },
      { zh: '清水寺', en: 'Kiyomizu-dera', ja: '清水寺' },
      { zh: '延曆寺', en: 'Enryaku-ji', ja: '延暦寺' },
      { zh: '醍醐寺', en: 'Daigo-ji', ja: '醍醐寺' },
      { zh: '仁和寺', en: 'Ninna-ji', ja: '仁和寺' },
      { zh: '平等院', en: 'Byodo-in', ja: '平等院' },
      { zh: '宇治上神社', en: 'Ujigami-jinja', ja: '宇治上神社' },
      { zh: '高山寺', en: 'Kozan-ji', ja: '高山寺' },
      { zh: '西芳寺', en: 'Saiho-ji', ja: '西芳寺' },
      { zh: '天龍寺', en: 'Tenryu-ji', ja: '天龍寺' },
      { zh: '鹿苑寺（金閣寺）', en: 'Rokuon-ji (Kinkaku-ji)', ja: '鹿苑寺（金閣寺）' },
      { zh: '慈照寺（銀閣寺）', en: 'Jisho-ji (Ginkaku-ji)', ja: '慈照寺（銀閣寺）' },
      { zh: '龍安寺', en: 'Ryoan-ji', ja: '龍安寺' },
      { zh: '本願寺（西本願寺）', en: 'Hongan-ji (Nishi Hongan-ji)', ja: '本願寺（西本願寺）' },
      { zh: '二條城', en: 'Nijo-jo', ja: '二条城' },
    ],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/688',
  },
  {
    // 登錄年、基準、座標：https://www.wikidata.org/wiki/Q188754（座標已目視核對）
    // TODO: verify 登錄年與基準
    id: 'himeji-jo',
    whcId: 661,
    name: { zh: '姬路城', en: 'Himeji-jo', ja: '姫路城' },
    description: {
      zh: '位於兵庫縣姬路市，是 17 世紀初日本木造城郭建築的代表，因潔白的外牆又稱「白鷺城」。',
      en: 'A castle in Himeji, Hyogo Prefecture, and a leading example of early 17th-century Japanese wooden castle architecture, also called the White Heron Castle for its white walls.',
    },
    category: 'cultural',
    region: 'main',
    lat: 34.839444,
    lng: 134.693611,
    inscribedYear: 1993,
    criteria: ['i', 'iv'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/661',
  },
  {
    // 登錄年、基準：https://whc.unesco.org/en/decisions/9173（2026 年第 48 屆世界遺產委員會）
    // 座標：提名文件 https://whc.unesco.org/document/219555，以構成資產 001 飛鳥宮跡代表整體
    // 構成資產：https://asukamura.com/asuka-fujiwara/ 與 https://en.wikipedia.org/wiki/Ancient_Capitals_of_Asuka_and_Fujiwara
    // TODO: verify 座標、構成資產的英文名稱
    id: 'asuka-fujiwara',
    whcId: 1757,
    name: {
      zh: '飛鳥・藤原的宮都',
      en: 'Ancient Capitals of Asuka and Fujiwara',
      ja: '飛鳥・藤原の宮都',
    },
    description: {
      zh: '位於奈良縣明日香村、橿原市與櫻井市的 19 處遺跡，包含宮殿、寺院與墳墓，見證 6 世紀末至 8 世紀初日本國家的形成。',
      en: 'Nineteen palace, temple and tomb sites in Asuka, Kashihara and Sakurai, Nara Prefecture, that bear witness to the formation of the Japanese state from the late 6th to the early 8th century.',
    },
    category: 'cultural',
    region: 'main',
    lat: 34.471944,
    lng: 135.820278,
    inscribedYear: 2026,
    criteria: ['ii', 'iii'],
    components: [
      { zh: '飛鳥宮跡', en: 'Asuka Palace Site', ja: '飛鳥宮跡' },
      { zh: '飛鳥京跡苑池', en: 'Asuka Pond Garden Site', ja: '飛鳥京跡苑池' },
      { zh: '飛鳥水落遺跡', en: 'Asuka Water Clock Site', ja: '飛鳥水落遺跡' },
      { zh: '酒船石遺跡', en: 'Sakafuneishi Ritual Site', ja: '酒船石遺跡' },
      { zh: '飛鳥寺跡', en: 'Asuka-dera Temple Site', ja: '飛鳥寺跡' },
      { zh: '橘寺跡', en: 'Tachibana-dera Temple Site', ja: '橘寺跡' },
      { zh: '山田寺跡', en: 'Yamada-dera Temple Site', ja: '山田寺跡' },
      { zh: '川原寺跡', en: 'Kawara-dera Temple Site', ja: '川原寺跡' },
      { zh: '檜隈寺跡', en: 'Hinokuma-dera Temple Site', ja: '檜隈寺跡' },
      { zh: '石舞台古墳', en: 'Ishibutai Mounded Tomb', ja: '石舞台古墳' },
      { zh: '菖蒲池古墳', en: 'Shobuike Mounded Tomb', ja: '菖蒲池古墳' },
      { zh: '牽牛子塚古墳', en: 'Kengoshizuka Mounded Tomb', ja: '牽牛子塚古墳' },
      { zh: '藤原宮跡', en: 'Fujiwara Palace Site', ja: '藤原宮跡' },
      { zh: '大官大寺跡', en: 'Daikandai-ji Temple Site', ja: '大官大寺跡' },
      { zh: '本藥師寺跡', en: 'Moto-Yakushi-ji Temple Site', ja: '本薬師寺跡' },
      {
        zh: '天武・持統天皇陵古墳',
        en: 'Mounded Tomb of Emperor Temmu and Empress Jito',
        ja: '天武・持統天皇陵古墳',
      },
      { zh: '中尾山古墳', en: 'Nakaoyama Mounded Tomb', ja: '中尾山古墳' },
      { zh: '龜虎古墳', en: 'Kitora Mounded Tomb', ja: 'キトラ古墳' },
      { zh: '高松塚古墳', en: 'Takamatsuzuka Mounded Tomb', ja: '高松塚古墳' },
    ],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1757',
  },
]
