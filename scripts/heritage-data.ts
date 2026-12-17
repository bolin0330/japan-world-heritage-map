import type { Heritage, LocalizedText } from '../src/types/heritage.ts'

// 登錄年、登錄基準、座標的核對頁面就是每筆的 unescoUrl。
// UNESCO 官網會擋自動讀取，所以資料取自各筆註明的來源，標 TODO 的需要人工核對。
// 介紹為自行撰寫的摘要，完整內容在 Phase 5 補上。

/** 每列依序是中文、英文、日文。 */
function toComponents(rows: [zh: string, en: string, ja: string][]): LocalizedText[] {
  return rows.map(([zh, en, ja]) => ({ zh, en, ja }))
}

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
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlink2
    // 座標：https://www.wikidata.org/wiki/Q188754（已目視核對）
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
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink1
    // 座標：https://www.wikidata.org/wiki/Q1333799
    // TODO: verify 座標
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
    category: 'cultural',
    region: 'main',
    lat: 34.614275,
    lng: 135.734236,
    inscribedYear: 1993,
    criteria: ['i', 'ii', 'iv', 'vi'],
    components: toComponents([
      ['法隆寺', 'Horyu-ji', '法隆寺'],
      ['法起寺', 'Hokki-ji', '法起寺'],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/660',
  },
  {
    // 登錄年、基準、座標：https://www.wikidata.org/wiki/Q242176
    // TODO: verify 登錄年、基準、座標
    id: 'yakushima',
    whcId: 662,
    name: { zh: '屋久島', en: 'Yakushima', ja: '屋久島' },
    description: {
      zh: '九州南方的島嶼，從海岸的亞熱帶植物到高山植被呈現明顯的垂直分布，並有樹齡逾千年的屋久杉。',
      en: 'An island south of Kyushu where vegetation changes from subtropical coast to high mountains, home to Japanese cedars more than 1,000 years old.',
    },
    category: 'natural',
    region: 'main',
    lat: 30.358611,
    lng: 130.528611,
    inscribedYear: 1993,
    criteria: ['vii', 'ix'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/662',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink4
    // 座標：https://www.wikidata.org/wiki/Q877626
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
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
    category: 'cultural',
    region: 'main',
    lat: 36.256944,
    lng: 136.906389,
    inscribedYear: 1995,
    criteria: ['iv', 'v'],
    components: toComponents([
      ['白川村荻町地區', 'Ogimachi, Shirakawa', '白川村荻町地区'],
      ['平村相倉地區', 'Ainokura, Taira', '平村相倉地区'],
      ['上平村菅沼地區', 'Suganuma, Kamitaira', '上平村菅沼地区'],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/734',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlink5
    // 座標：https://www.wikidata.org/wiki/Q231140
    // TODO: verify 座標
    id: 'hiroshima-peace-memorial',
    whcId: 775,
    name: {
      zh: '廣島和平紀念碑（原爆圓頂館）',
      en: 'Hiroshima Peace Memorial (Genbaku Dome)',
      ja: '原爆ドーム',
    },
    description: {
      zh: '1945 年 8 月 6 日原子彈爆炸後，在爆炸中心附近保留下來的建築遺跡，傳達對和平的期盼。',
      en: 'The ruins of a building left standing near the hypocentre of the atomic bomb of 6 August 1945, preserved as a symbol of hope for peace.',
    },
    category: 'cultural',
    region: 'main',
    lat: 34.395556,
    lng: 132.453611,
    inscribedYear: 1996,
    criteria: ['vi'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/775',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlink6
    // 座標：https://www.wikidata.org/wiki/Q191763
    // TODO: verify 座標
    id: 'itsukushima',
    whcId: 776,
    name: { zh: '嚴島神社', en: 'Itsukushima Shinto Shrine', ja: '厳島神社' },
    description: {
      zh: '位於廣島縣宮島，社殿與大鳥居建於海上，與背後的山林融為一體。',
      en: 'A shrine on Miyajima, Hiroshima Prefecture, whose halls and great torii gate stand over the sea against a backdrop of forested mountains.',
    },
    category: 'cultural',
    region: 'main',
    lat: 34.29577,
    lng: 132.320105,
    inscribedYear: 1996,
    criteria: ['i', 'ii', 'iv', 'vi'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/776',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink7
    // 座標：https://www.wikidata.org/wiki/Q1055749
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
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
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/870',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink8
    // 座標：https://www.wikidata.org/wiki/Q1063133（另有一組 36.7565, 139.5994）
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
    id: 'nikko',
    whcId: 913,
    name: { zh: '日光的神社與寺院', en: 'Shrines and Temples of Nikko', ja: '日光の社寺' },
    description: {
      zh: '位於栃木縣日光市，包含祭祀德川家康的東照宮、二荒山神社與輪王寺，以及周圍的山林。',
      en: 'Tosho-gu, dedicated to Tokugawa Ieyasu, with Futarasan-jinja, Rinno-ji and their surrounding forest in Nikko, Tochigi Prefecture.',
    },
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/913',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlink9
    // 座標：https://www.wikidata.org/wiki/Q1333330
    // 構成資產英文名稱：英文 Wikipedia 同名條目
    // TODO: verify 座標、構成資產的英文名稱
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
    category: 'cultural',
    region: 'ryukyu',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/972',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkA
    // 座標：https://www.wikidata.org/wiki/Q611345
    // 構成資產英文名稱：英文 Wikipedia 同名條目
    // TODO: verify 座標、構成資產的英文名稱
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
    category: 'cultural',
    region: 'main',
    lat: 33.836944,
    lng: 135.776389,
    inscribedYear: 2004,
    criteria: ['ii', 'iii', 'iv', 'vi'],
    components: toComponents([
      ['吉野山', 'Mount Yoshino', '吉野山'],
      ['吉野水分神社', 'Yoshino Mikumari Shrine', '吉野水分神社'],
      ['金峯神社', 'Kimpu Shrine', '金峯神社'],
      ['金峯山寺', 'Kimpusen-ji', '金峯山寺'],
      ['吉水神社', 'Yoshimizu Shrine', '吉水神社'],
      ['大峰山寺', 'Ominesan-ji', '大峰山寺'],
      ['熊野本宮大社', 'Kumano Hongu Taisha', '熊野本宮大社'],
      ['熊野速玉大社', 'Kumano Hayatama Taisha', '熊野速玉大社'],
      ['熊野那智大社', 'Kumano Nachi Taisha', '熊野那智大社'],
      ['青岸渡寺', 'Seiganto-ji', '青岸渡寺'],
      ['那智大瀑布', 'Nachi Falls', '那智大滝'],
      ['那智原始林', 'Nachi Primeval Forest', '那智原始林'],
      ['補陀洛山寺', 'Fudarakusan-ji', '補陀洛山寺'],
      ['丹生都比賣神社', 'Niutsuhime Shrine', '丹生都比売神社'],
      ['金剛峯寺', 'Kongobu-ji', '金剛峯寺'],
      ['慈尊院', 'Jison-in', '慈尊院'],
      ['丹生官省符神社', 'Niukanshofu Shrine', '丹生官省符神社'],
      ['大峯奧驅道', 'Omine Okugakemichi', '大峯奥駈道'],
      ['熊野參拜道中邊路', 'Kumano Sankeimichi Nakahechi', '熊野参詣道中辺路'],
      ['熊野參拜道小邊路', 'Kumano Sankeimichi Kohechi', '熊野参詣道小辺路'],
      ['熊野參拜道大邊路', 'Kumano Sankeimichi Ohechi', '熊野参詣道大辺路'],
      ['熊野參拜道伊勢路', 'Kumano Sankeimichi Iseji', '熊野参詣道伊勢路'],
      ['高野參拜道', 'Koya Sankeimichi', '高野参詣道'],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1142',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkB
    // 座標、構成資產英文名稱：https://en.wikipedia.org/wiki/Iwami_Ginzan_Silver_Mine
    // TODO: verify 座標、構成資產的英文名稱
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
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1246',
  },
  {
    // 基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkC（該頁登錄年寫 2013，與其他來源不同）
    // 登錄年、座標：https://en.wikipedia.org/wiki/Historic_Monuments_and_Sites_of_Hiraizumi
    // TODO: verify 登錄年、座標、構成資產的英文名稱（自行音譯）
    id: 'hiraizumi',
    whcId: 1277,
    name: {
      zh: '平泉－象徵佛教淨土的寺院、庭園與考古遺跡',
      en: 'Hiraizumi – Temples, Gardens and Archaeological Sites Representing the Buddhist Pure Land',
      ja: '平泉―仏国土（浄土）を表す建築・庭園及び考古学的遺跡群―',
    },
    description: {
      zh: '位於岩手縣平泉町，是 11、12 世紀奧州藤原氏的據點，以寺院與庭園在現世展現佛教淨土。',
      en: 'The 11th- and 12th-century seat of the Northern Fujiwara in Iwate Prefecture, whose temples and gardens express the Buddhist Pure Land on earth.',
    },
    category: 'cultural',
    region: 'main',
    lat: 39.001111,
    lng: 141.107778,
    inscribedYear: 2011,
    criteria: ['ii', 'vi'],
    components: toComponents([
      ['中尊寺', 'Chuson-ji', '中尊寺'],
      ['毛越寺', 'Motsu-ji', '毛越寺'],
      ['觀自在王院跡', 'Kanjizaio-in Ato', '観自在王院跡'],
      ['無量光院跡', 'Muryoko-in Ato', '無量光院跡'],
      ['金雞山', 'Mount Kinkeisan', '金鶏山'],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1277',
  },
  {
    // 登錄年、基準：https://www.wikidata.org/wiki/Q13383295
    // 座標：以父島代表整個群島 https://en.wikipedia.org/wiki/Chichijima
    // TODO: verify 登錄年、基準（UNESCO 的座標可能不在父島）
    id: 'ogasawara',
    whcId: 1362,
    name: { zh: '小笠原群島', en: 'Ogasawara Islands', ja: '小笠原諸島' },
    description: {
      zh: '位於東京南方約 1,000 公里的太平洋上，從未與大陸相連，孕育出許多特有種生物。',
      en: 'Islands in the Pacific about 1,000 km south of Tokyo that were never joined to a continent and are home to many endemic species.',
    },
    category: 'natural',
    region: 'ogasawara',
    lat: 27.066667,
    lng: 142.208333,
    inscribedYear: 2011,
    criteria: ['ix'],
    components: [],
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1362',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkD
    // 座標：https://www.wikidata.org/wiki/Q16482294
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
    id: 'fujisan',
    whcId: 1418,
    name: {
      zh: '富士山－信仰的對象與藝術的泉源',
      en: 'Fujisan, sacred place and source of artistic inspiration',
      ja: '富士山―信仰の対象と芸術の源泉',
    },
    description: {
      zh: '橫跨靜岡縣與山梨縣、標高 3,776 公尺的火山，自古是信仰的聖地，也是浮世繪等藝術的靈感來源。',
      en: 'A 3,776 m volcano on the border of Shizuoka and Yamanashi Prefectures, long revered as a sacred place and a source of inspiration for art such as woodblock prints.',
    },
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1418',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkE
    // 座標：https://en.wikipedia.org/wiki/Tomioka_Silk_Mill
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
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
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1449',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkF
    // 座標：英文 Wikipedia 同名條目（構成資產 001 萩反射爐，其餘分散在各縣）
    // 構成資產英文名稱：英文 Wikipedia 同名條目
    // TODO: verify 座標、構成資產的英文名稱
    id: 'meiji-industrial-revolution',
    whcId: 1484,
    name: {
      zh: '明治日本的產業革命遺產：製鐵、製鋼、造船與煤炭產業',
      en: 'Sites of Japan’s Meiji Industrial Revolution: Iron and Steel, Shipbuilding and Coal Mining',
      ja: '明治日本の産業革命遺産 製鉄・製鋼、造船、石炭産業',
    },
    description: {
      zh: '分布在日本各地的 23 處構成資產，見證 19 世紀中葉至 20 世紀初日本引進西方技術、快速工業化的過程。',
      en: 'Twenty-three component parts across Japan that show how the country adopted Western technology and industrialised rapidly from the mid-19th to the early 20th century.',
    },
    category: 'cultural',
    region: 'main',
    lat: 34.430556,
    lng: 131.412222,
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1484',
  },
  {
    // 登錄年、基準：文化廳 https://online.bunka.go.jp/special_content/hlinkG
    // 座標：https://www.wikidata.org/wiki/Q1362629（國立西洋美術館）
    // 跨國遺產，構成資產只列日本的 1 處
    // TODO: verify 座標
    id: 'le-corbusier',
    whcId: 1321,
    name: {
      zh: '勒・柯比意的建築作品：對現代主義運動的傑出貢獻',
      en: 'The Architectural Work of Le Corbusier, an Outstanding Contribution to the Modern Movement',
      ja: 'ル・コルビュジエの建築作品―近代建築運動への顕著な貢献―',
    },
    description: {
      zh: '由法國、日本等七國共有的跨國遺產，日本的構成資產是東京上野的國立西洋美術館。',
      en: 'A transnational property shared by seven countries, represented in Japan by the National Museum of Western Art in Ueno, Tokyo.',
    },
    category: 'cultural',
    region: 'main',
    lat: 35.715357,
    lng: 139.77585,
    inscribedYear: 2016,
    criteria: ['i', 'ii', 'vi'],
    components: toComponents([
      ['國立西洋美術館', 'National Museum of Western Art', '国立西洋美術館'],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1321',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkH
    // 座標：https://www.wikidata.org/wiki/Q324638（沖之島）
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
    id: 'okinoshima',
    whcId: 1535,
    name: {
      zh: '「神宿之島」宗像・沖之島與相關遺產群',
      en: 'Sacred Island of Okinoshima and Associated Sites in the Munakata Region',
      ja: '「神宿る島」宗像・沖ノ島と関連遺産群',
    },
    description: {
      zh: '位於福岡縣外海的沖之島，4 至 9 世紀曾舉行祈求航海安全的祭祀，至今仍被視為聖地。',
      en: 'An island off Fukuoka Prefecture where rituals for safe voyages were held from the 4th to the 9th century, still revered as sacred, with related sites on Kyushu.',
    },
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1535',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkI（平戶 2 處在該頁合併記載，這裡分開列）
    // 座標：https://www.wikidata.org/wiki/Q93643
    // 構成資產英文名稱：英文 Wikipedia 同名條目
    // TODO: verify 座標、構成資產的英文名稱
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
    category: 'cultural',
    region: 'main',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1495',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkJ
    // 座標：https://www.wikidata.org/wiki/Q55524104（古市古墳群一帶）
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
    id: 'mozu-furuichi',
    whcId: 1593,
    name: {
      zh: '百舌鳥・古市古墳群－古代日本的墳墓群',
      en: 'Mozu-Furuichi Kofun Group: Mounded Tombs of Ancient Japan',
      ja: '百舌鳥・古市古墳群―古代日本の墳墓群―',
    },
    description: {
      zh: '位於大阪府的 49 座古墳，包含日本最大的仁德天皇陵古墳，呈現古墳時代的社會階層與土木技術。',
      en: 'Forty-nine mounded tombs in Osaka Prefecture, including Japan’s largest, the Nintoku-tenno-ryo Kofun, reflecting the social hierarchy and engineering of the Kofun period.',
    },
    category: 'cultural',
    region: 'main',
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
      ['淨元寺山古墳', 'Jogenjiyama Kofun', '浄元寺山古墳'],
      ['青山古墳', 'Aoyama Kofun', '青山古墳'],
      ['峯塚古墳', 'Minegazuka Kofun', '峯ヶ塚古墳'],
      ['白鳥陵古墳', 'Hakucho-ryo Kofun', '白鳥陵古墳'],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1593',
  },
  {
    // 登錄年、基準、座標：https://www.wikidata.org/wiki/Q11444847（座標在奄美大島）
    // TODO: verify 登錄年、基準、座標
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
    category: 'natural',
    region: 'ryukyu',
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1574',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkK
    // 座標：https://www.wikidata.org/wiki/Q11402500（大平山元遺跡）
    // 構成資產英文名稱：英文 Wikipedia 同名條目
    // TODO: verify 座標、構成資產的英文名稱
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
    category: 'cultural',
    region: 'main',
    lat: 41.065556,
    lng: 140.552217,
    inscribedYear: 2021,
    criteria: ['iii', 'v'],
    components: toComponents([
      ['大平山元遺跡', 'Odai Yamamoto Site', '大平山元遺跡'],
      ['垣之島遺跡', 'Kakinoshima Site', '垣ノ島遺跡'],
      ['北黃金貝塚', 'Kitakogane Shell Mound', '北黄金貝塚'],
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
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1632',
  },
  {
    // 登錄年、基準、構成資產：文化廳 https://online.bunka.go.jp/special_content/hlinkL
    // 座標：https://www.wikidata.org/wiki/Q127378385
    // TODO: verify 座標、構成資產的英文名稱（自行音譯）
    id: 'sado-gold-mines',
    whcId: 1698,
    name: { zh: '佐渡島的金山', en: 'Sado Island Gold Mines', ja: '佐渡島の金山' },
    description: {
      zh: '位於新潟縣佐渡島，保存江戶時代以傳統手工技術採掘、生產金銀的礦山與聚落遺跡。',
      en: 'Mines and settlements on Sado Island, Niigata Prefecture, that preserve the traditional unmechanised gold and silver production of the Edo period.',
    },
    category: 'cultural',
    region: 'main',
    lat: 38.040833,
    lng: 138.257778,
    inscribedYear: 2024,
    criteria: ['iv'],
    components: toComponents([
      ['西三川砂金山', 'Nishimikawa Placer Gold Mine', '西三川砂金山'],
      [
        '相川鶴子金銀山－相川金銀山',
        'Aikawa-Tsurushi Gold and Silver Mine: Aikawa',
        '相川鶴子金銀山－相川金銀山',
      ],
      [
        '相川鶴子金銀山－鶴子銀山',
        'Aikawa-Tsurushi Gold and Silver Mine: Tsurushi',
        '相川鶴子金銀山－鶴子銀山',
      ],
    ]),
    images: [],
    unescoUrl: 'https://whc.unesco.org/en/list/1698',
  },
]
