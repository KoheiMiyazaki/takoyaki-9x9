/* ============================================================================
   九九たこ焼きマスター — アプリデータ一括定義（拡張性ハーネス）
   中身を書き換えるだけで別ステージ・別キャラ・別出題データへ容易に変更できます。
   ============================================================================ */
const APP_DATA = {
  appId: 'kuku-takoyaki-master',
  storageKeys: {
    settings: 'kuku_takoyaki_settings_v2',
    records: 'kuku_takoyaki_records_v1',
  },

  /* TODO: 画像差し替え用パス（初期段階はオンメモリSVG/Canvas描画を使用） */
  assets: {
    backdropPath: null, // 例: './assets/stall-bg.png'
    trayPath: null,     // 例: './assets/funazara.png'
    takoyakiPath: null, // 例: './assets/takoyaki.png'
  },

  /* TODO: 音声差し替え用パス（初期段階はWeb Audio API合成音を使用） */
  audioAssets: {
    sizzle: null,
    flip: null,
    cash: null,
    bgm: null,
  },

  grid: {
    cols: 9,
    rows: 9,
    maxSelectCols: 9,
    maxSelectRows: 9,
  },

  rules: {
    pricePerBall: 50,
    exactBonusPerBall: 20,  // ぴったりの基本ボーナス（注文総数 × 20円）
    comboBonusPerStep: 100, // 2コンボ以降の追加ボーナス（(コンボ数 - 1) × 100円）
    comboPopBonusInterval: 5, // 5コンボごとに人気追加回復
    comboPopBonusAmount: 2,   // 5コンボごとの追加人気回復（+2%）
    comboGreatMin: 4,         // 虹色＋フラッシュ＋紙吹雪の開始コンボ
    comboFeverMin: 7,         // お祭りフィーバー開始コンボ
    wastePenaltyPerBall: 40,
    cookDuration: 2.0,      // タネ流し→焼き上がり（秒）標準値
    flipStagger: 0,         // 全個を同時に一気にひっくり返す（待ち時間なし）
    flipDuration: 0.28,     // 一斉の跳ね上がり＋180度回転時間（秒）
    warnBurnSeconds: 2.0,   // 残り2秒から赤く点滅して警告
    popularityInitial: 50,
    popularityMin: 0,
    popularityGaugeBase: 120, // ゲージバー100%幅の基準値（人気値自体に上限なし）
    popExactBonus: 2,         // 分割ぴったりの人気ボーナス（+2%）
    popOneShotBonus: 5,       // 来店時の一発ぴったりの人気ボーナス（+5%）
    popOverDelta: 0,
    popUnderPenalty: -10,
    popTimeoutPenalty: -25,
    /* ステージクリア時の人気に応じたボーナス売上（上から順に判定） */
    popularityClearBonuses: [
      { minPopularity: 200, bonus: 15000, label: '伝説の大行列' },
      { minPopularity: 160, bonus: 10000, label: '超絶人気' },
      { minPopularity: 120, bonus: 5000, label: '大盛況' },
      { minPopularity: 100, bonus: 2500, label: '満員御礼' },
      { minPopularity: 80, bonus: 1000, label: '大人気' },
    ],
    maxCustomerSlots: 5,
    queueVisibleCount: 4,
    largeOrderThreshold: 36,      // 大口注文の定義（36個以上）
    maxSimultaneousLargeOrders: 2, // カウンター＋待機列先頭での大口同時出現上限
    smallOrderMax: 35,            // 上限時に抽選する中小注文の上限
    preferredSmallMin: 6,         // 優先する中小注文の下限（2〜5の段目安）
    preferredSmallMax: 25,        // 優先する中小注文の上限（2〜5の段目安）
    fallbackSmallOrders: [6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25],
    stageDuration: 150,     // 1ステージの制限時間（秒）
    rankingLimit: 5,        // ステージ別・総売上の保存順位件数
    defaultDifficulty: 'easy',
    defaultMaxCustomers: 3,
    minMaxCustomers: 1,
    maxMaxCustomers: 5,
    defaultCookTime: 2,
    minCookTime: 1,
    maxCookTime: 8,
    defaultBurnTime: 15,
    minBurnTime: 3,
    maxBurnTime: 15,
    defaultWaitTime: 40,
    minWaitTime: 10,
    maxWaitTime: 40,
  },

  /* 難易度プリセット（初期設定は「かんたん」） */
  difficultyPresets: [
    {
      id: 'easy',
      label: 'かんたん',
      sub: 'のんびり練習',
      cookTime: 2,
      burnTime: 15,
      waitTime: 40,
      maxCustomers: 3,
    },
    {
      id: 'normal',
      label: 'ふつう',
      sub: 'ほどよい速さ',
      cookTime: 2,
      burnTime: 8,
      waitTime: 25,
      maxCustomers: 4,
    },
    {
      id: 'hard',
      label: 'むずかしい',
      sub: 'お祭りラッシュ',
      cookTime: 1.5,
      burnTime: 5,
      waitTime: 18,
      maxCustomers: 5,
    },
  ],

  /* コンボ表示・演出テキスト設定 */
  combo: {
    breakText: 'コンボ終了…',
    breakDisplayMs: 1350,
    greatLabel: 'GREAT!',
    feverLabel: 'FEVER!!',
    milestoneText: 'ごほうび！人気 +{amount}%',
    semitoneMaxClimb: 14,
  },

  /* 出題可能な九九の積（1×1〜9×9で作れる全指定数） */
  kukuPool: [
    4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28,
    30, 32, 35, 36, 40, 42, 45, 48, 49, 54, 56, 63, 64, 72, 81,
  ],

  /* 舟皿ごとの注文バッジ色（見やすく高コントラスト） */
  slotBadgeColors: ['#e14949', '#e67e22', '#2680c2', '#2d9354', '#7e4ea8'],

  /* ステージ構成（1〜9はその段のみ出題、10は全段ミックス） */
  stages: [
    {
      id: 1,
      name: 'STAGE 1',
      danLabel: '1の段',
      subtitle: '1のだんだけ！基本をおぼえよう',
      spawnDelayMin: 1.4,
      spawnDelayMax: 2.6,
      orderPool: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      heavyChance: 0.0,
    },
    {
      id: 2,
      name: 'STAGE 2',
      danLabel: '2の段',
      subtitle: '2のだんだけ！リズムよく焼こう',
      spawnDelayMin: 1.3,
      spawnDelayMax: 2.5,
      orderPool: [2, 4, 6, 8, 10, 12, 14, 16, 18],
      heavyChance: 0.0,
    },
    {
      id: 3,
      name: 'STAGE 3',
      danLabel: '3の段',
      subtitle: '3のだんだけ！ちょっと大きい注文も',
      spawnDelayMin: 1.2,
      spawnDelayMax: 2.3,
      orderPool: [3, 6, 9, 12, 15, 18, 21, 24, 27],
      heavyChance: 0.0,
    },
    {
      id: 4,
      name: 'STAGE 4',
      danLabel: '4の段',
      subtitle: '4のだんだけ！鉄板を広く使おう',
      spawnDelayMin: 1.15,
      spawnDelayMax: 2.2,
      orderPool: [4, 8, 12, 16, 20, 24, 28, 32, 36],
      heavyChance: 0.0,
    },
    {
      id: 5,
      name: 'STAGE 5',
      danLabel: '5の段',
      subtitle: '5のだんだけ！てきぱきさばこう',
      spawnDelayMin: 1.1,
      spawnDelayMax: 2.1,
      orderPool: [5, 10, 15, 20, 25, 30, 35, 40, 45],
      heavyChance: 0.0,
    },
    {
      id: 6,
      name: 'STAGE 6',
      danLabel: '6の段',
      subtitle: '6のだんだけ！大きく焼くコツがカギ',
      spawnDelayMin: 1.0,
      spawnDelayMax: 2.0,
      orderPool: [6, 12, 18, 24, 30, 36, 42, 48, 54],
      heavyChance: 0.0,
    },
    {
      id: 7,
      name: 'STAGE 7',
      danLabel: '7の段',
      subtitle: '7のだんだけ！にがて克服チャレンジ',
      spawnDelayMin: 0.95,
      spawnDelayMax: 1.9,
      orderPool: [7, 14, 21, 28, 35, 42, 49, 56, 63],
      heavyChance: 0.0,
    },
    {
      id: 8,
      name: 'STAGE 8',
      danLabel: '8の段',
      subtitle: '8のだんだけ！大盛り注文つぎつぎ！',
      spawnDelayMin: 0.9,
      spawnDelayMax: 1.8,
      orderPool: [8, 16, 24, 32, 40, 48, 56, 64, 72],
      heavyChance: 0.0,
    },
    {
      id: 9,
      name: 'STAGE 9',
      danLabel: '9の段',
      subtitle: '9のだんだけ！9×9の特大焼きに挑戦',
      spawnDelayMin: 0.85,
      spawnDelayMax: 1.75,
      orderPool: [9, 18, 27, 36, 45, 54, 63, 72, 81],
      heavyChance: 0.0,
    },
    {
      id: 10,
      name: 'STAGE 10',
      danLabel: '全段',
      subtitle: '全段ミックス・鉄板マスター試験！',
      spawnDelayMin: 0.7,
      spawnDelayMax: 1.45,
      orderPool: [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 49, 54, 56, 63, 64, 72, 81],
      heavyChance: 0.35,
    },
  ],

  /* 九九マスターモード設定（最初から常に全段ミックス・エンドレス進行） */
  masterMode: {
    label: '九九マスター',
    danLabel: '全段',
    cutinMain: '全段\nミックス！',
    subtitle: '1〜9の段すべてから出題！',
    spawnDelayMinStart: 1.25,
    spawnDelayMinFloor: 0.55,
    spawnDelayMinStep: 0.1,
    spawnDelayMaxStart: 2.2,
    spawnDelayMaxFloor: 1.1,
    spawnDelayMaxStep: 0.14,
    heavyChanceStart: 0.15,
    heavyChanceMax: 0.5,
    heavyChanceStep: 0.08,
  },

  /* 登場キャラクター（透過4表情スプライトシート：calm / happy / hurry・sad / angry） */
  spriteSheet: {
    cols: 4,
    rows: 1,
    cellWidth: 224,
    cellHeight: 224,
    frames: {
      calm: 0,
      happy: 1,
      hurry: 2,
      sad: 2,
      angry: 3,
    },
    faceViewBoxes: {
      momo: '24 22 176 176',
      kenta: '30 24 164 164',
      takumi: '34 38 156 156',
      shiba: '20 18 184 184',
      panda: '24 16 176 176',
      mike: '20 18 184 184',
      usagi: '44 68 136 136',
    },
  },
  customers: [
    { id: 'momo', name: 'もも', type: 'girl', shirt: '#f48fb1', accent: '#6d4c41', spritePath: './sprites/momo.png' },
    { id: 'shiba', name: 'しばまる', type: 'shiba', shirt: '#e0a96d', accent: '#c0392b', spritePath: './sprites/shiba.png' },
    { id: 'takumi', name: 'たくみ', type: 'boyCap', shirt: '#ffffff', accent: '#e67e22', spritePath: './sprites/takumi.png' },
    { id: 'panda', name: 'パン太', type: 'panda', shirt: '#2b2b2b', accent: '#ff8a80', spritePath: './sprites/panda.png' },
    { id: 'kenta', name: 'けんた', type: 'boyHappi', shirt: '#4a90c2', accent: '#ffffff', spritePath: './sprites/kenta.png' },
    { id: 'mike', name: 'みけ', type: 'cat', shirt: '#f5b041', accent: '#2e86c1', spritePath: './sprites/mike.png' },
    { id: 'usagi', name: 'うさぎ', type: 'rabbit', shirt: '#f9e79f', accent: '#ec7063', spritePath: './sprites/usagi.png' },
  ],

  messages: {
    exact: ['ありがとう！ぴったり！', 'ぴったり！最高！', 'わーい！ぴったり！'],
    oneShotExact: ['一発ぴったり！！最高！！', 'すごい！一発でぴったり！', '神ワザ！ありがとう！'],
    partial: ['ありがとう！あと{n}個！', 'おいしそう！あと{n}個！', 'あと{n}個おねがい！'],
    over: ['おっ、多めだね！', 'ありがとう！大満足！'],
    under: ['なんか少ないなー'],
    timeout: ['おそいよ〜！', 'もう待てない！'],
    invalidOverlap: '重なっています',
    invalidRange: '九九は 1〜9 × 1〜9',
  },

  /* バッジカテゴリ定義 */
  badgeCategories: [
    { id: 'all', label: 'すべて' },
    { id: 'clear', label: 'クリア・人気' },
    { id: 'service', label: 'ノーミス・接客' },
    { id: 'combo', label: 'コンボ' },
    { id: 'kuku', label: '九九・ぴったり' },
    { id: 'challenge', label: 'やり込み' },
  ],

  /* 段位認定テーブル（獲得バッジ数で自動昇段） */
  ranks: [
    { min: 0, id: 'apprentice', name: 'たこ焼き見習い', short: '見習い', color: '#8d6e63', icon: '🌱' },
    { min: 2, id: 'dan1', name: '初段', short: '初段', color: '#5c8d89', icon: '🥉' },
    { min: 5, id: 'dan2', name: '二段', short: '二段', color: '#4f7cac', icon: '🥉' },
    { min: 8, id: 'dan3', name: '三段', short: '三段', color: '#3b82f6', icon: '🥈' },
    { min: 12, id: 'dan4', name: '四段', short: '四段', color: '#2d9354', icon: '🥈' },
    { min: 16, id: 'dan5', name: '五段', short: '五段', color: '#7e4ea8', icon: '🥈' },
    { min: 20, id: 'dan6', name: '六段', short: '六段', color: '#c2410c', icon: '🥇' },
    { min: 24, id: 'dan7', name: '七段', short: '七段', color: '#d97706', icon: '🥇' },
    { min: 28, id: 'dan8', name: '八段', short: '八段', color: '#dc2626', icon: '🏅' },
    { min: 32, id: 'dan9', name: '九段', short: '九段', color: '#b91c1c', icon: '👑' },
    { min: 36, id: 'dan10', name: '十段（九九たこ焼き神）', short: '十段', color: '#ca8a04', icon: '🐉' },
  ],

  /* 同じ注文数で複数の長方形（正規化 min×max）が存在する全9対象数 */
  multiFactorTargets: {
    4:  { pairs: ['1x4', '2x2'], label: '1×4 と 2×2' },
    6:  { pairs: ['1x6', '2x3'], label: '1×6 と 2×3' },
    8:  { pairs: ['1x8', '2x4'], label: '1×8 と 2×4' },
    9:  { pairs: ['1x9', '3x3'], label: '1×9 と 3×3' },
    12: { pairs: ['2x6', '3x4'], label: '2×6 と 3×4' },
    16: { pairs: ['2x8', '4x4'], label: '2×8 と 4×4' },
    18: { pairs: ['2x9', '3x6'], label: '2×9 と 3×6' },
    24: { pairs: ['3x8', '4x6'], label: '3×8 と 4×6' },
    36: { pairs: ['4x9', '6x6'], label: '4×9 と 6×6' },
  },

  /* TODO: バッジ画像差し替え用パス（初期段階はインラインSVG＋絵文字で描画） */
  /* 全40バッジ定義（36個以上で十段・残り4個はやり込み余裕枠） */
  badges: [
    /* ① 難易度クリア＆人気連動（8個） */
    { id: 'first_open', category: 'clear', tier: 'bronze', icon: '🏮', name: 'はじめての開店', desc: 'いずれかのステージを初めてクリアしよう！', condition: 'ステージを1回クリア', timing: 'clear' },
    { id: 'clear_easy', category: 'clear', tier: 'bronze', icon: '🍀', name: 'かんたん制覇', desc: '設定を「かんたん」にしてステージクリアしよう！', condition: 'かんたんでクリア', timing: 'clear' },
    { id: 'pop_easy_100', category: 'clear', tier: 'silver', icon: '🎊', name: 'かんたん人気王', desc: '「かんたん」で人気100%以上のままクリアしよう！', condition: 'かんたん・人気100%以上', timing: 'clear' },
    { id: 'clear_normal', category: 'clear', tier: 'silver', icon: '🎯', name: 'ふつう制覇', desc: '設定を「ふつう」にしてステージクリアしよう！', condition: 'ふつうでクリア', timing: 'clear' },
    { id: 'pop_normal_120', category: 'clear', tier: 'gold', icon: '🌟', name: 'ふつう人気王', desc: '「ふつう」で人気120%（大盛況）以上でクリア！', condition: 'ふつう・人気120%以上', timing: 'clear' },
    { id: 'clear_hard', category: 'clear', tier: 'gold', icon: '🔥', name: 'むずかしい制覇', desc: '設定を「むずかしい」にしてステージクリアしよう！', condition: 'むずかしいでクリア', timing: 'clear' },
    { id: 'master_proof', category: 'clear', tier: 'gold', icon: '🎖️', name: 'マスターの証', desc: 'STAGE 10 または九九マスターモードをクリアしよう！', condition: 'ST10 or マスタークリア', timing: 'clear' },
    { id: 'legend_line', category: 'clear', tier: 'rainbow', icon: '👑', name: '伝説の大行列', desc: '人気200%以上の伝説状態でステージクリアしよう！', condition: '人気200%以上でクリア', timing: 'clear' },

    /* ② ノーミス・接客テク（7個） */
    { id: 'no_burn_easy', category: 'service', tier: 'bronze', icon: '✨', name: '焦げゼロ職人・初', desc: '「かんたん」で焦げ廃棄0個のままクリアしよう！', condition: 'かんたん・焦げ0個', timing: 'clear' },
    { id: 'no_burn_normal', category: 'service', tier: 'silver', icon: '🛡️', name: '焦げゼロ職人・中', desc: '「ふつう」で焦げ廃棄0個のままクリアしよう！', condition: 'ふつう・焦げ0個', timing: 'clear' },
    { id: 'no_burn_hard', category: 'service', tier: 'gold', icon: '💎', name: '焦げゼロ職人・極', desc: '「むずかしい」で焦げ廃棄0個のままクリアしよう！', condition: 'むずかしい・焦げ0個', timing: 'clear' },
    { id: 'smile_easy', category: 'service', tier: 'bronze', icon: '😊', name: '笑顔の接客・初', desc: '「かんたん」で時間切れ退店0人でクリアしよう！', condition: 'かんたん・退店0人', timing: 'clear' },
    { id: 'smile_normal', category: 'service', tier: 'silver', icon: '😄', name: '笑顔の接客・中', desc: '「ふつう」で時間切れ退店0人でクリアしよう！', condition: 'ふつう・退店0人', timing: 'clear' },
    { id: 'smile_hard', category: 'service', tier: 'gold', icon: '🥰', name: '笑顔の接客・極', desc: '「むずかしい」で時間切れ退店0人でクリアしよう！', condition: 'むずかしい・退店0人', timing: 'clear' },
    { id: 'no_over', category: 'service', tier: 'silver', icon: '⚖️', name: '無駄なし名人', desc: '超過提供（オーバー提供）を1回もせずにクリアしよう！', condition: '超過提供0回でクリア', timing: 'clear' },

    /* ③ コンボ達成（5個） */
    { id: 'combo_5', category: 'combo', tier: 'bronze', icon: '🌱', name: 'コンボの芽生え', desc: 'ぴったりを続けて5コンボを達成しよう！', condition: '5コンボ達成', timing: 'realtime', target: 5, statKey: 'maxComboEver' },
    { id: 'combo_10', category: 'combo', tier: 'silver', icon: '🎵', name: 'ノリノリ屋台', desc: 'リズムよく続けて10コンボを達成しよう！', condition: '10コンボ達成', timing: 'realtime', target: 10, statKey: 'maxComboEver' },
    { id: 'combo_20', category: 'combo', tier: 'gold', icon: '⚡', name: '止まらない手さばき', desc: '集中して20コンボを達成しよう！', condition: '20コンボ達成', timing: 'realtime', target: 20, statKey: 'maxComboEver' },
    { id: 'combo_30', category: 'combo', tier: 'gold', icon: '🌪️', name: '神業ヘラさばき', desc: 'お祭り級の30コンボを達成しよう！', condition: '30コンボ達成', timing: 'realtime', target: 30, statKey: 'maxComboEver' },
    { id: 'combo_50', category: 'combo', tier: 'rainbow', icon: '🎆', name: '九九コンボマスター', desc: '驚異の50コンボを達成しよう！', condition: '50コンボ達成', timing: 'realtime', target: 50, statKey: 'maxComboEver' },

    /* ④ ぴったり＆九九使いこなし（12個） */
    { id: 'oneshot_10', category: 'kuku', tier: 'silver', icon: '🎯', name: '一発ぴったり名人', desc: '1回のステージで「一発ぴったり」を10回以上達成しよう！', condition: '1ステージ一発10回', timing: 'clear', target: 10, statKey: 'maxOneShotInStage' },
    { id: 'partial_20', category: 'kuku', tier: 'silver', icon: '🧩', name: '分割の魔術師', desc: '複数回に分けて合わせる「分割ぴったり」を累計20回！', condition: '累計分割ぴったり20回', timing: 'realtime', target: 20, statKey: 'partialExactTotal' },
    { id: 'multi_4', category: 'kuku', tier: 'bronze', icon: '4️⃣', name: '4の使い手', desc: '4個を 1×4 と 2×2 の両方で一発ぴったり！', condition: '4個：1×4 & 2×2', timing: 'realtime', multiTarget: 4 },
    { id: 'multi_6', category: 'kuku', tier: 'bronze', icon: '6️⃣', name: '6の使い手', desc: '6個を 1×6 と 2×3 の両方で一発ぴったり！', condition: '6個：1×6 & 2×3', timing: 'realtime', multiTarget: 6 },
    { id: 'multi_8', category: 'kuku', tier: 'bronze', icon: '8️⃣', name: '8の使い手', desc: '8個を 1×8 と 2×4 の両方で一発ぴったり！', condition: '8個：1×8 & 2×4', timing: 'realtime', multiTarget: 8 },
    { id: 'multi_9', category: 'kuku', tier: 'bronze', icon: '9️⃣', name: '9の使い手', desc: '9個を 1×9 と 3×3 の両方で一発ぴったり！', condition: '9個：1×9 & 3×3', timing: 'realtime', multiTarget: 9 },
    { id: 'multi_12', category: 'kuku', tier: 'silver', icon: '🔷', name: '12の使い手', desc: '12個を 2×6 と 3×4 の両方で一発ぴったり！', condition: '12個：2×6 & 3×4', timing: 'realtime', multiTarget: 12 },
    { id: 'multi_16', category: 'kuku', tier: 'silver', icon: '💠', name: '16の使い手', desc: '16個を 2×8 と 4×4 の両方で一発ぴったり！', condition: '16個：2×8 & 4×4', timing: 'realtime', multiTarget: 16 },
    { id: 'multi_18', category: 'kuku', tier: 'silver', icon: '🔶', name: '18の使い手', desc: '18個を 2×9 と 3×6 の両方で一発ぴったり！', condition: '18個：2×9 & 3×6', timing: 'realtime', multiTarget: 18 },
    { id: 'multi_24', category: 'kuku', tier: 'gold', icon: '⭐', name: '24の使い手', desc: '24個を 3×8 と 4×6 の両方で一発ぴったり！', condition: '24個：3×8 & 4×6', timing: 'realtime', multiTarget: 24 },
    { id: 'multi_36', category: 'kuku', tier: 'gold', icon: '🌟', name: '36の使い手', desc: '36個を 4×9 と 6×6 の両方で一発ぴったり！', condition: '36個：4×9 & 6×6', timing: 'realtime', multiTarget: 36 },
    { id: 'kuku_81', category: 'kuku', tier: 'rainbow', icon: '🏆', name: '九九プレート81制覇', desc: '1×1 〜 9×9 の全81通りをすべて1回以上焼いて提供しよう！', condition: '全81マス制覇', timing: 'realtime', target: 81, kukuGridGoal: true },

    /* ⑤ やり込み＆チャレンジ枠（8個） */
    { id: 'kuku_41', category: 'challenge', tier: 'silver', icon: '📖', name: '九九プレート半分制覇', desc: '1×1 〜 9×9 のうち41種類以上を焼いて提供しよう！', condition: '41マス以上達成', timing: 'realtime', target: 41, kukuGridGoal: true },
    { id: 'oneshot_total_50', category: 'challenge', tier: 'gold', icon: '🏹', name: '一発ぴったり達人', desc: '累計で「一発ぴったり」を50回成功させよう！', condition: '累計一発50回', timing: 'realtime', target: 50, statKey: 'oneShotExactTotal' },
    { id: 'exact_total_100', category: 'challenge', tier: 'gold', icon: '💯', name: '百発百中の屋台', desc: '累計でぴったり提供を100回達成しよう！', condition: '累計ぴったり100回', timing: 'realtime', target: 100, statKey: 'totalExactEver' },
    { id: 'big_oneshot', category: 'challenge', tier: 'gold', icon: '🐙', name: '大口ハンター', desc: '36個以上の大口注文を「一発ぴったり」で決めよう！', condition: '36個以上を一発成功', timing: 'realtime' },
    { id: 'sales_10000', category: 'challenge', tier: 'silver', icon: '💴', name: '売上1万円突破', desc: '1ステージの売上 10,000円以上でクリアしよう！', condition: '1ステージ10,000円+', timing: 'clear' },
    { id: 'sales_20000', category: 'challenge', tier: 'gold', icon: '💰', name: '伝説の屋台長', desc: '1ステージの売上 20,000円以上でクリアしよう！', condition: '1ステージ20,000円+', timing: 'clear' },
    { id: 'all_dan_clear', category: 'challenge', tier: 'gold', icon: '🎌', name: '全段制覇', desc: 'ふつうモードの STAGE 1〜9 をすべてクリアしよう！', condition: 'ST1〜ST9全クリア', timing: 'clear' },
    { id: 'hard_perfect', category: 'challenge', tier: 'rainbow', icon: '🐉', name: '極・お祭りマスター', desc: '「むずかしい」で焦げ0・退店0・超過0の完全クリア！', condition: 'むずかしい完全ノーミス', timing: 'clear' },
  ],
};

/* ============================================================================
   永続化マネージャー（localStorage）
   ============================================================================ */
const StorageManager = {
  loadSettings() {
    const defaults = {
      difficulty: APP_DATA.rules.defaultDifficulty,
      cookTime: APP_DATA.rules.defaultCookTime,
      burnTime: APP_DATA.rules.defaultBurnTime,
      waitTime: APP_DATA.rules.defaultWaitTime,
      maxCustomers: APP_DATA.rules.defaultMaxCustomers,
      gameMode: 'normal',
      muted: false,
      bgmEnabled: true,
    };
    try {
      const raw = localStorage.getItem(APP_DATA.storageKeys.settings);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      const cookTime = this.clampStep(
        parsed.cookTime,
        APP_DATA.rules.minCookTime,
        APP_DATA.rules.maxCookTime,
        0.5,
        defaults.cookTime
      );
      const burnTime = this.clampInt(parsed.burnTime, APP_DATA.rules.minBurnTime, APP_DATA.rules.maxBurnTime, defaults.burnTime);
      const waitTime = this.clampInt(parsed.waitTime, APP_DATA.rules.minWaitTime, APP_DATA.rules.maxWaitTime, defaults.waitTime);
      const maxCustomers = this.clampInt(
        parsed.maxCustomers,
        APP_DATA.rules.minMaxCustomers,
        APP_DATA.rules.maxMaxCustomers,
        defaults.maxCustomers
      );
      const matched = (APP_DATA.difficultyPresets || []).find(
        (p) => p.cookTime === cookTime && p.burnTime === burnTime && p.waitTime === waitTime && p.maxCustomers === maxCustomers
      );
      return {
        difficulty: matched ? matched.id : 'custom',
        cookTime,
        burnTime,
        waitTime,
        maxCustomers,
        gameMode: parsed.gameMode === 'master' ? 'master' : 'normal',
        muted: Boolean(parsed.muted),
        bgmEnabled: parsed.bgmEnabled !== undefined ? Boolean(parsed.bgmEnabled) : true,
      };
    } catch {
      return defaults;
    }
  },

  saveSettings(settings) {
    try {
      localStorage.setItem(APP_DATA.storageKeys.settings, JSON.stringify(settings));
    } catch {
      /* 保存不可環境ではサイレントに継続 */
    }
  },

  createEmptyBadgeStats() {
    return {
      totalClears: 0,
      easyClears: 0,
      normalClears: 0,
      hardClears: 0,
      masterClears: 0,
      partialExactTotal: 0,
      oneShotExactTotal: 0,
      totalExactEver: 0,
      maxComboEver: 0,
      maxOneShotInStage: 0,
      maxPopEver: 0,
      bigOneShotDone: false,
      kukuGrid: {},
      orderFormulas: {},
    };
  },

  normalizeBadgeStats(raw) {
    const base = this.createEmptyBadgeStats();
    if (!raw || typeof raw !== 'object') return base;
    const toInt = (v) => (Number.isFinite(Number(v)) ? Math.max(0, Math.floor(Number(v))) : 0);
    const kukuGrid = {};
    if (raw.kukuGrid && typeof raw.kukuGrid === 'object') {
      Object.entries(raw.kukuGrid).forEach(([k, v]) => {
        if (/^[1-9]x[1-9]$/.test(k)) {
          const c = toInt(v);
          if (c > 0) kukuGrid[k] = c;
        }
      });
    }
    const orderFormulas = {};
    if (raw.orderFormulas && typeof raw.orderFormulas === 'object') {
      Object.entries(raw.orderFormulas).forEach(([k, arr]) => {
        if (APP_DATA.multiFactorTargets[k] && Array.isArray(arr)) {
          const validSet = new Set(APP_DATA.multiFactorTargets[k].pairs);
          orderFormulas[k] = [...new Set(arr.filter((p) => validSet.has(p)))];
        }
      });
    }
    return {
      totalClears: toInt(raw.totalClears),
      easyClears: toInt(raw.easyClears),
      normalClears: toInt(raw.normalClears),
      hardClears: toInt(raw.hardClears),
      masterClears: toInt(raw.masterClears),
      partialExactTotal: toInt(raw.partialExactTotal),
      oneShotExactTotal: toInt(raw.oneShotExactTotal),
      totalExactEver: toInt(raw.totalExactEver),
      maxComboEver: toInt(raw.maxComboEver),
      maxOneShotInStage: toInt(raw.maxOneShotInStage),
      maxPopEver: toInt(raw.maxPopEver),
      bigOneShotDone: Boolean(raw.bigOneShotDone),
      kukuGrid,
      orderFormulas,
    };
  },

  normalizeUnlockedBadges(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    const validIds = new Set((APP_DATA.badges || []).map((b) => b.id));
    Object.entries(raw).forEach(([id, info]) => {
      if (!validIds.has(id) || !info || typeof info !== 'object') return;
      out[id] = {
        unlockedAt: typeof info.unlockedAt === 'string' ? info.unlockedAt : '',
        unlockedTime: Number.isFinite(Number(info.unlockedTime)) ? Number(info.unlockedTime) : 0,
      };
    });
    return out;
  },

  loadRecords() {
    const defaults = {
      unlockedStage: 1,
      highSales: 0,
      stageStars: {},
      totalServed: 0,
      stageRankings: {},
      masterRankings: [],
      totalRankings: [],
      unlockedBadges: {},
      badgeStats: this.createEmptyBadgeStats(),
    };
    try {
      const raw = localStorage.getItem(APP_DATA.storageKeys.records);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        unlockedStage: this.clampInt(parsed.unlockedStage, 1, APP_DATA.stages.length, 1),
        highSales: Number.isFinite(parsed.highSales) ? Math.max(0, Math.floor(parsed.highSales)) : 0,
        stageStars: parsed.stageStars && typeof parsed.stageStars === 'object' ? parsed.stageStars : {},
        totalServed: Number.isFinite(parsed.totalServed) ? Math.max(0, Math.floor(parsed.totalServed)) : 0,
        stageRankings: parsed.stageRankings && typeof parsed.stageRankings === 'object' ? parsed.stageRankings : {},
        masterRankings: Array.isArray(parsed.masterRankings) ? parsed.masterRankings : [],
        totalRankings: Array.isArray(parsed.totalRankings) ? parsed.totalRankings : [],
        unlockedBadges: this.normalizeUnlockedBadges(parsed.unlockedBadges),
        badgeStats: this.normalizeBadgeStats(parsed.badgeStats),
      };
    } catch {
      return defaults;
    }
  },

  saveRecords(records) {
    try {
      localStorage.setItem(APP_DATA.storageKeys.records, JSON.stringify(records));
    } catch {
      /* noop */
    }
  },

  resetRecords() {
    const empty = {
      unlockedStage: 1,
      highSales: 0,
      stageStars: {},
      totalServed: 0,
      stageRankings: {},
      masterRankings: [],
      totalRankings: [],
      unlockedBadges: {},
      badgeStats: this.createEmptyBadgeStats(),
    };
    this.saveRecords(empty);
    return empty;
  },

  clampInt(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  },

  clampStep(val, min, max, step, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    const snapped = Math.round(n / step) * step;
    const clamped = Math.min(max, Math.max(min, snapped));
    return Number(clamped.toFixed(2));
  },
};

/* ============================================================================
   Web Audio API 効果音＆お祭りBGMエンジン（外部音声ゼロ）
   ============================================================================ */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.bgmEnabled = true;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmPlaying = false;
    this.feverActive = false;
  }

  setFeverMode(active) {
    this.feverActive = Boolean(active);
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.noiseBuffer = this.createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  createNoiseBuffer() {
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 0.8;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  setConfig(muted, bgmEnabled) {
    this.muted = muted;
    this.bgmEnabled = bgmEnabled;
    if (muted || !bgmEnabled) {
      this.stopBgm();
    } else if (this.bgmPlaying) {
      this.startBgmLoop();
    }
  }

  canPlay() {
    return !this.muted && this.ctx && this.ctx.state === 'running';
  }

  /* ジュワーッ！（タネを流す音） */
  playSizzle(count = 6) {
    if (!this.canPlay() || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const dur = Math.min(0.75, 0.28 + count * 0.014);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2900, now);
    bp.frequency.exponentialRampToValueAtTime(1400, now + dur);
    bp.Q.value = 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  /* ポン！（ひっくり返り音） */
  playFlipPop(index = 0) {
    if (!this.canPlay()) return;
    const now = this.ctx.currentTime;
    const base = 320 + ((index % 7) * 28);

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.85, now + 0.075);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  /* キラリン♪（完成） */
  playReady() {
    if (!this.canPlay()) return;
    this.tone(880, 0.09, 'sine', 0.1, 0);
    this.tone(1318.5, 0.16, 'sine', 0.1, 0.06);
  }

  /* チャリン！（レジ会計音） */
  playCash(isExact = false, combo = 1) {
    if (!this.canPlay()) return;
    if (isExact && combo >= 2) {
      this.playComboCash(combo);
      return;
    }
    this.tone(1396.9, 0.09, 'triangle', 0.15, 0);
    this.tone(2093.0, 0.24, 'sine', 0.14, 0.06);
    if (isExact) {
      this.tone(1568.0, 0.14, 'sine', 0.12, 0.13);
      this.tone(2637.0, 0.28, 'sine', 0.11, 0.19);
    }
  }

  /* コンボ連動：音程が半音〜1音ずつ駆け上がる祝福ファンファーレ */
  playComboCash(combo) {
    if (!this.canPlay()) return;
    // 2コンボ目から段階的に上昇（半音〜1音の心地よい音階ステップ）
    const steps = Math.min(APP_DATA.combo.semitoneMaxClimb, Math.max(0, combo - 1));
    const scaleSemitones = [0, 2, 4, 5, 7, 9, 11, 12, 14];
    const semi = steps < scaleSemitones.length
      ? scaleSemitones[steps]
      : Math.min(APP_DATA.combo.semitoneMaxClimb, steps + 4);
    const pitch = Math.pow(2, semi / 12);

    // ベース会計チャリン音（コンボに合わせてほんのり上昇）
    this.tone(1396.9 * Math.pow(2, Math.min(6, steps) / 12), 0.08, 'triangle', 0.13, 0);
    this.tone(2093.0 * Math.pow(2, Math.min(6, steps) / 12), 0.2, 'sine', 0.12, 0.05);

    if (combo >= APP_DATA.rules.comboFeverMin) {
      // 7コンボ以上：お祭りフィーバーファンファーレ（太鼓アクセント＋高音アルペジオ）
      this.tone(145, 0.18, 'sine', 0.18, 0, 72);
      const chord = [587.3, 740.0, 880.0, 1174.7, 1480.0];
      chord.forEach((n, idx) => {
        this.tone(n * pitch * 0.85, idx === chord.length - 1 ? 0.36 : 0.11, 'triangle', 0.11, 0.04 + idx * 0.045);
      });
      this.tone(1760.0 * pitch * 0.85, 0.38, 'sine', 0.08, 0.24);
    } else if (combo >= APP_DATA.rules.comboGreatMin) {
      // 4〜6コンボ：キラキラ上昇ファンファーレ
      const notes = [587.3, 740.0, 880.0, 1174.7];
      notes.forEach((n, idx) => {
        this.tone(n * pitch * 0.9, idx === notes.length - 1 ? 0.32 : 0.1, 'triangle', 0.11, 0.05 + idx * 0.05);
      });
      this.tone(1568.0 * pitch * 0.9, 0.26, 'sine', 0.08, 0.22);
    } else {
      // 2〜3コンボ：明るい3音上昇チャイム
      const notes = [587.3, 740.0, 880.0];
      notes.forEach((n, idx) => {
        this.tone(n * pitch * 0.92, idx === notes.length - 1 ? 0.26 : 0.09, 'sine', 0.11, 0.06 + idx * 0.055);
      });
    }
  }

  /* 5コンボごほうび（人気+2%回復）の追加キラリン音 */
  playComboMilestone() {
    if (!this.canPlay()) return;
    this.tone(1046.5, 0.12, 'sine', 0.1, 0.24);
    this.tone(1318.5, 0.14, 'sine', 0.1, 0.31);
    this.tone(1568.0, 0.16, 'sine', 0.11, 0.38);
    this.tone(2093.0, 0.32, 'triangle', 0.12, 0.45);
  }

  /* 一発ぴったり専用：太鼓の軽いドン！＋黄金きらめきアルペジオ */
  playOneShotExact() {
    if (!this.canPlay()) return;
    this.tone(150, 0.16, 'sine', 0.16, 0, 72);
    const sparkle = [784.0, 987.8, 1174.7, 1568.0, 1975.5];
    sparkle.forEach((freq, idx) => {
      this.tone(freq, idx === sparkle.length - 1 ? 0.38 : 0.12, 'triangle', 0.11, 0.03 + idx * 0.042);
    });
    this.tone(2349.3, 0.42, 'sine', 0.09, 0.23);
  }

  /* コンボ終了時のやわらかな下降音 */
  playComboBreak() {
    if (!this.canPlay()) return;
    this.tone(440, 0.1, 'triangle', 0.075, 0, 340);
    this.tone(330, 0.18, 'triangle', 0.07, 0.08, 220);
  }

  /* 分割提供の途中投入音（軽快な受け取りチャイム） */
  playPartialServe() {
    if (!this.canPlay()) return;
    this.tone(784.0, 0.08, 'triangle', 0.12, 0);
    this.tone(1174.7, 0.14, 'sine', 0.11, 0.055);
  }

  /* 足りないときの残念音 */
  playUnder() {
    if (!this.canPlay()) return;
    this.tone(330, 0.16, 'sawtooth', 0.08, 0, 290);
    this.tone(247, 0.28, 'triangle', 0.12, 0.14, 210);
  }

  /* 警告音（焦げ前2秒） */
  playWarnTick() {
    if (!this.canPlay()) return;
    this.tone(980, 0.055, 'square', 0.045, 0, 880);
  }

  /* 焦げ破棄（ジュッ…モクモク） */
  playBurn() {
    if (!this.canPlay()) return;
    if (this.noiseBuffer) {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, now);
      lp.frequency.exponentialRampToValueAtTime(220, now + 0.35);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      src.connect(lp);
      lp.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.4);
    }
    this.tone(160, 0.26, 'sawtooth', 0.09, 0.04, 95);
  }

  /* 待ち時間切れ（怒って帰る） */
  playAngry() {
    if (!this.canPlay()) return;
    this.tone(260, 0.11, 'sawtooth', 0.09, 0, 200);
    this.tone(210, 0.18, 'sawtooth', 0.09, 0.12, 150);
  }

  /* 無効な範囲選択 */
  playInvalid() {
    if (!this.canPlay()) return;
    this.tone(165, 0.08, 'triangle', 0.12, 0, 120);
  }

  /* ステージクリアファンファーレ */
  playClear() {
    if (!this.canPlay()) return;
    const notes = [587.3, 659.3, 784.0, 987.8, 1174.7];
    notes.forEach((n, idx) => {
      this.tone(n, idx === notes.length - 1 ? 0.42 : 0.12, 'triangle', 0.13, idx * 0.09);
    });
  }

  /* ゲームオーバー */
  playGameOver() {
    if (!this.canPlay()) return;
    const notes = [392.0, 349.2, 329.6, 261.6];
    notes.forEach((n, idx) => {
      this.tone(n, idx === notes.length - 1 ? 0.48 : 0.18, 'triangle', 0.12, idx * 0.15);
    });
  }

  /* 残り時間カウントダウン音（ラスト5秒） */
  playCountdownTick(isFinal = false) {
    if (!this.canPlay()) return;
    this.tone(isFinal ? 1046.5 : 880, isFinal ? 0.16 : 0.08, 'triangle', 0.09, 0);
  }

  /* ステージ開始拍子木（カンッ！カンッ！） */
  playStageIntro() {
    if (!this.canPlay()) return;
    this.tone(1750, 0.055, 'square', 0.09, 0, 1450);
    this.tone(1900, 0.06, 'square', 0.095, 0.14, 1550);
  }

  /* 開店！！（太鼓ドドン＋明るい和音） */
  playOpenShop() {
    if (!this.canPlay()) return;
    this.tone(135, 0.24, 'sine', 0.24, 0, 58);
    this.tone(587.3, 0.34, 'triangle', 0.14, 0.02);
    this.tone(784.0, 0.34, 'triangle', 0.12, 0.02);
    this.tone(1174.7, 0.42, 'triangle', 0.14, 0.05);
  }

  /* 軽いボタンクリック */
  playClick() {
    if (!this.canPlay()) return;
    this.tone(660, 0.05, 'sine', 0.06, 0, 760);
  }

  /* バッジ獲得ジングル（キラッと上昇するベル音） */
  playBadgeUnlock() {
    if (!this.canPlay()) return;
    const notes = [784.0, 987.8, 1174.7, 1568.0];
    notes.forEach((n, idx) => {
      this.tone(n, idx === notes.length - 1 ? 0.34 : 0.11, 'triangle', 0.11, idx * 0.065);
    });
    this.tone(1568.0, 0.28, 'sine', 0.06, 0.2, 2093.0);
  }

  /* 段位昇段ファンファーレ（豪華な和風アップテンポ上昇和音） */
  playRankUp() {
    if (!this.canPlay()) return;
    this.tone(145, 0.28, 'sine', 0.22, 0, 62);
    const fanfare = [523.3, 659.3, 784.0, 1046.5, 1318.5, 1568.0];
    fanfare.forEach((n, idx) => {
      this.tone(n, idx === fanfare.length - 1 ? 0.56 : 0.13, 'triangle', 0.13, 0.04 + idx * 0.075);
    });
    this.tone(1046.5, 0.5, 'sine', 0.08, 0.42);
    this.tone(1318.5, 0.5, 'sine', 0.07, 0.42);
  }

  tone(freq, dur, type = 'sine', peak = 0.1, delay = 0, endFreq = null) {
    if (!this.canPlay()) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + dur);
    }
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  /* お祭り陽旋法（D-E-G-A-B）BGM */
  setBgmActive(active) {
    this.bgmPlaying = active;
    if (active && !this.muted && this.bgmEnabled) {
      this.startBgmLoop();
    } else {
      this.stopBgm();
    }
  }

  startBgmLoop() {
    if (this.bgmTimer) return;
    const melody = [
      587.3, 0, 659.3, 784.0, 880.0, 0, 784.0, 659.3,
      587.3, 0, 880.0, 0, 987.8, 880.0, 784.0, 0,
      659.3, 784.0, 880.0, 0, 784.0, 659.3, 587.3, 0,
      440.0, 587.3, 659.3, 0, 587.3, 0, 0, 0,
    ];
    this.bgmTimer = window.setInterval(() => {
      if (!this.canPlay() || !this.bgmEnabled || !this.bgmPlaying) return;
      const step = this.bgmStep % melody.length;
      const freq = melody[step];
      if (freq > 0) {
        this.tone(freq, 0.14, 'triangle', 0.024, 0);
      }
      if (step % 4 === 0) {
        // 軽い太鼓のドン！
        this.tone(110, 0.11, 'sine', 0.038, 0, 68);
      } else if (step % 4 === 2) {
        // 軽いチキ（拍子木）
        this.tone(1420, 0.03, 'square', this.feverActive ? 0.018 : 0.012, 0);
      }
      if (this.feverActive && step % 2 === 1 && freq > 0) {
        // フィーバー時は明るい鈴のキラキラ音を追加
        this.tone(freq * 2, 0.075, 'sine', 0.014, 0);
      }
      this.bgmStep++;
    }, 240);
  }

  stopBgm() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

/* ============================================================================
   SVGイラスト生成ファクトリ（外部画像ゼロ・オンメモリ描画）
   ============================================================================ */
const SvgArtFactory = {
  /* 屋台背景（シンプル＆落ち着いた屋根・無地のれん・両端の提灯で前景を強調） */
  buildBackdropSvg() {
    const norenSlits = [148, 254, 360, 466, 572];
    const outerLanterns = [52, 668];
    return `
      <svg viewBox="0 0 720 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2b140d"/>
            <stop offset="55%" stop-color="#4e2618"/>
            <stop offset="100%" stop-color="#7c4227"/>
          </linearGradient>
          <linearGradient id="norenCloth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7f201a"/>
            <stop offset="70%" stop-color="#681813"/>
            <stop offset="100%" stop-color="#4f120e"/>
          </linearGradient>
          <radialGradient id="lanternGlowQuiet" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffcf70" stop-opacity="0.46"/>
            <stop offset="55%" stop-color="#e86f34" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#e86f34" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="lanternBodyQuiet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#8c1f19"/>
            <stop offset="40%" stop-color="#d44a37"/>
            <stop offset="70%" stop-color="#e05d42"/>
            <stop offset="100%" stop-color="#7d1915"/>
          </linearGradient>
          <linearGradient id="woodBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4e2715"/>
            <stop offset="100%" stop-color="#2f160b"/>
          </linearGradient>
        </defs>
        <!-- 落ち着いた夕暮れ〜夜の屋台背景 -->
        <rect width="720" height="180" fill="url(#skyWarm)"/>
        <!-- さりげない奥の丸ボケ光（低コントラスト） -->
        <circle cx="170" cy="112" r="30" fill="#ffdf9e" opacity="0.08"/>
        <circle cx="360" cy="100" r="36" fill="#ffdf9e" opacity="0.07"/>
        <circle cx="550" cy="116" r="28" fill="#ffdf9e" opacity="0.08"/>
        <!-- 落ち着いた背景の陰影帯（お客さん背後のコントラスト安定用） -->
        <rect x="0" y="92" width="720" height="88" fill="#2a130b" opacity="0.28"/>
        <!-- 屋台の無地シンプルな暖簾（視線を散らさない落ち着いた深紅） -->
        <g opacity="0.92">
          <rect x="40" y="8" width="640" height="44" fill="url(#norenCloth)"/>
          <line x1="40" y1="44" x2="680" y2="44" stroke="#f0d3a0" stroke-width="2" opacity="0.24"/>
          ${norenSlits.map((x) => `
            <rect x="${x - 2}" y="22" width="4" height="32" fill="#2b140d" opacity="0.65"/>
          `).join('')}
          <line x1="40" y1="52" x2="680" y2="52" stroke="#240f08" stroke-width="2.5" opacity="0.45"/>
        </g>
        <!-- 上部の木の梁 -->
        <rect x="0" y="0" width="720" height="14" fill="url(#woodBeam)"/>
        <!-- 両端の木の柱 -->
        <rect x="0" y="0" width="18" height="180" fill="#462313"/>
        <rect x="16" y="0" width="2" height="180" fill="#6b3b22" opacity="0.45"/>
        <rect x="702" y="0" width="18" height="180" fill="#462313"/>
        <rect x="702" y="0" width="2" height="180" fill="#6b3b22" opacity="0.45"/>
        <!-- 左右2灯だけの控えめな提灯（文字なし・フィーバー時はキラキラ点滅） -->
        ${outerLanterns.map((x, idx) => `
          <g class="lantern-unit${idx % 2 === 1 ? ' lantern-unit-alt' : ''}" transform="translate(${x}, 54)">
            <circle class="lantern-glow" cx="0" cy="4" r="46" fill="url(#lanternGlowQuiet)"/>
            <line x1="0" y1="-44" x2="0" y2="-22" stroke="#241008" stroke-width="2.5"/>
            <rect x="-11" y="-23" width="22" height="5" rx="2" fill="#241008"/>
            <ellipse class="lantern-body" cx="0" cy="2" rx="18" ry="23" fill="url(#lanternBodyQuiet)" stroke="#4d120e" stroke-width="1.8"/>
            <path d="M-16 -7 Q0 -2 16 -7 M-18 3 Q0 8 18 3 M-15 13 Q0 18 15 13" stroke="#4d120e" stroke-width="1.1" opacity="0.42" fill="none"/>
            <rect x="-9" y="23" width="18" height="4.5" rx="2" fill="#241008"/>
            <g class="lantern-sparkle" transform="translate(-24, -18)">
              <path d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z" fill="#fff38a"/>
            </g>
            <g class="lantern-sparkle lantern-sparkle-delay" transform="translate(26, -6)">
              <path d="M0 -6.5 L1.8 -1.8 L6.5 0 L1.8 1.8 L0 6.5 L-1.8 1.8 L-6.5 0 L-1.8 -1.8 Z" fill="#ffd54f"/>
            </g>
            <g class="lantern-sparkle lantern-sparkle-delay2" transform="translate(-20, 22)">
              <path d="M0 -5.5 L1.6 -1.6 L5.5 0 L1.6 1.6 L0 5.5 L-1.6 1.6 L-5.5 0 L-1.6 -1.6 Z" fill="#ffffff"/>
            </g>
          </g>
        `).join('')}
      </svg>
    `;
  },

  /* 木製舟皿（ふなざら） */
  buildTraySvg() {
    return `
      <svg class="tray-svg" viewBox="0 0 120 62" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="boatOuter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f2cd98"/>
            <stop offset="100%" stop-color="#be8245"/>
          </linearGradient>
          <linearGradient id="boatInner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c98e52"/>
            <stop offset="100%" stop-color="#edd0a4"/>
          </linearGradient>
        </defs>
        <path d="M6 22 L20 50 Q60 58 100 50 L114 22 L96 8 L24 8 Z" fill="url(#boatOuter)" stroke="#69391c" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M16 21 L27 39 Q60 44 93 39 L104 21 L92 12 L28 12 Z" fill="url(#boatInner)" stroke="#9e6734" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M22 25 Q60 29 98 25" stroke="#a66c36" stroke-width="1.2" opacity="0.55" fill="none"/>
        <path d="M26 32 Q60 36 94 32" stroke="#a66c36" stroke-width="1.2" opacity="0.4" fill="none"/>
      </svg>
    `;
  },

  /* タイトル用マスコットSVG */
  buildMascotSvg() {
    return `
      <svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="mtako" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#ffd580"/>
            <stop offset="60%" stop-color="#d97d28"/>
            <stop offset="100%" stop-color="#8c3f12"/>
          </radialGradient>
        </defs>
        <!-- 舟皿 -->
        <path d="M10 64 L22 86 Q60 94 98 86 L110 64 L96 56 L24 56 Z" fill="#e9bd83" stroke="#69391c" stroke-width="4" stroke-linejoin="round"/>
        <!-- たこ焼き本体 -->
        <circle cx="60" cy="44" r="34" fill="url(#mtako)" stroke="#66300e" stroke-width="4"/>
        <!-- ソース -->
        <path d="M30 34 C34 15 48 10 60 10 C72 10 86 15 90 34 C84 40 78 32 72 38 C66 44 62 34 56 39 C49 44 43 32 37 38 C33 42 30 37 30 34 Z" fill="#4f200a"/>
        <!-- つや＆青のり -->
        <ellipse cx="48" cy="21" rx="9" ry="3.5" transform="rotate(-15 48 21)" fill="#fff3e0" opacity="0.5"/>
        <circle cx="64" cy="24" r="2.2" fill="#4f993d"/>
        <circle cx="72" cy="29" r="2" fill="#63b54c"/>
        <circle cx="52" cy="30" r="2" fill="#4f993d"/>
        <!-- 笑顔 -->
        <circle cx="48" cy="48" r="3.4" fill="#3a1f10"/>
        <circle cx="72" cy="48" r="3.4" fill="#3a1f10"/>
        <circle cx="47" cy="46.8" r="1.2" fill="#fff"/>
        <circle cx="71" cy="46.8" r="1.2" fill="#fff"/>
        <ellipse cx="39" cy="54" rx="4.5" ry="2.6" fill="#f06e6e" opacity="0.55"/>
        <ellipse cx="81" cy="54" rx="4.5" ry="2.6" fill="#f06e6e" opacity="0.55"/>
        <path d="M53 55 Q60 64 67 55 Z" fill="#d9382d" stroke="#3a1f10" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `;
  },

  /* 表情豊かなお客さんキャラクター（スプライトシート優先・未設定時はSVGフォールバック） */
  buildCustomerSvg(character, mood = 'calm') {
    if (character && character.spritePath) {
      const sheet = APP_DATA.spriteSheet || { cols: 4, cellWidth: 224, cellHeight: 224, frames: { calm: 0, happy: 1, hurry: 2, sad: 2, angry: 3 } };
      const cw = sheet.cellWidth || 224;
      const ch = sheet.cellHeight || 224;
      const totalW = cw * (sheet.cols || 4);
      const frameIdx = sheet.frames && sheet.frames[mood] !== undefined ? sheet.frames[mood] : 0;
      const vx = frameIdx * cw;
      return `<svg class="customer-sprite-svg is-mood-${mood}" data-char="${character.id}" viewBox="${vx} 0 ${cw} ${ch}" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${character.name}"><image href="${character.spritePath}" x="0" y="0" width="${totalW}" height="${ch}" preserveAspectRatio="none" /></svg>`;
    }
    const body = (() => {
      switch (character.type) {
        case 'girl':
          return `
            <path d="M18 92 Q22 64 46 64 Q70 64 74 92 Z" fill="${character.shirt}" stroke="#4e2612" stroke-width="3"/>
            <path d="M36 65 Q46 74 56 65" fill="#fff" stroke="#4e2612" stroke-width="2"/>
            <!-- おさげ -->
            <circle cx="15" cy="56" r="10" fill="${character.accent}" stroke="#3e2212" stroke-width="2.5"/>
            <circle cx="77" cy="56" r="10" fill="${character.accent}" stroke="#3e2212" stroke-width="2.5"/>
            <circle cx="46" cy="42" r="27" fill="${character.accent}" stroke="#3e2212" stroke-width="3"/>
            <circle cx="46" cy="45" r="22" fill="#ffd8bc" stroke="#4e2612" stroke-width="2.5"/>
            <path d="M23 40 Q32 23 46 25 Q60 23 69 40 Q60 31 46 33 Q32 31 23 40 Z" fill="${character.accent}"/>
          `;
        case 'shiba':
          return `
            <path d="M19 92 Q23 64 46 64 Q69 64 73 92 Z" fill="${character.shirt}" stroke="#4e2612" stroke-width="3"/>
            <path d="M35 66 Q46 80 57 66 Z" fill="#fff7e8"/>
            <!-- 耳 -->
            <path d="M21 36 L26 10 L40 26 Z" fill="#e0a96d" stroke="#4e2612" stroke-width="3" stroke-linejoin="round"/>
            <path d="M71 36 L66 10 L52 26 Z" fill="#e0a96d" stroke="#4e2612" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="46" cy="45" r="24" fill="#e6b072" stroke="#4e2612" stroke-width="3"/>
            <!-- 白いほっぺ -->
            <ellipse cx="46" cy="53" rx="18" ry="13" fill="#fff7e8"/>
            <!-- ハチマキ -->
            <path d="M23 33 Q46 27 69 33 L68 40 Q46 34 24 40 Z" fill="#fff" stroke="#4e2612" stroke-width="2.2"/>
            <path d="M67 34 L77 28 L74 37 L79 40 L67 38 Z" fill="#fff" stroke="#4e2612" stroke-width="1.8" stroke-linejoin="round"/>
            <circle cx="37" cy="43" r="3" fill="#fff7e8"/>
            <circle cx="55" cy="43" r="3" fill="#fff7e8"/>
            <ellipse cx="46" cy="50" rx="4" ry="2.8" fill="#3a1f10"/>
          `;
        case 'boyCap':
          return `
            <path d="M18 92 Q22 64 46 64 Q70 64 74 92 Z" fill="${character.shirt}" stroke="#4e2612" stroke-width="3"/>
            <path d="M26 67 L32 90 M66 67 L60 90" stroke="#2c6eb5" stroke-width="5"/>
            <circle cx="46" cy="46" r="22" fill="#ffd8bc" stroke="#4e2612" stroke-width="3"/>
            <!-- 帽子 -->
            <path d="M23 38 Q26 16 46 16 Q66 16 69 38 Z" fill="#fff8ec" stroke="#4e2612" stroke-width="3"/>
            <path d="M35 16 Q46 12 57 16 L54 34 L38 34 Z" fill="${character.accent}"/>
            <path d="M19 36 Q46 28 73 36 Q66 43 46 41 Q26 43 19 36 Z" fill="${character.accent}" stroke="#4e2612" stroke-width="2.5"/>
          `;
        case 'panda':
          return `
            <path d="M20 92 Q24 64 46 64 Q68 64 72 92 Z" fill="#2f2f2f" stroke="#222" stroke-width="3"/>
            <circle cx="24" cy="24" r="9.5" fill="#2b2b2b" stroke="#1f1f1f" stroke-width="2.5"/>
            <circle cx="68" cy="24" r="9.5" fill="#2b2b2b" stroke="#1f1f1f" stroke-width="2.5"/>
            <ellipse cx="46" cy="46" rx="26" ry="23" fill="#ffffff" stroke="#2b2b2b" stroke-width="3"/>
            <ellipse cx="35" cy="46" rx="7" ry="6" transform="rotate(-18 35 46)" fill="#2b2b2b"/>
            <ellipse cx="57" cy="46" rx="7" ry="6" transform="rotate(18 57 46)" fill="#2b2b2b"/>
            <ellipse cx="46" cy="52" rx="4" ry="2.8" fill="#2b2b2b"/>
          `;
        case 'boyHappi':
          return `
            <path d="M18 92 Q22 64 46 64 Q70 64 74 92 Z" fill="${character.shirt}" stroke="#23415c" stroke-width="3"/>
            <path d="M36 64 L46 84 L56 64" fill="none" stroke="#1b354d" stroke-width="4"/>
            <circle cx="46" cy="44" r="24" fill="#3a2a20" stroke="#2c190e" stroke-width="2.8"/>
            <circle cx="46" cy="46" r="22" fill="#ffd8bc" stroke="#4e2612" stroke-width="2.5"/>
            <path d="M24 39 Q46 28 68 39 Q65 24 46 24 Q27 24 24 39 Z" fill="#3a2a20"/>
            <!-- ねじりハチマキ -->
            <path d="M22 33 Q46 26 70 33 L69 40 Q46 33 23 40 Z" fill="#fff" stroke="#4e2612" stroke-width="2.2"/>
            <path d="M30 31 L36 37 M42 29 L48 36 M54 29 L60 36" stroke="#c8d6e5" stroke-width="2"/>
            <path d="M68 34 L79 29 L75 38 L80 42 L68 39 Z" fill="#fff" stroke="#4e2612" stroke-width="1.8"/>
          `;
        case 'cat':
          return `
            <path d="M19 92 Q23 64 46 64 Q69 64 73 92 Z" fill="${character.accent}" stroke="#23415c" stroke-width="3"/>
            <path d="M20 35 L23 11 L39 26 Z" fill="#fff8e8" stroke="#4e2612" stroke-width="3" stroke-linejoin="round"/>
            <path d="M72 35 L69 11 L53 26 Z" fill="#3a2a20" stroke="#4e2612" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="46" cy="45" r="24" fill="#fff8e8" stroke="#4e2612" stroke-width="3"/>
            <path d="M22 40 Q32 23 44 26 Q42 40 24 44 Z" fill="#f5b041"/>
            <path d="M52 24 Q68 26 70 42 Q56 42 52 24 Z" fill="#3a2a20"/>
            <ellipse cx="46" cy="51" rx="3" ry="2.2" fill="#e67e22"/>
            <path d="M18 48 L29 49 M18 53 L29 52 M74 48 L63 49 M74 53 L63 52" stroke="#4e2612" stroke-width="1.6"/>
          `;
        default: // rabbit
          return `
            <path d="M19 92 Q23 64 46 64 Q69 64 73 92 Z" fill="${character.accent}" stroke="#4e2612" stroke-width="3"/>
            <ellipse cx="32" cy="18" rx="7" ry="18" transform="rotate(-10 32 18)" fill="#fffdf9" stroke="#4e2612" stroke-width="2.8"/>
            <ellipse cx="32" cy="19" rx="3.4" ry="12" transform="rotate(-10 32 19)" fill="#f9b5b5"/>
            <ellipse cx="60" cy="18" rx="7" ry="18" transform="rotate(10 60 18)" fill="#fffdf9" stroke="#4e2612" stroke-width="2.8"/>
            <ellipse cx="60" cy="19" rx="3.4" ry="12" transform="rotate(10 60 19)" fill="#f9b5b5"/>
            <circle cx="46" cy="46" r="24" fill="#fffdf9" stroke="#4e2612" stroke-width="3"/>
            <ellipse cx="46" cy="51" rx="3.2" ry="2.2" fill="#ec7063"/>
          `;
      }
    })();

    const isPanda = character.type === 'panda';
    const isAnimal = character.type === 'shiba' || character.type === 'cat' || character.type === 'rabbit';
    const eyeFill = isPanda ? '#ffffff' : '#2e180c';

    const customFace = this.buildFaceParts(mood, eyeFill, isAnimal || isPanda);
    return `
      <svg viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${body}
        ${customFace}
      </svg>
    `;
  },

  /* 行列ミニレーン用の顔アップ（スプライトシート優先・未設定時はSVGトリミング） */
  buildCustomerFaceSvg(character) {
    if (character && character.spritePath) {
      const sheet = APP_DATA.spriteSheet || { cols: 4, cellWidth: 224, cellHeight: 224, faceViewBoxes: {} };
      const cw = sheet.cellWidth || 224;
      const ch = sheet.cellHeight || 224;
      const totalW = cw * (sheet.cols || 4);
      const vb = (sheet.faceViewBoxes && sheet.faceViewBoxes[character.id]) || '24 20 176 176';
      return `<svg class="queue-sprite-svg" data-char="${character.id}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image href="${character.spritePath}" x="0" y="0" width="${totalW}" height="${ch}" preserveAspectRatio="none" /></svg>`;
    }
    const fullSvg = this.buildCustomerSvg(character, 'calm');
    const viewBox = character.type === 'rabbit' ? '14 0 64 72' : '12 8 68 64';
    return fullSvg.replace('viewBox="0 0 92 92"', `viewBox="${viewBox}"`);
  },

  /* 舟皿中央に大きく重ねる縁取り注文数SVG（白いカプセル枠を廃止） */
  buildOrderNumberSvg(order, strokeColor) {
    const isTwoDigit = order >= 10;
    const numSize = isTwoDigit ? 39 : 46;
    const unitSize = isTwoDigit ? 17 : 20;
    const numX = 50;
    const unitX = isTwoDigit ? 78 : 69;
    return `
      <svg class="order-number-svg" viewBox="0 0 120 62" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(0, 3)" opacity="0.52">
          <text
            x="${numX}"
            y="45"
            text-anchor="middle"
            font-size="${numSize}"
            font-weight="900"
            fill="#260e05"
            stroke="#260e05"
            stroke-width="11"
            stroke-linejoin="round"
            stroke-linecap="round"
            paint-order="stroke fill"
          >${order}</text>
          <text
            x="${unitX}"
            y="43"
            text-anchor="start"
            font-size="${unitSize}"
            font-weight="900"
            fill="#260e05"
            stroke="#260e05"
            stroke-width="6.5"
            stroke-linejoin="round"
            stroke-linecap="round"
            paint-order="stroke fill"
          >個</text>
        </g>
        <text
          x="${numX}"
          y="45"
          text-anchor="middle"
          font-size="${numSize}"
          font-weight="900"
          fill="#ffffff"
          stroke="${strokeColor}"
          stroke-width="10"
          stroke-linejoin="round"
          stroke-linecap="round"
          paint-order="stroke fill"
        >${order}</text>
        <text
          x="${unitX}"
          y="43"
          text-anchor="start"
          font-size="${unitSize}"
          font-weight="900"
          fill="#fff6cf"
          stroke="${strokeColor}"
          stroke-width="6"
          stroke-linejoin="round"
          stroke-linecap="round"
          paint-order="stroke fill"
        >個</text>
      </svg>
    `;
  },

  buildFaceParts(mood, eyeFill = '#2e180c', lowerMouth = false) {
    const my = lowerMouth ? 57 : 55;
    if (mood === 'happy') {
      return `
        <path d="M32 46 Q36 40 40 46" stroke="${eyeFill}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M52 46 Q56 40 60 46" stroke="${eyeFill}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <ellipse cx="29" cy="52" rx="4" ry="2.4" fill="#ff7675" opacity="0.55"/>
        <ellipse cx="63" cy="52" rx="4" ry="2.4" fill="#ff7675" opacity="0.55"/>
        <path d="M39 ${my - 2} Q46 ${my + 10} 53 ${my - 2} Z" fill="#e55039" stroke="#3a1f10" stroke-width="1.8" stroke-linejoin="round"/>
      `;
    }
    if (mood === 'sad') {
      return `
        <path d="M31 41 L40 38" stroke="${eyeFill}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M61 41 L52 38" stroke="${eyeFill}" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="36" cy="46" r="2.8" fill="${eyeFill}"/>
        <circle cx="56" cy="46" r="2.8" fill="${eyeFill}"/>
        <path d="M39 ${my + 5} Q46 ${my - 1} 53 ${my + 5}" stroke="#3a1f10" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M65 44 Q69 51 65 55 Q61 51 65 44 Z" fill="#60a5fa"/>
      `;
    }
    if (mood === 'angry') {
      return `
        <path d="M31 40 L41 44" stroke="${eyeFill}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M61 40 L51 44" stroke="${eyeFill}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="36" cy="47" r="2.8" fill="${eyeFill}"/>
        <circle cx="56" cy="47" r="2.8" fill="${eyeFill}"/>
        <path d="M39 ${my + 6} Q46 ${my - 2} 53 ${my + 6}" stroke="#3a1f10" stroke-width="2.8" fill="none" stroke-linecap="round"/>
        <path d="M66 25 L70 30 L75 26 M70 30 L71 36" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round" fill="none"/>
      `;
    }
    if (mood === 'hurry') {
      return `
        <circle cx="36" cy="46" r="3" fill="${eyeFill}"/>
        <circle cx="56" cy="46" r="3" fill="${eyeFill}"/>
        <ellipse cx="46" cy="${my + 2}" rx="4.5" ry="4" fill="#d9382d" stroke="#3a1f10" stroke-width="1.8"/>
        <path d="M68 32 Q72 39 68 43 Q64 39 68 32 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1"/>
      `;
    }
    // calm
    return `
      <circle cx="36" cy="46" r="3.1" fill="${eyeFill}"/>
      <circle cx="56" cy="46" r="3.1" fill="${eyeFill}"/>
      <circle cx="35" cy="44.8" r="1" fill="${eyeFill === '#ffffff' ? '#222' : '#fff'}"/>
      <circle cx="55" cy="44.8" r="1" fill="${eyeFill === '#ffffff' ? '#222' : '#fff'}"/>
      <ellipse cx="29" cy="52" rx="3.8" ry="2.2" fill="#f08080" opacity="0.45"/>
      <ellipse cx="63" cy="52" rx="3.8" ry="2.2" fill="#f08080" opacity="0.45"/>
      <path d="M40 ${my - 1} Q46 ${my + 6} 52 ${my - 1}" stroke="#3a1f10" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `;
  },
};

/* ============================================================================
   バッジ＆段位判定エンジン（APP_DATA参照・純粋ロジック）
   ============================================================================ */
const BadgeEngine = {
  formatDate(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}/${m}/${d}`;
  },

  getBadgeById(id) {
    return (APP_DATA.badges || []).find((b) => b.id === id) || null;
  },

  getUnlockedCount(records) {
    return Object.keys(records?.unlockedBadges || {}).length;
  },

  getKukuGridCount(records) {
    return Object.keys(records?.badgeStats?.kukuGrid || {}).length;
  },

  getRankInfo(unlockedCount) {
    const ranks = APP_DATA.ranks || [];
    let currentIdx = 0;
    for (let i = 0; i < ranks.length; i++) {
      if (unlockedCount >= ranks[i].min) currentIdx = i;
    }
    const current = ranks[currentIdx] || { min: 0, id: 'apprentice', name: 'たこ焼き見習い', short: '見習い', color: '#8d6e63', icon: '🌱' };
    const next = currentIdx < ranks.length - 1 ? ranks[currentIdx + 1] : null;
    const totalBadges = (APP_DATA.badges || []).length;
    if (!next) {
      return {
        index: currentIdx,
        current,
        next: null,
        unlockedCount,
        totalBadges,
        remaining: 0,
        progressPct: 100,
        isMax: true,
      };
    }
    const span = Math.max(1, next.min - current.min);
    const progressPct = Math.min(100, Math.max(0, Math.round(((unlockedCount - current.min) / span) * 100)));
    return {
      index: currentIdx,
      current,
      next,
      unlockedCount,
      totalBadges,
      remaining: Math.max(0, next.min - unlockedCount),
      progressPct,
      isMax: false,
    };
  },

  getClearedDanCount(records) {
    let count = 0;
    for (let i = 1; i <= 9; i++) {
      if ((records?.stageStars?.[i] || 0) >= 1) count++;
    }
    return count;
  },

  getBadgeProgress(badge, records) {
    const stats = records.badgeStats || StorageManager.createEmptyBadgeStats();
    if (badge.multiTarget) {
      const key = String(badge.multiTarget);
      const targetDef = APP_DATA.multiFactorTargets[key];
      const done = stats.orderFormulas[key] || [];
      const total = targetDef ? targetDef.pairs.length : 2;
      return {
        current: done.length,
        target: total,
        label: `${done.length} / ${total} 式`,
        pct: Math.min(100, Math.round((done.length / total) * 100)),
      };
    }
    if (badge.kukuGridGoal) {
      const c = this.getKukuGridCount(records);
      const t = badge.target || 81;
      return {
        current: Math.min(c, t),
        target: t,
        label: `${Math.min(c, t)} / ${t} マス`,
        pct: Math.min(100, Math.round((c / t) * 100)),
      };
    }
    if (badge.id === 'all_dan_clear') {
      const c = this.getClearedDanCount(records);
      return {
        current: c,
        target: 9,
        label: `${c} / 9 段`,
        pct: Math.min(100, Math.round((c / 9) * 100)),
      };
    }
    if (badge.statKey && badge.target) {
      const c = Number(stats[badge.statKey] || 0);
      return {
        current: Math.min(c, badge.target),
        target: badge.target,
        label: `${Math.min(c, badge.target)} / ${badge.target}`,
        pct: Math.min(100, Math.round((c / badge.target) * 100)),
      };
    }
    return null;
  },

  unlock(records, badgeId) {
    if (records.unlockedBadges[badgeId]) return null;
    const badge = this.getBadgeById(badgeId);
    if (!badge) return null;
    records.unlockedBadges[badgeId] = {
      unlockedAt: this.formatDate(),
      unlockedTime: Date.now(),
    };
    return badge;
  },

  recordDelivery(records, rows, cols, orderedTotal, isOneShotExact, isExact, combo) {
    const stats = records.badgeStats;
    const safeR = Math.min(9, Math.max(1, Math.round(rows)));
    const safeC = Math.min(9, Math.max(1, Math.round(cols)));
    const gridKey = `${safeR}x${safeC}`;
    stats.kukuGrid[gridKey] = (stats.kukuGrid[gridKey] || 0) + 1;

    if (isExact) {
      stats.totalExactEver = (stats.totalExactEver || 0) + 1;
      if (isOneShotExact) {
        stats.oneShotExactTotal = (stats.oneShotExactTotal || 0) + 1;
        if (orderedTotal >= APP_DATA.rules.largeOrderThreshold) {
          stats.bigOneShotDone = true;
        }
        const tKey = String(orderedTotal);
        if (APP_DATA.multiFactorTargets[tKey]) {
          const minF = Math.min(safeR, safeC);
          const maxF = Math.max(safeR, safeC);
          const pairKey = `${minF}x${maxF}`;
          if (APP_DATA.multiFactorTargets[tKey].pairs.includes(pairKey)) {
            if (!Array.isArray(stats.orderFormulas[tKey])) {
              stats.orderFormulas[tKey] = [];
            }
            if (!stats.orderFormulas[tKey].includes(pairKey)) {
              stats.orderFormulas[tKey].push(pairKey);
            }
          }
        }
      } else {
        stats.partialExactTotal = (stats.partialExactTotal || 0) + 1;
      }
      if (combo > stats.maxComboEver) {
        stats.maxComboEver = combo;
      }
    }

    return this.evaluateRealtime(records);
  },

  evaluateRealtime(records) {
    const stats = records.badgeStats;
    const unlocked = [];
    const tryUnlock = (id) => {
      const b = this.unlock(records, id);
      if (b) unlocked.push(b);
    };

    if (stats.maxComboEver >= 5) tryUnlock('combo_5');
    if (stats.maxComboEver >= 10) tryUnlock('combo_10');
    if (stats.maxComboEver >= 20) tryUnlock('combo_20');
    if (stats.maxComboEver >= 30) tryUnlock('combo_30');
    if (stats.maxComboEver >= 50) tryUnlock('combo_50');

    if (stats.partialExactTotal >= 20) tryUnlock('partial_20');
    if (stats.oneShotExactTotal >= 50) tryUnlock('oneshot_total_50');
    if (stats.totalExactEver >= 100) tryUnlock('exact_total_100');
    if (stats.bigOneShotDone) tryUnlock('big_oneshot');

    Object.entries(APP_DATA.multiFactorTargets).forEach(([numKey, targetDef]) => {
      const achieved = stats.orderFormulas[numKey] || [];
      if (targetDef.pairs.every((p) => achieved.includes(p))) {
        tryUnlock(`multi_${numKey}`);
      }
    });

    const kukuCount = this.getKukuGridCount(records);
    if (kukuCount >= 41) tryUnlock('kuku_41');
    if (kukuCount >= 81) tryUnlock('kuku_81');

    return unlocked;
  },

  evaluateStageClear(records, ctx) {
    const stats = records.badgeStats;
    const unlocked = [];
    const tryUnlock = (id) => {
      const b = this.unlock(records, id);
      if (b) unlocked.push(b);
    };

    const diff = ctx.difficulty; // 'easy' | 'normal' | 'hard' | 'custom'
    stats.totalClears = (stats.totalClears || 0) + 1;
    if (diff === 'easy') stats.easyClears = (stats.easyClears || 0) + 1;
    if (diff === 'normal') stats.normalClears = (stats.normalClears || 0) + 1;
    if (diff === 'hard') stats.hardClears = (stats.hardClears || 0) + 1;
    if (ctx.isMaster || ctx.stageId === 10) stats.masterClears = (stats.masterClears || 0) + 1;
    stats.maxOneShotInStage = Math.max(stats.maxOneShotInStage || 0, ctx.oneShotExact || 0);
    stats.maxPopEver = Math.max(stats.maxPopEver || 0, ctx.popularity || 0);
    stats.maxComboEver = Math.max(stats.maxComboEver || 0, ctx.maxCombo || 0);

    // ① 難易度クリア＆人気連動
    tryUnlock('first_open');
    if (diff === 'easy') {
      tryUnlock('clear_easy');
      if (ctx.popularity >= 100) tryUnlock('pop_easy_100');
    }
    if (diff === 'normal') {
      tryUnlock('clear_normal');
      if (ctx.popularity >= 120) tryUnlock('pop_normal_120');
    }
    if (diff === 'hard') {
      tryUnlock('clear_hard');
    }
    if (ctx.isMaster || (!ctx.isMaster && ctx.stageId === 10)) {
      tryUnlock('master_proof');
    }
    if (ctx.popularity >= 200) tryUnlock('legend_line');

    // ② ノーミス・接客テク
    if (ctx.burnt === 0) {
      if (diff === 'easy') tryUnlock('no_burn_easy');
      if (diff === 'normal') tryUnlock('no_burn_normal');
      if (diff === 'hard') tryUnlock('no_burn_hard');
    }
    if (ctx.timeout === 0) {
      if (diff === 'easy') tryUnlock('smile_easy');
      if (diff === 'normal') tryUnlock('smile_normal');
      if (diff === 'hard') tryUnlock('smile_hard');
    }
    if (ctx.over === 0) tryUnlock('no_over');

    // ④ 一発ぴったり名人
    if (ctx.oneShotExact >= 10) tryUnlock('oneshot_10');

    // ⑤ やり込み＆チャレンジ
    if (ctx.sales >= 10000) tryUnlock('sales_10000');
    if (ctx.sales >= 20000) tryUnlock('sales_20000');
    if (this.getClearedDanCount(records) >= 9) tryUnlock('all_dan_clear');
    if (diff === 'hard' && ctx.burnt === 0 && ctx.timeout === 0 && ctx.over === 0) {
      tryUnlock('hard_perfect');
    }

    // 念のためリアルタイム系も再評価
    const rt = this.evaluateRealtime(records);
    rt.forEach((b) => unlocked.push(b));

    return unlocked;
  },

  buildMedalSvg(badge, unlocked = true) {
    const palettes = {
      bronze:  { outer: '#b45309', mid: '#f59e0b', inner: '#fef3c7', rim: '#78350f' },
      silver:  { outer: '#475569', mid: '#cbd5e1', inner: '#f8fafc', rim: '#334155' },
      gold:    { outer: '#b45309', mid: '#fde047', inner: '#fffbeb', rim: '#92400e' },
      rainbow: { outer: '#be185d', mid: '#38bdf8', inner: '#fef9c3', rim: '#6b21a8' },
    };
    const p = unlocked
      ? (palettes[badge.tier] || palettes.bronze)
      : { outer: '#9ca3af', mid: '#d1d5db', inner: '#e5e7eb', rim: '#6b7280' };
    const gradId = `medal-g-${badge.id}-${unlocked ? 'on' : 'off'}`;
    const symbol = unlocked ? badge.icon : '？';
    return `
      <svg class="badge-medal-svg" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${p.mid}" />
            <stop offset="55%" stop-color="${p.inner}" />
            <stop offset="100%" stop-color="${p.outer}" />
          </linearGradient>
        </defs>
        <path d="M22 42 L17 61 L26 56 L32 62 L32 42 Z" fill="${unlocked ? '#d63a2f' : '#9ca3af'}" opacity="${unlocked ? '0.92' : '0.45'}" />
        <path d="M42 42 L47 61 L38 56 L32 62 L32 42 Z" fill="${unlocked ? '#b91c1c' : '#6b7280'}" opacity="${unlocked ? '0.92' : '0.45'}" />
        <circle cx="32" cy="27" r="22" fill="url(#${gradId})" stroke="${p.rim}" stroke-width="3" />
        <circle cx="32" cy="27" r="16.5" fill="none" stroke="${unlocked ? '#ffffff' : '#9ca3af'}" stroke-width="1.8" stroke-dasharray="${unlocked ? 'none' : '3 3'}" opacity="0.85" />
        <text x="32" y="34" text-anchor="middle" font-size="${unlocked ? '20' : '18'}" font-weight="900" fill="${unlocked ? '#3a2210' : '#6b7280'}">${symbol}</text>
      </svg>
    `;
  },
};

/* ============================================================================
   九九たこ焼きマスター メインゲームクラス
   ============================================================================ */
class TakoyakiGame {
  constructor() {
    this.settings = StorageManager.loadSettings();
    this.records = StorageManager.loadRecords();
    this.audio = new AudioEngine();
    this.audio.setConfig(this.settings.muted, this.settings.bgmEnabled);

    // DOM参照
    this.dom = {
      hudSales: document.getElementById('hud-sales'),
      hudRunTotal: document.getElementById('hud-run-total'),
      hudTimerPill: document.getElementById('hud-timer-pill'),
      hudTimer: document.getElementById('hud-timer'),
      hudPopValue: document.getElementById('hud-pop-value'),
      hudPopFill: document.getElementById('hud-pop-fill'),
      hudPopWrap: document.getElementById('hud-pop-bar-wrap'),
      gameApp: document.getElementById('game-app'),
      stallBackdrop: document.getElementById('stall-backdrop'),
      comboBadge: document.getElementById('combo-badge'),
      comboMain: document.getElementById('combo-main'),
      comboSub: document.getElementById('combo-sub'),
      queueList: document.getElementById('queue-list'),
      customersRow: document.getElementById('customers-row'),
      counterTrays: document.getElementById('counter-trays'),
      griddleFrame: document.getElementById('griddle-frame'),
      griddleCanvas: document.getElementById('griddle-canvas'),
      fxCanvas: document.getElementById('fx-canvas'),
      titleMascot: document.getElementById('title-mascot'),
      btnModeNormal: document.getElementById('btn-mode-normal'),
      btnModeMaster: document.getElementById('btn-mode-master'),
      stagePicker: document.getElementById('stage-picker'),
      masterModeInfo: document.getElementById('master-mode-info'),
      titleBest: document.getElementById('title-best'),
      pauseSummary: document.getElementById('pause-summary'),
      clearStars: document.getElementById('clear-stars'),
      clearSubtitle: document.getElementById('clear-subtitle'),
      clearRecordBadge: document.getElementById('clear-record-badge'),
      clearStats: document.getElementById('clear-stats'),
      clearRanking: document.getElementById('clear-ranking'),
      gameoverSubtitle: document.getElementById('gameover-subtitle'),
      gameoverRecordBadge: document.getElementById('gameover-record-badge'),
      gameoverStats: document.getElementById('gameover-stats'),
      gameoverRanking: document.getElementById('gameover-ranking'),
      btnNextStage: document.getElementById('btn-next-stage'),
      btnTitleBadges: document.getElementById('btn-title-badges'),
      titleBadgeRank: document.getElementById('title-badge-rank'),
      titleBadgeCount: document.getElementById('title-badge-count'),
      clearNewBadges: document.getElementById('clear-new-badges'),
      badgeRankSummary: document.getElementById('badge-rank-summary'),
      badgeTabList: document.getElementById('tab-badge-list'),
      badgeTabKuku: document.getElementById('tab-badge-kuku'),
      badgeListView: document.getElementById('badge-list-view'),
      badgeKukuView: document.getElementById('badge-kuku-view'),
      badgeCategoryFilter: document.getElementById('badge-category-filter'),
      badgeGrid: document.getElementById('badge-grid'),
      kukuGridProgress: document.getElementById('kuku-grid-progress'),
      kukuGridWrap: document.getElementById('kuku-grid-wrap'),
      kukuCellDetail: document.getElementById('kuku-cell-detail'),
      badgeToast: document.getElementById('badge-toast'),
      badgeToastIcon: document.getElementById('badge-toast-icon'),
      badgeToastTitle: document.getElementById('badge-toast-title'),
      badgeToastSub: document.getElementById('badge-toast-sub'),
      rankupModal: document.getElementById('rankup-modal'),
      rankupBadgeIcon: document.getElementById('rankup-badge-icon'),
      rankupTransition: document.getElementById('rankup-transition'),
      rankupSub: document.getElementById('rankup-sub'),
      tabRankStage: document.getElementById('tab-rank-stage'),
      tabRankTotal: document.getElementById('tab-rank-total'),
      rankStageFilter: document.getElementById('rank-stage-filter'),
      rankList: document.getElementById('rank-list'),
      howtoCookTime: document.getElementById('howto-cook-time'),
      difficultyPicker: document.getElementById('difficulty-picker'),
      difficultySummary: document.getElementById('difficulty-summary'),
      settingCookTime: document.getElementById('setting-cook-time'),
      settingCookVal: document.getElementById('setting-cook-val'),
      settingBurnTime: document.getElementById('setting-burn-time'),
      settingBurnVal: document.getElementById('setting-burn-val'),
      settingWaitTime: document.getElementById('setting-wait-time'),
      settingWaitVal: document.getElementById('setting-wait-val'),
      settingMaxCustomers: document.getElementById('setting-max-customers'),
      settingMaxCustomersVal: document.getElementById('setting-max-customers-val'),
      settingMuteToggle: document.getElementById('setting-mute-toggle'),
      settingBgmToggle: document.getElementById('setting-bgm-toggle'),
      btnResetRecords: document.getElementById('btn-reset-records'),
      cutinOverlay: document.getElementById('cutin-overlay'),
      cutinBanner: document.getElementById('cutin-banner'),
      cutinEyebrow: document.getElementById('cutin-eyebrow'),
      cutinMain: document.getElementById('cutin-main'),
      cutinSub: document.getElementById('cutin-sub'),
      modals: {
        title: document.getElementById('title-modal'),
        howto: document.getElementById('howto-modal'),
        pause: document.getElementById('pause-modal'),
        settings: document.getElementById('settings-modal'),
        ranking: document.getElementById('ranking-modal'),
        badges: document.getElementById('badges-modal'),
        clear: document.getElementById('clear-modal'),
        gameover: document.getElementById('gameover-modal'),
        iosInstall: document.getElementById('ios-install-modal'),
      },
    };

    this.gCtx = this.dom.griddleCanvas.getContext('2d');
    this.fxCtx = this.dom.fxCanvas.getContext('2d');

    // ゲーム状態
    this.state = 'TITLE'; // TITLE | INTRO | PLAYING | PAUSED | CLEAR | CLOSING | GAMEOVER
    this.cutinTimers = [];
    this.returnModalFromSettings = 'title';
    this.badgeTab = 'list'; // 'list' | 'kuku'
    this.badgeCategory = 'all';
    this.badgeToastQueue = [];
    this.badgeToastActive = false;
    this.badgeToastTimer = null;
    this.pendingRankUp = null;
    this.gameMode = this.settings.gameMode === 'master' ? 'master' : 'normal';
    this.currentMode = this.gameMode;
    this.selectedStageId = 1;
    this.currentStage = this.buildStageConfig(this.currentMode, 1);
    this.rankingTab = 'stage'; // 'stage' | 'total'
    this.rankingStageId = this.gameMode === 'master' ? 'master' : 1;

    this.sales = 0;
    this.runTotalSales = 0;
    this.runStartStage = 1;
    this.runStagesCleared = 0;
    this.runTotalRecorded = false;
    this.timeRemaining = APP_DATA.rules.stageDuration;
    this.lastTimerSecond = APP_DATA.rules.stageDuration;
    this.popularity = APP_DATA.rules.popularityInitial;
    this.stats = { exact: 0, oneShotExact: 0, over: 0, under: 0, timeout: 0, burnt: 0, combo: 0, maxCombo: 0 };

    this.blocks = [];       // 鉄板上のたこ焼きブロック
    this.nextBlockId = 1;
    this.gridOwner = this.createEmptyGrid();

    // 5つの客席スロット
    this.slots = Array.from({ length: APP_DATA.rules.maxCustomerSlots }, (_, idx) => ({
      index: idx,
      customer: null,
      order: 0,           // 残り必要数（初期値＝注文総数）
      orderTotal: 0,      // 元の注文総数
      deliveredBalls: 0,  // すでに途中投入された累計個数
      partialBubbleTimer: 0,
      waitRemaining: 0,
      waitMax: this.settings.waitTime,
      mood: 'calm',
      bubble: '',
      bubbleType: '',
      leaving: null, // 'happy' | 'sad' | null
      leavingTimer: 0,
      spawnCooldown: 0.6 + idx * 0.5,
      servedBalls: 0,
      servedTimer: 0,
      oneShotTimer: 0,
      elCustomer: null,
      elTray: null,
      elWaitFill: null,
    }));

    // パーティクル & フローティングテキスト & コンボ演出
    this.steamParticles = [];
    this.fxParticles = [];
    this.popups = [];
    this.comboFlashAlpha = 0;
    this.comboBreakTimer = null;

    // ポインタ操作状態
    this.pointerMode = null; // 'select' | 'dragBlock' | null
    this.activePointerId = null;
    this.selection = null;   // { startR, startC, endR, endC, r0, c0, r1, c1, valid, reason }
    this.dragBlock = null;   // { block, px, py, offsetY, hoverSlot }
    this.isTouchPointer = false;
    this.hoverReadyBlockId = null;

    // 鉄板ジオメトリ（リサイズ時に再計算）
    this.layout = {
      width: 360,
      height: 280,
      border: 14,
      cellSize: 28,
      originX: 14,
      originY: 14,
      canvasRect: { left: 0, top: 0, width: 360, height: 280 },
      dpr: 1,
    };

    // ループ管理
    this.lastFrameTime = performance.now();
    this.resetConfirmArmed = false;
    this.charQueueIndex = 0;
    this.orderBag = [];
    this.lastOrderValue = null;
    this.customerQueue = [];

    this.initStaticDom();
    this.bindEvents();
    this.resizeCanvases();
    this.renderStagePicker();
    this.syncSettingsUI();
    this.updateHud();
    this.loop(performance.now());
  }

  createEmptyGrid() {
    return Array.from({ length: APP_DATA.grid.rows }, () => Array(APP_DATA.grid.cols).fill(0));
  }

  preloadCustomerSprites() {
    this.spriteImages = [];
    APP_DATA.customers.forEach((customer) => {
      if (!customer.spritePath) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = customer.spritePath;
      this.spriteImages.push(img);
    });
  }

  initStaticDom() {
    this.preloadCustomerSprites();
    this.dom.stallBackdrop.innerHTML = SvgArtFactory.buildBackdropSvg();
    this.dom.titleMascot.innerHTML = SvgArtFactory.buildMascotSvg();
    this.renderQueueDom();

    // 5つの客席DOMと舟皿DOMを生成
    this.dom.customersRow.innerHTML = '';
    this.dom.counterTrays.innerHTML = '';
    this.slots.forEach((slot) => {
      const custSlot = document.createElement('div');
      custSlot.className = 'customer-slot';
      custSlot.dataset.slot = String(slot.index);
      slot.elCustomer = custSlot;
      this.dom.customersRow.appendChild(custSlot);

      const traySlot = document.createElement('div');
      traySlot.className = 'tray-slot is-empty';
      traySlot.dataset.slot = String(slot.index);
      traySlot.innerHTML = SvgArtFactory.buildTraySvg();
      slot.elTray = traySlot;
      this.dom.counterTrays.appendChild(traySlot);
    });
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resizeCanvases());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.resizeCanvases(), 160);
    });

    // 鉄板ポインタ操作
    const canvas = this.dom.griddleCanvas;
    canvas.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    window.addEventListener('pointermove', (e) => this.onPointerMove(e));
    window.addEventListener('pointerup', (e) => this.onPointerUp(e));
    window.addEventListener('pointercancel', (e) => this.onPointerCancel(e));

    // モード選択（ふつう / 九九マスター）
    this.dom.btnModeNormal.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.setGameMode('normal');
    });

    this.dom.btnModeMaster.addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.setGameMode('master');
    });

    // ボタン類
    document.getElementById('btn-start').addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      const startId = this.gameMode === 'master' ? 1 : this.selectedStageId;
      this.startStage(startId, { resetRun: true, mode: this.gameMode });
    });

    document.getElementById('btn-pause').addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      if (this.state === 'PLAYING') this.openPause();
    });

    document.getElementById('btn-resume').addEventListener('click', () => {
      this.audio.playClick();
      this.resumeGame();
    });

    document.getElementById('btn-pause-restart').addEventListener('click', () => {
      this.audio.playClick();
      this.finalizePendingRunIfNeeded(this.currentStage.id);
      const restartId = this.currentMode === 'master' ? 1 : this.currentStage.id;
      this.startStage(restartId, { resetRun: true, mode: this.currentMode });
    });

    document.getElementById('btn-pause-settings').addEventListener('click', () => {
      this.audio.playClick();
      this.openSettings('pause');
    });

    document.getElementById('btn-pause-title').addEventListener('click', () => {
      this.audio.playClick();
      this.finalizePendingRunIfNeeded(this.currentStage.id);
      this.goToTitle();
    });

    document.getElementById('btn-title-ranking').addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.openRankingModal('stage', this.gameMode === 'master' ? 'master' : this.selectedStageId);
    });

    document.getElementById('btn-ranking-close').addEventListener('click', () => {
      this.audio.playClick();
      this.closeRankingModal();
    });

    this.dom.tabRankStage.addEventListener('click', () => {
      this.audio.playClick();
      this.rankingTab = 'stage';
      this.renderRankingModal();
    });

    this.dom.tabRankTotal.addEventListener('click', () => {
      this.audio.playClick();
      this.rankingTab = 'total';
      this.renderRankingModal();
    });

    if (this.dom.btnTitleBadges) {
      this.dom.btnTitleBadges.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playClick();
        this.openBadgesModal('list');
      });
    }

    const btnTitleHowto = document.getElementById('btn-title-howto');
    if (btnTitleHowto) {
      btnTitleHowto.addEventListener('click', () => {
        this.audio.unlock();
        this.audio.playClick();
        this.closeAllModals();
        if (this.dom.modals.howto) {
          this.dom.modals.howto.classList.add('is-open');
        }
      });
    }

    const btnHowtoClose = document.getElementById('btn-howto-close');
    if (btnHowtoClose) {
      btnHowtoClose.addEventListener('click', () => {
        this.audio.playClick();
        if (this.dom.modals.howto) {
          this.dom.modals.howto.classList.remove('is-open');
        }
        this.dom.modals.title.classList.add('is-open');
      });
    }

    const btnBadgesClose = document.getElementById('btn-badges-close');
    if (btnBadgesClose) {
      btnBadgesClose.addEventListener('click', () => {
        this.audio.playClick();
        this.closeBadgesModal();
      });
    }

    if (this.dom.badgeTabList) {
      this.dom.badgeTabList.addEventListener('click', () => {
        this.audio.playClick();
        this.badgeTab = 'list';
        this.renderBadgesModal();
      });
    }

    if (this.dom.badgeTabKuku) {
      this.dom.badgeTabKuku.addEventListener('click', () => {
        this.audio.playClick();
        this.badgeTab = 'kuku';
        this.renderBadgesModal();
      });
    }

    const btnRankupClose = document.getElementById('btn-rankup-close');
    if (btnRankupClose) {
      btnRankupClose.addEventListener('click', () => {
        this.audio.playClick();
        this.closeRankUpPopup();
      });
    }

    document.getElementById('btn-title-settings').addEventListener('click', () => {
      this.audio.unlock();
      this.audio.playClick();
      this.openSettings('title');
    });

    document.getElementById('btn-settings-close').addEventListener('click', () => {
      this.audio.playClick();
      this.closeSettings();
    });

    if (this.dom.difficultyPicker) {
      this.dom.difficultyPicker.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-difficulty]');
        if (!btn) return;
        this.audio.unlock();
        this.audio.playClick();
        this.applyDifficultyPreset(btn.dataset.difficulty);
      });
    }

    const onCustomSliderChange = () => {
      this.settings.difficulty = this.detectDifficultyId();
      StorageManager.saveSettings(this.settings);
      this.syncDifficultyUI();
    };

    this.dom.settingCookTime.addEventListener('input', (e) => {
      this.settings.cookTime = StorageManager.clampStep(
        e.target.value,
        APP_DATA.rules.minCookTime,
        APP_DATA.rules.maxCookTime,
        0.5,
        APP_DATA.rules.defaultCookTime
      );
      this.dom.settingCookVal.textContent = `${this.settings.cookTime}秒`;
      if (this.dom.howtoCookTime) {
        this.dom.howtoCookTime.textContent = `${this.settings.cookTime}秒`;
      }
      onCustomSliderChange();
    });

    this.dom.settingBurnTime.addEventListener('input', (e) => {
      this.settings.burnTime = Number(e.target.value);
      this.dom.settingBurnVal.textContent = `${this.settings.burnTime}秒`;
      onCustomSliderChange();
    });

    this.dom.settingWaitTime.addEventListener('input', (e) => {
      this.settings.waitTime = Number(e.target.value);
      this.dom.settingWaitVal.textContent = `${this.settings.waitTime}秒`;
      onCustomSliderChange();
    });

    this.dom.settingMaxCustomers.addEventListener('input', (e) => {
      this.settings.maxCustomers = Number(e.target.value);
      this.dom.settingMaxCustomersVal.textContent = `${this.settings.maxCustomers}人`;
      onCustomSliderChange();
    });

    this.dom.settingMuteToggle.addEventListener('click', () => {
      this.audio.unlock();
      this.settings.muted = !this.settings.muted;
      this.audio.setConfig(this.settings.muted, this.settings.bgmEnabled);
      StorageManager.saveSettings(this.settings);
      this.syncSettingsUI();
      if (!this.settings.muted) this.audio.playClick();
    });

    this.dom.settingBgmToggle.addEventListener('click', () => {
      this.audio.unlock();
      this.settings.bgmEnabled = !this.settings.bgmEnabled;
      this.audio.setConfig(this.settings.muted, this.settings.bgmEnabled);
      StorageManager.saveSettings(this.settings);
      this.syncSettingsUI();
      this.audio.playClick();
    });

    this.dom.btnResetRecords.addEventListener('click', () => {
      if (!this.resetConfirmArmed) {
        this.resetConfirmArmed = true;
        this.dom.btnResetRecords.textContent = '本当にリセットする？';
        setTimeout(() => {
          this.resetConfirmArmed = false;
          this.dom.btnResetRecords.textContent = '記録をリセット';
        }, 3500);
        return;
      }
      this.resetConfirmArmed = false;
      this.dom.btnResetRecords.textContent = '記録をリセット';
      this.records = StorageManager.resetRecords();
      this.selectedStageId = 1;
      this.renderStagePicker();
      this.audio.playClick();
    });

    document.getElementById('btn-next-stage').addEventListener('click', () => {
      this.audio.playClick();
      const next = this.currentMode === 'master'
        ? this.currentStage.id + 1
        : Math.min(APP_DATA.stages.length, this.currentStage.id + 1);
      this.startStage(next, { resetRun: false, mode: this.currentMode });
    });

    document.getElementById('btn-clear-replay').addEventListener('click', () => {
      this.audio.playClick();
      this.finalizePendingRunIfNeeded(this.currentStage.id);
      const replayId = this.currentMode === 'master' ? 1 : this.currentStage.id;
      this.startStage(replayId, { resetRun: true, mode: this.currentMode });
    });

    document.getElementById('btn-clear-title').addEventListener('click', () => {
      this.audio.playClick();
      this.finalizePendingRunIfNeeded(this.currentStage.id);
      this.goToTitle();
    });

    document.getElementById('btn-retry').addEventListener('click', () => {
      this.audio.playClick();
      const retryId = this.currentMode === 'master' ? 1 : this.currentStage.id;
      this.startStage(retryId, { resetRun: true, mode: this.currentMode });
    });

    document.getElementById('btn-gameover-title').addEventListener('click', () => {
      this.audio.playClick();
      this.goToTitle();
    });

    // キーボードショートカット（Escで一時停止・モーダル閉じ）
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.dom.modals.settings.classList.contains('is-open')) {
          this.closeSettings();
        } else if (this.dom.modals.ranking.classList.contains('is-open')) {
          this.closeRankingModal();
        } else if (this.state === 'PLAYING') {
          this.openPause();
        } else if (this.state === 'PAUSED') {
          this.resumeGame();
        }
      }
    });

    // 非表示になったら自動で一時停止
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'PLAYING') {
        this.openPause();
      }
    });
  }

  /* 鉄板 & 演出キャンバスの正確なレスポンシブリサイズ */
  resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    // オーバーレイFXキャンバス
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    this.dom.fxCanvas.width = Math.max(1, Math.floor(vw * dpr));
    this.dom.fxCanvas.height = Math.max(1, Math.floor(vh * dpr));
    this.dom.fxCanvas.style.width = `${vw}px`;
    this.dom.fxCanvas.style.height = `${vh}px`;
    this.fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 鉄板キャンバス（画面下部に密着配置し、余った縦スペースを上部のお客さん・行列に活用）
    const appRect = this.dom.gameApp.getBoundingClientRect();
    const appW = Math.max(240, appRect.width || vw);
    const appH = Math.max(320, appRect.height || vh);
    const isShortLandscape = vw > vh && appH <= 540;
    const isWide = appW >= 720;

    // 上部エリア（ひさし・HUD・行列・お客さん・提供台）に最低限必要な高さを確保
    const minTopH = isShortLandscape ? 152 : (isWide ? 316 : 292);
    const maxGriddleRatio = isShortLandscape ? 0.62 : 0.62;
    const maxGriddleAreaH = Math.max(170, Math.min(appH - minTopH, Math.round(appH * maxGriddleRatio)));
    const areaPadX = isWide ? 16 : 6;
    const areaPadY = isShortLandscape ? 7 : (isWide ? 11 : 9);

    const availW = Math.max(180, appW - areaPadX);
    const availH = Math.max(160, maxGriddleAreaH - areaPadY);

    const border = Math.max(6, Math.min(11, Math.round(Math.min(availW, availH) * 0.02)));
    const cellW = (availW - border * 2) / APP_DATA.grid.cols;
    const cellH = (availH - border * 2) / APP_DATA.grid.rows;
    const cellSize = Math.floor(Math.min(cellW, cellH));

    const boardW = cellSize * APP_DATA.grid.cols + border * 2;
    const boardH = cellSize * APP_DATA.grid.rows + border * 2;

    const canvas = this.dom.griddleCanvas;
    canvas.width = Math.max(1, Math.floor(boardW * dpr));
    canvas.height = Math.max(1, Math.floor(boardH * dpr));
    canvas.style.width = `${boardW}px`;
    canvas.style.height = `${boardH}px`;
    this.gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = canvas.getBoundingClientRect();
    this.layout = {
      width: boardW,
      height: boardH,
      border,
      cellSize,
      originX: border,
      originY: border,
      canvasRect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      dpr,
    };
  }

  refreshCanvasRect() {
    const r = this.dom.griddleCanvas.getBoundingClientRect();
    this.layout.canvasRect = { left: r.left, top: r.top, width: r.width, height: r.height };
  }

  /* ============================================================================
     画面遷移・モーダル制御
     ============================================================================ */
  closeAllModals() {
    Object.values(this.dom.modals).forEach((el) => el.classList.remove('is-open'));
    if (this.dom.rankupModal) {
      this.dom.rankupModal.classList.remove('is-open');
    }
  }

  setGameMode(mode) {
    this.gameMode = mode === 'master' ? 'master' : 'normal';
    this.settings.gameMode = this.gameMode;
    StorageManager.saveSettings(this.settings);
    this.renderStagePicker();
  }

  buildStageConfig(mode, stageId) {
    const safeId = Math.max(1, Math.floor(Number(stageId) || 1));
    if (mode === 'master') {
      const m = APP_DATA.masterMode;
      return {
        id: safeId,
        name: `STAGE ${safeId}`,
        danLabel: m.danLabel,
        subtitle: m.subtitle,
        spawnDelayMin: Math.max(m.spawnDelayMinFloor, m.spawnDelayMinStart - (safeId - 1) * m.spawnDelayMinStep),
        spawnDelayMax: Math.max(m.spawnDelayMaxFloor, m.spawnDelayMaxStart - (safeId - 1) * m.spawnDelayMaxStep),
        orderPool: [...APP_DATA.kukuPool],
        heavyChance: Math.min(m.heavyChanceMax, m.heavyChanceStart + (safeId - 1) * m.heavyChanceStep),
      };
    }
    return APP_DATA.stages.find((s) => s.id === safeId) || APP_DATA.stages[0];
  }

  formatTotalRangeLabel(entry) {
    const range = entry.startStage === entry.endStage
      ? `ST${entry.endStage}`
      : `ST${entry.startStage}〜${entry.endStage}`;
    return entry.mode === 'master' ? `マスター ${range}` : range;
  }

  renderStagePicker() {
    const isMaster = this.gameMode === 'master';
    this.dom.btnModeNormal.classList.toggle('is-active', !isMaster);
    this.dom.btnModeNormal.setAttribute('aria-pressed', String(!isMaster));
    this.dom.btnModeMaster.classList.toggle('is-active', isMaster);
    this.dom.btnModeMaster.setAttribute('aria-pressed', String(isMaster));
    this.dom.stagePicker.classList.toggle('is-hidden', isMaster);
    this.dom.masterModeInfo.classList.toggle('is-hidden', !isMaster);

    const picker = this.dom.stagePicker;
    picker.innerHTML = '';
    APP_DATA.stages.forEach((st) => {
      const unlocked = st.id <= this.records.unlockedStage;
      const stars = this.records.stageStars[st.id] || 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `stage-btn${st.id === this.selectedStageId ? ' is-selected' : ''}`;
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <span class="stage-btn-num">${unlocked ? `ST${st.id}` : '🔒'}</span>
        <span class="stage-btn-dan">${unlocked ? st.danLabel : ''}</span>
        <span class="stage-btn-stars">${unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : ''}</span>
      `;
      btn.setAttribute('aria-label', `${st.name} ${st.danLabel} ${unlocked ? '' : 'ロック中'}`);
      btn.addEventListener('click', () => {
        if (!unlocked) return;
        this.audio.unlock();
        this.audio.playClick();
        this.selectedStageId = st.id;
        this.renderStagePicker();
      });
      picker.appendChild(btn);
    });

    const totalTop = this.getTotalRankings()[0];
    if (isMaster) {
      const masterTop = this.getMasterRankings()[0];
      if (masterTop || totalTop) {
        const mBest = masterTop ? `${masterTop.sales.toLocaleString()}円` : '---';
        const totalBest = totalTop ? `${totalTop.sales.toLocaleString()}円` : '---';
        this.dom.titleBest.textContent = `マスター${APP_DATA.rules.stageDuration}秒ベスト: ${mBest} ・ 総売上ベスト: ${totalBest}`;
      } else {
        this.dom.titleBest.textContent = `1ステージ${APP_DATA.rules.stageDuration}秒・最初から全段出題＆エンドレス`;
      }
    } else {
      const stTop = this.getStageRankings(this.selectedStageId)[0];
      if (stTop || totalTop) {
        const stBest = stTop ? `${stTop.sales.toLocaleString()}円` : '---';
        const totalBest = totalTop ? `${totalTop.sales.toLocaleString()}円` : '---';
        this.dom.titleBest.textContent =
          `ST${this.selectedStageId}ベスト: ${stBest} ・ 総売上ベスト: ${totalBest}`;
      } else {
        this.dom.titleBest.textContent = `1ステージ${APP_DATA.rules.stageDuration}秒・全${APP_DATA.stages.length}ステージ`;
      }
    }
    this.updateTitleBadgeButton();
  }

  updateTitleBadgeButton() {
    if (!this.dom.btnTitleBadges) return;
    const count = BadgeEngine.getUnlockedCount(this.records);
    const total = (APP_DATA.badges || []).length;
    const rankInfo = BadgeEngine.getRankInfo(count);
    if (this.dom.titleBadgeRank) {
      this.dom.titleBadgeRank.textContent = `${rankInfo.current.icon} ${rankInfo.current.name}`;
    }
    if (this.dom.titleBadgeCount) {
      this.dom.titleBadgeCount.textContent = `${count}/${total}`;
    }
  }

  openBadgesModal(tab = 'list') {
    this.badgeTab = tab;
    this.renderBadgesModal();
    this.closeAllModals();
    this.dom.modals.badges.classList.add('is-open');
  }

  closeBadgesModal() {
    this.dom.modals.badges.classList.remove('is-open');
    this.dom.modals.title.classList.add('is-open');
  }

  renderBadgesModal() {
    const unlockedCount = BadgeEngine.getUnlockedCount(this.records);
    const rankInfo = BadgeEngine.getRankInfo(unlockedCount);

    // 上部段位サマリー＆プログレスバー
    if (this.dom.badgeRankSummary) {
      const nextText = rankInfo.isMax
        ? '最高段位に到達！全制覇をめざそう！'
        : `次の段位「${rankInfo.next.name}」まで あと <strong>${rankInfo.remaining}個</strong>`;
      this.dom.badgeRankSummary.innerHTML = `
        <div class="rank-summary-top">
          <div class="rank-emblem" style="--rank-color: ${rankInfo.current.color}">
            <span class="rank-emblem-icon">${rankInfo.current.icon}</span>
          </div>
          <div class="rank-summary-info">
            <span class="rank-summary-label">現在の段位</span>
            <strong class="rank-summary-name" style="color: ${rankInfo.current.color}">${rankInfo.current.name}</strong>
            <span class="rank-summary-count">獲得バッジ <strong>${unlockedCount}</strong> / ${rankInfo.totalBadges}</span>
          </div>
        </div>
        <div class="rank-progress-wrap">
          <div class="rank-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${rankInfo.progressPct}">
            <div class="rank-progress-fill" style="width: ${rankInfo.progressPct}%; background: ${rankInfo.current.color};"></div>
          </div>
          <p class="rank-progress-text">${nextText}</p>
        </div>
      `;
    }

    const isList = this.badgeTab === 'list';
    if (this.dom.badgeTabList) {
      this.dom.badgeTabList.classList.toggle('is-active', isList);
      this.dom.badgeTabList.setAttribute('aria-selected', String(isList));
    }
    if (this.dom.badgeTabKuku) {
      this.dom.badgeTabKuku.classList.toggle('is-active', !isList);
      this.dom.badgeTabKuku.setAttribute('aria-selected', String(!isList));
    }
    if (this.dom.badgeListView) {
      this.dom.badgeListView.classList.toggle('is-hidden', !isList);
    }
    if (this.dom.badgeKukuView) {
      this.dom.badgeKukuView.classList.toggle('is-hidden', isList);
    }

    if (isList) {
      this.renderBadgeCategoryFilter();
      this.renderBadgeGrid();
    } else {
      this.renderKukuGridChart();
    }
  }

  renderBadgeCategoryFilter() {
    if (!this.dom.badgeCategoryFilter) return;
    const cats = APP_DATA.badgeCategories || [];
    this.dom.badgeCategoryFilter.innerHTML = '';
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `badge-cat-btn${cat.id === this.badgeCategory ? ' is-active' : ''}`;
      const list = cat.id === 'all'
        ? APP_DATA.badges
        : APP_DATA.badges.filter((b) => b.category === cat.id);
      const got = list.filter((b) => Boolean(this.records.unlockedBadges[b.id])).length;
      btn.textContent = `${cat.label} (${got}/${list.length})`;
      btn.addEventListener('click', () => {
        this.audio.playClick();
        this.badgeCategory = cat.id;
        this.renderBadgeCategoryFilter();
        this.renderBadgeGrid();
      });
      this.dom.badgeCategoryFilter.appendChild(btn);
    });
  }

  renderBadgeGrid() {
    if (!this.dom.badgeGrid) return;
    const items = this.badgeCategory === 'all'
      ? APP_DATA.badges
      : APP_DATA.badges.filter((b) => b.category === this.badgeCategory);

    this.dom.badgeGrid.innerHTML = items.map((badge) => {
      const entry = this.records.unlockedBadges[badge.id];
      const unlocked = Boolean(entry);
      const prog = !unlocked ? BadgeEngine.getBadgeProgress(badge, this.records) : null;
      const metaHtml = unlocked
        ? `<span class="badge-date">獲得日 ${entry.unlockedAt || '---'}</span>`
        : `<span class="badge-hint">${badge.desc}</span>${prog ? `<div class="badge-mini-prog"><div class="badge-mini-track"><div class="badge-mini-fill" style="width:${prog.pct}%"></div></div><span class="badge-mini-label">${prog.label}</span></div>` : `<span class="badge-cond">${badge.condition}</span>`}`;
      return `
        <article class="badge-card ${unlocked ? `is-unlocked is-tier-${badge.tier}` : 'is-locked'}">
          <div class="badge-medal-wrap">${BadgeEngine.buildMedalSvg(badge, unlocked)}</div>
          <div class="badge-card-body">
            <h3 class="badge-card-name">${badge.name}</h3>
            ${metaHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  renderKukuGridChart() {
    if (!this.dom.kukuGridWrap) return;
    const grid = this.records.badgeStats?.kukuGrid || {};
    const doneCount = Object.keys(grid).length;
    if (this.dom.kukuGridProgress) {
      const pct = Math.round((doneCount / 81) * 100);
      this.dom.kukuGridProgress.innerHTML = `
        <div class="kuku-prog-head">
          <span>達成 <strong>${doneCount}</strong> / 81 マス（${pct}%）</span>
          <span class="kuku-prog-note">マスをタップして回数を確認</span>
        </div>
        <div class="rank-progress-track">
          <div class="rank-progress-fill kuku-fill" style="width:${pct}%"></div>
        </div>
      `;
    }

    const parts = ['<div class="kuku-grid-table" role="grid" aria-label="九九81マス焼成図鑑">'];
    parts.push('<div class="kuku-cell kuku-corner">×</div>');
    for (let c = 1; c <= 9; c++) {
      parts.push(`<div class="kuku-cell kuku-head">${c}</div>`);
    }
    for (let r = 1; r <= 9; r++) {
      parts.push(`<div class="kuku-cell kuku-head">${r}</div>`);
      for (let c = 1; c <= 9; c++) {
        const key = `${r}x${c}`;
        const count = grid[key] || 0;
        const lv = count >= 10 ? 3 : count >= 3 ? 2 : count >= 1 ? 1 : 0;
        const prod = r * c;
        parts.push(
          `<button type="button" class="kuku-cell kuku-data is-lv-${lv}" data-r="${r}" data-c="${c}" data-count="${count}" aria-label="${r}かける${c}は${prod} ${count > 0 ? `${count}回提供済み` : '未達成'}">${prod}</button>`
        );
      }
    }
    parts.push('</div>');
    this.dom.kukuGridWrap.innerHTML = parts.join('');

    this.dom.kukuGridWrap.querySelectorAll('.kuku-data').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.audio.playClick();
        const r = Number(btn.dataset.r);
        const c = Number(btn.dataset.c);
        const count = Number(btn.dataset.count);
        this.dom.kukuGridWrap.querySelectorAll('.kuku-data.is-selected').forEach((el) => el.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (this.dom.kukuCellDetail) {
          this.dom.kukuCellDetail.innerHTML = count > 0
            ? `<strong>${r} × ${c} = ${r * c}</strong>　焼いて提供：<strong>${count}回</strong> ✨`
            : `<strong>${r} × ${c} = ${r * c}</strong>　まだ焼いていません。鉄板で ${r}×${c} を作ってみよう！`;
        }
      });
    });

    if (this.dom.kukuCellDetail) {
      this.dom.kukuCellDetail.textContent = doneCount >= 81
        ? '🎉 全81マス完全制覇！おめでとうございます！'
        : 'マスをタップすると、その掛け算を焼いた回数が表示されます。';
    }
  }

  enqueueBadgeToasts(badges) {
    if (!Array.isArray(badges) || badges.length === 0) return;
    badges.forEach((b) => this.badgeToastQueue.push(b));
    if (!this.badgeToastActive) {
      this.showNextBadgeToast();
    }
  }

  showNextBadgeToast() {
    if (!this.dom.badgeToast) return;
    const next = this.badgeToastQueue.shift();
    if (!next) {
      this.badgeToastActive = false;
      this.dom.badgeToast.classList.remove('is-visible');
      return;
    }
    this.badgeToastActive = true;
    if (this.dom.badgeToastIcon) this.dom.badgeToastIcon.textContent = next.icon;
    if (this.dom.badgeToastTitle) this.dom.badgeToastTitle.textContent = `バッジ獲得！ ${next.name}`;
    if (this.dom.badgeToastSub) this.dom.badgeToastSub.textContent = next.condition;
    this.dom.badgeToast.classList.remove('is-hidden', 'is-visible');
    void this.dom.badgeToast.offsetWidth;
    this.dom.badgeToast.classList.add('is-visible');
    this.audio.playBadgeUnlock();

    clearTimeout(this.badgeToastTimer);
    this.badgeToastTimer = setTimeout(() => {
      this.dom.badgeToast.classList.remove('is-visible');
      this.badgeToastTimer = setTimeout(() => {
        this.showNextBadgeToast();
      }, 280);
    }, 2600);
  }

  showRankUpPopup(fromRank, toRank) {
    if (!this.dom.rankupModal) return;
    if (this.dom.rankupBadgeIcon) this.dom.rankupBadgeIcon.textContent = toRank.icon;
    if (this.dom.rankupTransition) {
      this.dom.rankupTransition.innerHTML = `<span class="rankup-from">${fromRank.name}</span><span class="rankup-arrow">→</span><span class="rankup-to" style="color:${toRank.color}">${toRank.name}</span>`;
    }
    if (this.dom.rankupSub) {
      this.dom.rankupSub.textContent = toRank.id === 'dan10'
        ? 'ついに最高段位に到達！九九たこ焼きの伝説だ！！'
        : 'おめでとう！バッジを集めて次の段位をめざそう！';
    }
    this.dom.rankupModal.classList.add('is-open');
    this.audio.playRankUp();
    this.spawnCelebrationConfetti();
    this.spawnComboConfetti(72);
  }

  closeRankUpPopup() {
    if (!this.dom.rankupModal) return;
    this.dom.rankupModal.classList.remove('is-open');
  }

  openRankingModal(tab = 'stage', stageId = null) {
    this.rankingTab = tab;
    if (stageId !== null) this.rankingStageId = stageId;
    this.renderRankingModal();
    this.closeAllModals();
    this.dom.modals.ranking.classList.add('is-open');
  }

  closeRankingModal() {
    this.closeAllModals();
    this.renderStagePicker();
    this.dom.modals.title.classList.add('is-open');
  }

  renderRankingModal() {
    const isStage = this.rankingTab === 'stage';
    this.dom.tabRankStage.classList.toggle('is-active', isStage);
    this.dom.tabRankStage.setAttribute('aria-selected', String(isStage));
    this.dom.tabRankTotal.classList.toggle('is-active', !isStage);
    this.dom.tabRankTotal.setAttribute('aria-selected', String(!isStage));
    this.dom.rankStageFilter.classList.toggle('is-hidden', !isStage);

    if (isStage) {
      const masterActive = this.rankingStageId === 'master';
      const masterChip = `
        <button
          type="button"
          class="rank-stage-btn is-master${masterActive ? ' is-active' : ''}"
          data-rank-stage="master"
        >九九マスター（全段）</button>
      `;
      const stageChips = APP_DATA.stages.map((st) => `
        <button
          type="button"
          class="rank-stage-btn${st.id === this.rankingStageId ? ' is-active' : ''}"
          data-rank-stage="${st.id}"
        >ST${st.id}<br/>${st.danLabel}</button>
      `).join('');
      this.dom.rankStageFilter.innerHTML = masterChip + stageChips;

      this.dom.rankStageFilter.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.audio.playClick();
          this.rankingStageId = btn.dataset.rankStage === 'master'
            ? 'master'
            : Number(btn.dataset.rankStage);
          this.renderRankingModal();
        });
      });

      if (masterActive) {
        const list = this.getMasterRankings();
        if (list.length === 0) {
          this.dom.rankList.innerHTML = `<p class="rank-empty">九九マスターモードの記録はまだありません</p>`;
          return;
        }
        this.dom.rankList.innerHTML = list.map((entry, idx) => {
          const stLabel = entry.stageId ? `ST${entry.stageId} ・ ` : '';
          return this.buildRankRowHtml(
            idx + 1,
            entry.sales,
            `${stLabel}ぴったり${entry.exact}回 ・ ${entry.date}`,
            false,
            false
          );
        }).join('');
        return;
      }

      const list = this.getStageRankings(this.rankingStageId);
      if (list.length === 0) {
        this.dom.rankList.innerHTML = `<p class="rank-empty">STAGE ${this.rankingStageId} の記録はまだありません</p>`;
        return;
      }
      this.dom.rankList.innerHTML = list.map((entry, idx) => this.buildRankRowHtml(
        idx + 1,
        entry.sales,
        `ぴったり${entry.exact}回 ・ ${entry.date}`,
        false,
        false
      )).join('');
    } else {
      const list = this.getTotalRankings();
      if (list.length === 0) {
        this.dom.rankList.innerHTML = `<p class="rank-empty">総売上の記録はまだありません</p>`;
        return;
      }
      this.dom.rankList.innerHTML = list.map((entry, idx) => this.buildRankRowHtml(
        idx + 1,
        entry.sales,
        `${this.formatTotalRangeLabel(entry)} ・ ${entry.date}`,
        false,
        false
      )).join('');
    }
  }

  buildRankRowHtml(rank, sales, metaText, isCurrent = false, isCompact = false) {
    const posClass = rank <= 3 ? ` pos-${rank}` : '';
    return `
      <div class="rank-row${isCurrent ? ' is-current' : ''}${isCompact ? ' is-compact' : ''}">
        <div class="rank-row-left">
          <span class="rank-pos${posClass}">${rank}位</span>
          <span class="rank-score">${Number(sales || 0).toLocaleString()}円</span>
        </div>
        <span class="rank-meta">${metaText}</span>
      </div>
    `;
  }

  formatTodayShort() {
    const d = new Date();
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  getStageRankings(stageId) {
    const list = this.records.stageRankings?.[stageId];
    return Array.isArray(list) ? list : [];
  }

  getMasterRankings() {
    return Array.isArray(this.records.masterRankings) ? this.records.masterRankings : [];
  }

  getTotalRankings() {
    return Array.isArray(this.records.totalRankings) ? this.records.totalRankings : [];
  }

  recordStageScore(stageId, sales, exact, burnt) {
    const prevList = this.getStageRankings(stageId);
    const prevBest = prevList.length > 0 ? prevList[0].sales : 0;
    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      sales: Math.max(0, Math.floor(sales)),
      exact,
      burnt,
      date: this.formatTodayShort(),
    };
    const nextList = [...prevList, entry]
      .sort((a, b) => (b.sales - a.sales) || (a.burnt - b.burnt) || (b.exact - a.exact))
      .slice(0, APP_DATA.rules.rankingLimit);
    if (!this.records.stageRankings || typeof this.records.stageRankings !== 'object') {
      this.records.stageRankings = {};
    }
    this.records.stageRankings[stageId] = nextList;
    this.records.highSales = Math.max(this.records.highSales, entry.sales);
    return {
      entry,
      list: nextList,
      isNewRecord: entry.sales > 0 && entry.sales > prevBest,
    };
  }

  recordMasterScore(stageId, sales, exact, burnt) {
    const prevList = this.getMasterRankings();
    const prevBest = prevList.length > 0 ? prevList[0].sales : 0;
    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      stageId,
      sales: Math.max(0, Math.floor(sales)),
      exact,
      burnt,
      date: this.formatTodayShort(),
    };
    const nextList = [...prevList, entry]
      .sort((a, b) => (b.sales - a.sales) || (a.burnt - b.burnt) || (b.exact - a.exact))
      .slice(0, APP_DATA.rules.rankingLimit);
    this.records.masterRankings = nextList;
    this.records.highSales = Math.max(this.records.highSales, entry.sales);
    return {
      entry,
      list: nextList,
      isNewRecord: entry.sales > 0 && entry.sales > prevBest,
    };
  }

  recordTotalScore(totalSales, startStage, endStage, stagesCleared, mode = 'normal') {
    const cleanTotal = Math.max(0, Math.floor(totalSales));
    if (cleanTotal <= 0) {
      return { entry: null, list: this.getTotalRankings(), isNewRecord: false };
    }
    const prevList = this.getTotalRankings();
    const prevBest = prevList.length > 0 ? prevList[0].sales : 0;
    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      sales: cleanTotal,
      startStage,
      endStage,
      stagesCleared,
      mode: mode === 'master' ? 'master' : 'normal',
      date: this.formatTodayShort(),
    };
    const nextList = [...prevList, entry]
      .sort((a, b) => (b.sales - a.sales) || (b.stagesCleared - a.stagesCleared))
      .slice(0, APP_DATA.rules.rankingLimit);
    this.records.totalRankings = nextList;
    this.records.highSales = Math.max(this.records.highSales, cleanTotal);
    return {
      entry,
      list: nextList,
      isNewRecord: cleanTotal > prevBest,
    };
  }

  finalizePendingRunIfNeeded(endStageId) {
    if (!this.runTotalRecorded && this.runTotalSales > 0) {
      this.recordTotalScore(
        this.runTotalSales,
        this.runStartStage,
        endStageId,
        this.runStagesCleared,
        this.currentMode
      );
      this.runTotalRecorded = true;
      StorageManager.saveRecords(this.records);
    }
  }

  detectDifficultyId() {
    const matched = (APP_DATA.difficultyPresets || []).find(
      (p) =>
        p.cookTime === this.settings.cookTime &&
        p.burnTime === this.settings.burnTime &&
        p.waitTime === this.settings.waitTime &&
        p.maxCustomers === this.settings.maxCustomers
    );
    return matched ? matched.id : 'custom';
  }

  applyDifficultyPreset(presetId) {
    const preset = (APP_DATA.difficultyPresets || []).find((p) => p.id === presetId);
    if (!preset) return;
    this.settings.difficulty = preset.id;
    this.settings.cookTime = preset.cookTime;
    this.settings.burnTime = preset.burnTime;
    this.settings.waitTime = preset.waitTime;
    this.settings.maxCustomers = preset.maxCustomers;
    StorageManager.saveSettings(this.settings);
    this.syncSettingsUI();
  }

  syncDifficultyUI() {
    const currentId = this.detectDifficultyId();
    this.settings.difficulty = currentId;
    if (this.dom.difficultyPicker) {
      const buttons = this.dom.difficultyPicker.querySelectorAll('[data-difficulty]');
      buttons.forEach((btn) => {
        const active = btn.dataset.difficulty === currentId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    if (this.dom.difficultySummary) {
      const matched = (APP_DATA.difficultyPresets || []).find((p) => p.id === currentId);
      const label = matched ? matched.label : 'カスタム';
      this.dom.difficultySummary.textContent =
        `${label}：焼き ${this.settings.cookTime}秒 ／ 焦げ ${this.settings.burnTime}秒 ／ 待ち ${this.settings.waitTime}秒 ／ 最大 ${this.settings.maxCustomers}人`;
    }
  }

  syncSettingsUI() {
    this.dom.settingCookTime.value = String(this.settings.cookTime);
    this.dom.settingCookVal.textContent = `${this.settings.cookTime}秒`;
    if (this.dom.howtoCookTime) {
      this.dom.howtoCookTime.textContent = `${this.settings.cookTime}秒`;
    }
    this.dom.settingBurnTime.value = String(this.settings.burnTime);
    this.dom.settingBurnVal.textContent = `${this.settings.burnTime}秒`;
    this.dom.settingWaitTime.value = String(this.settings.waitTime);
    this.dom.settingWaitVal.textContent = `${this.settings.waitTime}秒`;
    this.dom.settingMaxCustomers.value = String(this.settings.maxCustomers);
    this.dom.settingMaxCustomersVal.textContent = `${this.settings.maxCustomers}人`;
    this.syncDifficultyUI();

    const soundOn = !this.settings.muted;
    this.dom.settingMuteToggle.textContent = soundOn ? 'オン' : 'ミュート';
    this.dom.settingMuteToggle.classList.toggle('is-on', soundOn);
    this.dom.settingMuteToggle.setAttribute('aria-pressed', String(soundOn));

    this.dom.settingBgmToggle.textContent = this.settings.bgmEnabled ? 'オン' : 'オフ';
    this.dom.settingBgmToggle.classList.toggle('is-on', this.settings.bgmEnabled);
    this.dom.settingBgmToggle.setAttribute('aria-pressed', String(this.settings.bgmEnabled));
  }

  startStage(stageId, options = {}) {
    const resetRun = options.resetRun !== false;
    const mode = options.mode || (resetRun ? this.gameMode : this.currentMode);
    this.currentMode = mode === 'master' ? 'master' : 'normal';
    this.currentStage = this.buildStageConfig(this.currentMode, stageId);
    if (this.currentMode === 'normal') {
      this.selectedStageId = this.currentStage.id;
    }

    if (resetRun) {
      this.runTotalSales = 0;
      this.runStartStage = this.currentStage.id;
      this.runStagesCleared = 0;
      this.runTotalRecorded = false;
      this.popularity = APP_DATA.rules.popularityInitial;
    }

    this.sales = 0;
    this.timeRemaining = APP_DATA.rules.stageDuration;
    this.lastTimerSecond = APP_DATA.rules.stageDuration;
    this.stats = { exact: 0, oneShotExact: 0, over: 0, under: 0, timeout: 0, burnt: 0, combo: 0, maxCombo: 0 };
    this.stageStartRankInfo = BadgeEngine.getRankInfo(BadgeEngine.getUnlockedCount(this.records));
    this.stageUnlockedBadges = [];

    this.blocks = [];
    this.gridOwner = this.createEmptyGrid();
    this.steamParticles = [];
    this.fxParticles = [];
    this.popups = [];
    this.comboFlashAlpha = 0;
    this.clearComboUI();
    this.pointerMode = null;
    this.selection = null;
    this.dragBlock = null;
    this.dom.griddleCanvas.classList.remove('is-dragging-block');

    // スロットリセット＆初期客をすぐ来店させる
    this.slots.forEach((slot, idx) => {
      slot.customer = null;
      slot.order = 0;
      slot.orderTotal = 0;
      slot.deliveredBalls = 0;
      slot.partialBubbleTimer = 0;
      slot.waitRemaining = 0;
      slot.waitMax = this.settings.waitTime;
      slot.mood = 'calm';
      slot.bubble = '';
      slot.bubbleType = '';
      slot.leaving = null;
      slot.leavingTimer = 0;
      slot.servedBalls = 0;
      slot.servedTimer = 0;
      slot.oneShotTimer = 0;
      slot.spawnCooldown = 0.25 + idx * 0.65;
      this.renderSlotDom(slot);
    });

    // シャッフルバッグ＆行列初期化（その段の九九をまんべんなく出題）
    this.orderBag = [];
    this.lastOrderValue = null;
    this.customerQueue = [];
    this.refillCustomerQueue();

    // 開始時から設定人数に応じてすぐ並べて遊べるようにする（行列の先頭から案内）
    const maxCust = this.settings.maxCustomers;
    const initialCount = Math.min(2, maxCust);
    const startSlotMap = {
      1: [2],
      2: [1, 3],
      3: [0, 2, 4],
      4: [0, 1, 3, 4],
      5: [0, 1, 2, 3, 4],
    };
    const startSlots = startSlotMap[maxCust] || [1, 3];
    for (let i = 0; i < initialCount; i++) {
      this.spawnCustomerInSlot(this.slots[startSlots[i]]);
    }
    this.renderQueueDom();

    this.clearCutin();
    this.closeAllModals();
    this.audio.setBgmActive(false);
    this.updateHud();
    this.resizeCanvases();

    // ステージ開始カットイン（ステージ名＋出題内容 → 開店！！ → プレイ開始）
    this.state = 'INTRO';
    const isMaster = this.currentMode === 'master';
    const eyebrow = isMaster
      ? `${APP_DATA.masterMode.label} / ${this.currentStage.name}`
      : this.currentStage.name;
    const danCutin = isMaster
      ? APP_DATA.masterMode.cutinMain
      : (this.currentStage.danLabel === '全段' ? '全段\nミックス！' : `${this.currentStage.danLabel}！`);

    this.showCutin('is-stage', eyebrow, danCutin, this.currentStage.subtitle);
    this.audio.playStageIntro();

    this.cutinTimers.push(window.setTimeout(() => {
      if (this.state !== 'INTRO') return;
      this.showCutin('is-open-shop', '', '開店！！', '');
      this.audio.playOpenShop();
    }, 1150));

    this.cutinTimers.push(window.setTimeout(() => {
      if (this.state !== 'INTRO') return;
      this.hideCutin();
      this.state = 'PLAYING';
      this.lastFrameTime = performance.now();
      if (document.hidden) {
        this.openPause();
      } else {
        this.audio.setBgmActive(true);
      }
    }, 2050));
  }

  clearCutin() {
    this.cutinTimers.forEach((id) => clearTimeout(id));
    this.cutinTimers = [];
    this.hideCutin();
  }

  showCutin(variantClass, eyebrowText, mainText, subText) {
    const ov = this.dom.cutinOverlay;
    const banner = this.dom.cutinBanner;
    if (!ov || !banner) return;
    banner.className = 'cutin-banner';
    void banner.offsetWidth; // アニメーション再トリガー
    this.dom.cutinEyebrow.textContent = eyebrowText || '';
    this.dom.cutinMain.textContent = mainText || '';
    this.dom.cutinSub.textContent = subText || '';
    banner.classList.add(variantClass);
    ov.classList.add('is-active');
    ov.setAttribute('aria-hidden', 'false');
  }

  hideCutin() {
    const ov = this.dom.cutinOverlay;
    if (!ov) return;
    ov.classList.remove('is-active');
    ov.setAttribute('aria-hidden', 'true');
  }

  openPause() {
    this.cancelPointerInteraction();
    this.state = 'PAUSED';
    this.audio.setBgmActive(false);
    const secLeft = Math.max(0, Math.ceil(this.timeRemaining));
    const totalSoFar = this.runTotalSales + this.sales;
    const modePrefix = this.currentMode === 'master' ? `${APP_DATA.masterMode.label} ` : '';
    this.dom.pauseSummary.textContent =
      `${modePrefix}${this.currentStage.name} ・ 残り ${secLeft}秒 ・ 売上 ${this.sales.toLocaleString()}円（総売上 ${totalSoFar.toLocaleString()}円）・ 人気 ${Math.round(this.popularity)}%`;
    this.closeAllModals();
    this.dom.modals.pause.classList.add('is-open');
  }

  resumeGame() {
    this.closeAllModals();
    this.state = 'PLAYING';
    this.audio.setBgmActive(true);
    this.lastFrameTime = performance.now();
  }

  openSettings(from) {
    this.returnModalFromSettings = from;
    this.syncSettingsUI();
    this.closeAllModals();
    this.dom.modals.settings.classList.add('is-open');
  }

  closeSettings() {
    this.closeAllModals();
    if (this.returnModalFromSettings === 'pause') {
      this.dom.modals.pause.classList.add('is-open');
    } else {
      this.renderStagePicker();
      this.dom.modals.title.classList.add('is-open');
    }
  }

  goToTitle() {
    this.clearCutin();
    this.cancelPointerInteraction();
    this.clearComboUI();
    this.comboFlashAlpha = 0;
    this.state = 'TITLE';
    this.audio.setBgmActive(false);
    this.renderStagePicker();
    this.closeAllModals();
    this.dom.modals.title.classList.add('is-open');
  }

  calcPopularityClearBonus(popValue) {
    const rounded = Math.round(popValue);
    const tiers = APP_DATA.rules.popularityClearBonuses || [];
    for (const tier of tiers) {
      if (rounded >= tier.minPopularity) {
        return { bonus: tier.bonus, label: tier.label, minPopularity: tier.minPopularity };
      }
    }
    return { bonus: 0, label: '', minPopularity: 0 };
  }

  triggerStageClear() {
    this.cancelPointerInteraction();
    this.state = 'CLEAR';
    this.audio.setBgmActive(false);
    this.audio.playClear();

    const isMaster = this.currentMode === 'master';
    const popRounded = Math.round(this.popularity);
    const baseSales = this.sales;
    const popBonusInfo = this.calcPopularityClearBonus(popRounded);
    const popBonus = popBonusInfo.bonus;
    if (popBonus > 0) {
      this.sales = baseSales + popBonus;
      this.audio.playComboMilestone();
    }

    const stars = this.popularity >= 85 && this.stats.burnt === 0 ? 3
      : this.popularity >= 55 ? 2
        : 1;

    if (!isMaster) {
      this.records.stageStars[this.currentStage.id] = Math.max(
        this.records.stageStars[this.currentStage.id] || 0,
        stars
      );
      if (this.currentStage.id < APP_DATA.stages.length) {
        this.records.unlockedStage = Math.max(this.records.unlockedStage, this.currentStage.id + 1);
      }
    }

    // ステージ別売上ランキングに記録（マスターモードは専用ランキングへ）
    const stageRes = isMaster
      ? this.recordMasterScore(this.currentStage.id, this.sales, this.stats.exact, this.stats.burnt)
      : this.recordStageScore(this.currentStage.id, this.sales, this.stats.exact, this.stats.burnt);

    // 連続プレイの総売上を加算
    this.runTotalSales += this.sales;
    this.runStagesCleared += 1;

    const isLast = !isMaster && this.currentStage.id >= APP_DATA.stages.length;
    if (isLast) {
      this.recordTotalScore(
        this.runTotalSales,
        this.runStartStage,
        this.currentStage.id,
        this.runStagesCleared,
        this.currentMode
      );
      this.runTotalRecorded = true;
    }

    const prevRankInfo = this.stageStartRankInfo || BadgeEngine.getRankInfo(BadgeEngine.getUnlockedCount(this.records));
    const newlyUnlocked = BadgeEngine.evaluateStageClear(this.records, {
      difficulty: this.settings.difficulty,
      isMaster,
      stageId: this.currentStage.id,
      popularity: popRounded,
      sales: this.sales,
      burnt: this.stats.burnt,
      timeout: this.stats.timeout,
      over: this.stats.over,
      oneShotExact: this.stats.oneShotExact,
      maxCombo: this.stats.maxCombo,
    });
    const combinedMap = new Map();
    (this.stageUnlockedBadges || []).forEach((b) => combinedMap.set(b.id, b));
    newlyUnlocked.forEach((b) => combinedMap.set(b.id, b));
    const allStageUnlocked = Array.from(combinedMap.values());
    const nextRankInfo = BadgeEngine.getRankInfo(BadgeEngine.getUnlockedCount(this.records));
    const rankedUp = nextRankInfo.index > prevRankInfo.index;

    StorageManager.saveRecords(this.records);
    this.updateTitleBadgeButton();
    this.updateHud();

    this.dom.clearStars.innerHTML = [1, 2, 3]
      .map((i) => `<span class="${i <= stars ? 'lit' : ''}">★</span>`)
      .join('');
    this.dom.clearSubtitle.textContent = isMaster
      ? `${APP_DATA.masterMode.label} ${this.currentStage.name}（全段）${APP_DATA.rules.stageDuration}秒クリア！`
      : `${this.currentStage.name}（${this.currentStage.danLabel}）${APP_DATA.rules.stageDuration}秒クリア！`;
    this.dom.clearRecordBadge.classList.toggle('is-hidden', !stageRes.isNewRecord);

    if (this.dom.clearNewBadges) {
      if (allStageUnlocked.length > 0) {
        this.dom.clearNewBadges.classList.remove('is-hidden');
        this.dom.clearNewBadges.innerHTML = `
          <div class="clear-badges-title">🏅 新しく獲得したバッジ（${allStageUnlocked.length}個）</div>
          <div class="clear-badges-chips">
            ${allStageUnlocked.map((b) => `<span class="clear-badge-chip is-tier-${b.tier}">${b.icon} ${b.name}</span>`).join('')}
          </div>
        `;
      } else {
        this.dom.clearNewBadges.classList.add('is-hidden');
        this.dom.clearNewBadges.innerHTML = '';
      }
    }

    const exactSubs = [];
    if (this.stats.oneShotExact > 0) {
      exactSubs.push(`一発 ${this.stats.oneShotExact}回`);
    }
    if (this.stats.maxCombo >= 2) {
      exactSubs.push(`最大 ${this.stats.maxCombo} COMBO`);
    }
    const exactSubHtml = exactSubs.length > 0
      ? `<span class="stat-sub">${exactSubs.join(' ・ ')}</span>`
      : '';
    const salesSubHtml = popBonus > 0
      ? `<span class="stat-sub">売上 ${baseSales.toLocaleString()}円 + ボーナス ${popBonus.toLocaleString()}円</span>`
      : '';
    const popBonusBoxHtml = popBonus > 0
      ? `<div class="stat-box is-bonus is-full"><span class="stat-label">★ 人気ボーナス（${popBonusInfo.label}・${popRounded}%）</span><span class="stat-value">+${popBonus.toLocaleString()}円</span></div>`
      : '';

    this.dom.clearStats.innerHTML = `
      ${popBonusBoxHtml}
      <div class="stat-box is-highlight"><span class="stat-label">このステージの売上</span><span class="stat-value">${this.sales.toLocaleString()}円</span>${salesSubHtml}</div>
      <div class="stat-box"><span class="stat-label">ここまでの総売上</span><span class="stat-value">${this.runTotalSales.toLocaleString()}円</span></div>
      <div class="stat-box"><span class="stat-label">ぴったり</span><span class="stat-value">${this.stats.exact}回</span>${exactSubHtml}</div>
      <div class="stat-box"><span class="stat-label">人気 / 焦げ</span><span class="stat-value">${popRounded}% / ${this.stats.burnt}個</span></div>
    `;

    const top3 = stageRes.list.slice(0, 3);
    const rankHeading = isMaster
      ? `${APP_DATA.masterMode.label}（全段）売上 TOP 3`
      : `ST${this.currentStage.id}（${this.currentStage.danLabel}）売上 TOP 3`;
    this.dom.clearRanking.innerHTML = `
      <div class="result-ranking-title">${rankHeading}</div>
      ${top3.map((e, i) => {
        const meta = isMaster && e.stageId ? `ST${e.stageId} ・ ぴったり${e.exact}回` : `ぴったり${e.exact}回`;
        return this.buildRankRowHtml(i + 1, e.sales, meta, e.id === stageRes.entry.id, true);
      }).join('')}
    `;

    this.dom.btnNextStage.textContent = isMaster
      ? `STAGE ${this.currentStage.id + 1} へ`
      : (isLast ? `ステージ${this.currentStage.id}をもう一度` : '次のステージへ');
    this.dom.btnNextStage.classList.toggle('is-hidden', isLast);

    this.spawnCelebrationConfetti();
    if (popBonus > 0) {
      this.spawnComboConfetti(48);
    }
    this.closeAllModals();
    this.dom.modals.clear.classList.add('is-open');

    if (newlyUnlocked.length > 0) {
      this.enqueueBadgeToasts(newlyUnlocked);
    }
    if (rankedUp) {
      setTimeout(() => {
        if (this.state === 'CLEAR') {
          this.showRankUpPopup(prevRankInfo.current, nextRankInfo.current);
        }
      }, 450);
    }
  }

  triggerGameOver() {
    this.clearCutin();
    this.cancelPointerInteraction();
    this.clearComboUI();
    this.state = 'CLOSING';
    this.audio.setBgmActive(false);
    this.audio.playGameOver();

    const isMaster = this.currentMode === 'master';
    const finalTotalSales = this.runTotalSales + this.sales;
    const totalRes = this.recordTotalScore(
      finalTotalSales,
      this.runStartStage,
      this.currentStage.id,
      this.runStagesCleared,
      this.currentMode
    );
    this.runTotalRecorded = true;
    StorageManager.saveRecords(this.records);

    const secLeft = Math.max(0, Math.ceil(this.timeRemaining));
    const modePrefix = isMaster ? `${APP_DATA.masterMode.label} ` : '';
    this.dom.gameoverSubtitle.textContent = `${modePrefix}${this.currentStage.name}（残り${secLeft}秒）・ 人気が 0% になりました`;
    this.dom.gameoverRecordBadge.classList.toggle('is-hidden', !totalRes.isNewRecord);
    const goMaxComboSub = this.stats.maxCombo >= 2
      ? `<span class="stat-sub">最大 ${this.stats.maxCombo} COMBO</span>`
      : '';
    this.dom.gameoverStats.innerHTML = `
      <div class="stat-box is-highlight"><span class="stat-label">総売上（閉店まで）</span><span class="stat-value">${finalTotalSales.toLocaleString()}円</span></div>
      <div class="stat-box"><span class="stat-label">このステージの売上</span><span class="stat-value">${this.sales.toLocaleString()}円</span></div>
      <div class="stat-box"><span class="stat-label">クリア数</span><span class="stat-value">${this.runStagesCleared}ステージ</span></div>
      <div class="stat-box"><span class="stat-label">ぴったり / 焦げ</span><span class="stat-value">${this.stats.exact}回 / ${this.stats.burnt}個</span>${goMaxComboSub}</div>
    `;

    const top3 = totalRes.list.slice(0, 3);
    if (top3.length > 0) {
      this.dom.gameoverRanking.classList.remove('is-hidden');
      this.dom.gameoverRanking.innerHTML = `
        <div class="result-ranking-title">総売上ランキング TOP 3</div>
        ${top3.map((e, i) => this.buildRankRowHtml(
          i + 1,
          e.sales,
          this.formatTotalRangeLabel(e),
          Boolean(totalRes.entry && e.id === totalRes.entry.id),
          true
        )).join('')}
      `;
    } else {
      this.dom.gameoverRanking.classList.add('is-hidden');
    }

    this.closeAllModals();
    // 閉店！！ おつかれさまでした カットイン後に結果モーダルを表示
    this.showCutin('is-close-shop', '', '閉店！！', 'おつかれさまでした');
    this.cutinTimers.push(window.setTimeout(() => {
      if (this.state !== 'CLOSING') return;
      this.hideCutin();
      this.state = 'GAMEOVER';
      this.dom.modals.gameover.classList.add('is-open');
    }, 1550));
  }

  /* ============================================================================
     HUD・お客さんスロット描画
     ============================================================================ */
  updateHud() {
    this.dom.hudSales.textContent = this.sales.toLocaleString();
    if (this.runTotalSales > 0) {
      this.dom.hudRunTotal.textContent = `総 ${(this.runTotalSales + this.sales).toLocaleString()}円`;
      this.dom.hudRunTotal.classList.remove('is-hidden');
    } else {
      this.dom.hudRunTotal.classList.add('is-hidden');
    }

    const sec = Math.max(0, Math.ceil(this.timeRemaining));
    this.dom.hudTimer.textContent = `${sec}秒`;
    this.dom.hudTimerPill.classList.remove('is-warn', 'is-urgent');
    if (sec <= 10) {
      this.dom.hudTimerPill.classList.add('is-urgent');
    } else if (sec <= 15) {
      this.dom.hudTimerPill.classList.add('is-warn');
    }

    const pct = Math.max(APP_DATA.rules.popularityMin, this.popularity);
    const gaugeBase = APP_DATA.rules.popularityGaugeBase || 120;
    const isOverdrive = pct > gaugeBase;
    const roundedPct = Math.round(pct);
    this.dom.hudPopValue.textContent = `${roundedPct}%`;
    this.dom.hudPopFill.style.width = `${Math.min(100, (pct / gaugeBase) * 100)}%`;
    this.dom.hudPopWrap.setAttribute('aria-valuenow', String(roundedPct));
    this.dom.hudPopWrap.setAttribute('aria-valuemax', String(Math.max(gaugeBase, Math.ceil(roundedPct / 20) * 20)));

    const popContainer = this.dom.hudPopWrap.closest('.hud-popularity');
    if (popContainer) {
      popContainer.classList.toggle('is-overdrive', isOverdrive);
    }

    this.dom.hudPopFill.classList.remove('is-high', 'is-fever', 'is-low', 'is-overdrive');
    if (pct <= 25) {
      this.dom.hudPopFill.classList.add('is-low');
    } else if (isOverdrive) {
      this.dom.hudPopFill.classList.add('is-overdrive');
    } else if (pct >= 100) {
      this.dom.hudPopFill.classList.add('is-fever');
    } else if (pct >= 65) {
      this.dom.hudPopFill.classList.add('is-high');
    }
  }

  refillOrderBag() {
    const pool = [...this.currentStage.orderPool];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    this.orderBag = pool;
  }

  pickNextCharacter() {
    const activeIds = new Set([
      ...this.slots.filter((s) => s.customer).map((s) => s.customer.id),
      ...this.customerQueue.map((q) => q.customer.id),
    ]);
    let pool = APP_DATA.customers.filter((c) => !activeIds.has(c.id));
    if (pool.length === 0) {
      const counterIds = new Set(this.slots.filter((s) => s.customer).map((s) => s.customer.id));
      pool = APP_DATA.customers.filter((c) => !counterIds.has(c.id));
    }
    if (pool.length === 0) pool = APP_DATA.customers;
    const character = pool[(this.charQueueIndex + Math.floor(Math.random() * pool.length)) % pool.length];
    this.charQueueIndex++;
    return character;
  }

  getLargeOrderCounts() {
    const threshold = APP_DATA.rules.largeOrderThreshold;
    const counterLarge = this.slots.filter(
      (s) => s.customer && !s.leaving && (s.orderTotal || s.order) >= threshold
    ).length;
    const queueHeadLarge =
      this.customerQueue.length > 0 && this.customerQueue[0].order >= threshold ? 1 : 0;
    const queueAllLarge = this.customerQueue.filter((q) => q.order >= threshold).length;
    return {
      counterLarge,
      queueHeadLarge,
      activeLarge: counterLarge + queueHeadLarge,
      totalLarge: counterLarge + queueAllLarge,
    };
  }

  pickSmallOrderForStage() {
    const pool = this.currentStage.orderPool;
    const smallMax = APP_DATA.rules.smallOrderMax;
    const prefMin = APP_DATA.rules.preferredSmallMin;
    const prefMax = APP_DATA.rules.preferredSmallMax;

    const allSmalls = pool.filter((n) => n <= smallMax);
    const preferred = allSmalls.filter((n) => n >= prefMin && n <= prefMax);

    let candidates;
    if (preferred.length > 0 && (allSmalls.length === preferred.length || Math.random() < 0.78)) {
      candidates = preferred;
    } else if (allSmalls.length > 0) {
      candidates = allSmalls;
    } else {
      candidates = APP_DATA.rules.fallbackSmallOrders;
    }

    const filtered = candidates.filter((n) => n !== this.lastOrderValue);
    const finalPool = filtered.length > 0 ? filtered : candidates;
    const picked = finalPool[Math.floor(Math.random() * finalPool.length)];
    this.lastOrderValue = picked;
    return picked;
  }

  pickOrderForStage() {
    const pool = this.currentStage.orderPool;
    const threshold = APP_DATA.rules.largeOrderThreshold;
    const maxLarge = APP_DATA.rules.maxSimultaneousLargeOrders;
    const { totalLarge } = this.getLargeOrderCounts();
    const blockLarge = totalLarge >= maxLarge;

    // すでにカウンター＋待機列で大口注文（36個以上）が上限に達している場合は、
    // 必ず35個以下（特に6〜25個の中小注文を優先）から抽選して盤面詰まりを防ぐ
    if (blockLarge) {
      return this.pickSmallOrderForStage();
    }

    const bigs = pool.filter((n) => n >= threshold);
    // ステージ10（全段ミックス）で大口注文を適度に混ぜる（上限未満のときのみ）
    if (
      this.currentStage.heavyChance > 0 &&
      totalLarge < maxLarge &&
      bigs.length > 0 &&
      Math.random() < this.currentStage.heavyChance
    ) {
      const pick = bigs[Math.floor(Math.random() * bigs.length)];
      this.lastOrderValue = pick;
      return pick;
    }

    if (this.orderBag.length === 0) {
      this.refillOrderBag();
    }

    // 直前と同じ数を避けつつシャッフルバッグから取得
    let pickIdx = this.orderBag.findIndex((n) => {
      if (this.lastOrderValue !== null && n === this.lastOrderValue && this.orderBag.length > 1) return false;
      return true;
    });
    if (pickIdx === -1) {
      this.refillOrderBag();
      pickIdx = 0;
    }

    const [picked] = this.orderBag.splice(pickIdx, 1);
    this.lastOrderValue = picked;
    return picked;
  }

  refillCustomerQueue() {
    const target = APP_DATA.rules.queueVisibleCount;
    while (this.customerQueue.length < target) {
      this.customerQueue.push({
        customer: this.pickNextCharacter(),
        order: this.pickOrderForStage(),
      });
    }
  }

  renderQueueDom() {
    const container = this.dom.queueList;
    if (!container) return;
    const count = APP_DATA.rules.queueVisibleCount;
    let html = '';
    for (let i = 0; i < count; i++) {
      const item = this.customerQueue[i];
      if (!item) {
        html += `<div class="queue-item queue-pos-${i} is-empty" aria-hidden="true"><span class="queue-avatar"></span><span class="queue-order">-</span></div>`;
        continue;
      }
      const rankLabel = i === 0 ? 'つぎ' : `${i + 1}番目`;
      html += `
        <div class="queue-item queue-pos-${i}${i === 0 ? ' is-next' : ''}" aria-label="${rankLabel}の注文 ${item.order}個">
          <span class="queue-avatar" aria-hidden="true">${SvgArtFactory.buildCustomerFaceSvg(item.customer)}</span>
          <span class="queue-order">${item.order}</span>
        </div>
      `;
    }
    container.innerHTML = html;
  }

  spawnCustomerInSlot(slot) {
    this.refillCustomerQueue();
    const next = this.customerQueue.shift();

    // 念のための安全ガード：カウンター上にすでに大口が2人いる状態で大口が昇格しないよう中小へ差し替え
    const threshold = APP_DATA.rules.largeOrderThreshold;
    const { counterLarge } = this.getLargeOrderCounts();
    let orderValue = next.order;
    if (counterLarge >= APP_DATA.rules.maxSimultaneousLargeOrders && orderValue >= threshold) {
      orderValue = this.pickSmallOrderForStage();
    }

    this.refillCustomerQueue();

    slot.customer = next.customer;
    slot.orderTotal = orderValue;
    slot.order = orderValue;
    slot.deliveredBalls = 0;
    slot.partialBubbleTimer = 0;
    slot.waitMax = this.settings.waitTime;
    slot.waitRemaining = slot.waitMax;
    slot.mood = 'calm';
    slot.bubble = '';
    slot.bubbleType = '';
    slot.leaving = null;
    slot.leavingTimer = 0;
    slot.servedBalls = 0;
    slot.servedTimer = 0;
    slot.oneShotTimer = 0;

    this.renderSlotDom(slot);
    this.renderQueueDom();
  }

  renderSlotDom(slot) {
    const elC = slot.elCustomer;
    const elT = slot.elTray;

    if (!slot.customer) {
      elC.innerHTML = '';
      elT.className = 'tray-slot is-empty';
      elT.innerHTML = SvgArtFactory.buildTraySvg();
      slot.elWaitFill = null;
      return;
    }

    let actorClass = 'customer-actor';
    if (slot.leaving === 'happy') actorClass += ' is-leaving-happy';
    else if (slot.leaving === 'sad') actorClass += ' is-leaving-sad';
    else if (slot.mood === 'hurry') actorClass += ' is-waiting-hurry';
    else actorClass += ' is-waiting-calm';

    const bubbleHtml = slot.bubble
      ? `<div class="customer-bubble is-${slot.bubbleType}">${slot.bubble}</div>`
      : '';

    const waitHtml = slot.leaving
      ? ''
      : `<div class="wait-bar-wrap"><div class="wait-bar-fill"></div></div>`;

    elC.innerHTML = `
      ${bubbleHtml}
      <div class="${actorClass}">${SvgArtFactory.buildCustomerSvg(slot.customer, slot.mood)}</div>
      ${waitHtml}
    `;
    slot.elWaitFill = elC.querySelector('.wait-bar-fill');
    this.updateSlotWaitBar(slot);

    const badgeColor = APP_DATA.slotBadgeColors[slot.index % APP_DATA.slotBadgeColors.length];
    const isPartial = slot.deliveredBalls > 0 && !slot.leaving;
    const hasBalls = slot.servedBalls > 0 && (slot.deliveredBalls > 0 || slot.servedTimer > 0);
    elT.className = `tray-slot${slot.servedTimer > 0 ? ' is-served' : ''}${slot.oneShotTimer > 0 ? ' is-one-shot' : ''}${isPartial ? ' is-partial' : ''}`;

    let servedHtml = '';
    if (hasBalls) {
      // 投入済み個数に応じて舟皿にたこ焼きをどんどん盛り付けて見せる（2〜6個）
      const total = Math.max(1, slot.orderTotal || slot.order || slot.servedBalls);
      const ratio = Math.min(1, slot.servedBalls / total);
      const count = Math.min(6, Math.max(2, Math.round(1 + ratio * 5)));
      const dots = Array.from({ length: count }, (_, i) => {
        const isTopRow = count >= 5 && i >= 3;
        const rowCount = count >= 5 ? (isTopRow ? count - 3 : 3) : count;
        const rowIdx = count >= 5 && isTopRow ? i - 3 : i;
        const span = rowCount === 1 ? 0 : (isTopRow ? 34 : 52);
        const cx = 60 - span / 2 + (rowCount === 1 ? 0 : (rowIdx * span) / (rowCount - 1));
        const cy = isTopRow ? 13 : (rowIdx % 2 === 0 ? 22 : 24);
        return `<circle cx="${cx}" cy="${cy}" r="10.2" fill="#d97d28" stroke="#5c280e" stroke-width="2"/>
                <path d="M${cx - 7.8} ${cy - 3} Q${cx} ${cy - 10.5} ${cx + 7.8} ${cy - 3}" fill="#4a1f0a"/>
                <circle cx="${cx - 2}" cy="${cy - 4}" r="1.4" fill="#5da642"/>
                <circle cx="${cx + 2.5}" cy="${cy - 2.5}" r="1.1" fill="#5da642"/>`;
      }).join('');
      servedHtml = `<svg class="tray-svg tray-svg-served" viewBox="0 0 120 62" style="position:absolute;inset:0;margin:auto;pointer-events:none;">${dots}</svg>`;
    }

    const badgeHtml = slot.leaving
      ? ''
      : `<div class="order-badge" role="img" aria-label="残り必要数 ${slot.order}個">${SvgArtFactory.buildOrderNumberSvg(slot.order, badgeColor)}</div>`;

    const progressHtml = isPartial
      ? `<span class="tray-progress-chip" aria-hidden="true">${slot.deliveredBalls}/${slot.orderTotal}</span>`
      : '';

    elT.innerHTML = `${SvgArtFactory.buildTraySvg()}${servedHtml}${badgeHtml}${progressHtml}`;
  }

  updateSlotWaitBar(slot) {
    if (!slot.elWaitFill || !slot.customer || slot.leaving) return;
    const ratio = Math.max(0, Math.min(1, slot.waitRemaining / Math.max(1, slot.waitMax)));
    slot.elWaitFill.style.width = `${ratio * 100}%`;
    slot.elWaitFill.classList.remove('is-mid', 'is-urgent');
    if (ratio <= 0.3) {
      slot.elWaitFill.classList.add('is-urgent');
      if (slot.partialBubbleTimer <= 0 && slot.mood !== 'hurry') {
        slot.mood = 'hurry';
        this.refreshSlotActorOnly(slot);
      }
    } else if (ratio <= 0.55) {
      slot.elWaitFill.classList.add('is-mid');
    }
  }

  refreshSlotActorOnly(slot) {
    const actor = slot.elCustomer.querySelector('.customer-actor');
    if (!actor || !slot.customer) return;
    actor.className = `customer-actor ${slot.mood === 'hurry' ? 'is-waiting-hurry' : 'is-waiting-calm'}`;
    const spriteSvg = actor.querySelector('.customer-sprite-svg');
    if (spriteSvg) {
      const sheet = APP_DATA.spriteSheet || { cellWidth: 224, cellHeight: 224, frames: { calm: 0, happy: 1, hurry: 2, sad: 2, angry: 3 } };
      const cw = sheet.cellWidth || 224;
      const ch = sheet.cellHeight || 224;
      const frameIdx = sheet.frames && sheet.frames[slot.mood] !== undefined ? sheet.frames[slot.mood] : 0;
      spriteSvg.setAttribute('class', `customer-sprite-svg is-mood-${slot.mood}`);
      spriteSvg.setAttribute('viewBox', `${frameIdx * cw} 0 ${cw} ${ch}`);
      return;
    }
    actor.innerHTML = SvgArtFactory.buildCustomerSvg(slot.customer, slot.mood);
  }

  updateTrayDropHighlight(hoverSlotIndex) {
    this.slots.forEach((slot) => {
      slot.elTray.classList.toggle('is-drop-target', slot.index === hoverSlotIndex && slot.customer && !slot.leaving);
    });
  }

  /* ============================================================================
     ポインタ操作（範囲選択 ＆ 完成ブロックのドラッグ＆ドロップ）
     ============================================================================ */
  screenToGrid(clientX, clientY, clamp = false) {
    this.refreshCanvasRect();
    const { canvasRect, originX, originY, cellSize } = this.layout;
    const localX = clientX - canvasRect.left;
    const localY = clientY - canvasRect.top;
    let c = Math.floor((localX - originX) / cellSize);
    let r = Math.floor((localY - originY) / cellSize);
    if (clamp) {
      c = Math.max(0, Math.min(APP_DATA.grid.cols - 1, c));
      r = Math.max(0, Math.min(APP_DATA.grid.rows - 1, r));
      return { r, c, inside: true, localX, localY };
    }
    const inside = r >= 0 && r < APP_DATA.grid.rows && c >= 0 && c < APP_DATA.grid.cols;
    return { r, c, inside, localX, localY };
  }

  getBlockAt(r, c) {
    if (r < 0 || r >= APP_DATA.grid.rows || c < 0 || c >= APP_DATA.grid.cols) return null;
    const id = this.gridOwner[r][c];
    if (!id) return null;
    return this.blocks.find((b) => b.id === id) || null;
  }

  onPointerDown(e) {
    this.audio.unlock();
    if (this.state !== 'PLAYING') return;
    if (this.activePointerId !== null) return;

    const hit = this.screenToGrid(e.clientX, e.clientY, false);
    if (!hit.inside) return;

    e.preventDefault();
    this.activePointerId = e.pointerId;
    this.isTouchPointer = e.pointerType === 'touch';

    const existing = this.getBlockAt(hit.r, hit.c);
    if (existing) {
      if (existing.state === 'ready') {
        this.pointerMode = 'dragBlock';
        this.dragBlock = {
          block: existing,
          px: e.clientX,
          py: e.clientY,
          offsetY: this.isTouchPointer ? 42 : 0,
          hoverSlot: this.findHoverTraySlot(e.clientX, e.clientY - (this.isTouchPointer ? 42 : 0)),
        };
        existing.dragging = true;
        this.dom.griddleCanvas.classList.add('is-dragging-block');
        this.updateTrayDropHighlight(this.dragBlock.hoverSlot);
      } else {
        // 焼き中・ひっくり返り中はドラッグ不可
        this.audio.playInvalid();
        this.activePointerId = null;
        this.spawnPopup(e.clientX, e.clientY - 12, 'まだ焼けてないよ！', '#fbbf24', 0.9);
      }
      return;
    }

    // 空きマスから矩形選択を開始
    this.pointerMode = 'select';
    this.selection = {
      startR: hit.r,
      startC: hit.c,
      endR: hit.r,
      endC: hit.c,
      r0: hit.r,
      c0: hit.c,
      r1: hit.r,
      c1: hit.c,
      valid: true,
      reason: '',
    };
    this.evaluateSelection();
  }

  onPointerMove(e) {
    if (this.state !== 'PLAYING') return;

    // マウスホバー時のカーソル更新
    if (this.activePointerId === null && e.pointerType === 'mouse') {
      const hit = this.screenToGrid(e.clientX, e.clientY, false);
      const b = hit.inside ? this.getBlockAt(hit.r, hit.c) : null;
      this.hoverReadyBlockId = b && b.state === 'ready' ? b.id : null;
      this.dom.griddleCanvas.classList.toggle('is-hover-ready', Boolean(this.hoverReadyBlockId));
      return;
    }

    if (e.pointerId !== this.activePointerId) return;

    if (this.pointerMode === 'select' && this.selection) {
      e.preventDefault();
      const hit = this.screenToGrid(e.clientX, e.clientY, true);
      if (hit.r !== this.selection.endR || hit.c !== this.selection.endC) {
        this.selection.endR = hit.r;
        this.selection.endC = hit.c;
        this.evaluateSelection();
      }
    } else if (this.pointerMode === 'dragBlock' && this.dragBlock) {
      e.preventDefault();
      this.dragBlock.px = e.clientX;
      this.dragBlock.py = e.clientY;
      const aimY = e.clientY - this.dragBlock.offsetY;
      // 指先またはブロック浮上中心の近い方を吸着判定
      const hover = this.findHoverTraySlot(e.clientX, aimY) ?? this.findHoverTraySlot(e.clientX, e.clientY);
      this.dragBlock.hoverSlot = hover;
      this.updateTrayDropHighlight(hover);
    }
  }

  onPointerUp(e) {
    if (e.pointerId !== this.activePointerId) return;

    if (this.pointerMode === 'select' && this.selection) {
      this.evaluateSelection();
      if (this.selection.valid) {
        this.createBatterBlock(this.selection.r0, this.selection.c0, this.selection.r1, this.selection.c1);
      } else {
        this.audio.playInvalid();
        const center = this.getSelectionScreenCenter(this.selection);
        this.spawnPopup(center.x, center.y, this.selection.reason || '置けません', '#ff6b6b', 0.95);
      }
    } else if (this.pointerMode === 'dragBlock' && this.dragBlock) {
      const block = this.dragBlock.block;
      const slotIdx = this.dragBlock.hoverSlot;
      block.dragging = false;
      this.dom.griddleCanvas.classList.remove('is-dragging-block');
      this.updateTrayDropHighlight(null);

      // ブロックがまだ有効（焦げて消滅していない）なら提供処理
      if (slotIdx !== null && this.blocks.includes(block)) {
        const slot = this.slots[slotIdx];
        if (slot && slot.customer && !slot.leaving) {
          this.deliverBlockToSlot(block, slot);
        }
      }
    }

    this.activePointerId = null;
    this.pointerMode = null;
    this.selection = null;
    this.dragBlock = null;
  }

  onPointerCancel(e) {
    if (e.pointerId === this.activePointerId) {
      this.cancelPointerInteraction();
    }
  }

  cancelPointerInteraction() {
    if (this.dragBlock && this.dragBlock.block) {
      this.dragBlock.block.dragging = false;
    }
    this.activePointerId = null;
    this.pointerMode = null;
    this.selection = null;
    this.dragBlock = null;
    this.dom.griddleCanvas.classList.remove('is-dragging-block');
    this.updateTrayDropHighlight(null);
  }

  evaluateSelection() {
    const s = this.selection;
    if (!s) return;
    s.r0 = Math.min(s.startR, s.endR);
    s.c0 = Math.min(s.startC, s.endC);
    s.r1 = Math.max(s.startR, s.endR);
    s.c1 = Math.max(s.startC, s.endC);
    const rows = s.r1 - s.r0 + 1;
    const cols = s.c1 - s.c0 + 1;

    // 重なり判定
    let overlap = false;
    for (let r = s.r0; r <= s.r1; r++) {
      for (let c = s.c0; c <= s.c1; c++) {
        if (this.gridOwner[r][c] !== 0) {
          overlap = true;
          break;
        }
      }
      if (overlap) break;
    }

    if (overlap) {
      s.valid = false;
      s.reason = APP_DATA.messages.invalidOverlap;
      return;
    }

    if (rows > APP_DATA.grid.maxSelectRows || cols > APP_DATA.grid.maxSelectCols) {
      s.valid = false;
      s.reason = APP_DATA.messages.invalidRange;
      return;
    }

    s.valid = true;
    s.reason = '';
  }

  findHoverTraySlot(px, py) {
    const counterRect = document.getElementById('counter-bar').getBoundingClientRect();
    const stallRect = document.getElementById('stall-stage').getBoundingClientRect();
    // 舟皿が焼き台のすぐ上にあるので、焼き台最上段の誤反応を抑えつつ快適にドロップ吸着
    if (py > counterRect.bottom + 24 || py < stallRect.top - 10) {
      return null;
    }
    let bestIdx = null;
    let bestDist = Infinity;
    this.slots.forEach((slot) => {
      if (!slot.customer || slot.leaving) return;
      const r = slot.elTray.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const dist = Math.abs(px - cx);
      if (dist <= r.width * 0.68 && dist < bestDist) {
        bestDist = dist;
        bestIdx = slot.index;
      }
    });
    return bestIdx;
  }

  getSelectionScreenCenter(sel) {
    this.refreshCanvasRect();
    const { canvasRect, originX, originY, cellSize } = this.layout;
    return {
      x: canvasRect.left + originX + ((sel.c0 + sel.c1 + 1) / 2) * cellSize,
      y: canvasRect.top + originY + ((sel.r0 + sel.r1 + 1) / 2) * cellSize,
    };
  }

  getBlockScreenCenter(block) {
    this.refreshCanvasRect();
    const { canvasRect, originX, originY, cellSize } = this.layout;
    return {
      x: canvasRect.left + originX + (block.c0 + block.cols / 2) * cellSize,
      y: canvasRect.top + originY + (block.r0 + block.rows / 2) * cellSize,
    };
  }

  /* ============================================================================
     ブロック生成・ひっくり返り・焦げ破棄・提供判定
     ============================================================================ */
  createBatterBlock(r0, c0, r1, c1) {
    const rows = r1 - r0 + 1;
    const cols = c1 - c0 + 1;
    const id = this.nextBlockId++;
    const cells = [];
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        this.gridOwner[r][c] = id;
        cells.push({
          r,
          c,
          localR: r - r0,
          localC: c - c0,
          flipped: false,
          popPlayed: false,
          seed: Math.random() * Math.PI * 2,
        });
      }
    }

    const block = {
      id,
      r0,
      c0,
      rows,
      cols,
      count: rows * cols,
      cells,
      state: 'cooking', // cooking | flipping | ready
      elapsed: 0,
      cookDuration: this.settings.cookTime,
      flipElapsed: 0,
      burnRemaining: this.settings.burnTime,
      lastWarnSecond: 99,
      steamTimer: 0,
      dragging: false,
      readyFlash: 0,
    };
    this.blocks.push(block);
    this.audio.playSizzle(block.count);

    // 流した瞬間の湯気
    const center = this.getBlockScreenCenter(block);
    for (let i = 0; i < Math.min(10, 3 + Math.floor(block.count / 4)); i++) {
      this.spawnSteam(
        center.x + (Math.random() - 0.5) * block.cols * this.layout.cellSize * 0.7,
        center.y + (Math.random() - 0.5) * block.rows * this.layout.cellSize * 0.7,
        false
      );
    }
  }

  removeBlock(block) {
    for (let r = block.r0; r < block.r0 + block.rows; r++) {
      for (let c = block.c0; c < block.c0 + block.cols; c++) {
        if (this.gridOwner[r] && this.gridOwner[r][c] === block.id) {
          this.gridOwner[r][c] = 0;
        }
      }
    }
    this.blocks = this.blocks.filter((b) => b.id !== block.id);
    if (this.dragBlock && this.dragBlock.block.id === block.id) {
      this.dragBlock = null;
      this.pointerMode = null;
      this.activePointerId = null;
      this.dom.griddleCanvas.classList.remove('is-dragging-block');
      this.updateTrayDropHighlight(null);
    }
  }

  burnBlock(block) {
    const center = this.getBlockScreenCenter(block);
    const penalty = block.count * APP_DATA.rules.wastePenaltyPerBall;
    this.sales = Math.max(0, this.sales - penalty);
    this.stats.burnt += block.count;
    this.breakCombo('burn');

    this.audio.playBurn();
    this.spawnPopup(center.x, center.y - 10, `-${penalty.toLocaleString()}円`, '#ff5252', 1.2);
    this.spawnPopup(center.x, center.y + 18, `焦げ破棄 (${block.count}個)`, '#ffe0e0', 0.85);

    // 煙クラウド発生
    const count = Math.min(26, 8 + block.count);
    for (let i = 0; i < count; i++) {
      this.fxParticles.push({
        x: center.x + (Math.random() - 0.5) * block.cols * this.layout.cellSize * 0.8,
        y: center.y + (Math.random() - 0.5) * block.rows * this.layout.cellSize * 0.8,
        vx: (Math.random() - 0.5) * 40,
        vy: -35 - Math.random() * 55,
        size: 10 + Math.random() * 14,
        life: 0.7 + Math.random() * 0.5,
        maxLife: 1.1,
        color: i % 3 === 0 ? '#1f1f1f' : '#4d4d4d',
        kind: 'smoke',
      });
    }

    this.removeBlock(block);
    this.updateHud();
  }

  deliverBlockToSlot(block, slot) {
    const provided = block.count;
    const remainingBefore = slot.order;
    const orderedTotal = slot.orderTotal || remainingBefore;
    const remainingAfter = remainingBefore - provided;
    const trayRect = slot.elTray.getBoundingClientRect();
    const tx = trayRect.left + trayRect.width / 2;
    const ty = trayRect.top + trayRect.height / 2;

    const isOneShotExact = slot.deliveredBalls === 0 && remainingAfter === 0;
    this.removeBlock(block);
    slot.deliveredBalls += provided;
    slot.servedBalls = slot.deliveredBalls;
    slot.servedTimer = isOneShotExact ? 0.8 : 0.55;
    slot.oneShotTimer = isOneShotExact ? 0.8 : 0;
    this.records.totalServed++;

    if (remainingAfter > 0) {
      // 分割提供の途中投入：残り必要数をカウントダウンし、コンボは途切れず維持！
      slot.order = remainingAfter;
      const gain = provided * APP_DATA.rules.pricePerBall;
      this.sales += gain;

      slot.mood = 'happy';
      slot.bubble = this.pickRandom(APP_DATA.messages.partial).replace('{n}', String(remainingAfter));
      slot.bubbleType = 'happy';
      slot.partialBubbleTimer = 2.1;

      this.audio.playPartialServe();
      this.spawnPopup(tx, ty - 30, `+${gain.toLocaleString()}円`, '#ffe066', 1.18);
      this.spawnPopup(tx, ty - 2, `あと ${remainingAfter}個！`, '#fef08a', 0.96);
      this.spawnSparkles(tx, ty, 11, '#ffd54f');
    } else if (remainingAfter === 0) {
      // ぴったり完了（残り必要数 ＝＝ 0）：最終投入分 ＋ ぴったりボーナス（注文総数×20円） ＋ コンボボーナス
      slot.order = 0;
      slot.partialBubbleTimer = 0;
      this.stats.exact++;
      if (isOneShotExact) {
        this.stats.oneShotExact++;
      }
      this.stats.combo++;
      this.stats.maxCombo = Math.max(this.stats.maxCombo, this.stats.combo);
      const combo = this.stats.combo;

      const baseGain = provided * APP_DATA.rules.pricePerBall;
      const exactBonus = orderedTotal * APP_DATA.rules.exactBonusPerBall;
      const comboBonus = combo >= 2 ? (combo - 1) * APP_DATA.rules.comboBonusPerStep : 0;
      const totalGain = baseGain + exactBonus + comboBonus;
      this.sales += totalGain;

      const isMilestone =
        combo > 0 && combo % APP_DATA.rules.comboPopBonusInterval === 0;
      const basePopGain = isOneShotExact
        ? APP_DATA.rules.popOneShotBonus
        : APP_DATA.rules.popExactBonus;
      const popGain = basePopGain + (isMilestone ? APP_DATA.rules.comboPopBonusAmount : 0);
      this.popularity = Math.max(APP_DATA.rules.popularityMin, this.popularity + popGain);

      slot.mood = 'happy';
      slot.bubble = isOneShotExact
        ? this.pickRandom(APP_DATA.messages.oneShotExact)
        : this.pickRandom(APP_DATA.messages.exact);
      slot.bubbleType = 'happy';
      slot.leaving = 'happy';
      slot.leavingTimer = isOneShotExact ? 0.72 : 0.58;

      this.audio.playCash(true, combo);
      if (isOneShotExact) {
        this.audio.playOneShotExact();
      }
      if (isMilestone) {
        this.audio.playComboMilestone();
      }

      // 画面コンボカウンター & フィーバー状態の更新
      this.updateComboBadge(combo, true);
      this.updateFeverState();

      // 段階的ポップアップ＆パーティクル演出（一発ぴったりはさらに豪華！）
      if (isOneShotExact) {
        this.spawnBurstRing(tx, ty, 118, '#ffe066', 7);
        this.spawnBurstRing(tx, ty, 76, '#ffffff', 5);
        this.spawnSparkles(tx, ty, 38, '#ffe066');
        this.spawnComboConfetti(combo >= APP_DATA.rules.comboFeverMin ? 72 : combo >= APP_DATA.rules.comboGreatMin ? 56 : 34);
        this.triggerComboFlash(combo >= APP_DATA.rules.comboFeverMin ? 0.76 : 0.54);

        const headerText = combo >= APP_DATA.rules.comboFeverMin
          ? `一発ぴったり！ ${combo} COMBO!!`
          : combo >= APP_DATA.rules.comboGreatMin
            ? `一発ぴったり！ ${combo} COMBO!`
            : combo >= 2
              ? `一発ぴったり！ ${combo} COMBO`
              : '一発ぴったり！！';
        this.spawnPopup(tx, ty - 56, headerText, '#ffffff', 1.32, { rainbow: true });
        this.spawnPopup(tx, ty - 26, `+${totalGain.toLocaleString()}円！`, '#ffe066', 1.3);
        const detailLine = combo >= 2
          ? `コンボ +${comboBonus.toLocaleString()}円`
          : `ぴったり +${exactBonus.toLocaleString()}円`;
        this.spawnPopup(tx, ty + 2, detailLine, '#fff59d', 0.94);
        this.spawnPopup(tx, ty + 26, `人気 +${popGain}% UP!`, '#4ade80', 1.04);
      } else if (combo >= APP_DATA.rules.comboFeverMin) {
        this.spawnPopup(
          tx,
          ty - 52,
          `${combo} COMBO!! ${APP_DATA.combo.feverLabel}`,
          '#ffffff',
          1.34,
          { rainbow: true }
        );
        this.spawnPopup(tx, ty - 24, `+${totalGain.toLocaleString()}円！`, '#ffe066', 1.28);
        this.spawnPopup(tx, ty + 2, `コンボ +${comboBonus.toLocaleString()}円`, '#fff59d', 0.96);
        this.spawnSparkles(tx, ty, 34, '#ffeb3b');
        this.spawnComboConfetti(60);
        this.triggerComboFlash(0.68);
      } else if (combo >= APP_DATA.rules.comboGreatMin) {
        this.spawnPopup(
          tx,
          ty - 50,
          `${combo} COMBO!! ${APP_DATA.combo.greatLabel}`,
          '#ffffff',
          1.26,
          { rainbow: true }
        );
        this.spawnPopup(tx, ty - 24, `+${totalGain.toLocaleString()}円！`, '#ffe066', 1.22);
        this.spawnPopup(tx, ty + 2, `コンボ +${comboBonus.toLocaleString()}円`, '#fff59d', 0.92);
        this.spawnSparkles(tx, ty, 28, '#ffd54f');
        this.spawnComboConfetti(42);
        this.triggerComboFlash(0.48);
      } else if (combo >= 2) {
        this.spawnPopup(tx, ty - 46, `${combo} COMBO! +${comboBonus.toLocaleString()}円`, '#ffd54f', 1.15);
        this.spawnPopup(tx, ty - 20, `+${totalGain.toLocaleString()}円！`, '#ffe066', 1.22);
        this.spawnPopup(tx, ty + 6, `人気 +${popGain}%`, '#4ade80', 0.92);
        this.spawnSparkles(tx, ty, 26, '#ffd54f');
      } else {
        this.spawnPopup(tx, ty - 34, `+${totalGain.toLocaleString()}円！`, '#ffe066', 1.24);
        this.spawnPopup(tx, ty - 6, `ぴったり +${exactBonus}円`, '#fef08a', 0.88);
        this.spawnPopup(tx, ty + 18, `人気 +${popGain}%`, '#4ade80', 0.88);
        this.spawnSparkles(tx, ty, 16, '#ffd54f');
      }

      if (isMilestone) {
        const msText = APP_DATA.combo.milestoneText.replace('{amount}', String(APP_DATA.rules.comboPopBonusAmount));
        this.spawnPopup(window.innerWidth / 2, Math.max(88, ty - 76), `${combo}コンボ${msText}`, '#4ade80', 1.08);
      }
    } else {
      // 多めに完了（残り必要数 ＜ 0）：残り必要数分×50円 － 超過分×40円、人気±0%、コンボ終了
      slot.order = 0;
      slot.partialBubbleTimer = 0;
      const excess = -remainingAfter;
      const baseGain = remainingBefore * APP_DATA.rules.pricePerBall;
      const penalty = excess * APP_DATA.rules.wastePenaltyPerBall;
      const net = baseGain - penalty;
      this.sales = Math.max(0, this.sales + net);
      this.popularity = Math.max(APP_DATA.rules.popularityMin, this.popularity + APP_DATA.rules.popOverDelta);
      this.stats.over++;
      this.breakCombo('over');

      slot.mood = 'happy';
      slot.bubble = this.pickRandom(APP_DATA.messages.over);
      slot.bubbleType = 'happy';
      slot.leaving = 'happy';
      slot.leavingTimer = 0.58;

      this.audio.playCash(false);
      this.spawnPopup(tx, ty - 28, `${net >= 0 ? '+' : ''}${net.toLocaleString()}円`, '#fde68a', 1.15);
      this.spawnPopup(tx, ty - 2, `超過${excess}個 -${penalty}円`, '#fca5a5', 0.88);
      this.spawnSparkles(tx, ty, 9, '#ffd54f');
    }

    this.renderSlotDom(slot);
    this.updateHud();

    // バッジ統計の即時更新＆リアルタイム判定（81マス・コンボ・別の式・累計ぴったり等）
    const rtUnlocked = BadgeEngine.recordDelivery(
      this.records,
      block.rows,
      block.cols,
      orderedTotal,
      isOneShotExact,
      remainingAfter === 0,
      this.stats.combo
    );
    StorageManager.saveRecords(this.records);
    if (rtUnlocked.length > 0) {
      if (!Array.isArray(this.stageUnlockedBadges)) this.stageUnlockedBadges = [];
      rtUnlocked.forEach((b) => {
        if (!this.stageUnlockedBadges.some((existing) => existing.id === b.id)) {
          this.stageUnlockedBadges.push(b);
        }
      });
      this.enqueueBadgeToasts(rtUnlocked);
    }

    // 人気0%でゲームオーバー即時判定（ステージクリアは制限時間経過で判定）
    if (this.popularity <= APP_DATA.rules.popularityMin) {
      this.triggerGameOver();
    }
  }

  pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /* ============================================================================
     パーティクル＆ポップアップ
     ============================================================================ */
  spawnSteam(x, y, dark = false) {
    this.steamParticles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 14,
      vy: -22 - Math.random() * 20,
      size: 6 + Math.random() * 8,
      life: 0,
      maxLife: 0.9 + Math.random() * 0.55,
      dark,
    });
  }

  spawnSparkles(x, y, count = 12, color = '#ffe066') {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 48 + Math.random() * 90;
      this.fxParticles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        size: 4 + Math.random() * 5,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        color: i % 2 === 0 ? color : '#ffffff',
        kind: 'star',
      });
    }
  }

  spawnBurstRing(x, y, maxRadius = 100, color = '#ffe066', lineWidth = 6) {
    this.fxParticles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 16,
      maxRadius,
      lineWidth,
      life: 0.52,
      maxLife: 0.52,
      color,
      kind: 'ring',
    });
  }

  spawnCelebrationConfetti() {
    const colors = ['#ff5252', '#ffd54f', '#4ade80', '#38bdf8', '#f472b6', '#ffffff'];
    for (let i = 0; i < 65; i++) {
      this.fxParticles.push({
        x: Math.random() * window.innerWidth,
        y: -15 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 90,
        vy: 110 + Math.random() * 140,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 8,
        life: 2.2 + Math.random() * 1.4,
        maxLife: 3.6,
        color: colors[i % colors.length],
        kind: 'confetti',
      });
    }
  }

  spawnComboConfetti(count = 45) {
    const colors = ['#ff5252', '#ffd54f', '#4ade80', '#38bdf8', '#f472b6', '#fb923c', '#ffffff'];
    const vw = window.innerWidth;
    for (let i = 0; i < count; i++) {
      const fromSide = i % 3 !== 0;
      const startX = fromSide
        ? (i % 2 === 0 ? vw * 0.12 + Math.random() * vw * 0.25 : vw * 0.63 + Math.random() * vw * 0.25)
        : Math.random() * vw;
      this.fxParticles.push({
        x: startX,
        y: -14 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 140,
        vy: 120 + Math.random() * 170,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 10,
        life: 1.65 + Math.random() * 1.1,
        maxLife: 2.75,
        color: colors[i % colors.length],
        kind: 'confetti',
      });
    }
  }

  triggerComboFlash(alpha = 0.5) {
    this.comboFlashAlpha = Math.max(this.comboFlashAlpha, alpha);
  }

  isFeverCombo() {
    return this.stats.combo >= APP_DATA.rules.comboFeverMin;
  }

  updateFeverState() {
    const active = this.isFeverCombo() && this.state === 'PLAYING';
    this.dom.gameApp.classList.toggle('is-combo-fever', active);
    this.audio.setFeverMode(active);
  }

  clearComboUI() {
    if (this.comboBreakTimer) {
      clearTimeout(this.comboBreakTimer);
      this.comboBreakTimer = null;
    }
    const badge = this.dom.comboBadge;
    if (badge) {
      badge.className = 'combo-badge';
      badge.setAttribute('aria-hidden', 'true');
    }
    if (this.dom.comboMain) this.dom.comboMain.textContent = '';
    if (this.dom.comboSub) this.dom.comboSub.textContent = '';
    this.dom.gameApp.classList.remove('is-combo-fever');
    this.audio.setFeverMode(false);
  }

  updateComboBadge(combo, isNew = false) {
    const badge = this.dom.comboBadge;
    if (!badge) return;

    if (this.comboBreakTimer) {
      clearTimeout(this.comboBreakTimer);
      this.comboBreakTimer = null;
    }

    if (combo < 2) {
      badge.className = 'combo-badge';
      badge.setAttribute('aria-hidden', 'true');
      return;
    }

    const isFever = combo >= APP_DATA.rules.comboFeverMin;
    const isGreat = combo >= APP_DATA.rules.comboGreatMin && !isFever;
    const exclamations = isFever ? '!!!' : (isGreat ? '!!' : '!');

    this.dom.comboMain.textContent = `🔥 ${combo} COMBO${exclamations}`;
    this.dom.comboSub.textContent = isFever
      ? APP_DATA.combo.feverLabel
      : (isGreat ? APP_DATA.combo.greatLabel : '');

    badge.className = 'combo-badge is-visible';
    badge.classList.add(isFever ? 'is-tier-fever' : (isGreat ? 'is-tier-great' : 'is-tier-warm'));
    badge.setAttribute('aria-hidden', 'false');

    if (isNew) {
      badge.classList.remove('is-pop');
      void badge.offsetWidth; // バウンスアニメーションを再トリガー
      badge.classList.add('is-pop');
    }
  }

  breakCombo(_reason) {
    const prevCombo = this.stats.combo;
    this.stats.combo = 0;
    this.updateFeverState();

    if (prevCombo >= 2) {
      this.audio.playComboBreak();
      const badge = this.dom.comboBadge;
      if (badge) {
        if (this.comboBreakTimer) {
          clearTimeout(this.comboBreakTimer);
        }
        badge.className = 'combo-badge';
        void badge.offsetWidth;
        this.dom.comboMain.textContent = APP_DATA.combo.breakText;
        this.dom.comboSub.textContent = '';
        badge.className = 'combo-badge is-broken';
        badge.setAttribute('aria-hidden', 'false');
        this.comboBreakTimer = window.setTimeout(() => {
          this.comboBreakTimer = null;
          if (this.stats.combo < 2) {
            badge.className = 'combo-badge';
            badge.setAttribute('aria-hidden', 'true');
            this.dom.comboMain.textContent = '';
            this.dom.comboSub.textContent = '';
          }
        }, APP_DATA.combo.breakDisplayMs);
      }
    } else if (this.dom.comboBadge && !this.comboBreakTimer) {
      this.dom.comboBadge.className = 'combo-badge';
      this.dom.comboBadge.setAttribute('aria-hidden', 'true');
    }
  }

  spawnPopup(x, y, text, color = '#ffffff', scale = 1, options = {}) {
    this.popups.push({
      x,
      y,
      text,
      color,
      scale,
      rainbow: Boolean(options.rainbow),
      life: options.rainbow ? 1.35 : 1.15,
      maxLife: options.rainbow ? 1.35 : 1.15,
    });
  }

  /* ============================================================================
     メインループ（update / render）
     ============================================================================ */
  loop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
    this.lastFrameTime = now;

    if (this.state === 'PLAYING') {
      this.updateSimulation(dt);
    }
    this.updateParticles(dt);

    this.renderGriddle(now / 1000);
    this.renderFxOverlay(now / 1000);

    requestAnimationFrame((t) => this.loop(t));
  }

  updateSimulation(dt) {
    // 0. 制限時間カウントダウン（制限時間経過でステージクリア）
    this.timeRemaining = Math.max(0, this.timeRemaining - dt);
    const secCeil = Math.ceil(this.timeRemaining);
    if (secCeil !== this.lastTimerSecond) {
      this.lastTimerSecond = secCeil;
      if (secCeil <= 5 && secCeil >= 1) {
        this.audio.playCountdownTick(secCeil === 1);
      }
      this.updateHud();
    }
    if (this.timeRemaining <= 0) {
      this.triggerStageClear();
      return;
    }

    // 1. 鉄板ブロック更新
    const blocksCopy = [...this.blocks];
    for (const block of blocksCopy) {
      if (block.state === 'cooking') {
        block.elapsed += dt;
        block.steamTimer += dt;
        if (block.steamTimer >= 0.28) {
          block.steamTimer = 0;
          const c = this.getBlockScreenCenter(block);
          this.spawnSteam(
            c.x + (Math.random() - 0.5) * block.cols * this.layout.cellSize * 0.72,
            c.y + (Math.random() - 0.5) * block.rows * this.layout.cellSize * 0.48,
            false
          );
        }
        const cookDuration = Math.max(0.5, block.cookDuration || this.settings.cookTime || APP_DATA.rules.cookDuration);
        if (block.elapsed >= cookDuration) {
          block.state = 'flipping';
          block.flipElapsed = 0;
        }
      } else if (block.state === 'flipping') {
        block.flipElapsed += dt;
        let allDone = true;
        let playedPopThisTick = false;
        const maxFxStars = 20;
        const starStep = Math.max(1, Math.ceil(block.cells.length / maxFxStars));
        block.cells.forEach((cell, idx) => {
          const delay = idx * APP_DATA.rules.flipStagger;
          const localT = block.flipElapsed - delay;
          if (localT >= 0 && !cell.popPlayed) {
            cell.popPlayed = true;
            if (!playedPopThisTick) {
              playedPopThisTick = true;
              this.audio.playFlipPop(block.count > 1 ? 3 : 0);
            }
          }
          if (localT >= APP_DATA.rules.flipDuration * 0.55) {
            if (!cell.flipped) {
              cell.flipped = true;
              if (idx % starStep === 0) {
                const cr = this.layout.canvasRect;
                const sx = cr.left + this.layout.originX + (cell.c + 0.5) * this.layout.cellSize;
                const sy = cr.top + this.layout.originY + (cell.r + 0.5) * this.layout.cellSize;
                this.fxParticles.push({
                  x: sx,
                  y: sy - 6,
                  vx: (Math.random() - 0.5) * 30,
                  vy: -25 - Math.random() * 25,
                  size: 4.5,
                  life: 0.35,
                  maxLife: 0.35,
                  color: '#fff3a1',
                  kind: 'star',
                });
              }
            }
          }
          if (localT < APP_DATA.rules.flipDuration) {
            allDone = false;
          }
        });
        if (allDone) {
          block.state = 'ready';
          block.readyFlash = 0.6;
          block.burnRemaining = this.settings.burnTime;
          block.lastWarnSecond = 99;
          this.audio.playReady();
        }
      } else if (block.state === 'ready') {
        if (block.readyFlash > 0) block.readyFlash = Math.max(0, block.readyFlash - dt);
        block.burnRemaining -= dt;

        // 残り2秒から赤く点滅＆警告音＆黒い煙
        if (block.burnRemaining <= APP_DATA.rules.warnBurnSeconds && block.burnRemaining > 0) {
          const secInt = Math.ceil(block.burnRemaining);
          if (secInt < block.lastWarnSecond) {
            block.lastWarnSecond = secInt;
            this.audio.playWarnTick();
          }
          block.steamTimer += dt;
          if (block.steamTimer >= 0.22) {
            block.steamTimer = 0;
            const c = this.getBlockScreenCenter(block);
            this.spawnSteam(
              c.x + (Math.random() - 0.5) * block.cols * this.layout.cellSize * 0.6,
              c.y - block.rows * this.layout.cellSize * 0.2,
              true
            );
          }
        }

        if (block.burnRemaining <= 0) {
          this.burnBlock(block);
        }
      }
    }

    // 2. お客さん更新
    const activeCount = this.slots.filter((s) => s.customer && !s.leaving).length;
    let openToSpawn = this.settings.maxCustomers - activeCount;

    for (const slot of this.slots) {
      if (slot.oneShotTimer > 0) {
        slot.oneShotTimer = Math.max(0, slot.oneShotTimer - dt);
      }
      if (slot.servedTimer > 0) {
        slot.servedTimer = Math.max(0, slot.servedTimer - dt);
        if (slot.servedTimer === 0 && !slot.customer) {
          this.renderSlotDom(slot);
        }
      }

      if (!slot.customer) {
        if (openToSpawn > 0) {
          slot.spawnCooldown -= dt;
          if (slot.spawnCooldown <= 0) {
            this.spawnCustomerInSlot(slot);
            openToSpawn--;
          }
        }
        continue;
      }

      if (slot.leaving) {
        slot.leavingTimer -= dt;
        if (slot.leavingTimer <= 0) {
          slot.customer = null;
          slot.order = 0;
          slot.orderTotal = 0;
          slot.deliveredBalls = 0;
          slot.partialBubbleTimer = 0;
          slot.leaving = null;
          slot.servedBalls = 0;
          slot.servedTimer = 0;
          slot.oneShotTimer = 0;
          slot.spawnCooldown =
            this.currentStage.spawnDelayMin +
            Math.random() * (this.currentStage.spawnDelayMax - this.currentStage.spawnDelayMin);
          this.renderSlotDom(slot);
        }
        continue;
      }

      // 途中投入の「ありがとう！あと○個！」吹き出しを自然に元へ戻す
      if (slot.partialBubbleTimer > 0) {
        slot.partialBubbleTimer = Math.max(0, slot.partialBubbleTimer - dt);
        if (slot.partialBubbleTimer === 0) {
          const ratio = slot.waitRemaining / Math.max(1, slot.waitMax);
          slot.mood = ratio <= 0.3 ? 'hurry' : 'calm';
          slot.bubble = '';
          slot.bubbleType = '';
          this.renderSlotDom(slot);
        }
      }

      // 待ち時間カウントダウン
      slot.waitRemaining -= dt;
      if (slot.waitRemaining <= 0) {
        const r = slot.elTray.getBoundingClientRect();
        slot.partialBubbleTimer = 0;
        if (slot.deliveredBalls > 0) {
          // 1回以上投入された状態で時間切れ → 少ない数での提供扱い（人気 -10%、すでに入れた売上は維持）
          this.popularity = Math.max(APP_DATA.rules.popularityMin, this.popularity + APP_DATA.rules.popUnderPenalty);
          this.stats.under++;
          this.breakCombo('under');
          slot.mood = 'sad';
          slot.bubble = this.pickRandom(APP_DATA.messages.under);
          slot.bubbleType = 'sad';
          slot.leaving = 'sad';
          slot.leavingTimer = 0.72;
          this.audio.playUnder();

          this.spawnPopup(r.left + r.width / 2, r.top - 26, `不足のまま時間切れ`, '#bae6fd', 0.92);
          this.spawnPopup(r.left + r.width / 2, r.top - 2, `人気 ${APP_DATA.rules.popUnderPenalty}%`, '#ff6b6b', 1.05);
        } else {
          // 1個も入れていない状態で時間切れ → 怒って帰る（人気 -25%）
          this.popularity = Math.max(APP_DATA.rules.popularityMin, this.popularity + APP_DATA.rules.popTimeoutPenalty);
          this.stats.timeout++;
          this.breakCombo('timeout');
          slot.mood = 'angry';
          slot.bubble = this.pickRandom(APP_DATA.messages.timeout);
          slot.bubbleType = 'angry';
          slot.leaving = 'sad';
          slot.leavingTimer = 0.65;
          this.audio.playAngry();

          this.spawnPopup(r.left + r.width / 2, r.top - 8, `人気 ${APP_DATA.rules.popTimeoutPenalty}%`, '#ff5252', 1.1);
        }

        this.renderSlotDom(slot);
        this.updateHud();

        if (this.popularity <= APP_DATA.rules.popularityMin) {
          this.triggerGameOver();
          return;
        }
      } else {
        this.updateSlotWaitBar(slot);
      }
    }
  }

  updateParticles(dt) {
    for (let i = this.steamParticles.length - 1; i >= 0; i--) {
      const p = this.steamParticles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.size += dt * 10;
      if (p.life >= p.maxLife) this.steamParticles.splice(i, 1);
    }

    for (let i = this.fxParticles.length - 1; i >= 0; i--) {
      const p = this.fxParticles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'confetti') {
        p.rot += p.vRot * dt;
        p.vx += Math.sin(p.life * 6) * 20 * dt;
      } else if (p.kind === 'star') {
        p.vy += 120 * dt;
      } else if (p.kind === 'smoke') {
        p.size += dt * 14;
        p.vx *= 0.96;
      }
      if (p.life <= 0) this.fxParticles.splice(i, 1);
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.life -= dt;
      p.y -= 34 * dt;
      if (p.life <= 0) this.popups.splice(i, 1);
    }

    if (this.comboFlashAlpha > 0) {
      this.comboFlashAlpha = Math.max(0, this.comboFlashAlpha - dt * 1.65);
    }
  }

  /* ============================================================================
     鉄板レンダリング（鋳物フレーム・81穴・生地・ひっくり返り・完成光）
     ============================================================================ */
  renderGriddle(timeSec) {
    const ctx = this.gCtx;
    const { width, height, border, cellSize, originX, originY } = this.layout;
    ctx.clearRect(0, 0, width, height);

    // 外枠（鉄板フレーム・7コンボ以上のフィーバー時は金色に輝く！）
    const isFever = this.isFeverCombo();
    this.roundRect(ctx, 0, 0, width, height, 12);
    const rimGrad = ctx.createLinearGradient(0, 0, isFever ? width : 0, height);
    if (isFever) {
      const shimmer = 0.5 + 0.5 * Math.sin(timeSec * 5.2);
      rimGrad.addColorStop(0, '#a16207');
      rimGrad.addColorStop(0.2 + shimmer * 0.16, '#fff59d');
      rimGrad.addColorStop(0.5, '#f59e0b');
      rimGrad.addColorStop(0.72 + (1 - shimmer) * 0.12, '#fef08a');
      rimGrad.addColorStop(1, '#92400e');
    } else {
      rimGrad.addColorStop(0, '#62666b');
      rimGrad.addColorStop(0.5, '#43464b');
      rimGrad.addColorStop(1, '#26282b');
    }
    ctx.fillStyle = rimGrad;
    ctx.fill();
    ctx.lineWidth = isFever ? 3 : 2;
    ctx.strokeStyle = isFever ? '#fff59d' : '#141517';
    ctx.stroke();

    // 鉄板リベット（装飾ネジ）
    ctx.fillStyle = isFever ? '#fff9c4' : '#8b7355';
    const rivetOff = border * 0.45;
    const rivets = [
      [rivetOff, rivetOff], [width - rivetOff, rivetOff],
      [rivetOff, height - rivetOff], [width - rivetOff, height - rivetOff],
      [width / 2, rivetOff], [width / 2, height - rivetOff],
      [rivetOff, height / 2], [width - rivetOff, height / 2],
    ];
    for (const [rx, ry] of rivets) {
      ctx.beginPath();
      ctx.arc(rx, ry, Math.max(2.2, border * 0.18), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isFever ? '#b45309' : '#2d241b';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // 内側の黒い鋳物面
    const innerX = border - 2;
    const innerY = border - 2;
    const innerW = width - (border - 2) * 2;
    const innerH = height - (border - 2) * 2;
    this.roundRect(ctx, innerX, innerY, innerW, innerH, 6);
    const plateGrad = ctx.createRadialGradient(
      width * 0.5, height * 0.42, cellSize,
      width * 0.5, height * 0.5, Math.max(width, height) * 0.7
    );
    plateGrad.addColorStop(0, '#3e4044');
    plateGrad.addColorStop(0.7, '#2c2e32');
    plateGrad.addColorStop(1, '#1e2022');
    ctx.fillStyle = plateGrad;
    ctx.fill();

    // 9×9 の丸穴
    const wellR = cellSize * 0.43;
    for (let r = 0; r < APP_DATA.grid.rows; r++) {
      for (let c = 0; c < APP_DATA.grid.cols; c++) {
        const cx = originX + (c + 0.5) * cellSize;
        const cy = originY + (r + 0.5) * cellSize;

        // 上縁ハイライト＋下影
        ctx.beginPath();
        ctx.arc(cx, cy, wellR + 1.4, 0, Math.PI * 2);
        ctx.fillStyle = '#4f5258';
        ctx.fill();

        const wellGrad = ctx.createRadialGradient(
          cx, cy + wellR * 0.25, wellR * 0.1,
          cx, cy - wellR * 0.12, wellR * 1.1
        );
        wellGrad.addColorStop(0, '#2c2e33');
        wellGrad.addColorStop(0.65, '#191b1e');
        wellGrad.addColorStop(1, '#0b0c0e');
        ctx.beginPath();
        ctx.arc(cx, cy, wellR, 0, Math.PI * 2);
        ctx.fillStyle = wellGrad;
        ctx.fill();

        // くぼみの縁の照り
        ctx.beginPath();
        ctx.arc(cx, cy, wellR, Math.PI * 0.15, Math.PI * 0.85);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    // ブロック描画（ドラッグ中のものは鉄板上で半透明シルエット）
    for (const block of this.blocks) {
      this.drawBlock(ctx, block, originX, originY, cellSize, timeSec, block.dragging);
    }

    // ドラッグ選択プレビュー
    if (this.selection) {
      this.drawSelectionOverlay(ctx, this.selection, originX, originY, cellSize, timeSec);
    }
  }

  drawBlock(ctx, block, originX, originY, cellSize, timeSec, isGhost = false) {
    const x = originX + block.c0 * cellSize;
    const y = originY + block.r0 * cellSize;
    const w = block.cols * cellSize;
    const h = block.rows * cellSize;

    ctx.save();
    if (isGhost) {
      ctx.globalAlpha = 0.22;
    }

    const isWarning =
      block.state === 'ready' &&
      block.burnRemaining <= APP_DATA.rules.warnBurnSeconds &&
      block.burnRemaining > 0;
    const warnBlink = isWarning && Math.floor(timeSec * 8) % 2 === 0;

    // 1. 生地シート（焼き中 & ひっくり返り中）
    if (block.state === 'cooking' || block.state === 'flipping') {
      this.drawScallopedBatter(ctx, x, y, w, h, cellSize, timeSec);
    } else if (block.state === 'ready') {
      // 完成時の黄金の焼き枠・光
      const pulse = 0.65 + 0.35 * Math.sin(timeSec * 6);
      ctx.save();
      this.roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 10);
      ctx.fillStyle = warnBlink
        ? 'rgba(239, 68, 68, 0.35)'
        : `rgba(255, 209, 64, ${0.14 + pulse * 0.14})`;
      ctx.fill();
      ctx.lineWidth = Math.max(2.5, cellSize * 0.1);
      ctx.strokeStyle = warnBlink ? '#ff3b30' : (this.hoverReadyBlockId === block.id ? '#fff59d' : '#ffd54f');
      ctx.shadowColor = warnBlink ? 'rgba(239, 68, 68, 0.9)' : 'rgba(255, 213, 79, 0.85)';
      ctx.shadowBlur = isGhost ? 0 : (warnBlink ? 14 : 10 + pulse * 6);
      ctx.stroke();
      ctx.restore();
    }

    // 2. 各穴のたこ焼き描画
    const ballR = cellSize * 0.42;
    block.cells.forEach((cell, idx) => {
      const cx = originX + (cell.c + 0.5) * cellSize;
      const cy = originY + (cell.r + 0.5) * cellSize;

      if (block.state === 'cooking') {
        // 生地の中のくぼみ＆ふつふつ気泡
        const cookDuration = Math.max(0.5, block.cookDuration || this.settings.cookTime || APP_DATA.rules.cookDuration);
        const cookRatio = Math.min(1, block.elapsed / cookDuration);
        ctx.beginPath();
        ctx.arc(cx, cy, ballR * 0.86, 0, Math.PI * 2);
        const rVal = Math.round(245 - cookRatio * 14);
        const gVal = Math.round(227 - cookRatio * 24);
        const bVal = Math.round(176 - cookRatio * 48);
        ctx.fillStyle = `rgb(${rVal}, ${gVal}, ${bVal})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(186, 130, 62, 0.42)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // 小さな泡
        const bPulse = Math.sin(timeSec * 8 + cell.seed);
        if (bPulse > 0.25) {
          ctx.beginPath();
          ctx.arc(cx + Math.cos(cell.seed) * ballR * 0.35, cy + Math.sin(cell.seed) * ballR * 0.28, cellSize * 0.06, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
          ctx.fill();
        }
      } else if (block.state === 'flipping') {
        const delay = idx * APP_DATA.rules.flipStagger;
        const p = Math.max(0, Math.min(1, (block.flipElapsed - delay) / APP_DATA.rules.flipDuration));
        if (p <= 0) {
          // まだ裏返っていない生地状態
          this.drawHalfCookedWell(ctx, cx, cy, ballR);
        } else {
          // ポンッと跳ねながら180度回転！
          const jumpY = Math.sin(p * Math.PI) * cellSize * 0.56;
          const scaleY = Math.max(0.18, Math.abs(Math.cos(p * Math.PI)));
          const scaleX = 1 + Math.sin(p * Math.PI) * 0.14;
          const isTurned = p >= 0.5;

          // 穴の中の影
          ctx.beginPath();
          ctx.arc(cx, cy, ballR * 0.82, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(72, 42, 18, 0.45)';
          ctx.fill();

          ctx.save();
          ctx.translate(cx, cy - jumpY);
          ctx.scale(scaleX, scaleY);
          if (isTurned) {
            this.drawTakoyakiBall(ctx, 0, 0, ballR, false);
          } else {
            this.drawHalfCookedWell(ctx, 0, 0, ballR);
          }
          ctx.restore();
        }
      } else {
        // ready
        this.drawTakoyakiBall(ctx, cx, cy, ballR, warnBlink);
      }
    });

    // 3. 進行バー（焼き中＝クリーム→橙、完成後＝新鮮→赤警告）
    if (!isGhost) {
      const barPad = Math.max(4, cellSize * 0.16);
      const barH = Math.max(3.5, Math.min(6, cellSize * 0.15));
      const barX = x + barPad;
      const barY = y + h - barH - 2;
      const barW = Math.max(12, w - barPad * 2);

      this.roundRect(ctx, barX, barY, barW, barH, barH / 2);
      ctx.fillStyle = 'rgba(40, 20, 8, 0.55)';
      ctx.fill();

      if (block.state === 'cooking') {
        const cookDuration = Math.max(0.5, block.cookDuration || this.settings.cookTime || APP_DATA.rules.cookDuration);
        const ratio = Math.min(1, block.elapsed / cookDuration);
        this.roundRect(ctx, barX, barY, barW * ratio, barH, barH / 2);
        ctx.fillStyle = '#ffca28';
        ctx.fill();
      } else if (block.state === 'ready') {
        const ratio = Math.max(0, Math.min(1, block.burnRemaining / Math.max(1, this.settings.burnTime)));
        this.roundRect(ctx, barX, barY, barW * ratio, barH, barH / 2);
        ctx.fillStyle = isWarning ? '#ef4444' : ratio < 0.5 ? '#f59e0b' : '#4ade80';
        ctx.fill();
      }
    }

    // 4. かけ算の式（例：2 × 4）— 答えは表示せず暗算を促す！
    const eqText = `${block.rows}×${block.cols}`;
    const minDim = Math.min(w, h);
    const fontSize = Math.max(
      18,
      Math.min(52, Math.min(minDim * 0.72, (w * 0.94) / (eqText.length * 0.58)))
    );
    ctx.save();
    ctx.font = `900 ${fontSize}px 'Hiragino Maru Gothic ProN', 'Yu Gothic UI', system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;

    const tx = x + w / 2;
    const ty = y + h / 2 - 1;

    // 外側フチ（視認性最強）
    ctx.lineWidth = Math.max(4, fontSize * 0.28);
    ctx.strokeStyle = '#ffffff';
    ctx.strokeText(eqText, tx, ty);

    // 内側文字色（状態別）
    ctx.fillStyle = warnBlink
      ? '#dc2626'
      : block.state === 'ready'
        ? '#9a3412'
        : '#1e5aa8';
    ctx.fillText(eqText, tx, ty);
    ctx.restore();

    ctx.restore();
  }

  drawHalfCookedWell(ctx, cx, cy, r) {
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    const g = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, r * 0.1, cx, cy, r);
    g.addColorStop(0, '#fff2c2');
    g.addColorStop(0.7, '#e8bc72');
    g.addColorStop(1, '#b57433');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = '#7c4519';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  drawScallopedBatter(ctx, x, y, w, h, cellSize, timeSec) {
    const pad = Math.max(1.5, cellSize * 0.05);
    const bx = x + pad;
    const by = y + pad;
    const bw = w - pad * 2;
    const bh = h - pad * 2;
    const wobble = Math.sin(timeSec * 4) * 1.1;

    ctx.save();
    this.roundRect(ctx, bx, by, bw, bh, Math.min(14, cellSize * 0.36));
    const grad = ctx.createLinearGradient(bx, by, bx, by + bh);
    grad.addColorStop(0, '#fff8db');
    grad.addColorStop(0.65, '#f5dfa6');
    grad.addColorStop(1, '#e6be78');
    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
    ctx.shadowBlur = 4;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#c89246';
    ctx.stroke();

    // ふわっとした生地の膨らみ（角をやさしく波打たせる）
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.ellipse(bx + bw * 0.3, by + bh * 0.22, bw * 0.2, Math.max(2, bh * 0.08 + wobble * 0.2), -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawTakoyakiBall(ctx, cx, cy, r, burntTint = false) {
    // こんがりきつね色本体
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    const bodyGrad = ctx.createRadialGradient(
      cx - r * 0.32, cy - r * 0.32, r * 0.1,
      cx, cy, r * 1.05
    );
    if (burntTint) {
      bodyGrad.addColorStop(0, '#d97706');
      bodyGrad.addColorStop(0.6, '#7c2d12');
      bodyGrad.addColorStop(1, '#291207');
    } else {
      bodyGrad.addColorStop(0, '#ffd480');
      bodyGrad.addColorStop(0.5, '#d97c24');
      bodyGrad.addColorStop(1, '#7a350e');
    }
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.lineWidth = Math.max(1, r * 0.09);
    ctx.strokeStyle = '#4d2008';
    ctx.stroke();

    // ソースのとろみキャップ
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.14, r * 0.72, Math.PI * 1.06, Math.PI * 1.94);
    ctx.quadraticCurveTo(cx + r * 0.42, cy + r * 0.1, cx + r * 0.18, cy - r * 0.08);
    ctx.quadraticCurveTo(cx, cy + r * 0.16, cx - r * 0.22, cy - r * 0.06);
    ctx.quadraticCurveTo(cx - r * 0.46, cy + r * 0.08, cx - r * 0.68, cy - r * 0.24);
    ctx.closePath();
    ctx.fillStyle = burntTint ? '#2b1207' : '#57240b';
    ctx.fill();

    // ツヤ
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.24, cy - r * 0.44, r * 0.22, r * 0.1, -0.35, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 240, 214, 0.5)';
    ctx.fill();

    // 青のりドット
    if (!burntTint) {
      ctx.fillStyle = '#4f993d';
      ctx.beginPath();
      ctx.arc(cx - r * 0.12, cy - r * 0.25, Math.max(1, r * 0.09), 0, Math.PI * 2);
      ctx.arc(cx + r * 0.2, cy - r * 0.3, Math.max(1, r * 0.09), 0, Math.PI * 2);
      ctx.arc(cx + r * 0.04, cy - r * 0.42, Math.max(0.9, r * 0.08), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawSelectionOverlay(ctx, sel, originX, originY, cellSize, timeSec) {
    const x = originX + sel.c0 * cellSize;
    const y = originY + sel.r0 * cellSize;
    const rows = sel.r1 - sel.r0 + 1;
    const cols = sel.c1 - sel.c0 + 1;
    const w = cols * cellSize;
    const h = rows * cellSize;

    ctx.save();
    this.roundRect(ctx, x + 1, y + 1, w - 2, h - 2, 8);
    if (sel.valid) {
      ctx.fillStyle = 'rgba(255, 241, 184, 0.45)';
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#ffca28';
      ctx.stroke();
    } else {
      const pulse = 0.28 + 0.14 * Math.sin(timeSec * 14);
      ctx.fillStyle = `rgba(239, 68, 68, ${pulse})`;
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#ef4444';
      ctx.setLineDash([7, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 選択サイズ表示（式のみ・答えなし）
    const label = sel.valid ? `${rows}×${cols}` : `${rows}×${cols} !`;
    const fontSize = Math.max(18, Math.min(46, Math.min(w, h) * 0.68));
    ctx.font = `900 ${fontSize}px 'Hiragino Maru Gothic ProN', system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, fontSize * 0.26);
    ctx.strokeStyle = '#ffffff';
    ctx.strokeText(label, x + w / 2, y + h / 2);
    ctx.fillStyle = sel.valid ? '#b45309' : '#dc2626';
    ctx.fillText(label, x + w / 2, y + h / 2);
    ctx.restore();
  }

  /* ============================================================================
     オーバーレイFX & ドラッグ浮上ブロック描画
     ============================================================================ */
  renderFxOverlay(timeSec) {
    const ctx = this.fxCtx;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    ctx.clearRect(0, 0, vw, vh);

    // 4コンボ以上の黄金色フラッシュ（画面周囲からふわりと光って中央の見やすさを維持）
    if (this.comboFlashAlpha > 0) {
      const g = ctx.createRadialGradient(
        vw * 0.5, vh * 0.5, Math.min(vw, vh) * 0.22,
        vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.72
      );
      g.addColorStop(0, 'rgba(255, 224, 102, 0)');
      g.addColorStop(0.65, `rgba(255, 202, 40, ${(this.comboFlashAlpha * 0.34).toFixed(3)})`);
      g.addColorStop(1, `rgba(255, 193, 7, ${(this.comboFlashAlpha * 0.85).toFixed(3)})`);
      ctx.save();
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, vw, vh);
      ctx.restore();
    }

    // 湯気パーティクル
    for (const p of this.steamParticles) {
      const t = p.life / p.maxLife;
      const alpha = (1 - t) * (p.dark ? 0.45 : 0.34);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = p.dark ? '#2b2b2b' : '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // ドラッグ中の完成ブロックを舟皿の上へ浮かせて描画
    if (this.dragBlock && this.dragBlock.block) {
      const { block, px, py, offsetY, hoverSlot } = this.dragBlock;
      const cs = this.layout.cellSize;
      const w = block.cols * cs;
      const h = block.rows * cs;
      const scale = 1.07;

      // ターゲット舟皿がある場合はガイド線
      if (hoverSlot !== null) {
        const trayRect = this.slots[hoverSlot].elTray.getBoundingClientRect();
        const tx = trayRect.left + trayRect.width / 2;
        const ty = trayRect.top + trayRect.height / 2;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(px, py - offsetY);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = 'rgba(255, 228, 92, 0.85)';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(px, py - offsetY);
      ctx.scale(scale, scale);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 12;

      const tempBlock = { ...block, dragging: false };
      this.drawBlock(
        ctx,
        tempBlock,
        -w / 2 - block.c0 * cs,
        -h / 2 - block.r0 * cs,
        cs,
        timeSec,
        false
      );
      ctx.restore();
    }

    // キラキラ・煙・紙吹雪
    for (const p of this.fxParticles) {
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      if (p.kind === 'ring') {
        const progress = 1 - Math.max(0, p.life / p.maxLife);
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = p.size + (p.maxRadius - p.size) * eased;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, p.lineWidth * (1 - progress * 0.8));
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === 'smoke') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else {
        // 4角星
        ctx.translate(p.x, p.y);
        ctx.beginPath();
        const r = p.size;
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.3, -r * 0.3);
        ctx.lineTo(r, 0);
        ctx.lineTo(r * 0.3, r * 0.3);
        ctx.lineTo(0, r);
        ctx.lineTo(-r * 0.3, r * 0.3);
        ctx.lineTo(-r, 0);
        ctx.lineTo(-r * 0.3, -r * 0.3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // フローティング売上 / ダメージポップアップ（虹色グラデーション対応）
    for (const p of this.popups) {
      const t = 1 - p.life / p.maxLife;
      const alpha = t < 0.72 ? 1 : (1 - t) / 0.28;
      const size = Math.round(24 * p.scale);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = `900 ${size}px 'Hiragino Maru Gothic ProN', system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(4, size * 0.26);
      const measuredW = ctx.measureText(p.text).width;
      const padX = Math.min(vw * 0.5, measuredW * 0.5 + 10);
      const drawX = Math.max(padX, Math.min(vw - padX, p.x));
      ctx.strokeStyle = p.rainbow ? '#3b0764' : '#2d1408';
      ctx.strokeText(p.text, drawX, p.y);
      if (p.rainbow) {
        const textW = Math.max(120, measuredW);
        const shift = (timeSec * 140) % textW;
        const grad = ctx.createLinearGradient(drawX - textW / 2 - shift * 0.2, p.y, drawX + textW / 2, p.y);
        grad.addColorStop(0, '#ff6b6b');
        grad.addColorStop(0.2, '#ffe066');
        grad.addColorStop(0.4, '#4ade80');
        grad.addColorStop(0.65, '#38bdf8');
        grad.addColorStop(0.85, '#f472b6');
        grad.addColorStop(1, '#ffe066');
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = p.color;
      }
      ctx.fillText(p.text, drawX, p.y);
      ctx.restore();
    }
  }

  roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
}

/* ============================================================================
   PWA マネージャー（自動更新・オフライン検知・インストール誘導）
   ============================================================================ */
const PWAManager = {
  deferredPrompt: null,
  reloading: false,

  init() {
    this.registerServiceWorker();
    this.setupOnlineStatus();
    this.setupInstallButtons();
  },

  registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js', { scope: './' })
        .then((reg) => {
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                const toast = document.getElementById('update-toast');
                if (toast) toast.classList.remove('is-hidden');
              }
            });
          });
        })
        .catch(() => {
          /* オフラインやプレビュー環境でのSW登録失敗時はアプリ継続 */
        });

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (this.reloading) return;
        this.reloading = true;
        window.location.reload();
      });
    });
  },

  setupOnlineStatus() {
    const toast = document.getElementById('offline-toast');
    const update = () => {
      if (!toast) return;
      toast.classList.toggle('is-hidden', navigator.onLine);
    };
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    update();
  },

  setupInstallButtons() {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (isStandalone) return;

    const btnTitle = document.getElementById('btn-install-title');
    const btnSettings = document.getElementById('btn-install-settings');
    const iosModal = document.getElementById('ios-install-modal');
    const btnIosClose = document.getElementById('btn-ios-close');
    const isIOS = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());

    const showButtons = () => {
      btnTitle.classList.remove('is-hidden');
      btnSettings.classList.remove('is-hidden');
    };

    const hideButtons = () => {
      btnTitle.classList.add('is-hidden');
      btnSettings.classList.add('is-hidden');
    };

    const handleInstallClick = async () => {
      if (this.deferredPrompt) {
        this.deferredPrompt.prompt();
        const result = await this.deferredPrompt.userChoice;
        if (result.outcome === 'accepted') {
          hideButtons();
        }
        this.deferredPrompt = null;
      } else if (isIOS) {
        iosModal.classList.add('is-open');
      }
    };

    btnTitle.addEventListener('click', handleInstallClick);
    btnSettings.addEventListener('click', handleInstallClick);
    btnIosClose.addEventListener('click', () => iosModal.classList.remove('is-open'));

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      showButtons();
    });

    window.addEventListener('appinstalled', () => {
      hideButtons();
      this.deferredPrompt = null;
    });

    if (isIOS) {
      showButtons();
    }
  },
};

/* ============================================================================
   アプリ起動
   ============================================================================ */
window.addEventListener('DOMContentLoaded', () => {
  PWAManager.init();
  window.__takoyakiGame = new TakoyakiGame();
});
