import { useState, useCallback } from "react";

const STAGES = [
  { label: "誕生", s: 0, e: 0, c: "#e76f51", i: "👶" },
  { label: "幼少期", s: 1, e: 5, c: "#f4a261", i: "🏠" },
  { label: "小学生", s: 6, e: 11, c: "#e9c46a", i: "🎒" },
  { label: "中学生", s: 12, e: 14, c: "#2a9d8f", i: "📖" },
  { label: "高校生", s: 15, e: 17, c: "#264653", i: "🏫" },
  { label: "大学/専門", s: 18, e: 21, c: "#6a4c93", i: "🎓" },
  { label: "新社会人", s: 22, e: 24, c: "#1d3557", i: "👔" },
  { label: "20代後半", s: 25, e: 29, c: "#457b9d", i: "💼" },
  { label: "30代", s: 30, e: 39, c: "#bc6c25", i: "🔥" },
  { label: "40代", s: 40, e: 49, c: "#606c38", i: "⚡" },
  { label: "50代", s: 50, e: 59, c: "#283618", i: "🌿" },
  { label: "60代〜", s: 60, e: 99, c: "#4a4e69", i: "🌅" },
];

// ===== 個人タブデータ =====
const PD = {
1950:{jp:"朝鮮戦争特需",world:"朝鮮戦争勃発"},
1953:{jp:"テレビ放送開始",world:"朝鮮戦争休戦",boy:"メンコ・ベーゴマ",girl:"お手玉・おはじき"},
1954:{jp:"自衛隊発足",world:"ビキニ水爆実験",manga:"ゴジラ公開"},
1955:{jp:"高度成長始まる",boy:"野球盤",girl:"着せ替え人形"},
1958:{jp:"東京タワー完成",boy:"フラフープ",girl:"フラフープ"},
1959:{jp:"皇太子ご成婚",world:"キューバ革命",manga:"少年サンデー・マガジン創刊"},
1960:{jp:"安保闘争・所得倍増計画",world:"ケネディ当選",boy:"ダッコちゃん"},
1963:{music:"こんにちは赤ちゃん",manga:"鉄腕アトムTVアニメ開始",world:"ケネディ暗殺"},
1964:{jp:"東京五輪・新幹線開業",world:"トンキン湾事件"},
1965:{jp:"いざなぎ景気",manga:"オバケのQ太郎",world:"ベトナム戦争本格化"},
1966:{jp:"ビートルズ来日",manga:"おそ松くん・魔法使いサリー",world:"文化大革命",girl:"ミニスカートブーム"},
1967:{music:"ブルー・シャトウ",manga:"巨人の星連載・リボンの騎士TV"},
1968:{jp:"三億円事件",manga:"ジャンプ創刊・あしたのジョー・ゲゲゲの鬼太郎",world:"キング牧師暗殺"},
1969:{music:"ブルー・ライト・ヨコハマ",manga:"サザエさんTV・ドラえもん連載開始",world:"アポロ月面着陸"},
1970:{jp:"大阪万博",manga:"あしたのジョーTV",world:"ビートルズ解散",boy:"スーパーカー消しゴム"},
1971:{jp:"マクドナルド1号店",manga:"ルパン三世TV・仮面ライダー開始",world:"ニクソンショック",boy:"仮面ライダーカード"},
1972:{jp:"あさま山荘・沖縄返還",music:"瀬戸の花嫁",manga:"マジンガーZ・ベルばら連載",world:"ミュンヘン五輪テロ",girl:"ベルばらごっこ"},
1973:{jp:"オイルショック",manga:"ドラえもんTV・エースをねらえ!",world:"第四次中東戦争",boy:"超合金マジンガーZ"},
1974:{jp:"長嶋引退",music:"およげ!たいやきくん",manga:"宇宙戦艦ヤマトTV"},
1975:{manga:"スーパー戦隊開始・フランダースの犬",world:"サイゴン陥落",boy:"スーパーカーブーム",girl:"キャンディ♡キャンディグッズ"},
1976:{jp:"ロッキード事件",music:"春一番(キャンディーズ)",girl:"ピンクレディーごっこ"},
1977:{manga:"ヤッターマン・ラスカル",world:"Apple II発売",boy:"スーパーカー消しゴム全盛"},
1978:{jp:"成田空港開港",music:"UFO(ピンク・レディー)",manga:"銀河鉄道999TV",boy:"インベーダーゲーム"},
1979:{manga:"ガンダム放送開始・ドラえもんTV(テレ朝)",world:"イラン革命",boy:"ウォークマン",girl:"竹の子族"},
1980:{music:"ダンシング・オールナイト",manga:"Dr.スランプ連載開始",world:"レノン死去",boy:"ゲームウォッチ・チョロQ・ルービックキューブ",girl:"サンリオ(ゴロピカドン)"},
1981:{music:"ルビーの指環",manga:"うる星やつらTV・アラレちゃんTV",boy:"ガンプラブーム爆発",girl:"なめ猫グッズ"},
1982:{music:"待つわ(あみん)",manga:"超時空要塞マクロス",boy:"チョロQ全盛・ゾイド",girl:"DCブランド"},
1983:{jp:"TDL開業",manga:"キン肉マンTV・キャプテン翼TV",boy:"ファミコン発売!・キン消し",girl:"シルバニアファミリー発売"},
1984:{manga:"ナウシカ・北斗の拳TV・DB連載開始",boy:"キン消し交換・ビックリマン前夜",girl:"チェッカーズ下敷き"},
1985:{jp:"日航機墜落・プラザ合意",manga:"スーパーマリオ・タッチTV",boy:"ビックリマンシール交換!",girl:"おニャン子クラブ"},
1986:{jp:"バブル景気始まる",manga:"ドラクエ発売・ラピュタ・聖闘士星矢",boy:"ミニ四駆第1次・ドラクエ行列",girl:"写ルンです・ファンシーグッズ"},
1987:{jp:"JR発足",manga:"FF発売・ジョジョ連載開始",boy:"ミニ四駆全盛・FF",girl:"渋カジ・光GENJIグッズ"},
1988:{music:"パラダイス銀河(光GENJI)",manga:"トトロ・DBZ・AKIRA",world:"ソウル五輪",boy:"ファミコンソフト交換",girl:"光GENJI下敷き・ローラースケート"},
1989:{jp:"平成改元・消費税導入",music:"Diamonds(プリプリ)",manga:"ゲームボーイ・魔女の宅急便",world:"天安門・ベルリンの壁崩壊",boy:"ゲームボーイ!",girl:"りぼん/なかよし全盛"},
1990:{jp:"バブル崩壊始まる",music:"おどるポンポコリン",manga:"スーファミ・ちびまる子TV",boy:"スーファミ争奪戦・カードダス",girl:"ちびまる子グッズ"},
1991:{music:"SAY YES",manga:"スラムダンク連載開始・クレしん連載",world:"湾岸戦争・ソ連崩壊",boy:"ストII",girl:"トロール人形"},
1992:{music:"君がいるだけで",manga:"幽白TV・セーラームーンTV",boy:"ストII・ミニ四駆第2次",girl:"セーラームーンごっこ・変身コンパクト"},
1993:{jp:"Jリーグ開幕",music:"YAH YAH YAH",manga:"スラムダンクTV",boy:"Jリーグチップス",girl:"ポケベル(ベル友)"},
1994:{music:"innocent world(ミスチル)",manga:"PS発売・セーラームーンS",boy:"PS発売!・格ゲー全盛",girl:"ルーズソックス・コギャル"},
1995:{jp:"阪神大震災・サリン事件",music:"LOVE LOVE LOVE",manga:"エヴァ放送開始・るろ剣TV",boy:"Win95・エヴァ",girl:"アムラー・厚底ブーツ"},
1996:{manga:"たまごっち・ポケモン発売・コナンTV",boy:"ポケモン赤緑!・ミニ四駆全盛",girl:"たまごっち!・プリクラブーム爆発"},
1997:{jp:"山一破綻・消費税5%",music:"CAN YOU CELEBRATE?",manga:"もののけ姫・FF7・ワンピース連載",world:"アジア通貨危機",boy:"FF7!・ハイパーヨーヨー",girl:"ルーズソックス全盛"},
1998:{jp:"長野五輪・W杯初出場",music:"夜空ノムコウ(SMAP)",manga:"CCさくら・ビバップ",boy:"遊戯王・ハイパーヨーヨー全盛",girl:"CCさくら・裏原系・ガングロ"},
1999:{music:"だんご3兄弟",manga:"NARUTO連載・iモード・2ch",boy:"遊戯王全盛・iモード・2ch黎明期",girl:"iモードメール・紺ハイソへ"},
2000:{music:"TSUNAMI(サザン)",manga:"PS2・犬夜叉TV・ハンタTV",boy:"PS2!・2chキター(ﾟ∀ﾟ)!!",girl:"浜崎あゆみファッション・ガラケーデコ"},
2001:{jp:"小泉内閣・USJ/TDS",music:"Dearest(浜崎)",manga:"千と千尋・ヒカルの碁TV",world:"9.11",boy:"GBA!・Flash動画(ゴノレゴ)",girl:"モー娘。・プリクラ帳交換"},
2002:{jp:"拉致問題",manga:"NARUTO TV・攻殻SAC",world:"日韓W杯",boy:"ベイブレード・2chAA(モナー)",girl:"ミニモニ。・ハム太郎"},
2003:{music:"世界に一つだけの花",manga:"ハガレンTV",world:"イラク戦争",boy:"カードゲーム全盛(デュエマ・遊戯王)",girl:"ラブandベリー"},
2004:{manga:"DS発売・ブリーチTV",boy:"DS!・ムシキング・電車男(2ch発)",girl:"ラブベリ全盛・冬ソナブーム"},
2005:{music:"青春アミーゴ",world:"YouTube誕生",boy:"ムシキング・VIPPERブーム(ブーン)",girl:"エンジェルブルー全盛"},
2006:{music:"Real Face(KAT-TUN)",manga:"Wii/PS3・コードギアス・デスノTV・ハルヒ",boy:"Wii!・ハルヒダンス(ネット)",girl:"ギャル系(CECIL McBEE)・前略プロフ"},
2007:{music:"千の風になって",manga:"グレンラガン・初音ミク・ニコ動",world:"iPhone発売",boy:"ニコ動・組曲ニコ動・陰陽師・モンハン",girl:"デコメ・プロフ帳・ニコ動歌ってみた"},
2008:{music:"truth(嵐)",manga:"マクロスF",world:"リーマンショック・北京五輪",boy:"モンハン2ndG・ニコ動MAD全盛",girl:"嵐グッズ・森ガール"},
2009:{music:"Believe(嵐)",manga:"ハガレンFA・化物語",world:"マイケル死去",boy:"ドラクエ9すれ違い通信",girl:"嵐全盛期"},
2010:{music:"Beginner(AKB)",manga:"iPad・けいおん!・ワンピ頂上",boy:"iPad・モンハン3rd・なんJ黎明期",girl:"AKB推し活・パワーストーン"},
2011:{jp:"東日本大震災",music:"フライングゲット",manga:"まどマギ・Fate/Zero",boy:"LINE・3DS・なんJ「ンゴwww」定着",girl:"LINE!・AKB総選挙"},
2012:{jp:"スカイツリー",manga:"SAO・黒バスTV",boy:"パズドラ大流行!",girl:"きゃりー・原宿系・Twitterオタ垢"},
2013:{jp:"東京五輪決定",music:"恋チュン(AKB)",manga:"進撃の巨人TV・PS4",boy:"進撃・モンスト・なんJ猛虎弁",girl:"半沢直樹・Vine6秒動画"},
2014:{manga:"妖怪ウォッチ・アナ雪",boy:"妖怪メダル集め!",girl:"アナ雪ごっこ・自撮り・Vineダンス"},
2015:{manga:"おそ松さん・ワンパンマン",boy:"スプラトゥーン!",girl:"おそ松さんグッズ・Snow加工"},
2016:{manga:"ポケモンGO・君の名は。・鬼滅連載開始",world:"トランプ当選",boy:"ポケモンGO!・PPAP",girl:"ポケモンGO・TWICE・PPAP"},
2017:{manga:"けもフレ・NieR",world:"トランプ就任",boy:"Switch!・ゼルダBotW・けもフレ「すごーい!」",girl:"インスタ映え・TWICEダンス・韓国コスメ"},
2018:{music:"Lemon(米津)",manga:"Switch大ヒット",world:"平昌五輪",boy:"フォートナイト・スマブラSP・eスポーツ",girl:"TikTok!・韓国メイク・タピオカ前夜"},
2019:{jp:"令和改元",music:"Pretender(髭男)",manga:"鬼滅TV・約ネバTV",boy:"鬼滅!・ラグビーW杯",girl:"タピオカ!・鬼滅・TikTokダンス"},
2020:{jp:"コロナ",music:"夜に駆ける/炎",manga:"鬼滅無限列車・あつ森・呪術TV",world:"パンデミック",boy:"あつ森・Apex・100ワニ・密ですコラ",girl:"あつ森!・NiziU・マスクメイク"},
2021:{music:"ドライフラワー(優里)",manga:"呪術全盛・ウマ娘・東リベTV",boy:"ウマ娘・Apex全盛・ゆっくり実況",girl:"推し活定着・東リベ・呪術女子"},
2022:{music:"残響散歌(Aimer)",manga:"SPY×FAMILY・チェンソーマンTV・スラダン映画",world:"ウクライナ侵攻",boy:"スプラ3・ポケモンSV・切り抜き動画",girl:"ちいかわ・平成レトロ・きつねダンス"},
2023:{music:"アイドル(YOASOBI)",manga:"推しの子TV・ゼルダTotK",world:"生成AI元年",boy:"ゼルダTotK・ChatGPT・AI論争",girl:"推しの子・蛙化現象・猫ミーム・Y2K"},
2024:{music:"ライラック(Mrs.GREEN APPLE)",manga:"ダンダダンTV・フリーレンTV",world:"トランプ再選",boy:"パルワールド・学マス・AI論争",girl:"ちいかわ全盛・猫ミーム・BeReal"},
2025:{jp:"大阪万博・AI普及",world:"AI雇用構造変化",boy:"AIエージェント",girl:"AIファッション"},
};

// ===== 経済・労働タブデータ =====
// nikkei: 日経平均 kyujin: 大卒求人倍率 company: 話題の企業 biz: ビジネス潮流・技術
const BD = {
1955:{biz:"高度経済成長始まる・三種の神器(TV/洗濯機/冷蔵庫)"},
1960:{nikkei:"1,356",biz:"所得倍増計画・池田内閣",company:"松下電器・東芝(家電黄金期)"},
1964:{nikkei:"1,216",biz:"東京五輪景気→証券不況・新幹線開業",company:"国鉄(新幹線開業)"},
1965:{nikkei:"1,417",biz:"いざなぎ景気(〜70年)・3C時代(カー/クーラー/カラーTV)",company:"トヨタ(カローラ発売1966)"},
1968:{nikkei:"1,714",company:"小松製作所NY上場(日本企業初)"},
1970:{nikkei:"1,987",biz:"大阪万博・高度成長の終焉",company:"万博パビリオン企業群"},
1971:{nikkei:"2,741",biz:"ニクソンショック(1$=308円→)",company:"マクドナルド日本1号店(銀座)"},
1973:{nikkei:"5,359/3,355",biz:"オイルショック・狂乱物価・トイレットペーパー騒動"},
1975:{nikkei:"4,579",biz:"安定成長期へ移行"},
1978:{nikkei:"6,001",biz:"第二次オイルショック"},
1979:{nikkei:"6,590",biz:"ジャパン・アズ・ナンバーワン",company:"ソニー(ウォークマン発売)"},
1980:{nikkei:"7,188/6,475",biz:"自動車生産台数世界一",company:"トヨタ・日産(世界席巻)"},
1981:{nikkei:"8,019",biz:"行政改革・第二臨調"},
1982:{nikkei:"8,016",company:"テレホンカード登場(NTT)"},
1983:{nikkei:"9,893",biz:"TDL開業",company:"任天堂(ファミコン発売)"},
1984:{nikkei:"11,577",biz:"グリコ森永事件",company:"グリコ(脅迫事件で社会問題)"},
1985:{nikkei:"13,113",biz:"プラザ合意→急激な円高・男女雇用機会均等法",company:"電電公社→NTT民営化"},
1986:{nikkei:"18,936",biz:"円高不況→金融緩和→バブルへ",company:"前川レポート(内需拡大)"},
1987:{nikkei:"26,646/21,564",kyujin:"2.34",biz:"ブラックマンデー・リゾート法",company:"NTT上場フィーバー(初値160万→318万)"},
1988:{nikkei:"30,159",kyujin:"2.48",biz:"バブル絶頂・地価高騰・24時間戦えますか",company:"リクルート(リクルート事件)"},
1989:{nikkei:"38,957/30,678",kyujin:"2.68",biz:"日経最高値38,957円(12/29)・消費税3%導入",company:"三菱地所(ロックフェラーセンター買収)"},
1990:{nikkei:"38,713/20,222",kyujin:"2.77",biz:"バブル崩壊開始・大蔵省総量規制",company:"証券各社(損失補填問題)"},
1991:{nikkei:"27,146/21,457",kyujin:"2.86★最高",biz:"バブル完全崩壊・地価下落開始",company:"イトマン事件(住友銀行)"},
1992:{nikkei:"23,801/14,309",kyujin:"1.94",biz:"金融不安拡大・住専問題浮上"},
1993:{nikkei:"21,148/16,078",kyujin:"1.91",biz:"就職氷河期始まる・Jリーグ開幕",company:"就活人気:JTB/ANA/資生堂"},
1994:{nikkei:"21,552/17,370",kyujin:"1.55",biz:"ベアゼロ回答続出・規制緩和議論"},
1995:{nikkei:"19,868/14,295",kyujin:"1.20",biz:"超円高79円・Win95発売",company:"マイクロソフト(Win95社会現象)"},
1996:{nikkei:"22,666/19,161",kyujin:"1.08",biz:"金融ビッグバン・ネット黎明期",company:"Yahoo! JAPAN上場"},
1997:{nikkei:"20,681/14,775",kyujin:"1.45",biz:"消費税5%・アジア通貨危機",company:"山一證券・拓殖銀行破綻(号泣会見)"},
1998:{nikkei:"17,264/12,879",kyujin:"1.68",biz:"長銀・日債銀国有化",company:"Google設立(米)・長銀国有化"},
1999:{nikkei:"18,934/13,232",kyujin:"1.25",biz:"ゼロ金利・iモード開始・ITバブル",company:"楽天・サイバーエージェント上場(IT起業ブーム)"},
2000:{nikkei:"20,833/13,423",kyujin:"0.99★最低",biz:"ITバブル崩壊",company:"光通信ストップ安(ITバブル崩壊象徴)"},
2001:{nikkei:"14,529/9,504",kyujin:"1.09",biz:"9.11→世界不況・小泉構造改革",company:"USJ/TDS開業・エンロン破綻(米)"},
2002:{nikkei:"11,979/8,304",kyujin:"1.33",biz:"デフレ深刻化・不良債権処理",company:"日本経済新聞「デフレ」一色"},
2003:{nikkei:"11,161/7,603",kyujin:"1.30",biz:"日経バブル後最安値圏",company:"りそなHD実質国有化・GREE設立"},
2004:{nikkei:"12,163/10,365",kyujin:"1.35",biz:"景気回復・BRICs注目",company:"ライブドア急成長(堀江貴文)"},
2005:{nikkei:"16,344/10,825",kyujin:"1.60",biz:"郵政選挙・2007年問題(団塊退職)",company:"YouTube設立(米)・村上ファンド"},
2006:{nikkei:"17,563/14,218",kyujin:"1.89",biz:"格差社会論争・新会社法",company:"ライブドア事件(堀江逮捕)・mixi上場"},
2007:{nikkei:"18,262/14,837",kyujin:"2.14",biz:"サブプライム問題・リーマン前夜",company:"Apple(iPhone発売)"},
2008:{nikkei:"14,691/6,995",kyujin:"2.14",biz:"日経6,995円!派遣切り・年越し派遣村",company:"リーマン・ブラザーズ破綻"},
2009:{nikkei:"10,639/7,054",kyujin:"1.62",biz:"政権交代(民主党)・GM破産",company:"GM破産・JAL経営危機"},
2010:{nikkei:"11,339/8,824",kyujin:"1.28",biz:"円高地獄80円・製造業海外流出",company:"JAL破綻→再建(稲盛和夫)・就活人気:JTB/ANA"},
2011:{nikkei:"10,857/8,160",kyujin:"1.23",biz:"震災・超円高75円・電力危機",company:"東京電力(原発事故)・オリンパス(粉飾)"},
2012:{nikkei:"10,395/8,295",kyujin:"1.27",biz:"アベノミクス始動(12月)・金融緩和",company:"LINE(サービス開始→急成長)・メルカリ設立"},
2013:{nikkei:"16,291/10,398",kyujin:"1.28",biz:"日経56%上昇・東京五輪招致成功",company:"東京五輪招致→ゼネコン特需"},
2014:{nikkei:"17,935/13,910",kyujin:"1.61",biz:"消費税8%・GPIF改革・インバウンド急増"},
2015:{nikkei:"20,868/16,795",kyujin:"1.73",biz:"日経2万円台(15年ぶり)・爆買い",company:"東芝(不正会計発覚)"},
2016:{nikkei:"19,494/14,952",kyujin:"1.74",biz:"Brexit・マイナス金利・働き方改革・AI元年",company:"LINE上場(日米同時)・電通(過労死事件)"},
2017:{nikkei:"22,939/18,335",kyujin:"1.78",biz:"仮想通貨バブル・AI人材争奪・人手不足深刻化",company:"コインチェック前夜・就活人気:ANA/伊藤忠"},
2018:{nikkei:"24,270/18,948",kyujin:"1.88",biz:"米中貿易戦争・働き方改革法・副業解禁元年",company:"メルカリ上場・コインチェック流出事件"},
2019:{nikkei:"24,091/19,561",kyujin:"1.83",biz:"消費税10%・QR決済普及",company:"トヨタ社長「終身雇用限界」発言・PayPay"},
2020:{nikkei:"27,568/16,358",kyujin:"1.53",biz:"コロナ3月暴落→年末高値更新・テレワーク・DX元年",company:"Zoom(時価総額急騰)・ソフトバンクG(巨額損失→復活)"},
2021:{nikkei:"30,795/27,013",kyujin:"1.50",biz:"日経3万円台(31年ぶり)・半導体不足・FIRE流行",company:"TSMC熊本工場決定・就活人気:伊藤忠/ソニー"},
2022:{nikkei:"29,388/24,717",kyujin:"1.58",biz:"円安150円・リスキリング・初任給引上げ競争",company:"ユニクロ初任給30万円・人的資本経営ブーム"},
2023:{nikkei:"33,753/25,662",kyujin:"1.71",biz:"日経33年ぶり高値・生成AI企業導入元年",company:"OpenAI/ChatGPT旋風・NVIDIA急騰"},
2024:{nikkei:"42,427/31,458",kyujin:"1.75",biz:"日経34年ぶり最高値!新NISA・初任給30万円時代",company:"NVIDIA時価総額世界一・就活人気:伊藤忠/ソニー/NTTデータ"},
2025:{nikkei:"52,000〜",kyujin:"1.66",biz:"日経5万円突破・AI本格普及・AI雇用構造変化",company:"AI企業(人材争奪戦)"},
};

const CC = {jp:"#e76f51",music:"#e9c46a",manga:"#f472b6",world:"#64748b",boy:"#60a5fa",girl:"#f9a8d4",nikkei:"#22c55e",kyujin:"#f59e0b",popular:"#a78bfa",ipo:"#06b6d4",biz:"#94a3b8"};

function lifeEv(by){
  const e=[];
  const a=(age,t,em)=>e.push({yr:by+age,age,t,em:!!em});
  a(0,"誕生",1);a(3,"幼稚園");a(6,"小学校入学",1);a(10,"小4 思春期入口");
  a(12,"中学入学",1);a(13,"中2 多感期");a(15,"高校入学",1);a(17,"高3 受験/進路");
  a(18,"大学・専門 or 就職",1);a(20,"成人式",1);a(22,"大卒入社",1);a(25,"社会人3年目");
  a(27,"結婚適齢期");a(30,"30歳 分岐点",1);a(35,"35歳 転職の壁",1);
  a(40,"40歳 不惑",1);a(45,"45歳");a(50,"50歳 知命",1);
  a(55,"55歳 役職定年");a(60,"60歳 還暦",1);a(65,"65歳 年金受給");
  return e.filter(x=>x.yr<=2026);
}
function stg(age){return STAGES.find(s=>age>=s.s&&age<=s.e)||STAGES[STAGES.length-1]}
function gen(by){
  if(by<=1946)return"戦中世代";if(by<=1949)return"団塊の世代";if(by<=1959)return"しらけ世代";
  if(by<=1964)return"新人類";if(by<=1970)return"バブル世代";if(by<=1975)return"団塊Jr/氷河期前期";
  if(by<=1982)return"就職氷河期世代";if(by<=1987)return"プレッシャー世代";
  if(by<=1995)return"ゆとり世代";if(by<=2004)return"Z世代";return"α世代";
}

export default function App(){
  const [year,setYear]=useState("");
  const [gender,setGender]=useState("both");
  const [tab,setTab]=useState("personal"); // personal, economy
  const [result,setResult]=useState(null);
  const [err,setErr]=useState("");

  const calc=(y,t)=>{
    const le=lifeEv(y);
    const data = t==="personal"?PD:BD;
    const rows=[];
    for(let yr=y;yr<=Math.min(2026,y+70);yr++){
      const age=yr-y;const s=stg(age);const d=data[yr]||{};const life=le.find(e=>e.yr===yr);
      if(Object.keys(d).length>0||life) rows.push({yr,age,s,d,life});
    }
    return {by:y,age:2026-y,rows};
  };

  const go=useCallback(()=>{
    const y=parseInt(year);
    if(!y||y<1940||y>2010){setErr("1940〜2010");setResult(null);return}
    setErr("");
    setResult(calc(y,tab));
  },[year,tab]);

  const switchTab=(v)=>{
    setTab(v);
    const y=parseInt(year);
    if(y&&y>=1940&&y<=2010){setResult(calc(y,v))}
  };

  const showBoy=gender==="both"||gender==="boy";
  const showGirl=gender==="both"||gender==="girl";

  const th={padding:"6px 4px",fontSize:"8.5px",fontWeight:700,position:"sticky",top:0,background:"#08080e",zIndex:20,borderBottom:"2px solid #1a1a2a",textAlign:"left",verticalAlign:"bottom"};
  const td={padding:"4px 5px",fontSize:"9.5px",lineHeight:"1.4",borderBottom:"1px solid #0e0e18",verticalAlign:"top"};
  const stickyCol0={position:"sticky",left:0,zIndex:10,background:"#08080e",minWidth:"50px",maxWidth:"50px"};
  const stickyCol1={position:"sticky",left:"50px",zIndex:10,background:"#08080e",minWidth:"80px",maxWidth:"110px",borderRight:"1px solid #1a1a2a"};

  const tabBtn=(v,label,icon)=>(
    <button key={v} onClick={()=>switchTab(v)} style={{
      flex:1,padding:"8px 4px",fontSize:"11px",fontWeight:tab===v?700:400,
      background:tab===v?"#151520":"transparent",
      color:tab===v?"#f0f0f0":"#555",
      border:`1px solid ${tab===v?"#2a2a3a":"#151520"}`,
      borderBottom:tab===v?"2px solid #e9c46a":"2px solid transparent",
      borderRadius:"6px 6px 0 0",cursor:"pointer",
    }}>{icon} {label}</button>
  );
  const gBtn=(v,label,color)=>(
    <button key={v} onClick={()=>setGender(v)} style={{
      padding:"5px 10px",fontSize:"10px",fontWeight:gender===v?700:400,
      background:gender===v?`${color}18`:"transparent",color:gender===v?color:"#555",
      border:`1px solid ${gender===v?color+"44":"#222"}`,borderRadius:"5px",cursor:"pointer",
    }}>{label}</button>
  );

  const renderRows=(groups)=>{
    if(tab==="personal"){
      const cols=5+(showBoy?1:0)+(showGirl?1:0);
      return(
        <table style={{width:"100%",borderCollapse:"collapse",tableLayout:"fixed",minWidth:showBoy&&showGirl?"880px":"700px"}}>
          <colgroup>
            <col style={{width:"50px"}}/>
            <col style={{width:"13%"}}/>
            <col style={{width:"14%"}}/>
            <col style={{width:"12%"}}/>
            <col style={{width:"11%"}}/>
            <col style={{width:"16%"}}/>
            {showBoy&&<col style={{width:"16%"}}/>}
            {showGirl&&<col style={{width:"16%"}}/>}
          </colgroup>
          <thead><tr>
            <th style={{...th,...stickyCol0,zIndex:30,color:"#555"}}>年/齢</th>
            <th style={{...th,...stickyCol1,zIndex:30,color:"#f0f0f0"}}>👤 人生</th>
            <th style={{...th,color:CC.jp}}>🇯🇵 日本</th>
            <th style={{...th,color:CC.world}}>🌍 世界</th>
            <th style={{...th,color:CC.music}}>🎵 音楽</th>
            <th style={{...th,color:CC.manga}}>📺 漫画アニメゲーム</th>
            {showBoy&&<th style={{...th,color:CC.boy}}>♂ 男子の流行</th>}
            {showGirl&&<th style={{...th,color:CC.girl}}>♀ 女子の流行</th>}
          </tr></thead>
          <tbody>{groups.map((g,gi)=>(<>
            <tr key={`h${gi}`}><td colSpan={cols} style={{padding:"5px 8px",background:`${g.s.c}10`,borderLeft:`3px solid ${g.s.c}`,borderBottom:"1px solid #111118",fontSize:"11px",fontWeight:700,color:g.s.c,position:"sticky",left:0}}>{g.s.i} {g.s.label}<span style={{fontSize:"9px",color:"#555",marginLeft:"6px",fontWeight:400}}>{g.rows[0].age}〜{g.rows[g.rows.length-1].age}歳</span></td></tr>
            {g.rows.map((r,ri)=>{const c=r.yr===2026;const bg=c?"#0d0d14":"#08080e";return(
              <tr key={`r${gi}${ri}`} style={{background:c?"rgba(233,196,106,0.04)":"transparent"}}>
                <td style={{...td,...stickyCol0,background:bg,borderLeft:`3px solid ${g.s.c}22`}}><div style={{fontWeight:700,fontSize:"11px",color:c?"#e9c46a":"#666"}}>{r.yr}</div><div style={{fontSize:"9px",color:"#444"}}>{r.age}歳</div></td>
                <td style={{...td,...stickyCol1,background:bg}}>{r.life?<span style={{color:r.life.em?"#f0f0f0":"#888",fontWeight:r.life.em?700:400,fontSize:"9.5px"}}>{r.life.em&&<span style={{display:"inline-block",width:"4px",height:"4px",borderRadius:"50%",background:g.s.c,marginRight:"3px",verticalAlign:"middle"}}/>}{r.life.t}</span>:null}</td>
                <td style={{...td,color:CC.jp}}>{r.d.jp||""}</td>
                <td style={{...td,color:CC.world}}>{r.d.world||""}</td>
                <td style={{...td,color:CC.music}}>{r.d.music||""}</td>
                <td style={{...td,color:CC.manga}}>{r.d.manga||""}</td>
                {showBoy&&<td style={{...td,color:CC.boy}}>{r.d.boy||""}</td>}
                {showGirl&&<td style={{...td,color:CC.girl}}>{r.d.girl||""}</td>}
              </tr>
            )})}
          </>))}</tbody>
        </table>
      );
    } else {
      return(
        <table style={{width:"100%",borderCollapse:"collapse",tableLayout:"fixed",minWidth:"800px"}}>
          <colgroup>
            <col style={{width:"50px"}}/>
            <col style={{width:"12%"}}/>
            <col style={{width:"10%"}}/>
            <col style={{width:"7%"}}/>
            <col style={{width:"20%"}}/>
            <col style={{width:"28%"}}/>
          </colgroup>
          <thead><tr>
            <th style={{...th,...stickyCol0,zIndex:30,color:"#555"}}>年/齢</th>
            <th style={{...th,...stickyCol1,zIndex:30,color:"#f0f0f0"}}>👤 人生</th>
            <th style={{...th,color:CC.nikkei}}>📈 日経平均</th>
            <th style={{...th,color:CC.kyujin}}>👔 新卒求人倍率</th>
            <th style={{...th,color:CC.ipo}}>🏢 話題の企業</th>
            <th style={{...th,color:CC.biz}}>💡 ビジネス潮流・技術</th>
          </tr></thead>
          <tbody>{groups.map((g,gi)=>(<>
            <tr key={`h${gi}`}><td colSpan={6} style={{padding:"5px 8px",background:`${g.s.c}10`,borderLeft:`3px solid ${g.s.c}`,borderBottom:"1px solid #111118",fontSize:"11px",fontWeight:700,color:g.s.c,position:"sticky",left:0}}>{g.s.i} {g.s.label}<span style={{fontSize:"9px",color:"#555",marginLeft:"6px",fontWeight:400}}>{g.rows[0].age}〜{g.rows[g.rows.length-1].age}歳</span></td></tr>
            {g.rows.map((r,ri)=>{const c=r.yr===2026;const bg=c?"#0d0d14":"#08080e";return(
              <tr key={`r${gi}${ri}`} style={{background:c?"rgba(233,196,106,0.04)":"transparent"}}>
                <td style={{...td,...stickyCol0,background:bg,borderLeft:`3px solid ${g.s.c}22`}}><div style={{fontWeight:700,fontSize:"11px",color:c?"#e9c46a":"#666"}}>{r.yr}</div><div style={{fontSize:"9px",color:"#444"}}>{r.age}歳</div></td>
                <td style={{...td,...stickyCol1,background:bg}}>{r.life?<span style={{color:r.life.em?"#f0f0f0":"#888",fontWeight:r.life.em?700:400,fontSize:"9.5px"}}>{r.life.em&&<span style={{display:"inline-block",width:"4px",height:"4px",borderRadius:"50%",background:g.s.c,marginRight:"3px",verticalAlign:"middle"}}/>}{r.life.t}</span>:null}</td>
                <td style={{...td,color:CC.nikkei,fontVariantNumeric:"tabular-nums",fontWeight:600,fontSize:"9px"}}>{r.d.nikkei||""}</td>
                <td style={{...td,color:CC.kyujin,fontWeight:r.d.kyujin&&(r.d.kyujin.includes("★"))?800:600,fontSize:"9px"}}>{r.d.kyujin?`${r.d.kyujin}倍`:""}</td>
                <td style={{...td,color:CC.ipo}}>{r.d.company||""}</td>
                <td style={{...td,color:CC.biz}}>{r.d.biz||""}</td>
              </tr>
            )})}
          </>))}</tbody>
        </table>
      );
    }
  };

  return(
    <div style={{minHeight:"100vh",background:"#08080e",color:"#bbb",fontFamily:"'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif"}}>
      <header style={{padding:"16px 16px 8px",textAlign:"center",borderBottom:"1px solid #151520"}}>
        <h1 style={{fontSize:"20px",fontWeight:800,margin:0,color:"#f0f0f0",letterSpacing:"0.1em"}}>世代体験マップ</h1>
      </header>

      <div style={{padding:"8px 16px 4px",maxWidth:"520px",margin:"0 auto"}}>
        <div style={{display:"flex",gap:"8px",marginBottom:"6px"}}>
          <input value={year} onChange={e=>setYear(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")go()}}
            placeholder="生まれた西暦を入れてください" type="number"
            style={{flex:1,padding:"10px",background:"#0e0e18",border:"1px solid #222233",borderRadius:"8px",color:"#fff",fontSize:"18px",fontWeight:700,textAlign:"center",outline:"none"}} />
          <button onClick={go} style={{padding:"10px 18px",background:"#f0f0f0",color:"#08080e",fontWeight:800,fontSize:"13px",border:"none",borderRadius:"8px",cursor:"pointer"}}>表示</button>
        </div>
        <div style={{display:"flex",gap:"4px",marginBottom:"6px"}}>
          {tabBtn("personal","個人","🎮")}
          {tabBtn("economy","経済・労働","📊")}
        </div>
        {tab==="personal"&&<div style={{display:"flex",gap:"5px",justifyContent:"center"}}>
          {gBtn("both","♂♀ 両方","#a78bfa")}
          {gBtn("boy","♂ 男性","#60a5fa")}
          {gBtn("girl","♀ 女性","#f9a8d4")}
        </div>}
      </div>
      {err&&<p style={{color:"#e76f51",fontSize:"11px",textAlign:"center"}}>{err}</p>}

      {result&&(()=>{
        const{by,age,rows}=result;
        let groups=[],cur=null;
        for(const r of rows){
          if(!cur||cur.s.label!==r.s.label){if(cur)groups.push(cur);cur={s:r.s,rows:[r]}}
          else cur.rows.push(r);
        }
        if(cur)groups.push(cur);
        return(
          <div style={{padding:"0 4px 50px",maxWidth:"1200px",margin:"0 auto"}}>
            <div style={{padding:"8px 12px",margin:"6px 0 8px",borderRadius:"8px",background:"#0c0c16",border:"1px solid #181828",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"6px"}}>
              <div>
                <span style={{color:"#666",fontSize:"11px"}}>{by}年生まれ</span>
                <span style={{color:"#fff",fontSize:"18px",fontWeight:800,marginLeft:"8px"}}>現在{age}歳</span>
              </div>
              <span style={{fontSize:"11px",fontWeight:700,color:"#e9c46a",padding:"3px 10px",background:"rgba(233,196,106,0.08)",borderRadius:"16px",border:"1px solid rgba(233,196,106,0.15)"}}>{gen(by)}</span>
            </div>
            <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
              {renderRows(groups)}
            </div>
            <div style={{marginTop:"12px",padding:"8px 12px",borderRadius:"8px",background:"#0c0c16",border:"1px solid #181828",fontSize:"10px",color:"#444",lineHeight:"1.7"}}>
              {tab==="personal"
                ?"面接で候補者の生年と性別を入れるだけで世代体験を一覧。「ビックリマン世代」「プリクラ世代」「鬼滅世代」が一目でわかる。"
                :"候補者の就活年の景気・求人倍率・人気企業がわかる。「入社した年の日経平均が7,000円台」なら氷河期の厳しさが数字で見える。"}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
