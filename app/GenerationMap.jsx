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

// jp, world, music, manga, boy, girl
const D = {
1950:{jp:"朝鮮戦争特需",world:"朝鮮戦争勃発"},
1953:{jp:"テレビ放送開始",world:"朝鮮戦争休戦",boy:"メンコ・ベーゴマ",girl:"お手玉・おはじき"},
1954:{jp:"自衛隊発足",world:"ビキニ水爆実験",manga:"ゴジラ公開"},
1955:{jp:"高度成長始まる",boy:"野球盤",girl:"着せ替え人形"},
1956:{jp:"「もはや戦後ではない」",world:"ハンガリー動乱"},
1958:{jp:"東京タワー完成",boy:"フラフープ",girl:"フラフープ"},
1959:{jp:"皇太子ご成婚",world:"キューバ革命",manga:"少年サンデー・マガジン創刊"},
1960:{jp:"安保闘争・所得倍増計画",world:"ケネディ当選",boy:"ダッコちゃん"},
1961:{world:"ベルリンの壁建設・ガガーリン宇宙へ"},
1963:{jp:"ケネディ暗殺TV中継",music:"こんにちは赤ちゃん",manga:"鉄腕アトムTVアニメ開始",world:"ケネディ暗殺"},
1964:{jp:"東京五輪・新幹線開業",world:"トンキン湾事件"},
1965:{jp:"いざなぎ景気",manga:"オバケのQ太郎ブーム",world:"ベトナム戦争本格化"},
1966:{jp:"ビートルズ来日",girl:"ミニスカートブーム",manga:"おそ松くん・魔法使いサリー",world:"文化大革命"},
1967:{music:"ブルー・シャトウ",manga:"巨人の星連載開始・リボンの騎士TV"},
1968:{jp:"三億円事件・大学紛争",manga:"少年ジャンプ創刊・あしたのジョー・ゲゲゲの鬼太郎",world:"プラハの春・キング牧師暗殺"},
1969:{music:"ブルー・ライト・ヨコハマ",manga:"サザエさんTV・ドラえもん連載開始",world:"アポロ月面着陸"},
1970:{jp:"大阪万博",manga:"あしたのジョーTV",world:"ビートルズ解散",boy:"スーパーカー消しゴム"},
1971:{jp:"マクドナルド1号店・カップヌードル",manga:"ルパン三世TV・仮面ライダー開始",world:"ニクソンショック",boy:"仮面ライダーカード・変身ベルト"},
1972:{jp:"あさま山荘・沖縄返還・パンダ来日",music:"瀬戸の花嫁",manga:"マジンガーZ・デビルマン・ベルばら連載",world:"ミュンヘン五輪テロ",girl:"ベルばらごっこ"},
1973:{jp:"オイルショック",music:"女のみち(宮史郎)",manga:"ドラえもんTV(日テレ)・エースをねらえ!",world:"第四次中東戦争",boy:"超合金マジンガーZ"},
1974:{jp:"セブンイレブン1号店・長嶋引退",music:"およげ!たいやきくん",manga:"宇宙戦艦ヤマトTV"},
1975:{manga:"スーパー戦隊開始・まんが日本昔ばなし・フランダースの犬",world:"サイゴン陥落",boy:"スーパーカーブーム",girl:"キャンディ♡キャンディグッズ"},
1976:{jp:"ロッキード事件",music:"春一番(キャンディーズ)",manga:"キャンディ♡キャンディ",girl:"ピンクレディーごっこ"},
1977:{manga:"ヤッターマン・あらいぐまラスカル",world:"Apple II発売",boy:"スーパーカー消しゴム全盛"},
1978:{jp:"成田空港開港",music:"UFO(ピンク・レディー)",manga:"銀河鉄道999TV・未来少年コナン",boy:"インベーダーゲーム"},
1979:{jp:"第二次石油危機",manga:"ガンダム放送開始・ドラえもんTV(テレ朝)",world:"イラン革命・ソ連アフガン侵攻",boy:"ガンプラ前夜・ウォークマン",girl:"竹の子族"},
1980:{music:"ダンシング・オールナイト",manga:"Dr.スランプ連載開始",world:"モスクワ五輪ボイコット・レノン死去",boy:"ゲームウォッチ・チョロQ・ルービックキューブ",girl:"サンリオブーム(ゴロピカドン)"},
1981:{music:"ルビーの指環(寺尾聰)",manga:"うる星やつらTV・Dr.スランプアラレちゃんTV",world:"スペースシャトル・IBM PC",boy:"ガンプラブーム爆発",girl:"なめ猫グッズ・ぶりっ子"},
1982:{music:"待つわ(あみん)",manga:"超時空要塞マクロス",world:"フォークランド紛争",boy:"チョロQ全盛・ゾイド",girl:"DCブランド・カラス族"},
1983:{jp:"東京ディズニーランド開業",music:"さざんかの宿",manga:"キン肉マンTV・キャプテン翼TV",world:"大韓航空機撃墜",boy:"ファミコン発売!・キン消し集め",girl:"シルバニアファミリー発売・おしんブーム"},
1984:{jp:"グリコ森永事件",manga:"ナウシカ(映画)・北斗の拳TV・ドラゴンボール連載開始",boy:"キン肉マン消しゴム交換・ビックリマン前夜",girl:"チェッカーズ下敷き・光GENJI前夜"},
1985:{jp:"日航機墜落・プラザ合意",manga:"スーパーマリオ発売・タッチTV",world:"ゴルバチョフ就任",boy:"ビックリマンシール交換!・ファミコンブーム全盛",girl:"おニャン子クラブ・セーラーズ"},
1986:{jp:"バブル景気始まる",manga:"ドラクエ発売・天空の城ラピュタ・聖闘士星矢TV",world:"チェルノブイリ事故",boy:"ミニ四駆ブーム第1次・ドラクエ行列",girl:"写ルンです・ファンシーグッズ"},
1987:{jp:"JR発足(国鉄民営化)",manga:"FF発売・シティーハンターTV・ジョジョ連載開始",world:"ブラックマンデー",boy:"ミニ四駆全盛・FF・メタルフィギュア",girl:"渋カジ・光GENJIグッズ"},
1988:{jp:"瀬戸大橋・青函トンネル開通",music:"パラダイス銀河(光GENJI)",manga:"トトロ・火垂るの墓・ドラゴンボールZ・AKIRA",world:"ソウル五輪",boy:"ファミコンソフト交換・ゲームボーイ前夜",girl:"光GENJI下敷き・ローラースケート"},
1989:{jp:"平成改元・消費税導入",music:"Diamonds(プリプリ)",manga:"ゲームボーイ発売・魔女の宅急便・らんま1/2",world:"天安門事件・ベルリンの壁崩壊",boy:"ゲームボーイ!・ミニ四駆",girl:"ワンレンボディコン・りぼん/なかよし全盛"},
1990:{jp:"バブル崩壊始まる",music:"おどるポンポコリン",manga:"スーファミ発売・ちびまる子ちゃんTV・ナディア",world:"東西ドイツ統一",boy:"スーファミ争奪戦・カードダス",girl:"ちびまる子ちゃんグッズ"},
1991:{music:"SAY YES(CHAGE&ASKA)",manga:"スラムダンク連載開始・クレしん連載開始",world:"湾岸戦争・ソ連崩壊",boy:"ストリートファイターIIブーム",girl:"トロール人形・ポケットベル前夜"},
1992:{music:"君がいるだけで(米米CLUB)",manga:"幽☆遊☆白書TV・セーラームーンTV・クレしんTV",world:"バルセロナ五輪",boy:"ストII・ミニ四駆第2次ブーム",girl:"セーラームーンごっこ・変身コンパクト"},
1993:{jp:"Jリーグ開幕・皇太子ご成婚",music:"YAH YAH YAH",manga:"スラムダンクTV・忍たま乱太郎",boy:"Jリーグチップス・サッカーブーム",girl:"ポケベル(ベル友)"},
1994:{jp:"松本サリン事件",music:"innocent world(ミスチル)",manga:"PS発売・セーラームーンS",boy:"PS発売!・格闘ゲーム全盛",girl:"ルーズソックス・コギャル文化・プリクラ前夜"},
1995:{jp:"阪神大震災・地下鉄サリン事件",music:"LOVE LOVE LOVE(ドリカム)",manga:"エヴァ放送開始・るろうに剣心TV",world:"WTO発足",boy:"Windows 95・PHS・エヴァ",girl:"アムラー・厚底ブーツ・PHS"},
1996:{music:"名もなき詩(ミスチル)",manga:"たまごっち発売・ポケモン発売・N64・コナンTV開始",boy:"ポケモン赤緑!・ミニ四駆第2次全盛",girl:"たまごっち!・プリクラブーム爆発"},
1997:{jp:"山一證券破綻・消費税5%",music:"CAN YOU CELEBRATE?(安室)",manga:"もののけ姫・FF7・ワンピース連載開始",world:"アジア通貨危機・香港返還",boy:"FF7!・ハイパーヨーヨー",girl:"ルーズソックス全盛・パラパラ前夜"},
1998:{jp:"長野五輪・W杯初出場",music:"夜空ノムコウ(SMAP)",manga:"カウボーイビバップ・CCさくら",world:"Google設立",boy:"遊戯王カード・ハイパーヨーヨー全盛",girl:"CCさくら・裏原系・ガングロ"},
1999:{music:"だんご3兄弟",manga:"NARUTO連載開始・iモード開始・2ちゃんねる",world:"ユーロ導入",boy:"遊戯王デュエル全盛・iモード",girl:"iモードメール・ルーズソックス→紺ハイソへ"},
2000:{music:"TSUNAMI(サザン)",manga:"PS2発売・犬夜叉TV・ハンターハンターTV",world:"シドニー五輪",boy:"PS2!・デジモン・遊戯王",girl:"浜崎あゆみファッション・ガラケーデコ"},
2001:{jp:"小泉内閣・USJ/TDS開業",music:"Dearest(浜崎あゆみ)",manga:"千と千尋・ヒカルの碁TV・GBA発売",world:"9.11同時多発テロ",boy:"GBA!・ベイブレード第1次ブーム",girl:"モー娘。グッズ・プリクラ帳交換"},
2002:{jp:"日朝首脳会談・拉致問題",manga:"NARUTO TV開始・攻殻SAC",world:"日韓W杯",boy:"ベイブレード全盛・サッカーブーム",girl:"ミニモニ。・ハム太郎"},
2003:{music:"世界に一つだけの花(SMAP)",manga:"鋼の錬金術師TV",world:"イラク戦争・SARS",boy:"カードゲーム全盛(デュエマ・遊戯王)",girl:"オシャレ魔女ラブandベリー"},
2004:{music:"瞳をとじて(平井堅)",manga:"DS発売・ブリーチTV",world:"スマトラ沖地震",boy:"DS!・ムシキング",girl:"ラブandベリー全盛・冬ソナブーム"},
2005:{music:"青春アミーゴ(修二と彰)",manga:"蟲師・のだめ",world:"YouTube誕生",boy:"ムシキング全盛・PSP",girl:"エンジェルブルー(ANGEL BLUE)全盛"},
2006:{music:"Real Face(KAT-TUN)",manga:"Wii/PS3発売・コードギアス・デスノートTV・涼宮ハルヒ",world:"北朝鮮核実験",boy:"Wii!・ポケモンDP",girl:"ギャル系全盛(CECIL McBEE)・前略プロフ"},
2007:{music:"千の風になって(秋川雅史)",manga:"グレンラガン・初音ミク・ニコ動全盛",world:"iPhone発売・サブプライム問題",boy:"ニコ動・ボカロ・モンハン",girl:"デコメ・プロフ帳交換・初音ミク"},
2008:{jp:"秋葉原事件",music:"truth(嵐)",manga:"マクロスF・とらドラ!",world:"リーマンショック・北京五輪",boy:"モンハン2ndG大流行",girl:"嵐グッズ・森ガール"},
2009:{jp:"政権交代(民主党)",music:"Believe(嵐)",manga:"鋼の錬金術師FA・化物語",world:"マイケル・ジャクソン死去",boy:"ドラクエ9すれ違い通信",girl:"嵐全盛期"},
2010:{music:"Beginner(AKB48)",manga:"iPad発売・けいおん!・ワンピース頂上",world:"チリ鉱山事故",boy:"iPad・モンハン3rd",girl:"AKB推し活・ミサンガ・パワーストーン"},
2011:{jp:"東日本大震災・福島原発事故",music:"フライングゲット(AKB48)",manga:"まどマギ・TIGER&BUNNY・Fate/Zero",world:"ビンラディン殺害",boy:"LINE・パズドラ前夜・3DS",girl:"LINE!・AKB総選挙"},
2012:{jp:"スカイツリー・アベノミクス始動",manga:"SAO・黒子のバスケTV",world:"ロンドン五輪",boy:"パズドラ大流行!",girl:"きゃりーぱみゅぱみゅ・原宿系"},
2013:{jp:"東京五輪開催決定",music:"恋するフォーチュンクッキー(AKB)",manga:"進撃の巨人TV・PS4発売",boy:"進撃の巨人・モンスト",girl:"半沢直樹・Vine・Snow前夜"},
2014:{manga:"妖怪ウォッチブーム・アナ雪",world:"クリミア併合",boy:"妖怪ウォッチメダル集め!・妖怪体操",girl:"アナ雪ごっこ・妖怪ウォッチ(男女共通)・自撮り"},
2015:{jp:"安保法制・北陸新幹線",manga:"おそ松さん・ワンパンマンTV",world:"パリ同時テロ",boy:"スプラトゥーン!・爆買い",girl:"おそ松さんグッズ・Snow加工"},
2016:{manga:"ポケモンGO・君の名は。・鬼滅の刃連載開始・リゼロ",world:"Brexit・トランプ当選",boy:"ポケモンGO!・Switch前夜",girl:"ポケモンGO(男女共通)・TWICE・TikTok前夜"},
2017:{manga:"けもフレ・宝石の国・NieR:Automata",world:"トランプ就任",boy:"Switch発売!・ゼルダBotW・荒野行動",girl:"インスタ映え・TWICEダンス・韓国コスメ"},
2018:{music:"Lemon(米津玄師)",manga:"Switch大ヒット・ゾンビランドサガ",world:"平昌五輪",boy:"フォートナイト・スマブラSP",girl:"TikTok!・韓国系メイク・タピオカ前夜"},
2019:{jp:"令和改元・消費税10%",music:"Pretender(髭男)",manga:"鬼滅の刃TVアニメ化・約ネバTV",world:"香港デモ",boy:"鬼滅の刃!・ラグビーW杯",girl:"タピオカ!・鬼滅(男女共通)・NiziU前夜・TWICE"},
2020:{jp:"コロナ・安倍退陣",music:"夜に駆ける(YOASOBI)/炎(LiSA)",manga:"鬼滅 無限列車(歴代1位)・あつ森・呪術廻戦TV",world:"コロナパンデミック・BLM",boy:"あつ森・Apex Legends・鬼滅",girl:"あつ森!・NiziU・鬼滅・マスクメイク"},
2021:{music:"ドライフラワー(優里)",manga:"呪術廻戦全盛・ウマ娘・東リベTV",world:"アフガン米軍撤退",boy:"ウマ娘・Apex全盛",girl:"推し活文化定着・東リベ・呪術女子"},
2022:{music:"残響散歌(Aimer)",manga:"SPY×FAMILY TV・チェンソーマンTV・スラダン映画",world:"ウクライナ侵攻・エリザベス女王死去",boy:"スプラ3・ポケモンSV",girl:"SPY×FAMILY・ちいかわ・平成レトロブーム"},
2023:{music:"アイドル(YOASOBI)",manga:"推しの子TV・呪術渋谷事変・ゼルダTotK",world:"生成AI元年・イスラエル-ハマス",boy:"ゼルダTotK・ChatGPT",girl:"推しの子・蛙化現象・Y2K・バレエコア"},
2024:{music:"ライラック(Mrs.GREEN APPLE)",manga:"ダンダダンTV・フリーレンTV・ブルーロック",world:"パリ五輪・トランプ再選",boy:"パルワールド・学マス",girl:"ちいかわ全盛・猫ミーム・フリーレン"},
2025:{jp:"大阪万博・AI本格普及",world:"AI雇用構造変化",boy:"AIツール",girl:"AIツール"},
};

const CC = { jp:"#e76f51",music:"#e9c46a",manga:"#f472b6",world:"#64748b",boy:"#60a5fa",girl:"#f9a8d4" };

function lifeEv(by) {
  const e = [];
  const a = (age,t,em) => e.push({yr:by+age,age,t,em:!!em});
  a(0,"誕生",1);a(3,"幼稚園入園");a(6,"小学校入学",1);a(10,"小4 思春期入口");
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
  const [gender,setGender]=useState("both"); // "both","boy","girl"
  const [result,setResult]=useState(null);
  const [err,setErr]=useState("");

  const go=useCallback(()=>{
    const y=parseInt(year);
    if(!y||y<1940||y>2010){setErr("1940〜2010");setResult(null);return}
    setErr("");
    const le=lifeEv(y);
    const rows=[];
    for(let yr=y;yr<=Math.min(2026,y+70);yr++){
      const age=yr-y;const s=stg(age);const d=D[yr]||{};const life=le.find(e=>e.yr===yr);
      if(Object.keys(d).length>0||life) rows.push({yr,age,s,d,life});
    }
    setResult({by:y,age:2026-y,rows});
  },[year]);

  const showBoy = gender==="both"||gender==="boy";
  const showGirl = gender==="both"||gender==="girl";

  const colCount = 5 + (showBoy?1:0) + (showGirl?1:0); // year,life,jp,world,music,manga + boy/girl

  const th={padding:"6px 4px",fontSize:"8.5px",fontWeight:700,position:"sticky",top:0,background:"#08080e",zIndex:20,borderBottom:"2px solid #1a1a2a",textAlign:"left",verticalAlign:"bottom",letterSpacing:"0.02em"};
  const td={padding:"4px 5px",fontSize:"9.5px",lineHeight:"1.4",borderBottom:"1px solid #0e0e18",verticalAlign:"top"};

  const genderBtn=(v,label,color)=>(
    <button key={v} onClick={()=>setGender(v)} style={{
      padding:"6px 12px",fontSize:"11px",fontWeight:gender===v?700:400,
      background:gender===v?`${color}18`:"transparent",
      color:gender===v?color:"#555",
      border:`1px solid ${gender===v?color+"44":"#222"}`,
      borderRadius:"6px",cursor:"pointer",transition:"all 0.15s",
    }}>{label}</button>
  );

  return(
    <div style={{minHeight:"100vh",background:"#08080e",color:"#bbb",fontFamily:"'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif"}}>
      <header style={{padding:"18px 16px 10px",textAlign:"center",borderBottom:"1px solid #151520"}}>
        <h1 style={{fontSize:"20px",fontWeight:800,margin:0,color:"#f0f0f0",letterSpacing:"0.1em"}}>世代体験マップ</h1>
        <p style={{fontSize:"10px",color:"#555",marginTop:"3px"}}>生年×性別で、人生ステージ・時代・流行・懐かしいを一覧</p>
      </header>

      <div style={{padding:"10px 16px 6px",maxWidth:"520px",margin:"0 auto"}}>
        <div style={{display:"flex",gap:"8px",marginBottom:"8px"}}>
          <input value={year} onChange={e=>setYear(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter")go()}}
            placeholder="1980" type="number"
            style={{flex:1,padding:"10px",background:"#0e0e18",border:"1px solid #222233",borderRadius:"8px",color:"#fff",fontSize:"18px",fontWeight:700,textAlign:"center",outline:"none",boxSizing:"border-box"}} />
          <button onClick={go} style={{padding:"10px 18px",background:"#f0f0f0",color:"#08080e",fontWeight:800,fontSize:"13px",border:"none",borderRadius:"8px",cursor:"pointer"}}>表示</button>
        </div>
        <div style={{display:"flex",gap:"6px",justifyContent:"center"}}>
          {genderBtn("both","♂♀ 両方","#a78bfa")}
          {genderBtn("boy","♂ 男性","#60a5fa")}
          {genderBtn("girl","♀ 女性","#f9a8d4")}
        </div>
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
            <div style={{padding:"10px 12px",margin:"6px 0 8px",borderRadius:"8px",background:"#0c0c16",border:"1px solid #181828",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"6px"}}>
              <div>
                <span style={{color:"#666",fontSize:"11px"}}>{by}年生まれ</span>
                <span style={{color:"#fff",fontSize:"18px",fontWeight:800,marginLeft:"8px"}}>現在{age}歳</span>
              </div>
              <span style={{fontSize:"11px",fontWeight:700,color:"#e9c46a",padding:"3px 10px",background:"rgba(233,196,106,0.08)",borderRadius:"16px",border:"1px solid rgba(233,196,106,0.15)"}}>{gen(by)}</span>
            </div>

            <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
              <table style={{width:"100%",borderCollapse:"collapse",tableLayout:"fixed",minWidth:showBoy&&showGirl?"920px":"750px"}}>
                <colgroup>
                  <col style={{width:"52px"}} />
                  <col style={{width:"13%"}} />
                  <col style={{width:"15%"}} />
                  <col style={{width:"13%"}} />
                  <col style={{width:"11%"}} />
                  <col style={{width:"16%"}} />
                  {showBoy&&<col style={{width:"16%"}} />}
                  {showGirl&&<col style={{width:"16%"}} />}
                </colgroup>
                <thead><tr>
                  <th style={{...th,color:"#555"}}>年/齢</th>
                  <th style={{...th,color:"#f0f0f0"}}>👤 人生</th>
                  <th style={{...th,color:CC.jp}}>🇯🇵 日本</th>
                  <th style={{...th,color:CC.world}}>🌍 世界</th>
                  <th style={{...th,color:CC.music}}>🎵 音楽</th>
                  <th style={{...th,color:CC.manga}}>📺 漫画アニメゲーム</th>
                  {showBoy&&<th style={{...th,color:CC.boy}}>♂ 男子の流行・懐かしい</th>}
                  {showGirl&&<th style={{...th,color:CC.girl}}>♀ 女子の流行・懐かしい</th>}
                </tr></thead>
                <tbody>
                  {groups.map((g,gi)=>(
                    <>
                      <tr key={`h${gi}`}>
                        <td colSpan={colCount} style={{
                          padding:"5px 8px",background:`${g.s.c}10`,
                          borderLeft:`3px solid ${g.s.c}`,borderBottom:"1px solid #111118",
                          fontSize:"11px",fontWeight:700,color:g.s.c,
                        }}>
                          {g.s.i} {g.s.label}
                          <span style={{fontSize:"9px",color:"#555",marginLeft:"6px",fontWeight:400}}>
                            {g.rows[0].age}〜{g.rows[g.rows.length-1].age}歳
                          </span>
                        </td>
                      </tr>
                      {g.rows.map((r,ri)=>{
                        const isCur=r.yr===2026;
                        return(
                          <tr key={`r${gi}${ri}`} style={{background:isCur?"rgba(233,196,106,0.04)":"transparent"}}>
                            <td style={{...td,borderLeft:`3px solid ${g.s.c}22`}}>
                              <div style={{fontWeight:700,fontSize:"11px",color:isCur?"#e9c46a":"#666",fontVariantNumeric:"tabular-nums"}}>{r.yr}</div>
                              <div style={{fontSize:"9px",color:"#444"}}>{r.age}歳</div>
                            </td>
                            <td style={td}>
                              {r.life?(<span style={{color:r.life.em?"#f0f0f0":"#888",fontWeight:r.life.em?700:400,fontSize:"9.5px"}}>
                                {r.life.em&&<span style={{display:"inline-block",width:"4px",height:"4px",borderRadius:"50%",background:g.s.c,marginRight:"3px",verticalAlign:"middle"}}/>}
                                {r.life.t}
                              </span>):null}
                            </td>
                            <td style={{...td,color:CC.jp}}>{r.d.jp||""}</td>
                            <td style={{...td,color:CC.world}}>{r.d.world||""}</td>
                            <td style={{...td,color:CC.music}}>{r.d.music||""}</td>
                            <td style={{...td,color:CC.manga}}>{r.d.manga||""}</td>
                            {showBoy&&<td style={{...td,color:CC.boy}}>{r.d.boy||""}</td>}
                            {showGirl&&<td style={{...td,color:CC.girl}}>{r.d.girl||""}</td>}
                          </tr>
                        );
                      })}
                    </>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{marginTop:"14px",padding:"10px 12px",borderRadius:"8px",background:"#0c0c16",border:"1px solid #181828",fontSize:"10px",color:"#444",lineHeight:"1.7"}}>
              面接で候補者の生年と性別を入れるだけで世代体験を一覧。
              「ビックリマン世代」「プリクラ世代」「鬼滅世代」──男女で違う共通体験が一目でわかる。
            </div>
          </div>
        );
      })()}
    </div>
  );
}
