import type { Heritage, LocalizedText } from '../src/types/heritage.ts'

// 登錄年、登錄基準、座標的核對頁面就是每筆的 unescoUrl。
// UNESCO 官網會擋自動讀取，所以資料取自各筆註明的來源，標 TODO 的需要人工核對。
// prefectures：第一個是地圖標點所在的縣市，以座標比對國土數值資訊（N03 行政區域）的縣界；
//   跨縣的其餘縣市依各筆 description、overview 與構成資產所在地。
//   hover 時若全部縣市在同一個地方就全部列出，跨多個地方只顯示標點所在的縣市。
// description 是 tooltip 用的一句話摘要，overview 是詳細頁的完整介紹，都是自行改寫。

/** 每列依序是中文、英文、日文。 */
function toComponents(rows: [zh: string, en: string, ja: string][]): LocalizedText[] {
  return rows.map(([zh, en, ja]) => ({ zh, en, ja }))
}

export const heritageData: Heritage[] = [
  {
    // 登錄年、基準：與 UNESCO 一致（https://whc.unesco.org/en/statesparties/jp）
    // 座標：https://en.wikipedia.org/wiki/Shiretoko_National_Park（已目視核對）
    id: 'shiretoko',
    whcId: 1193,
    name: { zh: '知床國家公園', en: 'Shiretoko National Park', ja: '知床国立公園' },
    description: {
      zh: '位於北海道東北端的半島與周邊海域，以海洋與陸地相互影響的生態系，以及棕熊、虎頭海鵰等野生動物聞名。',
      en: 'A peninsula and its surrounding sea at the north-eastern tip of Hokkaido, known for its linked marine and land ecosystems and for wildlife such as brown bears and Steller’s sea eagles.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，已核對，無數字或年代主張
    overview: {
      zh: '知床半島位於北海道東北端，名稱源自愛奴語，意思是「大地的盡頭」。冬季流冰南下至此，是北半球能見到海冰的緯度最低的地區之一，流冰帶來的豐富浮游生物，支撐起海洋與陸地緊密相連的食物鏈。\n\n鮭魚與鱒魚沿河洄游產卵，成為棕熊、毛腿漁鴞與虎頭海鵰等動物的食物，周邊海域也有海豹與鯨豚出沒。半島大部分地區沒有道路，保留了原始的自然環境。',
      en: 'The Shiretoko Peninsula lies at the north-eastern tip of Hokkaido; its name comes from an Ainu word meaning “the end of the earth”. In winter, drift ice reaches its coast, one of the lowest latitudes in the Northern Hemisphere where sea ice forms, and the plankton it brings supports a food web that links the sea and the land.\n\nSalmon and trout swim up its rivers to spawn, feeding brown bears, Blakiston’s fish owls and Steller’s sea eagles, while seals, whales and dolphins live in the surrounding waters. Most of the peninsula has no roads and remains largely untouched.',
    },
    category: 'natural',
    region: 'main',
    prefectures: ['hokkaido'],
    lat: 44.1,
    lng: 145.183333,
    inscribedYear: 2005,
    criteria: ['ix', 'x'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:140829_Track_Near_Furepe_Falls_Shiretoko_Hokkaido_Japan00s3.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/140829_Track_Near_Furepe_Falls_Shiretoko_Hokkaido_Japan00s3.jpg/1280px-140829_Track_Near_Furepe_Falls_Shiretoko_Hokkaido_Japan00s3.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/140829_Track_Near_Furepe_Falls_Shiretoko_Hokkaido_Japan00s3.jpg/500px-140829_Track_Near_Furepe_Falls_Shiretoko_Hokkaido_Japan00s3.jpg',
        author: '663highland',
        license: 'CC BY 2.5',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:140829_Track_Near_Furepe_Falls_Shiretoko_Hokkaido_Japan00s3.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/25_Shiretoko.png，縮成 192px WebP
    illustration: '/illustrations/shiretoko.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1193',
  },
  {
    // 登錄年、基準：與 UNESCO 一致（https://whc.unesco.org/en/statesparties/jp）
    // 座標：N40°27′09″ E140°06′56″（使用者從來源核對後提供），換算為 40.4525, 140.1156
    id: 'shirakami-sanchi',
    whcId: 663,
    name: { zh: '白神山地', en: 'Shirakami-Sanchi', ja: '白神山地' },
    description: {
      zh: '橫跨青森縣與秋田縣的山地，保存著大片未經開發的日本山毛櫸原生林。',
      en: 'A mountain area across Aomori and Akita Prefectures that preserves a large virgin forest of Japanese beech.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，已核對，無數字或年代主張
    overview: {
      zh: '白神山地橫跨青森縣與秋田縣，保存著東亞規模最大、幾乎未受人為干擾的日本山毛櫸原生林。這種森林在最後一次冰期結束後曾廣泛覆蓋日本北部的山地，如今多已消失。\n\n多雪的氣候孕育出穩定的山毛櫸森林生態系，林中棲息著亞洲黑熊、日本獼猴、日本鬣羚與黑啄木鳥等動物。核心區域禁止開發，進入須事先申請。',
      en: 'Shirakami-Sanchi, straddling Aomori and Akita Prefectures, preserves the largest virgin forest of Japanese beech remaining in East Asia. Forests like this covered the mountains of northern Japan after the last ice age, but most have since disappeared.\n\nHeavy snowfall sustains a stable beech forest ecosystem that is home to Asian black bears, Japanese macaques, Japanese serows and black woodpeckers. The core area is closed to development, and entry requires prior permission.',
    },
    category: 'natural',
    region: 'main',
    prefectures: ['aomori', 'akita'],
    lat: 40.4525,
    lng: 140.1156,
    inscribedYear: 1993,
    criteria: ['ix'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Sirakami_santi.JPG
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Sirakami_santi.JPG/1280px-Sirakami_santi.JPG',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Sirakami_santi.JPG/500px-Sirakami_santi.JPG',
        author: 'らんで',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sirakami_santi.JPG',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/24_Shirakami-Sanchi.png，縮成 192px WebP
    illustration: '/illustrations/shirakami-sanchi.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/663',
  },
  {
    // 座標：https://www.wikidata.org/wiki/Q874027（已目視核對）
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink3
    // 構成資產英文名稱：已與 UNESCO 核對；鹿苑寺、慈照寺、本願寺的括號別名為本專案所加，與中日文的括號對應（UNESCO 無括號）
    id: 'kyoto',
    whcId: 688,
    name: {
      zh: '古都京都的文化財',
      en: 'Historic Monuments of Ancient Kyoto',
      ja: '古都京都の文化財',
    },
    description: {
      zh: '分布在京都市、宇治市與大津市的 17 處寺院、神社與城郭，呈現日本古都的木造建築與庭園文化。',
      en: 'Seventeen temples, shrines and a castle in Kyoto, Uji and Otsu that show the wooden architecture and garden culture of Japan’s former capital.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '794 年遷都平安京後，京都作為天皇居住的首都長達一千多年，也是日本宗教、文化與工藝的中心。市中心雖屢遭戰火，周圍山麓的大型寺院、山莊與庭園卻得以保存下來。\n\n構成資產包括清水寺、延曆寺、金閣寺、銀閣寺、平等院與二條城等 17 處寺社與城郭，分布在京都市、宇治市與滋賀縣大津市。這些建築與庭園呈現了日本木造建築與造園藝術在各個時代的發展，對日本乃至海外的庭園設計影響深遠。',
      en: 'After the capital moved to Heian-kyo in 794, Kyoto remained the imperial capital for more than a thousand years and was the centre of Japanese religion, culture and craftsmanship. Although the city centre was repeatedly damaged by war, great temples, villas and gardens on the surrounding hillsides survived.\n\nThe 17 component parts, in Kyoto, Uji and Otsu, include Kiyomizu-dera, Enryaku-ji, Kinkaku-ji, Ginkaku-ji, Byodo-in and Nijo Castle. Together they trace the development of Japanese wooden architecture and garden design, which has influenced gardens in Japan and around the world.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['kyoto', 'shiga'],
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
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Kinkakuji_2004-09-21.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Kinkakuji_2004-09-21.jpg/1280px-Kinkakuji_2004-09-21.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Kinkakuji_2004-09-21.jpg/500px-Kinkakuji_2004-09-21.jpg',
        author: 'Keith Pomakis',
        license: 'CC BY-SA 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kinkakuji_2004-09-21.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/03_Kinkaku-ji_Kyoto.png，縮成 192px WebP
    illustration: '/illustrations/kyoto.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/688',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlink2
    // 座標：https://www.wikidata.org/wiki/Q188754（已目視核對）
    id: 'himeji-jo',
    whcId: 661,
    name: { zh: '姬路城', en: 'Himeji-jo', ja: '姫路城' },
    description: {
      zh: '位於兵庫縣姬路市，是 17 世紀初日本木造城郭建築的代表，因潔白的外牆又稱「白鷺城」。',
      en: 'A castle in Himeji, Hyogo Prefecture, and a leading example of early 17th-century Japanese wooden castle architecture, also called the White Heron Castle for its white walls.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '姬路城位於兵庫縣姬路市，現存的主要建築多完成於 17 世紀初，是日本現存城郭中規模最大、保存最完整的代表。經過多次整修，主要建築的原貌仍完整保留。\n\n大天守與三座小天守以走廊相連，層層疊疊的屋頂搭配白色灰泥外牆，宛如展翅的白鷺，因此又稱「白鷺城」。迷宮般的通道、城門與石垣兼具防禦機能與美感，被視為日本城郭建築的巔峰。',
      en: 'Himeji Castle in Hyogo Prefecture, whose main buildings largely date from the early 17th century, is the largest and best-preserved surviving Japanese castle. Despite several restoration campaigns, its principal structures remain intact.\n\nIts main keep and three smaller keeps are linked by corridors, and the layered roofs and white plastered walls resemble a heron taking flight, giving it the name White Heron Castle. Its maze of paths, gates and stone walls combines defence with beauty, and it is regarded as the pinnacle of Japanese castle architecture.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['hyogo'],
    lat: 34.839444,
    lng: 134.693611,
    inscribedYear: 1993,
    criteria: ['i', 'iv'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Himeji_castle_in_may_2015.jpg/1280px-Himeji_castle_in_may_2015.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Himeji_castle_in_may_2015.jpg/500px-Himeji_castle_in_may_2015.jpg',
        author: 'Nikos Kitsakis',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/02_Himeji_Castle.png，縮成 192px WebP
    illustration: '/illustrations/himeji-jo.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/661',
  },
  {
    // 登錄年、基準：https://whc.unesco.org/en/decisions/9173（2026 年第 48 屆世界遺產委員會）
    // 座標：提名文件 https://whc.unesco.org/document/219555，以構成資產 001 飛鳥宮跡代表整體
    // 構成資產：https://asukamura.com/asuka-fujiwara/ 與 https://en.wikipedia.org/wiki/Ancient_Capitals_of_Asuka_and_Fujiwara
    // 登錄年（2026 年 7 月，asukamura.com）、基準 (ii)(iii)（使用者提供 UNESCO 原文）、19 處名稱與座標皆已核對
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
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '6 世紀末至 8 世紀初，奈良盆地南部的飛鳥與藤原地區是日本的政治與文化中心。這段時期，日本吸收中國與朝鮮半島的制度、佛教與技術，逐步建立以天皇為中心的中央集權國家。\n\n19 處構成資產分為宮殿與官衙遺跡、佛教寺院遺跡及古墳三類，包括飛鳥宮跡、藤原宮跡、飛鳥寺跡，以及繪有壁畫的高松塚古墳與龜虎古墳。藤原京是日本早期仿照中國都城、規劃棋盤式街道的都城之一，710 年遷都平城京（奈良）後走入歷史。',
      en: 'From the late 6th to the early 8th century, the Asuka and Fujiwara area in the southern Nara Basin was the political and cultural centre of Japan. During this period Japan adopted institutions, Buddhism and technology from China and the Korean Peninsula and built a centralised state headed by the emperor.\n\nThe 19 component parts are palace and government office sites, Buddhist temple sites and mounded tombs, including the Asuka and Fujiwara Palace Sites, the Asuka-dera Temple Site and the painted Takamatsuzuka and Kitora tombs. Fujiwara-kyo was one of Japan’s early capitals laid out on a Chinese-style street grid; it was abandoned when the capital moved to Heijo-kyo (Nara) in 710.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['nara'],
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
      { zh: '大官大寺跡', en: 'Daikandaiji Temple Site', ja: '大官大寺跡' },
      { zh: '本藥師寺跡', en: 'Motoyakushiji Temple Site', ja: '本薬師寺跡' },
      {
        zh: '天武・持統天皇陵古墳',
        en: 'Mounded Tomb of Emperor Temmu and Empress Jito',
        ja: '天武・持統天皇陵古墳',
      },
      { zh: '中尾山古墳', en: 'Nakaoyama Mounded Tomb', ja: '中尾山古墳' },
      { zh: '龜虎古墳', en: 'Kitora Mounded Tomb', ja: 'キトラ古墳' },
      { zh: '高松塚古墳', en: 'Takamatsuzuka Mounded Tomb', ja: '高松塚古墳' },
    ],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Takamat1.jpg
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Takamat1.jpg',
        thumbnailUrl:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Takamat1.jpg/500px-Takamat1.jpg',
        author: 'Unknown author',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Takamat1.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/22_Asuka-Fujiwara.png，縮成 192px WebP
    illustration: '/illustrations/asuka-fujiwara.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1757',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink1
    // 座標：法隆寺，與 Wikidata https://www.wikidata.org/wiki/Q1333799 一致，與 UNESCO 代表點相距約 22 m
    id: 'horyu-ji',
    whcId: 660,
    name: {
      zh: '法隆寺地區的佛教建築物',
      en: 'Buddhist Monuments in the Horyu-ji Area',
      ja: '法隆寺地域の仏教建造物',
    },
    description: {
      zh: '位於奈良縣斑鳩町，包含法隆寺與法起寺，其中有建於 7、8 世紀、世界現存最古老的木造建築。',
      en: 'The temples of Horyu-ji and Hokki-ji in Ikaruga, Nara Prefecture, including 7th- and 8th-century buildings that are among the oldest surviving wooden structures in the world.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '法隆寺地區的佛教建築物位於奈良縣斑鳩町，由法隆寺與法起寺的 48 棟建築組成，其中有些建於 7 世紀末至 8 世紀初，是世界現存最古老的木造建築之一。\n\n法隆寺相傳由聖德太子創建。這些建築建於佛教傳入日本後不久，反映了日本吸收中國建築樣式、並逐漸發展出獨特風格的過程，對後來日本的寺院建築影響深遠。',
      en: 'The Buddhist monuments of Horyu-ji and Hokki-ji in Ikaruga, Nara Prefecture, comprise 48 buildings, some dating from the late 7th or early 8th century and among the oldest surviving wooden buildings in the world.\n\nHoryu-ji is traditionally said to have been founded by Prince Shotoku. Built shortly after Buddhism reached Japan, the monuments show how Chinese architecture was adapted into a distinctly Japanese style, and they greatly influenced later temple architecture in Japan.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['nara'],
    lat: 34.614275,
    lng: 135.734236,
    inscribedYear: 1993,
    criteria: ['i', 'ii', 'iv', 'vi'],
    components: toComponents([
      ['法隆寺', 'Horyu-ji', '法隆寺'],
      ['法起寺', 'Hokki-ji', '法起寺'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Horyu-ji10s3200.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Horyu-ji10s3200.jpg/1280px-Horyu-ji10s3200.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Horyu-ji10s3200.jpg/500px-Horyu-ji10s3200.jpg',
        author: '663highland',
        license: 'CC BY 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Horyu-ji10s3200.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/01_Himeji_Castle.png（畫的是五重塔，用於法隆寺），縮成 192px WebP
    illustration: '/illustrations/horyu-ji.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/660',
  },
  {
    // 登錄年、基準：與 UNESCO 一致（https://whc.unesco.org/en/statesparties/jp）
    // 座標：Wikidata 代表點 https://www.wikidata.org/wiki/Q242176，與 UNESCO 定期報告的代表點相距約 2.87 km
    id: 'yakushima',
    whcId: 662,
    name: { zh: '屋久島國家公園', en: 'Yakushima National Park', ja: '屋久島国立公園' },
    description: {
      zh: '九州南方的島嶼，從海岸的亞熱帶植物到高山植被呈現明顯的垂直分布，並有樹齡逾千年的屋久杉。',
      en: 'An island south of Kyushu where vegetation changes from subtropical coast to high mountains, home to Japanese cedars more than 1,000 years old.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '屋久島位於九州南方約 60 公里的海上，島上山峰高度接近 2,000 公尺。從海岸的亞熱帶植物、山腰的溫帶雨林到山頂的高山植被，呈現北半球罕見的垂直植被分布。\n\n島上雨量豐沛，生長著大量稱為「屋久杉」的日本柳杉，其中有樹齡超過千年的巨木，最著名的是繩文杉。世界遺產範圍約佔全島面積的五分之一。',
      en: 'Yakushima lies about 60 km south of Kyushu, with peaks approaching 2,000 m. Its vegetation changes from subtropical plants on the coast to temperate rainforest and then high moorland near the summits, a vertical sequence rare in the Northern Hemisphere.\n\nHeavy rainfall supports forests of Japanese cedar known as yakusugi, some more than 1,000 years old, the most famous being the Jomon Sugi. About a fifth of the island is included in the property.',
    },
    category: 'natural',
    region: 'main',
    prefectures: ['kagoshima'],
    lat: 30.358611,
    lng: 130.528611,
    inscribedYear: 1993,
    criteria: ['vii', 'ix'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Jomon_Sugi_07.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Jomon_Sugi_07.jpg/1280px-Jomon_Sugi_07.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Jomon_Sugi_07.jpg/500px-Jomon_Sugi_07.jpg',
        author: 'Σ64',
        license: 'CC BY 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Jomon_Sugi_07.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/23_Yakushima.png，縮成 192px WebP
    illustration: '/illustrations/yakushima.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/662',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink4
    // 座標：荻町一帶的代表點（https://www.wikidata.org/wiki/Q877626），與 UNESCO 荻町點相距約 0.23 km，不是五箇山
    // 構成資產英文名稱：已與 UNESCO 核對
    // 構成資產數量：UNESCO 把荻町列為 Ogimachi Village 1／2，共 4 個 component；這裡依文化廳列 3 處（已決定維持）
    id: 'shirakawa-go-gokayama',
    whcId: 734,
    name: {
      zh: '白川鄉與五箇山的合掌造聚落',
      en: 'Historic Villages of Shirakawa-go and Gokayama',
      ja: '白川郷・五箇山の合掌造り集落',
    },
    description: {
      zh: '位於岐阜縣與富山縣山區的三座聚落，以陡斜茅草屋頂的合掌造民家聞名。',
      en: 'Three mountain villages in Gifu and Toyama Prefectures known for gassho-style houses with steep thatched roofs.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '白川鄉與五箇山位於岐阜縣與富山縣交界的深山中，包括荻町、相倉與菅沼三座聚落。這裡過去交通不便，居民以種植桑樹、養蠶等方式維生。\n\n聚落以「合掌造」民家聞名：屋頂以茅草覆蓋、坡度陡峭，能承受冬季大雪，寬敞的閣樓則用來養蠶。民家與周圍的山林、農田共同構成傳統的山村生活景觀。',
      en: 'Shirakawa-go and Gokayama, in the mountains on the border of Gifu and Toyama Prefectures, comprise the villages of Ogimachi, Ainokura and Suganuma. Long isolated, their inhabitants lived by growing mulberry trees and raising silkworms.\n\nThe villages are known for gassho-style houses, whose steep thatched roofs shed heavy winter snow and whose large attics were used for silkworm rearing. Together with the surrounding forests and fields, they form a traditional mountain village landscape.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['gifu', 'toyama'],
    lat: 36.256944,
    lng: 136.906389,
    inscribedYear: 1995,
    criteria: ['iv', 'v'],
    components: toComponents([
      ['白川村荻町地區', 'Ogimachi, Shirakawa', '白川村荻町地区'],
      ['平村相倉地區', 'Ainokura, Taira', '平村相倉地区'],
      ['上平村菅沼地區', 'Suganuma, Kamitaira', '上平村菅沼地区'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Ogi_Shirakawa-g%C5%8D,_Gifu,_Japan.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ogi_Shirakawa-g%C5%8D%2C_Gifu%2C_Japan.jpg/1280px-Ogi_Shirakawa-g%C5%8D%2C_Gifu%2C_Japan.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Ogi_Shirakawa-g%C5%8D%2C_Gifu%2C_Japan.jpg/500px-Ogi_Shirakawa-g%C5%8D%2C_Gifu%2C_Japan.jpg',
        author: '663highland',
        license: 'CC BY 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ogi_Shirakawa-g%C5%8D,_Gifu,_Japan.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/05_Shirakawa-go.png，縮成 192px WebP
    illustration: '/illustrations/shirakawa-go-gokayama.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/734',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlink5
    // 座標：原爆圓頂館，與 UNESCO 一致（https://www.wikidata.org/wiki/Q231140）
    id: 'hiroshima-peace-memorial',
    whcId: 775,
    name: {
      zh: '廣島和平紀念碑',
      en: 'Hiroshima Peace Memorial',
      ja: '広島平和記念碑',
    },
    description: {
      zh: '1945 年 8 月 6 日原子彈爆炸後，在爆炸中心附近保留下來的建築遺跡，傳達對和平的期盼。',
      en: 'The ruins of a building left standing near the hypocentre of the atomic bomb of 6 August 1945, preserved as a symbol of hope for peace.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '原爆圓頂館原為 1915 年開館的廣島縣商業陳列所，1933 年改稱廣島縣產業獎勵館。1945 年 8 月 6 日，人類史上第一顆用於實戰的原子彈在廣島上空爆炸，這棟建築位於爆炸中心附近，卻沒有完全倒塌，保留了原爆當時的樣貌。\n\n它作為和平紀念碑保存至今，一方面提醒世人核子武器造成的毀滅，一方面象徵對永久和平的祈願。',
      en: 'The Genbaku Dome opened in 1915 as the Hiroshima Prefectural Commercial Exhibition Hall and was renamed the Hiroshima Prefectural Industrial Promotion Hall in 1933. When the first atomic bomb used in war exploded over Hiroshima on 6 August 1945, this building near the hypocentre was not completely destroyed, and it has been kept as it stood after the blast.\n\nPreserved as a peace memorial, it is a reminder of the destruction caused by nuclear weapons and a symbol of the hope for lasting peace.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['hiroshima'],
    lat: 34.395556,
    lng: 132.453611,
    inscribedYear: 1996,
    criteria: ['vi'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Genbaku_Dome04-r.JPG
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Genbaku_Dome04-r.JPG/1280px-Genbaku_Dome04-r.JPG',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Genbaku_Dome04-r.JPG/500px-Genbaku_Dome04-r.JPG',
        author: 'Oilstreet',
        license: 'CC BY 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Genbaku_Dome04-r.JPG',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/06_Hiroshima_Atomic_Bomb_Dome.png，縮成 192px WebP
    illustration: '/illustrations/hiroshima-peace-memorial.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/775',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlink6
    // 座標：嚴島神社社殿，與 Wikidata https://www.wikidata.org/wiki/Q191763 相距約 4 m，與 UNESCO 代表點相距約 0.44 km
    id: 'itsukushima',
    whcId: 776,
    name: { zh: '嚴島神社', en: 'Itsukushima Shinto Shrine', ja: '厳島神社' },
    description: {
      zh: '位於廣島縣宮島，社殿與大鳥居建於海上，與背後的山林融為一體。',
      en: 'A shrine on Miyajima, Hiroshima Prefecture, whose halls and great torii gate stand over the sea against a backdrop of forested mountains.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '嚴島神社位於廣島灣的宮島上，自古以來整座島嶼本身就被視為聖地。現今社殿的格局源自 12 世紀平清盛的修建；現存社殿一般認為是 13 世紀重建，仍忠實保留 12 世紀的樣式。\n\n社殿與海中的大鳥居建在潮間帶上，漲潮時彷彿浮在海面，與背後的彌山森林構成一體的景觀，展現人工建築與自然融為一體的日本美學。',
      en: 'Itsukushima Shrine stands on Miyajima in Hiroshima Bay, an island long regarded as sacred in itself. The layout of its halls dates from rebuilding by Taira no Kiyomori in the 12th century; the present halls are thought to have been rebuilt in the 13th century, faithfully keeping the 12th-century style.\n\nThe halls and the great torii gate are built over the tidal flats, so at high tide they seem to float on the sea. Framed by the forested slopes of Mount Misen, the shrine expresses a Japanese aesthetic in which architecture and nature form a single landscape.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['hiroshima'],
    lat: 34.29577,
    lng: 132.320105,
    inscribedYear: 1996,
    criteria: ['i', 'ii', 'iv', 'vi'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:%E6%B5%B7%E4%B8%8A%E3%81%AA%E3%82%8B%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE%E3%81%AE%E9%B3%A5%E5%B1%85.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/%E6%B5%B7%E4%B8%8A%E3%81%AA%E3%82%8B%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE%E3%81%AE%E9%B3%A5%E5%B1%85.jpg/1280px-%E6%B5%B7%E4%B8%8A%E3%81%AA%E3%82%8B%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE%E3%81%AE%E9%B3%A5%E5%B1%85.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/%E6%B5%B7%E4%B8%8A%E3%81%AA%E3%82%8B%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE%E3%81%AE%E9%B3%A5%E5%B1%85.jpg/500px-%E6%B5%B7%E4%B8%8A%E3%81%AA%E3%82%8B%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE%E3%81%AE%E9%B3%A5%E5%B1%85.jpg',
        author: '加茂川の民2',
        license: 'CC0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:%E6%B5%B7%E4%B8%8A%E3%81%AA%E3%82%8B%E5%8E%B3%E5%B3%B6%E7%A5%9E%E7%A4%BE%E3%81%AE%E9%B3%A5%E5%B1%85.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/07_Itsukushima_Shrine.png，縮成 192px WebP
    illustration: '/illustrations/itsukushima.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/776',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink7
    // 座標：UNESCO 無單一代表座標（只列各構成資產），此為 Wikipedia 代表點（https://www.wikidata.org/wiki/Q1055749）
    // 構成資產英文名稱：已與 UNESCO 核對；UNESCO 把春日大社與春日山原始林合併列名（7 個 ID），這裡依文化廳分列 8 處
    id: 'nara',
    whcId: 870,
    name: {
      zh: '古都奈良的文化財',
      en: 'Historic Monuments of Ancient Nara',
      ja: '古都奈良の文化財',
    },
    description: {
      zh: '奈良在 710 至 784 年間為日本首都，遺產包含東大寺等寺院、春日大社、平城宮跡與春日山原始林。',
      en: 'Monuments of Japan’s capital from 710 to 784, including Todai-ji and other temples, Kasuga-Taisha, the Nara Palace Site and the Kasugayama Primeval Forest.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '710 年至 784 年，奈良（平城京）是日本的首都，這段時期稱為奈良時代。當時日本積極吸收中國與朝鮮半島的文化，政治制度與佛教都有很大的發展。\n\n構成資產包括東大寺、興福寺、元興寺、藥師寺、唐招提寺五座寺院，以及春日大社、春日山原始林與平城宮跡。東大寺供奉巨大的盧舍那佛像；春日山原始林長期作為神域受到保護，至今仍保有原始森林的面貌。',
      en: 'From 710 to 784 Nara, then called Heijo-kyo, was the capital of Japan, a period known as the Nara period. Japan absorbed much from China and the Korean Peninsula at this time, and its political institutions and Buddhism developed greatly.\n\nThe property includes five temples, Todai-ji, Kofuku-ji, Gango-ji, Yakushi-ji and Toshodai-ji, together with Kasuga-Taisha, the Kasugayama Primeval Forest and the Nara Palace Site. Todai-ji houses a colossal statue of the Vairocana Buddha, and the Kasugayama forest, long protected as sacred ground, remains a primeval forest today.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['nara'],
    lat: 34.67556,
    lng: 135.83944,
    inscribedYear: 1998,
    criteria: ['ii', 'iii', 'iv', 'vi'],
    components: toComponents([
      ['東大寺', 'Todai-ji', '東大寺'],
      ['興福寺', 'Kofuku-ji', '興福寺'],
      ['春日大社', 'Kasuga-Taisha', '春日大社'],
      ['春日山原始林', 'Kasugayama Primeval Forest', '春日山原始林'],
      ['元興寺', 'Gango-ji', '元興寺'],
      ['藥師寺', 'Yakushi-ji', '薬師寺'],
      ['唐招提寺', 'Toshodai-ji', '唐招提寺'],
      ['平城宮跡', 'Nara Palace Site', '平城宮跡'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:20100716_Nara_Todaiji_Golden_Hall_2285.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/20100716_Nara_Todaiji_Golden_Hall_2285.jpg/1280px-20100716_Nara_Todaiji_Golden_Hall_2285.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/20100716_Nara_Todaiji_Golden_Hall_2285.jpg/500px-20100716_Nara_Todaiji_Golden_Hall_2285.jpg',
        author: 'Jakub Hałun',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:20100716_Nara_Todaiji_Golden_Hall_2285.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/04_Todai-ji_Nara.png，縮成 192px WebP
    illustration: '/illustrations/nara.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/870',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink8
    // 座標：與 UNESCO 代表點一致（https://www.wikidata.org/wiki/Q1063133）；另一組常見代表點 36.7565, 139.5994 相距約 1.41 km，不是抄錯
    // 構成資產英文名稱：已與 UNESCO 核對
    // 構成資產數量：「日光山內」依文化廳列為第 4 處（已決定保留）；UNESCO 只列二荒山神社、東照宮、輪王寺
    id: 'nikko',
    whcId: 913,
    name: { zh: '日光的神社與寺院', en: 'Shrines and Temples of Nikko', ja: '日光の社寺' },
    description: {
      zh: '位於栃木縣日光市，包含祭祀德川家康的東照宮、二荒山神社與輪王寺，以及周圍的山林。',
      en: 'Tosho-gu, dedicated to Tokugawa Ieyasu, with Futarasan-jinja, Rinno-ji and their surrounding forest in Nikko, Tochigi Prefecture.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '日光位於栃木縣，自 8 世紀起就是山岳信仰的聖地，神道與佛教的建築在此長期共存，建築配置也反映了人與自然關係的信仰觀。\n\n構成資產包括二荒山神社、東照宮、輪王寺的 100 多棟建築，以及周圍的山林景觀。東照宮於 17 世紀為祭祀江戶幕府首任將軍德川家康而建，華麗的雕刻與色彩（包括著名的「三猿」）代表了江戶時代建築與裝飾藝術的精華。',
      en: 'Nikko in Tochigi Prefecture has been a sacred mountain site since the 8th century, where Shinto and Buddhist buildings have long stood side by side in a layout that reflects beliefs about people and nature.\n\nThe property covers more than a hundred buildings of Futarasan-jinja, Tosho-gu and Rinno-ji and their forested setting. Tosho-gu was built in the 17th century to enshrine Tokugawa Ieyasu, the first Tokugawa shogun, and its lavish carvings and colours, including the famous three wise monkeys, are masterpieces of Edo-period architecture and decoration.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['tochigi'],
    lat: 36.7475,
    lng: 139.610556,
    inscribedYear: 1999,
    criteria: ['i', 'iv', 'vi'],
    components: toComponents([
      ['二荒山神社', 'Futarasan-jinja', '二荒山神社'],
      ['東照宮', 'Tosho-gu', '東照宮'],
      ['輪王寺', 'Rinno-ji', '輪王寺'],
      ['日光山內', 'Nikko Sannai', '日光山内'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Nikko_toshogu_shrine.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Nikko_toshogu_shrine.jpg/1280px-Nikko_toshogu_shrine.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Nikko_toshogu_shrine.jpg/500px-Nikko_toshogu_shrine.jpg',
        author: 'Koichi Sato',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Nikko_toshogu_shrine.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/08_Nikko_Toshogu.png，縮成 192px WebP
    illustration: '/illustrations/nikko.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/913',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink9
    // 座標：UNESCO 無單一代表座標（只列各構成資產），此為 Wikipedia 代表點（https://www.wikidata.org/wiki/Q1333330）
    // 構成資產英文名稱：已與 UNESCO 核對；城跡統一寫 Castle Site（UNESCO 作 -jo site）
    id: 'ryukyu-gusuku',
    whcId: 972,
    name: {
      zh: '琉球王國的城堡以及相關遺產群',
      en: 'Gusuku Sites and Related Properties of the Kingdom of Ryukyu',
      ja: '琉球王国のグスク及び関連遺産群',
    },
    description: {
      zh: '沖繩縣的九處遺跡，包含首里城等城堡遺跡、陵墓、庭園與聖地，呈現琉球王國的獨特文化。',
      en: 'Nine sites in Okinawa Prefecture, including Shuri Castle and other castle ruins, a mausoleum, a garden and sacred places that reflect the culture of the Ryukyu Kingdom.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '12 世紀至 17 世紀間，琉球群島從各地豪族割據，逐漸統一為琉球王國，並與日本、中國、朝鮮及東南亞往來貿易，發展出融合各地影響的獨特文化。\n\n「御城（Gusuku）」是以石牆圍成的城堡，構成資產包括首里城跡、今歸仁城跡等五處城跡，以及王室陵墓玉陵、王家庭園識名園與聖地齋場御嶽等共九處。這些遺跡至今仍是當地信仰的場所。',
      en: 'Between the 12th and 17th centuries, the Ryukyu Islands developed from rival local lordships into the unified Kingdom of Ryukyu, which traded with Japan, China, Korea and South-East Asia and developed a distinctive culture shaped by all of them.\n\nGusuku are castles enclosed by stone walls. The nine component parts include five castle sites, among them Shuri and Nakijin, the royal mausoleum of Tamaudun, the royal garden of Shikinaen and the sacred site of Sefa-utaki. Many remain places of worship today.',
    },
    category: 'cultural',
    region: 'ryukyu',
    prefectures: ['okinawa'],
    lat: 26.208611,
    lng: 127.682778,
    inscribedYear: 2000,
    criteria: ['ii', 'iii', 'vi'],
    components: toComponents([
      ['今歸仁城跡', 'Nakijin Castle Site', '今帰仁城跡'],
      ['座喜味城跡', 'Zakimi Castle Site', '座喜味城跡'],
      ['勝連城跡', 'Katsuren Castle Site', '勝連城跡'],
      ['中城城跡', 'Nakagusuku Castle Site', '中城城跡'],
      ['首里城跡', 'Shuri Castle Site', '首里城跡'],
      ['園比屋武御嶽石門', 'Sonohyan-utaki Ishimon', '園比屋武御嶽石門'],
      ['玉陵', 'Tamaudun', '玉陵'],
      ['識名園', 'Shikinaen', '識名園'],
      ['齋場御嶽', 'Sefa-utaki', '斎場御嶽'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Naha_Shuri_Castle16s5s3200.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Naha_Shuri_Castle16s5s3200.jpg/1280px-Naha_Shuri_Castle16s5s3200.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Naha_Shuri_Castle16s5s3200.jpg/500px-Naha_Shuri_Castle16s5s3200.jpg',
        author: '663highland',
        license: 'CC BY 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Naha_Shuri_Castle16s5s3200.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/09_Shuri_Castle_Ryukyu_Gusuku.png，縮成 192px WebP
    illustration: '/illustrations/ryukyu-gusuku.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/972',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkA
    // 座標：與 UNESCO 代表點一致（https://www.wikidata.org/wiki/Q611345）
    // 構成資產英文名稱：已與 UNESCO 核對；神社統一寫 -jinja，與 UNESCO 和本檔其他遺產一致；
    // 吉野山、那智大瀑布沿用通行英文 Mount Yoshino、Nachi Falls（UNESCO 作 Yoshinoyama、Nachi no Otaki）
    id: 'kii-mountain-range',
    whcId: 1142,
    name: {
      zh: '紀伊山地的靈場與參拜道',
      en: 'Sacred Sites and Pilgrimage Routes in the Kii Mountain Range',
      ja: '紀伊山地の霊場と参詣道',
    },
    description: {
      zh: '橫跨和歌山、奈良、三重三縣，由吉野・大峯、熊野三山、高野山三大靈場與相連的參拜道組成。',
      en: 'Three sacred areas, Yoshino and Omine, Kumano Sanzan and Koyasan, and the pilgrimage routes linking them across Wakayama, Nara and Mie Prefectures.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '紀伊山地橫跨和歌山、奈良、三重三縣，自古被視為神靈居住的聖地，形成了吉野・大峯、熊野三山與高野山三大靈場，分別與修驗道、神佛融合的熊野信仰及真言密教密切相關。\n\n連結各靈場的參拜道穿越深山，自 11、12 世紀起吸引上至天皇、下至庶民的人前來朝聖。其中熊野古道至今仍是熱門的健行路線，這也是少數以「道路」為主要構成資產的世界遺產。',
      en: 'The Kii Mountains, spanning Wakayama, Nara and Mie Prefectures, have long been revered as the dwelling place of the gods. Three sacred sites developed here: Yoshino and Omine, associated with Shugendo; the Kumano Sanzan, which blend Shinto and Buddhism; and Koyasan, the centre of Shingon Buddhism.\n\nPilgrimage routes through the mountains connect these sites and have drawn pilgrims, from emperors to commoners, since the 11th and 12th centuries. The Kumano Kodo remains a popular trail today, and the property is one of the few World Heritage sites centred on routes.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['wakayama', 'nara', 'mie'],
    lat: 33.836944,
    lng: 135.776389,
    inscribedYear: 2004,
    criteria: ['ii', 'iii', 'iv', 'vi'],
    components: toComponents([
      ['吉野山', 'Mount Yoshino', '吉野山'],
      ['吉野水分神社', 'Yoshino Mikumari-jinja', '吉野水分神社'],
      ['金峯神社', 'Kimpu-jinja', '金峯神社'],
      ['金峯山寺', 'Kimpusen-ji', '金峯山寺'],
      ['吉水神社', 'Yoshimizu-jinja', '吉水神社'],
      ['大峰山寺', 'Ominesan-ji', '大峰山寺'],
      ['熊野本宮大社', 'Kumano Hongu Taisha', '熊野本宮大社'],
      ['熊野速玉大社', 'Kumano Hayatama Taisha', '熊野速玉大社'],
      ['熊野那智大社', 'Kumano Nachi Taisha', '熊野那智大社'],
      ['青岸渡寺', 'Seiganto-ji', '青岸渡寺'],
      ['那智大瀑布', 'Nachi Falls', '那智大滝'],
      ['那智原始林', 'Nachi Primeval Forest', '那智原始林'],
      ['補陀洛山寺', 'Fudarakusan-ji', '補陀洛山寺'],
      ['丹生都比賣神社', 'Niutsuhime-jinja', '丹生都比売神社'],
      ['金剛峯寺', 'Kongobu-ji', '金剛峯寺'],
      ['慈尊院', 'Jison-in', '慈尊院'],
      ['丹生官省符神社', 'Niukanshofu-jinja', '丹生官省符神社'],
      ['大峯奧驅道', 'Omine Okugakemichi', '大峯奥駈道'],
      ['熊野參拜道中邊路', 'Kumano Sankeimichi Nakahechi', '熊野参詣道中辺路'],
      ['熊野參拜道小邊路', 'Kumano Sankeimichi Kohechi', '熊野参詣道小辺路'],
      ['熊野參拜道大邊路', 'Kumano Sankeimichi Ohechi', '熊野参詣道大辺路'],
      ['熊野參拜道伊勢路', 'Kumano Sankeimichi Iseji', '熊野参詣道伊勢路'],
      ['高野參拜道', 'Koya Sankeimichi', '高野参詣道'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Danjogaran_Koyasan12n3200.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Danjogaran_Koyasan12n3200.jpg/1280px-Danjogaran_Koyasan12n3200.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Danjogaran_Koyasan12n3200.jpg/500px-Danjogaran_Koyasan12n3200.jpg',
        author: '663highland',
        license: 'CC BY 2.5',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Danjogaran_Koyasan12n3200.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/10_Kumano_Kodo_Kii_Range.png，縮成 192px WebP
    illustration: '/illustrations/kii-mountain-range.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1142',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkB
    // 座標：與 UNESCO 代表點一致（https://en.wikipedia.org/wiki/Iwami_Ginzan_Silver_Mine）
    // 構成資產英文名稱：已與 UNESCO 核對
    id: 'iwami-ginzan',
    whcId: 1246,
    name: {
      zh: '石見銀山遺跡及其文化景觀',
      en: 'Iwami Ginzan Silver Mine and its Cultural Landscape',
      ja: '石見銀山遺跡とその文化的景観',
    },
    description: {
      zh: '位於島根縣大田市，是 16 至 20 世紀開採的大型銀礦，保存了礦山、聚落、街道與港口。',
      en: 'A large silver mine in Oda, Shimane Prefecture, worked from the 16th to the 20th century, preserved with its mining settlements, transport routes and ports.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '石見銀山位於島根縣大田市，從 16 世紀開採到 20 世紀。16 至 17 世紀時，日本是世界主要的產銀國之一，石見銀山是其中最重要的產地，大量白銀流通到亞洲與歐洲，促進了東西方的貿易。\n\n這裡以人力的小規模開採為主，保存了礦坑、冶煉遺跡、礦工聚落，以及運送白銀的街道與港口。開採時大量植林，礦山周圍的森林因此得以保留，被評為與自然共存的礦山遺跡。',
      en: 'Iwami Ginzan in Oda, Shimane Prefecture, was mined from the 16th to the 20th century. In the 16th and 17th centuries Japan was one of the world’s leading silver producers, and Iwami Ginzan was its most important mine; its silver flowed to Asia and Europe and stimulated trade between East and West.\n\nMining here relied on small-scale manual labour, and the property preserves mine shafts, smelting sites, mining villages and the roads and ports used to ship the silver. Because the surrounding forests were managed and replanted, the site is valued as a mine that coexisted with nature.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['shimane'],
    lat: 35.107222,
    lng: 132.4375,
    inscribedYear: 2007,
    criteria: ['ii', 'iii', 'v'],
    components: toComponents([
      ['銀山柵內', 'Ginzan Sakunouchi', '銀山柵内'],
      ['代官所跡', 'Daikansho Site', '代官所跡'],
      ['矢瀧城跡', 'Yataki Castle Site', '矢滝城跡'],
      ['矢筈城跡', 'Yahazu Castle Site', '矢筈城跡'],
      ['石見城跡', 'Iwami Castle Site', '石見城跡'],
      ['大森・銀山', 'Omori Ginzan', '大森・銀山'],
      ['宮之前', 'Miyanomae', '宮ノ前'],
      ['熊谷家住宅', 'House of the Kumagai Family', '熊谷家住宅'],
      ['羅漢寺五百羅漢', 'Rakan-ji Gohyakurakan', '羅漢寺五百羅漢'],
      ['石見銀山街道鞆浦道', 'Iwami Ginzan Kaido Tomogaura-do', '石見銀山街道鞆ケ浦道'],
      [
        '石見銀山街道溫泉津・沖泊道',
        'Iwami Ginzan Kaido Yunotsu-Okidomari-do',
        '石見銀山街道温泉津・沖泊道',
      ],
      ['鞆浦', 'Tomogaura', '鞆ケ浦'],
      ['沖泊', 'Okidomari', '沖泊'],
      ['溫泉津', 'Yunotsu', '温泉津'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Shimizudani_Refinery_Ruins_at_Iwami_Ginzan_Silver_Mine_001.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Shimizudani_Refinery_Ruins_at_Iwami_Ginzan_Silver_Mine_001.jpg/1280px-Shimizudani_Refinery_Ruins_at_Iwami_Ginzan_Silver_Mine_001.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Shimizudani_Refinery_Ruins_at_Iwami_Ginzan_Silver_Mine_001.jpg/500px-Shimizudani_Refinery_Ruins_at_Iwami_Ginzan_Silver_Mine_001.jpg',
        author: 'Naokijp',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Shimizudani_Refinery_Ruins_at_Iwami_Ginzan_Silver_Mine_001.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/11_Iwami_Ginzan.png，縮成 192px WebP
    illustration: '/illustrations/iwami-ginzan.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1246',
  },
  {
    // 基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkC
    // 登錄年：UNESCO 為 2011（https://whc.unesco.org/en/statesparties/jp）；文化廳該頁頁首寫 2011、下方欄位寫 2013，2013 應為誤植
    // 座標：中尊寺一帶的代表點，與 UNESCO 一致
    // 構成資產英文名稱：「跡」統一譯為 Site（UNESCO 作 site）
    id: 'hiraizumi',
    whcId: 1277,
    name: {
      zh: '平泉的寺院、庭園與考古遺跡',
      en: 'Temples, Gardens and Archaeological Sites of Hiraizumi',
      ja: '平泉の建築・庭園及び考古学的遺跡群',
    },
    description: {
      zh: '位於岩手縣平泉町，是 11、12 世紀奧州藤原氏的據點，以寺院與庭園在現世展現佛教淨土。',
      en: 'The 11th- and 12th-century seat of the Northern Fujiwara in Iwate Prefecture, whose temples and gardens express the Buddhist Pure Land on earth.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '平泉位於岩手縣，11 世紀末至 12 世紀是奧州藤原氏的根據地，靠著豐富的黃金與貿易繁榮一時，規模足以與京都匹敵。1189 年藤原氏滅亡後，平泉逐漸沒落。\n\n奧州藤原氏篤信淨土思想，希望在現世建立佛國淨土。構成資產包括中尊寺、毛越寺、觀自在王院跡、無量光院跡與金雞山，其中中尊寺金色堂全堂貼滿金箔，是這段歷史最具代表性的建築。',
      en: 'Hiraizumi in Iwate Prefecture was the seat of the Northern Fujiwara clan in the late 11th and 12th centuries. Rich in gold and trade, it rivalled Kyoto, but it declined after the clan fell in 1189.\n\nThe Northern Fujiwara sought to create the Buddhist Pure Land on earth. The component parts are Chuson-ji, Motsu-ji, the Kanjizaio-in and Muryoko-in sites and Mount Kinkeisan; Chuson-ji’s Konjiki-do, covered entirely in gold leaf, is the most famous building of the era.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['iwate'],
    lat: 39.001111,
    lng: 141.107778,
    inscribedYear: 2011,
    criteria: ['ii', 'vi'],
    components: toComponents([
      ['中尊寺', 'Chuson-ji', '中尊寺'],
      ['毛越寺', 'Motsu-ji', '毛越寺'],
      ['觀自在王院跡', 'Kanjizaio-in Site', '観自在王院跡'],
      ['無量光院跡', 'Muryoko-in Site', '無量光院跡'],
      ['金雞山', 'Mount Kinkeisan', '金鶏山'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:230728_Motsuji_Hiraizumi_Iwate_pref_Japan04s3.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/230728_Motsuji_Hiraizumi_Iwate_pref_Japan04s3.jpg/1280px-230728_Motsuji_Hiraizumi_Iwate_pref_Japan04s3.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/230728_Motsuji_Hiraizumi_Iwate_pref_Japan04s3.jpg/500px-230728_Motsuji_Hiraizumi_Iwate_pref_Japan04s3.jpg',
        author: '663highland',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:230728_Motsuji_Hiraizumi_Iwate_pref_Japan04s3.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/12_Hiraizumi_Chuson-ji.png，縮成 192px WebP
    illustration: '/illustrations/hiraizumi.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1277',
  },
  {
    // 登錄年、基準：與 UNESCO 一致（https://whc.unesco.org/en/statesparties/jp）
    // 座標：UNESCO 構成資產 1362-007「父島」N27°04′12″ E142°12′33″（使用者提供），換算為 27.07, 142.2092
    id: 'ogasawara',
    whcId: 1362,
    name: { zh: '小笠原國家公園', en: 'Ogasawara National Park', ja: '小笠原国立公園' },
    description: {
      zh: '位於東京南方約 1,000 公里的太平洋上，從未與大陸相連，孕育出許多特有種生物。',
      en: 'Islands in the Pacific about 1,000 km south of Tokyo that were never joined to a continent and are home to many endemic species.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '小笠原群島位於東京南方約 1,000 公里的太平洋上，由約 30 座島嶼組成。這些島嶼從未與大陸相連，生物只能跨海抵達，因此演化出大量特有種。\n\n島上可以看到陸生蝸牛等生物在不同環境中分化出多種物種的過程，是研究演化的重要場所。小笠原大蝙蝠等瀕危物種棲息於此，周邊海域也有鯨豚與珊瑚。',
      en: 'The Ogasawara Islands, a group of about 30 islands, lie in the Pacific about 1,000 km south of Tokyo. They have never been connected to a continent, so living things could only arrive across the sea, and many endemic species evolved here.\n\nLand snails and other groups show how species diversify into different habitats, making the islands an important place for the study of evolution. They are home to endangered species such as the Bonin flying fox, and whales, dolphins and corals live in the surrounding waters.',
    },
    category: 'natural',
    region: 'ogasawara',
    prefectures: ['tokyo'],
    lat: 27.07,
    lng: 142.2092,
    inscribedYear: 2011,
    criteria: ['ix'],
    components: [],
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Chichijima-retto.png
    images: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Chichijima-retto.png',
        thumbnailUrl:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Chichijima-retto.png/500px-Chichijima-retto.png',
        author: 'Unknown',
        license: 'Public domain',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chichijima-retto.png',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/26_Ogasawara_Islands.png，縮成 192px WebP
    illustration: '/illustrations/ogasawara.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1362',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkD
    // 座標：富士山頂一帶，與 UNESCO 代表點一致（https://www.wikidata.org/wiki/Q16482294）
    // 構成資產英文名稱：已與 UNESCO 核對；底拔池、鏡池沿用一般讀音 Sokonukeike、Kagamiike（UNESCO 作 Sokonashiike、Kagamikke），
    // 胎內樹型沿用音譯 Tainai Jukei（UNESCO 英譯為 lava tree molds）
    id: 'fujisan',
    whcId: 1418,
    name: {
      zh: '富士山',
      en: 'Fujisan',
      ja: '富士山',
    },
    description: {
      zh: '橫跨靜岡縣與山梨縣、標高 3,776 公尺的火山，自古是信仰的聖地，也是浮世繪等藝術的靈感來源。',
      en: 'A 3,776 m volcano on the border of Shizuoka and Yamanashi Prefectures, long revered as a sacred place and a source of inspiration for art such as woodblock prints.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '富士山位於靜岡縣與山梨縣交界，標高 3,776 公尺，是日本最高峰。近乎完美的圓錐形山體自古就是信仰的對象，人們相信山中住著神靈，並發展出登山參拜的富士信仰。\n\n富士山也是葛飾北齋《富嶽三十六景》等浮世繪的重要題材，並透過這些作品影響了西方藝術。登錄範圍包括山頂的信仰遺跡、登山道、淺間神社、山中湖與河口湖、三保松原等 25 處構成資產。',
      en: 'Mount Fuji, on the border of Shizuoka and Yamanashi Prefectures, is Japan’s highest peak at 3,776 m. Its almost perfect cone has been an object of worship since ancient times, giving rise to a tradition of climbing the mountain as a pilgrimage.\n\nFuji is also a central subject of woodblock prints such as Katsushika Hokusai’s Thirty-six Views of Mount Fuji, which influenced Western art. The 25 component parts include the summit’s sacred sites, climbing routes, Sengen shrines, Lakes Yamanakako and Kawaguchiko, and the Miho no Matsubara pine grove.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['shizuoka', 'yamanashi'],
    lat: 35.3608,
    lng: 138.7275,
    inscribedYear: 2013,
    criteria: ['iii', 'vi'],
    components: toComponents([
      ['富士山域', 'Fujisan Mountain Area', '富士山域'],
      ['富士山本宮淺間大社', 'Fujisan Hongu Sengen Taisha', '富士山本宮浅間大社'],
      ['山宮淺間神社', 'Yamamiya Sengen-jinja', '山宮浅間神社'],
      ['村山淺間神社', 'Murayama Sengen-jinja', '村山浅間神社'],
      ['須山淺間神社', 'Suyama Sengen-jinja', '須山浅間神社'],
      [
        '富士淺間神社（須走淺間神社）',
        'Fuji Sengen-jinja (Subashiri Sengen-jinja)',
        '冨士浅間神社（須走浅間神社）',
      ],
      ['河口淺間神社', 'Kawaguchi Asama-jinja', '河口浅間神社'],
      ['富士御室淺間神社', 'Fuji Omuro Sengen-jinja', '冨士御室浅間神社'],
      [
        '御師住宅（舊外川家住宅）',
        'Oshi Lodging House (Former Togawa Family)',
        '御師住宅（旧外川家住宅）',
      ],
      ['御師住宅（小佐野家住宅）', 'Oshi Lodging House (Osano Family)', '御師住宅（小佐野家住宅）'],
      ['山中湖', 'Lake Yamanakako', '山中湖'],
      ['河口湖', 'Lake Kawaguchiko', '河口湖'],
      ['忍野八海（出口池）', 'Oshino Hakkai (Deguchiike)', '忍野八海（出口池）'],
      ['忍野八海（御釜池）', 'Oshino Hakkai (Okamaike)', '忍野八海（お釜池）'],
      ['忍野八海（底拔池）', 'Oshino Hakkai (Sokonukeike)', '忍野八海（底抜池）'],
      ['忍野八海（銚子池）', 'Oshino Hakkai (Choshiike)', '忍野八海（銚子池）'],
      ['忍野八海（湧池）', 'Oshino Hakkai (Wakuike)', '忍野八海（湧池）'],
      ['忍野八海（濁池）', 'Oshino Hakkai (Nigoriike)', '忍野八海（濁池）'],
      ['忍野八海（鏡池）', 'Oshino Hakkai (Kagamiike)', '忍野八海（鏡池）'],
      ['忍野八海（菖蒲池）', 'Oshino Hakkai (Shobuike)', '忍野八海（菖蒲池）'],
      ['船津胎內樹型', 'Funatsu Tainai Jukei', '船津胎内樹型'],
      ['吉田胎內樹型', 'Yoshida Tainai Jukei', '吉田胎内樹型'],
      ['人穴富士講遺跡', 'Hitoana Fuji-ko Iseki', '人穴富士講遺跡'],
      ['白絲瀑布', 'Shiraito no Taki', '白糸ノ滝'],
      ['三保松原', 'Mihonomatsubara', '三保松原'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/1280px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/500px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg',
        author: 'Suicasmo',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/13_Mount_Fuji.png，縮成 192px WebP
    illustration: '/illustrations/fujisan.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1418',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkE
    // 座標：構成資產 001 富岡製絲場，與 UNESCO 一致（https://en.wikipedia.org/wiki/Tomioka_Silk_Mill）
    // 構成資產英文名稱：4 處皆與 UNESCO 一致
    id: 'tomioka-silk-mill',
    whcId: 1449,
    name: {
      zh: '富岡製絲場與絲綢產業遺產群',
      en: 'Tomioka Silk Mill and Related Sites',
      ja: '富岡製糸場と絹産業遺産群',
    },
    description: {
      zh: '位於群馬縣，是明治初期引進法國技術設立的製絲場與相關養蠶設施，見證日本生絲產業的近代化。',
      en: 'A silk mill in Gunma Prefecture set up with French technology in the early Meiji era, and related silkworm-raising sites, showing the modernisation of Japan’s raw silk industry.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '富岡製絲場位於群馬縣富岡市，是明治政府於 1872 年引進法國技術與設備設立的官營模範工廠，目的是提升日本生絲的品質與產量。\n\n構成資產還包括改良養蠶方法的田島彌平舊宅、傳授養蠶技術的高山社跡，以及利用天然冷風保存蠶種的荒船風穴。這些設施協助日本成為世界主要的生絲出口國，也見證了日本近代化的開端。',
      en: 'Tomioka Silk Mill in Gunma Prefecture was founded by the Meiji government in 1872 as a model factory equipped with French technology and machinery, to raise the quality and quantity of Japanese raw silk.\n\nThe property also includes the Tajima Yahei Sericulture Farm, which improved silkworm rearing, the Takayama-sha school, which taught it, and the Arafune Cold Storage, which used naturally cool air to store silkworm eggs. Together they helped make Japan a leading exporter of raw silk and mark the beginning of its modernisation.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['gunma'],
    lat: 36.255278,
    lng: 138.887778,
    inscribedYear: 2014,
    criteria: ['ii', 'iv'],
    components: toComponents([
      ['富岡製絲場', 'Tomioka Silk Mill', '富岡製糸場'],
      ['田島彌平舊宅', 'Tajima Yahei Sericulture Farm', '田島弥平旧宅'],
      ['高山社跡', 'Takayama-sha Sericulture School', '高山社跡'],
      ['荒船風穴', 'Arafune Cold Storage', '荒船風穴'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%83%BB%E7%B9%B0%E7%B3%B8%E5%A0%B4.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%83%BB%E7%B9%B0%E7%B3%B8%E5%A0%B4.jpg/1280px-%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%83%BB%E7%B9%B0%E7%B3%B8%E5%A0%B4.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%83%BB%E7%B9%B0%E7%B3%B8%E5%A0%B4.jpg/500px-%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%83%BB%E7%B9%B0%E7%B3%B8%E5%A0%B4.jpg',
        author: 'yellow bird woodstock from JAPAN',
        license: 'CC BY-SA 2.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:%E5%AF%8C%E5%B2%A1%E8%A3%BD%E7%B3%B8%E5%A0%B4%E3%83%BB%E7%B9%B0%E7%B3%B8%E5%A0%B4.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/14_Tomioka_Silk_Mill.png，縮成 192px WebP
    illustration: '/illustrations/tomioka-silk-mill.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1449',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkF
    // 座標：UNESCO 構成資產 001 萩反射爐（34.428056, 131.418333），其餘構成資產分散在各縣
    // 構成資產英文名稱：已與 UNESCO 核對；不加 UNESCO 的區域前綴；舊集成館保留 Former，與中日文「舊／旧」對應
    id: 'meiji-industrial-revolution',
    whcId: 1484,
    name: {
      zh: '明治日本的產業革命遺產（製鐵、製鋼、造船與煤炭產業）',
      en: 'Sites of Japan’s Meiji Industrial Revolution (Iron and Steel, Shipbuilding and Coal Mining)',
      ja: '明治日本の産業革命遺産（製鉄・製鋼、造船、石炭産業）',
    },
    description: {
      zh: '分布在日本各地的 23 處構成資產，見證 19 世紀中葉至 20 世紀初日本引進西方技術、快速工業化的過程。',
      en: 'Twenty-three component parts across Japan that show how the country adopted Western technology and industrialised rapidly from the mid-19th to the early 20th century.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '這項遺產由分布在山口、鹿兒島、靜岡、岩手、佐賀、長崎、熊本、福岡八縣的 23 處構成資產組成，記錄 19 世紀中葉至 20 世紀初，日本在製鐵製鋼、造船與煤礦等產業快速工業化的過程。日本在約半個世紀內從引進西方技術走向自主的重工業，是西方以外第一個成功工業化的國家。\n\n構成資產包括萩反射爐、長崎的哥拉巴住宅與端島煤礦（軍艦島）、八幡製鐵所等。部分設施在第二次世界大戰期間曾有來自朝鮮半島等地的人違反本人意願被迫勞動，世界遺產委員會要求日本完整說明這段歷史。',
      en: 'This property consists of 23 component parts in eight prefectures, Yamaguchi, Kagoshima, Shizuoka, Iwate, Saga, Nagasaki, Kumamoto and Fukuoka, recording Japan’s rapid industrialisation in iron and steel, shipbuilding and coal mining from the mid-19th to the early 20th century. Within about half a century Japan went from importing Western technology to running its own heavy industry, becoming the first non-Western country to industrialise successfully.\n\nThe component parts include the Hagi Reverberatory Furnace, Glover House and Hashima Coal Mine (Battleship Island) in Nagasaki, and the Imperial Steel Works at Yawata. During the Second World War, people from the Korean Peninsula and elsewhere were brought to some of these sites and forced to work against their will, and the World Heritage Committee has asked Japan to present this history in full.',
    },
    category: 'cultural',
    region: 'main',
    // 標點是山口縣的萩反射爐
    prefectures: [
      'yamaguchi',
      'iwate',
      'shizuoka',
      'fukuoka',
      'saga',
      'nagasaki',
      'kumamoto',
      'kagoshima',
    ],
    lat: 34.428056,
    lng: 131.418333,
    inscribedYear: 2015,
    criteria: ['ii', 'iv'],
    components: toComponents([
      ['萩反射爐', 'Hagi Reverberatory Furnace', '萩反射炉'],
      ['惠美須鼻造船所跡', 'Ebisugahana Shipyard', '恵美須ヶ鼻造船所跡'],
      ['大板山踏鞴製鐵遺跡', 'Ohitayama Tatara Iron Works', '大板山たたら製鉄遺跡'],
      ['萩城下町', 'Hagi Castle Town', '萩城下町'],
      ['松下村塾', 'Shokasonjuku Academy', '松下村塾'],
      ['舊集成館', 'Former Shuseikan', '旧集成館'],
      ['寺山炭窯跡', 'Terayama Charcoal Kiln', '寺山炭窯跡'],
      ['關吉疏水溝', 'Sekiyoshi Sluice Gate of Yoshino Leat', '関吉の疎水溝'],
      ['韮山反射爐', 'Nirayama Reverberatory Furnace', '韮山反射炉'],
      ['橋野鐵礦山', 'Hashino Iron Mining and Smelting Site', '橋野鉄鉱山'],
      ['三重津海軍所跡', 'Mietsu Naval Dock', '三重津海軍所跡'],
      ['小菅修船場跡', 'Kosuge Slip Dock', '小菅修船場跡'],
      ['三菱長崎造船所第三船塢', 'Mitsubishi No.3 Dry Dock', '三菱長崎造船所第三船渠'],
      [
        '三菱長崎造船所巨型懸臂起重機',
        'Mitsubishi Giant Cantilever Crane',
        '三菱長崎造船所ジャイアント・カンチレバークレーン',
      ],
      ['三菱長崎造船所舊木模工場', 'Mitsubishi Former Pattern Shop', '三菱長崎造船所旧木型場'],
      ['三菱長崎造船所占勝閣', 'Mitsubishi Senshokaku Guest House', '三菱長崎造船所占勝閣'],
      ['高島煤礦', 'Takashima Coal Mine', '高島炭坑'],
      ['端島煤礦', 'Hashima Coal Mine', '端島炭坑'],
      ['舊哥拉巴住宅', 'Glover House and Office', '旧グラバー住宅'],
      ['三池煤礦・三池港', 'Miike Coal Mine and Miike Port', '三池炭鉱・三池港'],
      ['三角西港', 'Misumi West Port', '三角西港'],
      ['官營八幡製鐵所', 'The Imperial Steel Works, Japan', '官営八幡製鐵所'],
      ['遠賀川水源地幫浦室', 'Onga River Pumping Station', '遠賀川水源地ポンプ室'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Battle-Ship_Island_Nagasaki_Japan.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Battle-Ship_Island_Nagasaki_Japan.jpg/1280px-Battle-Ship_Island_Nagasaki_Japan.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Battle-Ship_Island_Nagasaki_Japan.jpg/500px-Battle-Ship_Island_Nagasaki_Japan.jpg',
        author: 'kntrty',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Battle-Ship_Island_Nagasaki_Japan.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/15_Hashima_Gunkanjima_Meiji_Sites.png，縮成 192px WebP
    illustration: '/illustrations/meiji-industrial-revolution.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1484',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlinkG
    // 座標：國立西洋美術館，與 UNESCO 一致（https://www.wikidata.org/wiki/Q1362629）
    // 跨國遺產，構成資產只列日本的 1 處
    id: 'le-corbusier',
    whcId: 1321,
    name: {
      zh: '勒・柯比意的建築作品',
      en: 'The Architectural Work of Le Corbusier',
      ja: 'ル・コルビュジエの建築作品',
    },
    description: {
      zh: '由法國、日本等七國共有的跨國遺產，日本的構成資產是東京上野的國立西洋美術館。',
      en: 'A transnational property shared by seven countries, represented in Japan by the National Museum of Western Art in Ueno, Tokyo.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '這是由法國、瑞士、比利時、德國、阿根廷、印度與日本七國共同登錄的跨國遺產，收錄現代主義建築大師勒・柯比意的 17 件作品，展現 20 世紀建築回應社會變化的新手法。\n\n日本的構成資產是東京上野公園的國立西洋美術館本館，由柯比意設計、1959 年完工，是他在日本唯一的作品。建築採用「無限成長美術館」的構想，以螺旋狀的參觀動線設計，具體呈現了他的建築理念。',
      en: 'This transnational property, shared by France, Switzerland, Belgium, Germany, Argentina, India and Japan, brings together 17 works by Le Corbusier, a leading figure of modernist architecture, showing new approaches to the needs of 20th-century society.\n\nIts component in Japan is the main building of the National Museum of Western Art in Ueno Park, Tokyo, designed by Le Corbusier and completed in 1959, his only work in Japan. Based on his idea of a “museum of unlimited growth”, it leads visitors along a spiral route.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['tokyo'],
    lat: 35.715357,
    lng: 139.77585,
    inscribedYear: 2016,
    criteria: ['i', 'ii', 'vi'],
    components: toComponents([
      ['國立西洋美術館', 'National Museum of Western Art', '国立西洋美術館'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:National_museum_of_western_art05s3200.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/National_museum_of_western_art05s3200.jpg/1280px-National_museum_of_western_art05s3200.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/National_museum_of_western_art05s3200.jpg/500px-National_museum_of_western_art05s3200.jpg',
        author: '663highland',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:National_museum_of_western_art05s3200.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/16_National_Museum_of_Western_Art.png，縮成 192px WebP
    illustration: '/illustrations/le-corbusier.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1321',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkH
    // 座標：UNESCO 構成資產 1535-001 Okinoshima 的 N34°14'42" E130°6'20"
    // 構成資產英文名稱：同一份 UNESCO 清單（1535-001 至 1535-008），與下方 components 一致
    id: 'okinoshima',
    whcId: 1535,
    name: {
      zh: '神宿之島宗像・沖之島及相關遺產群',
      en: 'Sacred Island of Okinoshima and Associated Sites in the Munakata Region',
      ja: '神宿る島宗像・沖ノ島と関連遺産群',
    },
    description: {
      zh: '位於福岡縣外海的沖之島，4 至 9 世紀曾舉行祈求航海安全的祭祀，至今仍被視為聖地。',
      en: 'An island off Fukuoka Prefecture where rituals for safe voyages were held from the 4th to the 9th century, still revered as sacred, with related sites on Kyushu.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '沖之島位於九州與朝鮮半島之間的海上。4 世紀至 9 世紀間，人們在島上舉行祈求航海安全與對外交流順利的祭祀，留下約 8 萬件奉獻品，已一括指定為國寶，因此有「海上正倉院」之稱。\n\n沖之島本身被視為神明的化身，至今仍禁止一般人登島。構成資產還包括宗像大社的沖津宮、中津宮、邊津宮與新原・奴山古墳群，呈現從古代延續至今的信仰傳統。',
      en: 'Okinoshima lies in the sea between Kyushu and the Korean Peninsula. From the 4th to the 9th century, rituals for safe voyages and good relations overseas were held on the island, leaving some 80,000 votive offerings, designated together as National Treasures.\n\nThe island itself is worshipped as a deity and remains closed to the general public. The property also includes the Okitsu-miya, Nakatsu-miya and Hetsu-miya of Munakata Taisha and the Shimbaru-Nuyama tomb group, showing a living tradition of worship that continues today.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['fukuoka'],
    lat: 34.245,
    lng: 130.105556,
    inscribedYear: 2017,
    criteria: ['ii', 'iii'],
    components: toComponents([
      [
        '宗像大社沖津宮（沖之島、小屋島、御門柱、天狗岩）',
        'Okitsu-miya, Munakata Taisha (Okinoshima, Koyajima, Mikadobashira, Tenguiwa)',
        '宗像大社沖津宮（沖ノ島、小屋島、御門柱、天狗岩）',
      ],
      ['宗像大社沖津宮遙拜所', 'Okitsu-miya Yohaisho, Munakata Taisha', '宗像大社沖津宮遙拝所'],
      ['宗像大社中津宮', 'Nakatsu-miya, Munakata Taisha', '宗像大社中津宮'],
      ['宗像大社邊津宮', 'Hetsu-miya, Munakata Taisha', '宗像大社辺津宮'],
      ['新原・奴山古墳群', 'Shimbaru-Nuyama Mounded Tomb Group', '新原・奴山古墳群'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Honden_of_Munakata_Grand_Shrine_(Hetsu_Shrine).JPG
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Honden_of_Munakata_Grand_Shrine_%28Hetsu_Shrine%29.JPG/1280px-Honden_of_Munakata_Grand_Shrine_%28Hetsu_Shrine%29.JPG',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Honden_of_Munakata_Grand_Shrine_%28Hetsu_Shrine%29.JPG/500px-Honden_of_Munakata_Grand_Shrine_%28Hetsu_Shrine%29.JPG',
        author: 'そらみみ (Soramimi)',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Honden_of_Munakata_Grand_Shrine_(Hetsu_Shrine).JPG',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/17_Okinoshima.png，縮成 192px WebP
    illustration: '/illustrations/okinoshima.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1535',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkI（平戶 2 處在該頁合併記載，這裡分開列）
    // 座標：整體代表點，與 UNESCO 一致（https://www.wikidata.org/wiki/Q93643）
    // 構成資產英文名稱：12 處皆與 UNESCO 一致
    id: 'hidden-christian-sites',
    whcId: 1495,
    name: {
      zh: '長崎與天草地區的潛伏基督徒相關遺產',
      en: 'Hidden Christian Sites in the Nagasaki Region',
      ja: '長崎と天草地方の潜伏キリシタン関連遺産',
    },
    description: {
      zh: '位於長崎縣與熊本縣的 12 處構成資產，見證 17 至 19 世紀禁教時期，信徒暗中延續信仰的歷史。',
      en: 'Twelve component parts in Nagasaki and Kumamoto Prefectures that bear witness to communities who secretly kept their Christian faith while it was banned from the 17th to the 19th century.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '17 世紀至 19 世紀，江戶幕府禁止基督教。長崎與天草地區的信徒表面上信奉佛教或神道，暗中卻延續自己的信仰，被稱為「潛伏基督徒」。他們多半移居到偏遠的海島與海岸，形成獨特的信仰形式。\n\n12 處構成資產包括與島原之亂有關的原城跡、各地的聚落，以及 1865 年潛伏信徒向神父表明身分的大浦天主堂。1873 年禁令解除後，信仰重新公開，許多聚落也建起了教堂。',
      en: 'From the 17th to the 19th century Christianity was banned in Japan. In the Nagasaki and Amakusa regions, believers outwardly practised Buddhism or Shinto while secretly keeping their faith; many settled on remote islands and coasts and developed their own forms of worship.\n\nThe 12 component parts include the remains of Hara Castle, linked to the Shimabara Rebellion, the villages where these communities lived, and Oura Cathedral, where hidden Christians revealed their faith to a priest in 1865. After the ban was lifted in 1873, Christianity was practised openly again and many villages built churches.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['nagasaki', 'kumamoto'],
    lat: 32.802222,
    lng: 128.903889,
    inscribedYear: 2018,
    criteria: ['iii'],
    components: toComponents([
      ['原城跡', 'Remains of Hara Castle', '原城跡'],
      [
        '平戶的聖地與聚落（春日聚落與安滿岳）',
        'Kasuga Village and Sacred Places in Hirado (Kasuga Village and Mt. Yasumandake)',
        '平戸の聖地と集落（春日集落と安満岳）',
      ],
      [
        '平戶的聖地與聚落（中江之島）',
        'Kasuga Village and Sacred Places in Hirado (Nakaenoshima Island)',
        '平戸の聖地と集落（中江ノ島）',
      ],
      ['天草的﨑津聚落', 'Sakitsu Village in Amakusa', '天草の﨑津集落'],
      ['外海的出津聚落', 'Shitsu Village in Sotome', '外海の出津集落'],
      ['外海的大野聚落', 'Ono Village in Sotome', '外海の大野集落'],
      ['黑島的聚落', 'Villages on Kuroshima Island', '黒島の集落'],
      ['野崎島的聚落遺跡', 'Remains of Villages on Nozaki Island', '野崎島の集落跡'],
      ['頭島的聚落', 'Villages on Kashiragashima Island', '頭ヶ島の集落'],
      ['久賀島的聚落', 'Villages on Hisaka Island', '久賀島の集落'],
      [
        '奈留島的江上聚落（江上天主堂與周邊）',
        'Egami Village on Naru Island (Egami Church and its Surroundings)',
        '奈留島の江上集落（江上天主堂とその周辺）',
      ],
      ['大浦天主堂', 'Oura Cathedral', '大浦天主堂'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_t%C3%B2a_Oura.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_t%C3%B2a_Oura.jpg/1280px-Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_t%C3%B2a_Oura.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_t%C3%B2a_Oura.jpg/500px-Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_t%C3%B2a_Oura.jpg',
        author: '©Nagasaki Prefecture',
        license: 'CC BY-SA 4.0',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_t%C3%B2a_Oura.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/18_Oura_Cathedral_Nagasaki.png，縮成 192px WebP
    illustration: '/illustrations/hidden-christian-sites.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1495',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkJ
    // 座標：偏古市古墳群一側的代表點，與 UNESCO 一致（https://www.wikidata.org/wiki/Q55524104）
    // 構成資產英文名稱：已與 UNESCO 核對；UNESCO 為 45 個 component、共 49 座古墳，這裡逐座列出
    // 淨元寺山古墳讀作「じょうがんじやま」（藤井寺市文化財地圖），英文為 Joganjiyama
    id: 'mozu-furuichi',
    whcId: 1593,
    name: {
      zh: '百舌鳥・古市古墳群',
      en: 'Mozu-Furuichi Kofun Group',
      ja: '百舌鳥・古市古墳群',
    },
    description: {
      zh: '位於大阪府的 49 座古墳，包含日本最大的仁德天皇陵古墳，呈現古墳時代的社會階層與土木技術。',
      en: 'Forty-nine mounded tombs in Osaka Prefecture, including Japan’s largest, the Nintoku-tenno-ryo Kofun, reflecting the social hierarchy and engineering of the Kofun period.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '百舌鳥・古市古墳群位於大阪府堺市、羽曳野市與藤井寺市，由 4 世紀後半至 5 世紀後半建造的 49 座古墳組成。古墳的形狀有前方後圓墳、帆立貝形墳、圓墳與方墳，大小差異反映了當時的社會階層。\n\n其中仁德天皇陵古墳的墳丘長度為日本最大。許多古墳周圍環繞著壕溝，墳丘上排列著陶製的埴輪，展現古代日本的土木技術與喪葬文化。',
      en: 'The Mozu-Furuichi Kofun Group in Sakai, Habikino and Fujiidera, Osaka Prefecture, consists of 49 mounded tombs built from the late 4th to the late 5th century. Their keyhole, scallop, round and square shapes and their varied sizes reflect the social hierarchy of the time.\n\nThe Nintoku-tenno-ryo Kofun has the longest mound of any tomb in Japan. Many of the tombs are surrounded by moats and were lined with clay haniwa figures, showing the engineering and funerary culture of ancient Japan.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['osaka'],
    lat: 34.5622,
    lng: 135.6094,
    inscribedYear: 2019,
    criteria: ['iii', 'iv'],
    components: toComponents([
      ['反正天皇陵古墳', 'Hanzei-tenno-ryo Kofun', '反正天皇陵古墳'],
      ['仁德天皇陵古墳', 'Nintoku-tenno-ryo Kofun', '仁徳天皇陵古墳'],
      ['茶山古墳', 'Chayama Kofun', '茶山古墳'],
      ['大安寺山古墳', 'Daianjiyama Kofun', '大安寺山古墳'],
      ['永山古墳', 'Nagayama Kofun', '永山古墳'],
      ['源右衛門山古墳', 'Genemonyama Kofun', '源右衛門山古墳'],
      ['塚廻古墳', 'Tsukamawari Kofun', '塚廻古墳'],
      ['收塚古墳', 'Osamezuka Kofun', '収塚古墳'],
      ['孫太夫山古墳', 'Magodayuyama Kofun', '孫太夫山古墳'],
      ['龍佐山古墳', 'Tatsusayama Kofun', '竜佐山古墳'],
      ['銅龜山古墳', 'Dogameyama Kofun', '銅亀山古墳'],
      ['菰山塚古墳', 'Komoyamazuka Kofun', '菰山塚古墳'],
      ['丸保山古墳', 'Maruhoyama Kofun', '丸保山古墳'],
      ['長塚古墳', 'Nagatsuka Kofun', '長塚古墳'],
      ['旗塚古墳', 'Hatazuka Kofun', '旗塚古墳'],
      ['錢塚古墳', 'Zenizuka Kofun', '銭塚古墳'],
      ['履中天皇陵古墳', 'Richu-tenno-ryo Kofun', '履中天皇陵古墳'],
      ['寺山南山古墳', 'Terayama-minamiyama Kofun', '寺山南山古墳'],
      ['七觀音古墳', 'Shichikannon Kofun', '七観音古墳'],
      ['Itasuke 古墳', 'Itasuke Kofun', 'いたすけ古墳'],
      ['善右衛門山古墳', 'Zenemonyama Kofun', '善右ヱ門山古墳'],
      ['御廟山古墳', 'Gobyoyama Kofun', '御廟山古墳'],
      ['Nisanzai 古墳', 'Nisanzai Kofun', 'ニサンザイ古墳'],
      ['津堂城山古墳', 'Tsudo-shiroyama Kofun', '津堂城山古墳'],
      ['仲哀天皇陵古墳', 'Chuai-tenno-ryo Kofun', '仲哀天皇陵古墳'],
      ['鉢塚古墳', 'Hachizuka Kofun', '鉢塚古墳'],
      ['允恭天皇陵古墳', 'Ingyo-tenno-ryo Kofun', '允恭天皇陵古墳'],
      ['仲姬命陵古墳', 'Nakatsuhime-no-mikoto-ryo Kofun', '仲姫命陵古墳'],
      ['鍋塚古墳', 'Nabezuka Kofun', '鍋塚古墳'],
      ['助太山古墳', 'Suketayama Kofun', '助太山古墳'],
      ['中山塚古墳', 'Nakayamazuka Kofun', '中山塚古墳'],
      ['八島塚古墳', 'Yashimazuka Kofun', '八島塚古墳'],
      ['古室山古墳', 'Komuroyama Kofun', '古室山古墳'],
      ['大鳥塚古墳', 'Otorizuka Kofun', '大鳥塚古墳'],
      ['應神天皇陵古墳', 'Ojin-tenno-ryo Kofun', '応神天皇陵古墳'],
      ['譽田丸山古墳', 'Konda-maruyama Kofun', '誉田丸山古墳'],
      ['二塚古墳', 'Futatsuzuka Kofun', '二ツ塚古墳'],
      ['東馬塚古墳', 'Higashiumazuka Kofun', '東馬塚古墳'],
      ['栗塚古墳', 'Kurizuka Kofun', '栗塚古墳'],
      ['東山古墳', 'Higashiyama Kofun', '東山古墳'],
      ['Hazamiyama 古墳', 'Hazamiyama Kofun', 'はざみ山古墳'],
      ['墓山古墳', 'Hakayama Kofun', '墓山古墳'],
      ['野中古墳', 'Nonaka Kofun', '野中古墳'],
      ['向墓山古墳', 'Mukohakayama Kofun', '向墓山古墳'],
      ['西馬塚古墳', 'Nishiumazuka Kofun', '西馬塚古墳'],
      ['淨元寺山古墳', 'Joganjiyama Kofun', '浄元寺山古墳'],
      ['青山古墳', 'Aoyama Kofun', '青山古墳'],
      ['峯塚古墳', 'Minegazuka Kofun', '峯ヶ塚古墳'],
      ['白鳥陵古墳', 'Hakucho-ryo Kofun', '白鳥陵古墳'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Mozu_Kofun_Group_Aerial_photograph_2007.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Mozu_Kofun_Group_Aerial_photograph_2007.jpg/1280px-Mozu_Kofun_Group_Aerial_photograph_2007.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Mozu_Kofun_Group_Aerial_photograph_2007.jpg/500px-Mozu_Kofun_Group_Aerial_photograph_2007.jpg',
        author: '国土地理院',
        license: 'Attribution',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:Mozu_Kofun_Group_Aerial_photograph_2007.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/19_Mozu-Furuichi_Kofun.png，縮成 192px WebP
    illustration: '/illustrations/mozu-furuichi.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1593',
  },
  {
    // 登錄年、基準：與 UNESCO 一致（https://whc.unesco.org/en/statesparties/jp）
    // 座標：https://www.wikidata.org/wiki/Q11444847，以奄美大島的點代表 4 個島嶼，與 UNESCO 一致
    id: 'amami-okinawa',
    whcId: 1574,
    name: {
      zh: '奄美大島、德之島、沖繩島北部與西表島',
      en: 'Amami-Oshima Island, Tokunoshima Island, Northern part of Okinawa Island, and Iriomote Island',
      ja: '奄美大島、徳之島、沖縄島北部及び西表島',
    },
    description: {
      zh: '橫跨鹿兒島縣與沖繩縣的亞熱帶森林，是奄美黑兔、沖繩秧雞、西表山貓等特有種的棲地。',
      en: 'Subtropical forests across Kagoshima and Okinawa Prefectures, home to endemic species such as the Amami rabbit, Okinawa rail and Iriomote cat.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，已核對，無數字或年代主張
    overview: {
      zh: '這項自然遺產包括鹿兒島縣的奄美大島、德之島，以及沖繩縣的沖繩島北部（山原）與西表島。這些島嶼在漫長的地質年代中與大陸分離，島上的生物因此各自演化。\n\n這裡的亞熱帶森林是奄美黑兔、沖繩秧雞、西表山貓等許多特有種與瀕危物種的棲地，生物多樣性極高，在全球保育上具有重要意義。',
      en: 'This natural property covers Amami-Oshima and Tokunoshima in Kagoshima Prefecture and the northern part of Okinawa Island (Yambaru) and Iriomote in Okinawa Prefecture. Separated from the mainland over long geological time, their wildlife evolved in isolation.\n\nTheir subtropical forests are home to many endemic and endangered species, such as the Amami rabbit, Okinawa rail and Iriomote cat, making them exceptionally rich in biodiversity and important for global conservation.',
    },
    category: 'natural',
    region: 'ryukyu',
    prefectures: ['kagoshima', 'okinawa'],
    lat: 28.279167,
    lng: 129.378333,
    inscribedYear: 2021,
    criteria: ['x'],
    components: toComponents([
      ['奄美大島', 'Amami-Oshima Island', '奄美大島'],
      ['德之島', 'Tokunoshima Island', '徳之島'],
      ['沖繩島北部', 'Northern part of Okinawa Island', '沖縄島北部'],
      ['西表島', 'Iriomote Island', '西表島'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Amami_beach.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Amami_beach.jpg/1280px-Amami_beach.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Amami_beach.jpg/500px-Amami_beach.jpg',
        author: 'TANAKA Juuyoh (田中十洋)',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Amami_beach.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/27_Amami_Tokunoshima_Okinawa_Iriomote.png，縮成 192px WebP
    illustration: '/illustrations/amami-okinawa.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1574',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkK
    // 座標：構成資產 001 大平山元遺跡，與 UNESCO 一致（https://www.wikidata.org/wiki/Q11402500）
    // 構成資產英文名稱：已與 UNESCO 核對；貝塚依 UNESCO 寫 Site，與本筆其他貝塚一致
    id: 'jomon',
    whcId: 1632,
    name: {
      zh: '北海道與北東北的繩文遺跡群',
      en: 'Jomon Prehistoric Sites in Northern Japan',
      ja: '北海道・北東北の縄文遺跡群',
    },
    description: {
      zh: '分布在北海道、青森、岩手與秋田的 17 處遺跡，呈現繩文時代以狩獵採集為生、卻長期定居的生活與精神文化。',
      en: 'Seventeen sites in Hokkaido, Aomori, Iwate and Akita that show the settled life and spiritual culture of the hunter-gatherer Jomon people.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '繩文時代約從 1 萬 5 千年前開始，延續了一萬多年。當時的人們以狩獵、採集與漁撈為生，卻能長期定居在同一個地方，並製作土器與土偶，這在世界上相當少見。\n\n17 處構成資產分布在北海道、青森、岩手與秋田，涵蓋聚落、貝塚與環狀列石等遺跡，例如大規模聚落三內丸山遺跡與大湯環狀列石，呈現定居生活從出現、發展到成熟的過程，以及當時的精神文化。',
      en: 'The Jomon period began about 15,000 years ago and lasted more than ten thousand years. Its people lived by hunting, gathering and fishing yet settled in one place for long periods and made pottery and clay figurines, a rare combination in world history.\n\nThe 17 component parts in Hokkaido, Aomori, Iwate and Akita include settlements, shell mounds and stone circles, such as the large Sannai Maruyama settlement and the Oyu Stone Circles, tracing how settled life began, developed and matured, together with its spiritual culture.',
    },
    category: 'cultural',
    region: 'main',
    // 標點是青森縣的三內丸山遺跡
    prefectures: ['aomori', 'hokkaido', 'iwate', 'akita'],
    lat: 41.065556,
    lng: 140.552217,
    inscribedYear: 2021,
    criteria: ['iii', 'v'],
    components: toComponents([
      ['大平山元遺跡', 'Odai Yamamoto Site', '大平山元遺跡'],
      ['垣之島遺跡', 'Kakinoshima Site', '垣ノ島遺跡'],
      ['北黃金貝塚', 'Kitakogane Site', '北黄金貝塚'],
      ['田小屋野貝塚', 'Tagoyano Site', '田小屋野貝塚'],
      ['龜岡石器時代遺跡', 'Kamegaoka Burial Site', '亀ヶ岡石器時代遺跡'],
      ['二森貝塚', 'Futatsumori Site', '二ツ森貝塚'],
      ['三內丸山遺跡', 'Sannai Maruyama Site', '三内丸山遺跡'],
      ['大船遺跡', 'Ofune Site', '大船遺跡'],
      ['御所野遺跡', 'Goshono Site', '御所野遺跡'],
      ['入江貝塚', 'Irie Site', '入江貝塚'],
      ['高砂貝塚', 'Takasago Burial Site', '高砂貝塚'],
      ['小牧野遺跡', 'Komakino Stone Circle', '小牧野遺跡'],
      ['伊勢堂岱遺跡', 'Isedotai Stone Circles', '伊勢堂岱遺跡'],
      ['大湯環狀列石', 'Oyu Stone Circles', '大湯環状列石'],
      ['Kiusu 周堤墓群', 'Kiusu Earthwork Burial Circles', 'キウス周堤墓群'],
      ['大森勝山遺跡', 'Omori Katsuyama Stone Circle', '大森勝山遺跡'],
      ['是川石器時代遺跡', 'Korekawa Site', '是川石器時代遺跡'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:140913_Sannai-Maruyama_site_Aomori_Japan01bs6bs6.jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/140913_Sannai-Maruyama_site_Aomori_Japan01bs6bs6.jpg/1280px-140913_Sannai-Maruyama_site_Aomori_Japan01bs6bs6.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/140913_Sannai-Maruyama_site_Aomori_Japan01bs6bs6.jpg/500px-140913_Sannai-Maruyama_site_Aomori_Japan01bs6bs6.jpg',
        author: '663highland',
        license: 'CC BY 2.5',
        sourceUrl:
          'https://commons.wikimedia.org/wiki/File:140913_Sannai-Maruyama_site_Aomori_Japan01bs6bs6.jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/20_Jomon_Prehistoric_Sites.png，縮成 192px WebP
    illustration: '/illustrations/jomon.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1632',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkL
    // 座標：構成資產 002 相川地區，與 UNESCO 一致（https://www.wikidata.org/wiki/Q127378385）
    // 構成資產名稱：英文依 UNESCO（Aikawa Gold and Silver Mine Area、Tsurushi Silver Mine），
    // 中日文配合改為「相川金銀山」「鶴子銀山」，不採文化廳「相川鶴子金銀山－」的結構
    id: 'sado-gold-mines',
    whcId: 1698,
    name: { zh: '佐渡島的金山', en: 'Sado Island Gold Mines', ja: '佐渡島の金山' },
    description: {
      zh: '位於新潟縣佐渡島，保存江戶時代以傳統手工技術採掘、生產金銀的礦山與聚落遺跡。',
      en: 'Mines and settlements on Sado Island, Niigata Prefecture, that preserve the traditional unmechanised gold and silver production of the Edo period.',
    },
    // 詳細介紹：參考文化廳與 Wikipedia 改寫，數字與年代已與 UNESCO／文化廳核對
    overview: {
      zh: '佐渡島位於新潟縣外海。在江戶時代，島上的金銀礦山是幕府的重要財源，礦山運作了 250 年以上。\n\n構成資產包括以傳統砂金開採聞名的西三川砂金山，以及相川金銀山與鶴子銀山。在還沒有機械的時代，這裡以手工技術大規模生產金銀，形成獨特的礦山社會與文化。登錄時，日本承諾在當地展示包括朝鮮半島勞工在內的礦工生活歷史。',
      en: 'Sado Island lies off the coast of Niigata Prefecture. During the Edo period its gold and silver mines were an important source of revenue for the shogunate, and they operated for more than 250 years.\n\nThe component parts are the Nishimikawa placer gold mine and the Aikawa and Tsurushi gold and silver mines, where gold and silver were produced on a large scale by hand before mechanisation, creating a distinctive mining society and culture. At inscription, Japan committed to presenting the history of the miners on site, including workers from the Korean Peninsula.',
    },
    category: 'cultural',
    region: 'main',
    prefectures: ['niigata'],
    lat: 38.040833,
    lng: 138.257778,
    inscribedYear: 2024,
    criteria: ['iv'],
    components: toComponents([
      ['西三川砂金山', 'Nishimikawa Placer Gold Mine', '西三川砂金山'],
      ['相川金銀山', 'Aikawa Gold and Silver Mine Area', '相川金銀山'],
      ['鶴子銀山', 'Tsurushi Silver Mine', '鶴子銀山'],
    ]),
    // 圖片來源：https://commons.wikimedia.org/wiki/File:Dohyu_no_Warito_ac_(3).jpg
    images: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Dohyu_no_Warito_ac_%283%29.jpg/1280px-Dohyu_no_Warito_ac_%283%29.jpg',
        thumbnailUrl:
          'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Dohyu_no_Warito_ac_%283%29.jpg/500px-Dohyu_no_Warito_ac_%283%29.jpg',
        author: 'Asturio Cantabrio',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dohyu_no_Warito_ac_(3).jpg',
      },
    ],
    // 插圖：使用者提供的 public/japan_world_heritage/21_Sado_Island_Gold_Mines.png，縮成 192px WebP
    illustration: '/illustrations/sado-gold-mines.webp',
    unescoUrl: 'https://whc.unesco.org/en/list/1698',
  },
]
