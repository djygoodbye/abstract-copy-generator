const WORKSPACES = {
  abstract: {
    label: '抽象专区',
    subtitle: '把日常、尴尬和一点点不合逻辑，搅拌成一句可以继续加工的文案。',
    placeholder: '把你觉得真正抽象、荒诞而且逻辑成立的文案粘贴到这里',
    learningKey: 'abstract-copy-learning-v2',
    favoritesKey: 'abstract-copy-favorites-v1',
    progressKey: 'abstract-copy-progress-v1',
    patterns: {
      contrast: { label: '反差偷换' },
      pun: { label: '双关错位' },
      brag: { label: '装逼夸张' },
      conditional: { label: '如果那么' },
      escalation: { label: '规则升级' },
      compression: { label: '压缩隐喻' },
      dry: { label: '一本正经的冷处理' }
    },
    samples: [
      { id: 'seed-1', text: '说我朋友圈没营养的 你朋友圈炖老母鸡了', rating: 5, pattern: 'pun', source: '初始样本' },
      { id: 'seed-2', text: '如果世界是一头大象，那么抽象是否是对生活的反抗', rating: 5, pattern: 'conditional', source: '初始样本' },
      { id: 'seed-3', text: '居然真的有男孩子愿意大晚上跑过来给我送吃的，我真的很感动，就是配送费贵了点', rating: 5, pattern: 'contrast', source: '初始样本' },
      { id: 'seed-4', text: '我曾经失恋的时候吧？我有多疯狂。反正是下着暴雨。然后，露着腹肌，然后打球。打了足足6个小时。', rating: 5, pattern: 'brag', source: '初始样本' },
      { id: 'seed-5', text: '如果有下辈子我要投胎成鸟，不开心就在人类头上拉屎', rating: 5, pattern: 'conditional', source: '初始样本' },
      { id: 'seed-6', text: '有时候我真想发一句 好感-1 然后啥也不说', rating: 5, pattern: 'dry', source: '初始样本' },
      { id: 'seed-7', text: '冷吗？我开热点给你', rating: 5, pattern: 'pun', source: '初始样本' },
      { id: 'seed-8', text: '豆包，把我的收款码投给全世界的人，有钱人投两份', rating: 5, pattern: 'escalation', source: '初始样本' },
      { id: 'seed-9', text: '在圆圆的地球上扁扁的生活', rating: 5, pattern: 'compression', source: '初始样本' },
      { id: 'seed-10', text: '攒了好多要买的东西但是没攒钱', rating: 5, pattern: 'dry', source: '初始样本' }
    ]
  },
  melancholy: {
    label: '忧郁专区',
    subtitle: '把关系的余温、城市的灯和没有说出口的话，写成一条安静但有重量的文案。',
    placeholder: '把你觉得真正忧郁、克制、有画面感的文案粘贴到这里',
    learningKey: 'melancholy-copy-learning-v1',
    favoritesKey: 'melancholy-copy-favorites-v1',
    progressKey: 'melancholy-copy-progress-v1',
    patterns: {
      quiet: { label: '安静克制' },
      heartbreak: { label: '关系余温' },
      city: { label: '城市孤独' },
      existence: { label: '存在感' },
      contrast: { label: '温柔反差' }
    },
    samples: [
      { id: 'melancholy-seed-1', text: '今天没有发生什么，只是开心的时候还是下意识想告诉你。', rating: 5, pattern: 'heartbreak', source: '初始样本' },
      { id: 'melancholy-seed-2', text: '我把聊天框删了，手机却还记得你的头像。', rating: 5, pattern: 'heartbreak', source: '初始样本' },
      { id: 'melancholy-seed-3', text: '城市的灯都亮着，只有我不知道该去哪一盏。', rating: 5, pattern: 'city', source: '初始样本' },
      { id: 'melancholy-seed-4', text: '我在人群里走了很久，最后发现最像路人的还是自己。', rating: 5, pattern: 'existence', source: '初始样本' },
      { id: 'melancholy-seed-5', text: '后来我学会了说没关系，代价是没人再问我有没有关系。', rating: 5, pattern: 'contrast', source: '初始样本' },
      { id: 'melancholy-seed-6', text: '我们没有吵架，只是把想说的话都留给了下一次。', rating: 5, pattern: 'heartbreak', source: '初始样本' },
      { id: 'melancholy-seed-7', text: '凌晨的风很懂事，它从不问我为什么还没睡。', rating: 5, pattern: 'quiet', source: '初始样本' },
      { id: 'melancholy-seed-8', text: '我把生活过得很安静，安静到连遗憾都不敢出声。', rating: 5, pattern: 'quiet', source: '初始样本' },
      { id: 'melancholy-seed-9', text: '有些告别没有仪式，只是某天开始，分享欲先走了。', rating: 5, pattern: 'heartbreak', source: '初始样本' },
      { id: 'melancholy-seed-10', text: '我站在地铁里，所有人都有目的地，只有我在经过。', rating: 5, pattern: 'city', source: '初始样本' },
      { id: 'melancholy-seed-11', text: '如果时间真的会带走一切，它为什么还把你的名字留下来。', rating: 5, pattern: 'existence', source: '初始样本' },
      { id: 'melancholy-seed-12', text: '我说没事的时候，通常只是事情已经懒得解释了。', rating: 5, pattern: 'contrast', source: '初始样本' }
    ]
  }
};

let activeWorkspace = 'abstract';
let PATTERNS = WORKSPACES[activeWorkspace].patterns;
let current = null;
let cardTarget = null;
let favorites = loadFavorites();
let learningSamples = loadLearningSamples();
let progress = loadProgress();
const serverStorage = { ready: false, queue: Promise.resolve() };

const elements = {
  workspaceSubtitle: document.querySelector('#workspace-subtitle'),
  workspaceTabs: document.querySelectorAll('.workspace-tab'),
  pattern: document.querySelector('#pattern-select'),
  resultStyle: document.querySelector('#result-style'),
  resultText: document.querySelector('#result-text'),
  resultReference: document.querySelector('#result-reference'),
  generate: document.querySelector('#generate-btn'),
  favorite: document.querySelector('#favorite-btn'),
  copy: document.querySelector('#copy-btn'),
  feedbackUp: document.querySelector('#feedback-up'),
  feedbackDown: document.querySelector('#feedback-down'),
  cardBtn: document.querySelector('#card-btn'),
  cardPanel: document.querySelector('#card-panel'),
  cardClose: document.querySelector('#card-close-btn'),
  cardCanvas: document.querySelector('#card-canvas'),
  cardBackground: document.querySelector('#card-bg-select'),
  cardFont: document.querySelector('#card-font-select'),
  cardColor: document.querySelector('#card-color-select'),
  cardTextSize: document.querySelector('#card-text-size'),
  cardTextSizeValue: document.querySelector('#card-text-size-value'),
  cardSize: document.querySelector('#card-size-select'),
  cardPreviewWrap: document.querySelector('.card-preview-wrap'),
  cardGenerate: document.querySelector('#card-generate-btn'),
  cardShare: document.querySelector('#card-share-btn'),
  cardDownload: document.querySelector('#card-download-btn'),
  cardStatus: document.querySelector('#card-status'),
  cardSource: document.querySelector('#card-source'),
  cardSourceText: document.querySelector('#card-source-text'),
  cardCurrentBtn: document.querySelector('#card-current-btn'),
  aiModeHint: document.querySelector('#ai-mode-hint'),
  aiProvider: document.querySelector('#ai-provider'),
  aiModel: document.querySelector('#ai-model'),
  aiBaseUrl: document.querySelector('#ai-base-url'),
  aiKey: document.querySelector('#ai-key'),
  aiProviderNote: document.querySelector('#ai-provider-note'),
  aiEnabled: document.querySelector('#ai-enabled'),
  aiSave: document.querySelector('#ai-save-btn'),
  aiTest: document.querySelector('#ai-test-btn'),
  aiClear: document.querySelector('#ai-clear-btn'),
  aiStatus: document.querySelector('#ai-status'),
  installBtn: document.querySelector('#install-btn'),
  installStatus: document.querySelector('#install-status'),
  installDialog: document.querySelector('#install-dialog'),
  installDialogClose: document.querySelector('#install-dialog-close'),
  updateBanner: document.querySelector('#update-banner'),
  updateBtn: document.querySelector('#update-btn'),
  export: document.querySelector('#export-btn'),
  status: document.querySelector('#status'),
  learningInput: document.querySelector('#learning-input'),
  learningRating: document.querySelector('#learning-rating'),
  learningPattern: document.querySelector('#learning-pattern'),
  learn: document.querySelector('#learn-btn'),
  learningStatus: document.querySelector('#learning-status'),
  learningStats: document.querySelector('#learning-stats'),
  learningList: document.querySelector('#learning-list'),
  exportData: document.querySelector('#export-data-btn'),
  importData: document.querySelector('#import-data-btn'),
  importDataInput: document.querySelector('#import-data-input'),
  dataStatus: document.querySelector('#data-status'),
  filter: document.querySelector('#filter-select'),
  favoritesList: document.querySelector('#favorites-list')
};

function workspaceConfig() {
  return WORKSPACES[activeWorkspace];
}

function makeId(prefix = 'item') {
  const uuid = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${uuid}`;
}

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // 隐私模式或 file:// 环境禁用存储时，页面仍然可以继续生成。
  }
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function weightedPick(items, weights) {
  const total = weights.reduce((sum, weight) => sum + Math.max(0, weight), 0);
  if (!total) return pick(items);
  let cursor = Math.random() * total;
  for (let index = 0; index < items.length; index += 1) {
    cursor -= Math.max(0, weights[index]);
    if (cursor <= 0) return items[index];
  }
  return items[items.length - 1];
}

function normalizeText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function patternLabel(pattern) {
  return PATTERNS[pattern]?.label || '旧版文案';
}

function starString(rating) {
  return `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}`;
}

function inferMelancholyPattern(text) {
  if (/你|我们|喜欢|聊天|告别|前任|分开|关系|分享/.test(text)) return 'heartbreak';
  if (/城市|地铁|街|灯|人群|车站|路人/.test(text)) return 'city';
  if (/世界|存在|人生|时间|意义|生活/.test(text)) return 'existence';
  if (/没事|安静|凌晨|夜|风|雨|遗憾/.test(text)) return 'quiet';
  return 'contrast';
}

function inferPattern(text) {
  if (activeWorkspace === 'melancholy') return inferMelancholyPattern(text);
  if (/收款码|有钱人|投给全世界|投两份/.test(text)) return 'escalation';
  if (/热点|配送费|朋友圈.*炖|开热点/.test(text)) return 'pun';
  if (/失恋|暴雨|腹肌|打球.*小时|有多疯狂/.test(text)) return 'brag';
  if (/下辈子|投胎|如果.*那么|世界是一头/.test(text)) return 'conditional';
  if (/地球.*生活|圆圆.*扁扁/.test(text)) return 'compression';
  if (/好感.?-?1|啥也不说|攒了好多.*没攒|攒.*但是/.test(text)) return 'dry';
  if (/居然|就是|结果|但是|然而/.test(text)) return 'contrast';
  return 'contrast';
}

function sanitizeSample(sample) {
  if (!sample || typeof sample.text !== 'string') return null;
  const text = normalizeText(sample.text);
  if (!text) return null;
  const rating = Math.min(5, Math.max(1, Number(sample.rating) || 3));
  const pattern = PATTERNS[sample.pattern] ? sample.pattern : inferPattern(text);
  return {
    id: sample.id || makeId('sample'),
    text,
    rating,
    pattern,
    source: sample.source || '用户投喂',
    createdAt: sample.createdAt || new Date().toISOString()
  };
}

function currentFavoritesKey() {
  return workspaceConfig().favoritesKey;
}

function currentLearningKey() {
  return workspaceConfig().learningKey;
}

function currentProgressKey() {
  return workspaceConfig().progressKey;
}

function loadFavorites() {
  try {
    const saved = JSON.parse(safeGet(currentFavoritesKey()) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  safeSet(currentFavoritesKey(), JSON.stringify(favorites));
  queueServerSave();
}

function loadLearningSamples() {
  const raw = safeGet(currentLearningKey());
  if (raw === null) {
    const seeded = workspaceConfig().samples.map(sample => ({ ...sample, createdAt: new Date().toISOString() }));
    safeSet(currentLearningKey(), JSON.stringify(seeded));
    return seeded;
  }
  try {
    const saved = JSON.parse(raw);
    return Array.isArray(saved) ? saved.map(sanitizeSample).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveLearningSamples() {
  safeSet(currentLearningKey(), JSON.stringify(learningSamples));
  queueServerSave();
}

function emptyProgress() {
  return { generated: 0, generationLog: [], feedbackLog: [], generatedTexts: [], rejectedTexts: [], likedTexts: [] };
}

function loadProgress() {
  try {
    const saved = JSON.parse(safeGet(currentProgressKey()) || 'null');
    if (!saved || typeof saved !== 'object') return emptyProgress();
    return {
      generated: Number(saved.generated) || 0,
      generationLog: Array.isArray(saved.generationLog) ? saved.generationLog.slice(-100) : [],
      feedbackLog: Array.isArray(saved.feedbackLog) ? saved.feedbackLog.slice(-100) : [],
      generatedTexts: Array.isArray(saved.generatedTexts) ? saved.generatedTexts.slice(-300) : [],
      rejectedTexts: Array.isArray(saved.rejectedTexts) ? saved.rejectedTexts.slice(-300) : [],
      likedTexts: Array.isArray(saved.likedTexts) ? saved.likedTexts.slice(-300) : []
    };
  } catch {
    return emptyProgress();
  }
}

function saveProgress() {
  safeSet(currentProgressKey(), JSON.stringify(progress));
  queueServerSave();
}

function readStoredJson(key, fallback) {
  try {
    const raw = safeGet(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function recordKey(record) {
  return record?.id || record?.copyId || record?.text || JSON.stringify(record);
}

function mergeRecordArrays(localRecords, remoteRecords) {
  const merged = new Map();
  for (const record of remoteRecords || []) merged.set(recordKey(record), record);
  for (const record of localRecords || []) merged.set(recordKey(record), record);
  return Array.from(merged.values());
}

function mergeProgress(localProgress, remoteProgress) {
  const local = localProgress || emptyProgress();
  const remote = remoteProgress || emptyProgress();
  const generationLog = mergeRecordArrays(local.generationLog, remote.generationLog).slice(-100);
  const feedbackLog = mergeRecordArrays(local.feedbackLog, remote.feedbackLog).slice(-100);
  return {
    generated: Math.max(Number(local.generated) || 0, Number(remote.generated) || 0, generationLog.length),
    generationLog,
    feedbackLog,
    generatedTexts: Array.from(new Set([...(remote.generatedTexts || []), ...(local.generatedTexts || [])])).slice(-300),
    rejectedTexts: Array.from(new Set([...(remote.rejectedTexts || []), ...(local.rejectedTexts || [])])).slice(-300),
    likedTexts: Array.from(new Set([...(remote.likedTexts || []), ...(local.likedTexts || [])])).slice(-300)
  };
}

function buildStateSnapshot() {
  const workspaces = {};
  Object.entries(WORKSPACES).forEach(([workspace, config]) => {
    workspaces[workspace] = {
      learning: readStoredJson(config.learningKey, config.samples),
      favorites: readStoredJson(config.favoritesKey, []),
      progress: readStoredJson(config.progressKey, emptyProgress())
    };
  });
  return { version: 1, updatedAt: new Date().toISOString(), workspaces };
}

function mergeState(localState, remoteState) {
  const merged = { version: 1, updatedAt: new Date().toISOString(), workspaces: {} };
  Object.keys(WORKSPACES).forEach(workspace => {
    const local = localState?.workspaces?.[workspace] || {};
    const remote = remoteState?.workspaces?.[workspace] || {};
    merged.workspaces[workspace] = {
      learning: mergeRecordArrays(local.learning, remote.learning),
      favorites: mergeRecordArrays(local.favorites, remote.favorites),
      progress: mergeProgress(local.progress, remote.progress)
    };
  });
  return merged;
}

function applyStateToLocal(state) {
  Object.entries(WORKSPACES).forEach(([workspace, config]) => {
    const data = state?.workspaces?.[workspace] || {};
    safeSet(config.learningKey, JSON.stringify(Array.isArray(data.learning) ? data.learning : config.samples));
    safeSet(config.favoritesKey, JSON.stringify(Array.isArray(data.favorites) ? data.favorites : []));
    safeSet(config.progressKey, JSON.stringify(data.progress || emptyProgress()));
  });
}

function reloadActiveWorkspaceData() {
  PATTERNS = workspaceConfig().patterns;
  favorites = loadFavorites();
  learningSamples = loadLearningSamples();
  progress = loadProgress();
  updateWorkspaceUI();
  renderLearning();
  renderFavorites();
  generate(false);
}

async function postStateSnapshot(snapshot) {
  const response = await fetch('/api/state', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(snapshot)
  });
  if (!response.ok) throw new Error(`state save failed ${response.status}`);
}

function queueServerSave() {
  if (!serverStorage.ready || typeof fetch === 'undefined') return;
  const snapshot = buildStateSnapshot();
  serverStorage.queue = serverStorage.queue
    .catch(() => {})
    .then(() => postStateSnapshot(snapshot))
    .catch(() => {
      setDataStatus('项目数据服务暂时无法写入，浏览器本地副本仍保留。');
    });
}

async function initializeFileStorage() {
  if (typeof fetch === 'undefined' || typeof location === 'undefined' || !/^https?:$/.test(location.protocol)) {
    setDataStatus('当前使用浏览器本地存储。通过启动脚本打开后，数据会保存到项目数据文件。');
    return;
  }
  try {
    const response = await fetch('/api/state');
    if (!response.ok) throw new Error(`state load failed ${response.status}`);
    const payload = await response.json();
    const localState = buildStateSnapshot();
    const merged = mergeState(localState, payload.state);
    const remoteWorkspaces = payload.state?.workspaces || null;
    const changed = JSON.stringify(merged.workspaces) !== JSON.stringify(remoteWorkspaces);
    applyStateToLocal(merged);
    serverStorage.ready = true;
    reloadActiveWorkspaceData();
    if (!payload.exists || changed) await postStateSnapshot(merged);
    setDataStatus('项目数据服务已连接，样本会保存到“数据”文件夹。');
  } catch {
    setDataStatus('项目数据服务未连接，当前仅使用浏览器本地存储。');
  }
}

function exportDataSnapshot() {
  const blob = new Blob([JSON.stringify(buildStateSnapshot(), null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `文案生成器数据-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  setDataStatus('已导出本地数据 JSON');
}

function importDataFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(String(reader.result));
      if (!imported || typeof imported !== 'object' || !imported.workspaces) throw new Error('invalid state');
      const merged = mergeState(buildStateSnapshot(), imported);
      applyStateToLocal(merged);
      reloadActiveWorkspaceData();
      serverStorage.ready = true;
      queueServerSave();
      setDataStatus('已导入并合并本地数据');
    } catch {
      setDataStatus('导入失败，文件需要是文案生成器导出的 JSON。');
    }
  };
  reader.readAsText(file, 'utf-8');
}

function setDataStatus(message) {
  if (elements.dataStatus) {
    elements.dataStatus.textContent = message;
    if (message) window.setTimeout(() => { elements.dataStatus.textContent = ''; }, 5000);
  }
}

// ===== 本地句式骨架学习与仿写引擎 =====
// 思路：把每条样本拆成“功能词 + 标点（保留）”与“内容词槽位（可替换）”，
// 生成时沿用样本的句式骨架，只替换内容词，所以新投喂的样本会真正改变输出。

const FUNCTION_WORDS = [
  '不知道为什么', '什么时候', '可不可以', '不知不觉',
  '为什么', '是不是', '有没有', '能不能', '要不要', '会不会', '说不定', '就好像', '就像是',
  '看起来', '听起来', '有一天', '有时候', '一整个', '一点点', '只不过', '不过是', '其实我',
  '明明是', '却还是', '意味着', '越来越', '越来越', '不得不', '没关系', '了不起', '对不起',
  '如果', '那么', '因为', '所以', '但是', '不过', '可是', '只是', '只有', '只要', '虽然', '就算',
  '即使', '哪怕', '然后', '后来', '之后', '以前', '以后', '时候', '一样', '似的', '什么', '怎么',
  '哪里', '哪个', '多少', '没有', '不是', '不会', '不能', '不想', '不敢', '不用', '不要', '不再',
  '其实', '好像', '大概', '也许', '可能', '应该', '已经', '曾经', '正在', '还是', '或者', '而且',
  '于是', '终于', '突然', '忽然', '一直', '总是', '从来', '从未', '从此', '自己', '我们', '你们',
  '他们', '她们', '它们', '大家', '别人', '有人', '所有', '每个', '每天', '每年', '每次', '每晚',
  '某天', '某个', '某些', '本来', '此时', '此刻', '一种', '一个', '一场', '一句', '一件', '一点',
  '一些', '一下', '一起', '就是', '也是', '都是', '还有', '这么', '那么', '这个', '那个', '这些',
  '那些', '这样', '那样', '怎样', '到底', '毕竟', '反正', '明明', '偏偏', '居然', '竟然', '果然',
  '当然', '确实', '真的', '非常', '特别', '十分', '比较', '稍微', '有点', '有些', '许多', '很多',
  '好多', '必须', '需要', '可以', '能够', '愿意', '希望', '觉得', '认为', '以为', '知道', '开始',
  '最后', '最初', '最近', '比如', '以及', '要是', '是否', '为何', '更加', '还要', '还要', '不但',
  '不管', '不论', '无论', '除非', '以便', '以免', '除了', '关于', '对于', '至于', '按照', '根据',
  '由于', '为了', '趁着', '随着', '直到', '等到', '自从', '每当', '接着', '然而', '否则', '要不',
  '不然', '总之', '要么', '或是', '不得不说',
  '的', '地', '得', '了', '着', '过', '吗', '呢', '吧', '啊', '呀', '哦', '嘛', '啦', '呗',
  '我', '你', '他', '她', '它', '咱', '您',
  '是', '在', '有', '没', '不', '也', '都', '就', '还', '又', '再', '才', '只', '很', '太', '挺',
  '更', '最', '会', '能', '要', '想', '敢', '肯', '该', '把', '被', '让', '给', '对', '跟', '和',
  '与', '而', '但', '却', '从', '到', '向', '往', '为', '比', '像', '这', '那', '哪', '谁', '几',
  '个', '么', '先', '才', '便', '竟'
];

// 常见词保护：避免把“告别 / 有钱人 / 地铁 / 收到”等词里的功能字拆成骨架
const COMMON_PROTECTED = [
  '告别', '区别', '级别', '类别', '识别', '性别', '分别', '离别', '送别', '个别',
  '有钱', '有钱人', '拥有', '具有', '占有', '含有', '带有', '有趣', '有用', '没用', '有名',
  '会议', '会员', '会面', '机会', '体会', '误会', '一会儿', '能力', '能量', '重要', '主要',
  '要求', '要点', '想念', '想法', '思想', '想象', '主人', '主动', '主意', '主义',
  '了解', '了不起', '除了', '为了', '以为', '认为', '因为', '作为', '成为', '行为', '人为',
  '过来', '过去', '起来', '出来', '下来', '上来', '回来', '进来', '到来', '看来', '经过',
  '经验', '经历', '过程', '难过', '错过', '过年', '了解', '记得', '获得', '值得', '懂得',
  '舍得', '不得了', '目的', '的确', '地方', '地址', '地图', '地面', '地板', '地毯', '地位',
  '地区', '地理', '基地', '当地', '场地', '落地', '地球', '其他', '吉他', '存在',
  '实在', '所在', '自在', '现在', '正在', '在乎', '在意', '不错', '不少', '不同', '不久',
  '不断', '不仅', '首都', '成就', '将就', '归还', '再见', '刚才', '天才', '人才', '太阳',
  '太太', '更换', '把握', '被子', '被动', '礼让',
  '对象', '对面', '对话', '面对', '针对', '相对', '绝对', '温和', '暖和', '柔和', '和平',
  '参与', '给与', '因而', '从而', '进而', '服从', '顺从', '跟从', '方向', '一向', '来往',
  '往往', '人为', '路上', '街上', '心里', '眼里', '手里', '嘴里', '梦里', '家里', '店里',
  '城里', '班里', '公司里', '夜里', '雨里', '风里', '人群里', '世界上',
  '收到', '看到', '想到', '听到', '遇到', '找到', '得到', '达到', '来到', '回到', '做到', '证明自己', '去证明自己',
  '迟到', '报到', '签到', '碰到', '赶到', '送到', '拿到', '买到', '吃到', '睡到', '学到',
  '玩到', '用到', '待到', '不到', '到底', '经过', '可爱', '可惜', '可笑', '可怕', '可靠',
  '可怜', '可口'
];

const FUNCTION_LOOKUP = new Map();
FUNCTION_WORDS.forEach(word => {
  const key = Array.from(word).length;
  if (!FUNCTION_LOOKUP.has(key)) FUNCTION_LOOKUP.set(key, new Set());
  FUNCTION_LOOKUP.get(key).add(word);
});
const FUNCTION_LENGTHS = Array.from(FUNCTION_LOOKUP.keys()).sort((a, b) => b - a);
const SKELETON_PUNCT = /[\s，。、；：！？…—·,.;:!?~～"'“”‘’（）()《》「」『』【】\-_/\\|]/;

const CONTENT_LEXICONS = {
  abstract: {
    noun: [
      '钱', '工资', '余额', '存款', '花呗', '房贷', '房租', '水电费', '体重', '头发', '发际线',
      '睡眠', '假期', '周末', '作业', '工作', '班', '加班', '老板', '同事', '客户', '外卖', '快递',
      '奶茶', '手机', '电量', '信号', '网速', '钱包', '购物车', '收藏夹', '朋友圈', '聊天记录',
      '快递柜', '地铁', '公交', '闹钟', '早餐', '晚饭', '被窝', '空调', '天气', '心情', '智商',
      '情商', '颜值', '运气', '人品', '理想', '信用分', '人类', '宇宙', '地球', '时间', '生活',
      '人生', '命运', '世界', '青春', '回忆', '未来', '答案', '问题', '方案', '计划', '银行卡',
      '验证码', '会员', '优惠券', '拼单', '红包', '工位', '会议', '周报', '业绩', '猫', '狗',
      '收款码', '付款码', '表情包', '对话框', '小作文', '打卡机', '工牌', '食堂', '夜宵',
      '手机壳', '充电线', '耳机', '外卖箱', '咖啡', '火锅', '烧烤', '米饭', '鸡蛋'
    ],
    verb: [
      '涨了', '没了', '空了', '凉了', '跑了', '飞了', '走了', '掉了', '碎了', '过期了', '欠费了',
      '停机了', '掉线了', '隐身了', '重启了', '升级了', '格式化了', '加载中', '待机中', '已读了',
      '撤回了', '睡着了', '醒着', '摆烂', '发呆', '崩溃', '破防', '治愈', '加班', '熬夜', '失眠',
      '长胖', '变瘦', '暴富', '退休', '中奖', '迷路', '堵车', '迟到', '早退', '请假', '装死', '硬撑',
      '笑出声', '想开了', '想不通', '算了', '认命', '躺平', '内耗', '卡住了', '转圈圈', '没电了',
      '没救了', '想得美', '挺好的', '无所谓', '断网了', '没信号', '在缓冲',
      '去赚钱', '去上班', '去花钱', '去凑数', '去打卡', '去熬夜', '去加班', '去受苦', '去背锅', '去凑热闹',
      '去摆烂', '去发呆', '去内耗', '去躺平', '去崩溃', '去凑合', '去散步', '去充电',
      '去当牛做马', '去混口饭吃', '去假装努力', '去凑人数', '去熬时间', '去换工资'
    ],
    modifier: [
      '圆圆的', '扁扁的', '大大的', '小小的', '满满的', '空空的', '热乎的', '冰凉的', '崭新的',
      '过期的', '二手的', '便宜的', '昂贵的', '随机的', '临时的', '正式的', '体面的', '抽象的',
      '离谱的', '合理的', '莫名其妙的', '突如其来', '闪闪发光', '平平无奇', '一本正经',
      '热气腾腾', '半死不活', '不清不楚', '不明不白', '可有可无', '若隐若现', '似懂非懂',
      '半信半疑', '不三不四', '没用的', '值钱的', '免费的', '限量的', '隐形的', '脆弱的',
      '开心', '快乐', '自由', '轻松', '清醒', '正常', '优秀', '普通', '重要', '可怜', '孤单',
      '聪明', '可爱', '温柔', '浪漫', '有趣', '靠谱', '老实', '勤快', '富有', '年轻', '成熟',
      '懂事', '听话', '自觉', '上进', '外向', '体面', '争气', '快乐', '有空', '清醒'
    ],
    time: [
      '今天', '昨天', '明天', '后天', '凌晨', '半夜', '早上', '上午', '中午', '下午', '晚上', '深夜',
      '周末', '周一', '月底', '月初', '年底', '下班后', '下班前', '睡前', '小时候', '长大后', '后来',
      '以前', '以后', '现在', '某天', '下一秒', '月底', '过年', '开学前', '放假前', '考试前',
      '开会时', '吃饭时', '排队时', '通勤路上', '刚发工资', '上学时'
    ],
    place: [
      '朋友圈', '群里', '工位上', '会议室', '电梯里', '食堂', '便利店', '地铁上', '公交车上',
      '出租屋', '被窝里', '床上', '沙发上', '马桶上', '阳台上', '窗户边', '楼下', '路上', '街上',
      '超市里', '商场里', '购物车里', '收藏夹里', '聊天框里', '脑海里', '梦里', '心里', '手机里',
      '钱包里', '冰箱里', '锅里', '碗里', '杯子里', '口袋里', '包里', '桌面上', '电脑里', '相册里',
      '对话框里'
    ],
    person: [
      '我', '你', '他', '她', '我们', '你们', '他们', '别人', '有人', '所有人', '大家', '自己',
      '打工人', '年轻人', '有钱人', '成年人', '老实人', '社恐', '路人', '老板', '同事', '朋友',
      '我妈', '我爸', '老师', '班主任', '外卖员', '快递员', '客服', '服务员', '收银员', '司机',
      '猫', '狗', '对象', '前任', '同学', '室友', '邻居', '网友', '粉丝'
    ]
  },
  melancholy: {
    noun: [
      '遗憾', '想念', '难过', '委屈', '心事', '沉默', '孤独', '期待', '失望', '温柔', '体面',
      '告别', '关系', '回忆', '未来', '答案', '结局', '仪式', '声音', '解释', '退路', '分寸',
      '联系', '热情', '勇气', '分享欲', '晚安', '喜欢', '爱意', '余温', '名字', '影子', '习惯',
      '距离', '消息', '头像', '合照', '备注', '聊天框', '相册', '输入法', '电话', '夜色', '风',
      '雨', '灯', '路灯', '城市', '街道', '人群', '地铁', '便利店', '窗', '房间',
      '生活', '时间', '世界', '路人', '过客', '旧歌', '天气', '季节', '秋天', '落叶', '云', '海',
      '潮汐', '日落', '天亮', '远方', '归途', '站台', '末班车', '雨伞', '外套', '耳机', '围巾',
      '书页', '旧照片', '提示音', '脚步声', '熟悉的店', '回家的路', '情绪', '眼泪', '故事',
      '结尾', '开头'
    ],
    verb: [
      '删了', '忘了', '走了', '散了', '停了', '远了', '凉了', '淡了', '醒了', '睡了', '哭了',
      '笑了', '沉默', '路过', '经过', '错过', '学会', '习惯', '假装', '放下', '回头', '离开',
      '留下', '没出声', '没说出口', '散了场', '没了消息', '关了灯', '亮着', '熄了', '下着雨',
      '起了风', '落了灰', '睡着了', '醒着', '走了很远', '站在原地', '低头看手机', '把灯关掉',
      '没再问', '没再联系', '没有回头', '没有回答', '发了很久的呆', '把话咽回去', '把窗打开',
      '删了又写', '写了又删', '等了一整晚', '又梦见了你', '假装不在意', '假装无所谓',
      '笑着说没事', '熬到天亮', '一个人回家', '抬头看天', '关掉手机', '躲在被子里', '没有下车',
      '坐过了站', '忘了带伞', '把声音调小'
    ],
    modifier: [
      '安静的', '克制的', '旧的', '熟悉的', '陌生的', '温柔的', '冰冷的', '很轻的', '很远的',
      '没说完的', '没发出去的', '回不去的', '不属于我的', '昨天的', '凌晨的', '雨里的',
      '亮着的', '关掉的', '安静得过分的', '突然的', '轻轻的', '迟疑的', '多余的', '最后的',
      '握不住的', '留不住的', '说不出口的', '没人在意的', '被遗忘的', '漫长的', '短暂的',
      '一个人的', '空荡荡的', '亮着灯的', '褪色的', '泛黄的', '冷掉的', '过期的', '安静的'
    ],
    time: [
      '今天', '昨天', '明天', '凌晨', '深夜', '半夜', '傍晚', '黄昏', '清晨', '周末', '某天',
      '后来', '以前', '以后', '现在', '小时候', '长大后', '分开以后', '毕业那天', '下班路上',
      '睡不着的夜里', '天亮以前', '很久以后', '那年的冬天', '入秋以后', '某个傍晚',
      '很多年以后', '第二天早上', '雨停以后', '下雨的晚上', '起风的夜里', '那样的晚上'
    ],
    place: [
      '城市', '地铁', '街角', '便利店', '窗边', '房间', '出租屋', '楼道', '天台', '车站',
      '站台', '人群里', '雨里', '风里', '夜里', '灯下', '床边', '书桌前', '电梯里', '楼下',
      '路口', '咖啡店', '末班车上', '电影院', '操场', '校门口', '巷子口', '桥上', '海边',
      '阳台', '客厅', '厨房', '走廊', '楼梯间', '街道尽头', '远处的高楼', '回家的路上',
      '便利店门口'
    ],
    person: [
      '我', '你', '他', '她', '我们', '你们', '他们', '所有人', '路人', '有些人', '有人', '自己',
      '那个人', '朋友', '陌生人', '旧人', '故人', '别人', '大家', '恋人', '前任', '同伴', '同行的人'
    ]
  }
};

['abstract', 'melancholy'].forEach(workspace => {
  CONTENT_LEXICONS[workspace].modifier = CONTENT_LEXICONS[workspace].modifier.map(word => (
    Array.from(word).length > 2 && word.endsWith('的') ? word.slice(0, -1) : word
  ));
});

const PROTECTED_WORDS = new Set(COMMON_PROTECTED);
[CONTENT_LEXICONS.abstract, CONTENT_LEXICONS.melancholy].forEach(lexicon => {
  Object.values(lexicon).forEach(words => words.forEach(word => {
    if (Array.from(word).length >= 2) PROTECTED_WORDS.add(word);
  }));
});
const PROTECTED_MAX_LENGTH = Math.max(...Array.from(PROTECTED_WORDS).map(word => Array.from(word).length));

const skeletonCache = new Map();

function matchFunctionWord(chars, index) {
  for (const length of FUNCTION_LENGTHS) {
    if (index + length > chars.length) continue;
    const candidate = chars.slice(index, index + length).join('');
    if (FUNCTION_LOOKUP.get(length).has(candidate)) return candidate;
  }
  return '';
}

function matchProtectedWord(chars, index) {
  const maxLength = Math.min(PROTECTED_MAX_LENGTH, chars.length - index);
  for (let length = maxLength; length >= 2; length -= 1) {
    const candidate = chars.slice(index, index + length).join('');
    if (PROTECTED_WORDS.has(candidate)) return candidate;
  }
  return '';
}

function extractSkeleton(rawText) {
  const text = normalizeText(String(rawText || ''));
  if (!text) return null;
  if (skeletonCache.has(text)) return skeletonCache.get(text);
  const chars = Array.from(text);
  const rawParts = [];
  const slots = [];
  const slotIndex = new Map();
  let buffer = '';
  const pushChunk = chunk => {
    let index = slotIndex.get(chunk);
    if (index === undefined) {
      index = slots.length;
      slotIndex.set(chunk, index);
      slots.push(chunk);
    }
    rawParts.push({ type: 'slot', index });
  };
  const flush = () => {
    if (!buffer) return;
    const charsOfBuffer = Array.from(buffer);
    if (charsOfBuffer.length === 4) {
      for (let position = 0; position < charsOfBuffer.length; position += 2) {
        pushChunk(charsOfBuffer.slice(position, position + 2).join(''));
      }
    } else {
      pushChunk(buffer);
    }
    buffer = '';
  };
  let cursor = 0;
  while (cursor < chars.length) {
    const character = chars[cursor];
    if (SKELETON_PUNCT.test(character)) {
      flush();
      rawParts.push({ type: 'text', value: character });
      cursor += 1;
      continue;
    }
    const protectedWord = matchProtectedWord(chars, cursor);
    if (protectedWord) {
      const functionWord = matchFunctionWord(chars, cursor);
      if (!functionWord || Array.from(protectedWord).length > Array.from(functionWord).length) {
        flush();
        pushChunk(protectedWord);
        cursor += Array.from(protectedWord).length;
        continue;
      }
    }
    const word = matchFunctionWord(chars, cursor);
    if (word) {
      flush();
      rawParts.push({ type: 'text', value: word });
      cursor += Array.from(word).length;
      continue;
    }
    buffer += character;
    cursor += 1;
  }
  flush();

  // 合并相邻字面量，避免“功能词+标点”被拆成碎片
  const parts = [];
  rawParts.forEach(part => {
    const last = parts[parts.length - 1];
    if (part.type === 'text' && last && last.type === 'text') last.value += part.value;
    else parts.push({ ...part });
  });

  const shape = parts.map(part => (part.type === 'text' ? part.value : '{}')).join('');
  const seen = new Map();
  let nextIndex = 0;
  const signature = parts.map(part => {
    if (part.type === 'text') return part.value;
    if (!seen.has(part.index)) seen.set(part.index, nextIndex++);
    return `{${seen.get(part.index)}}`;
  }).join('');

  const skeleton = { parts, slots, shape, signature };
  skeletonCache.set(text, skeleton);
  return skeleton;
}

function compactSkeleton(skeleton) {
  if (!skeleton) return '';
  let out = skeleton.parts.map(part => (part.type === 'text' ? part.value : '…')).join('');
  out = out.replace(/\s+/g, ' ').trim();
  const chars = Array.from(out);
  if (chars.length > 15) out = `${chars.slice(0, 14).join('')}…`;
  return out;
}

function slotCategory(value) {
  const text = String(value || '');
  const lexicon = CONTENT_LEXICONS[activeWorkspace] || CONTENT_LEXICONS.abstract;
  for (const [category, words] of Object.entries(lexicon)) {
    if (words.includes(text)) return category;
  }
  if (/^(我们|你们|他们|她们|大家|别人|有人|所有人|自己)/.test(text) || /^[我你他她它您咱]/.test(text)) return 'person';
  if (/(今天|昨天|明天|后天|凌晨|深夜|半夜|早上|晚上|中午|下午|上午|傍晚|黄昏|周末|周一|假期|后来|以前|以后|现在|小时候|长大|某天|那晚|那年|下班|睡前|夜里|天亮|年初|年底|过年|开学)/.test(text)) return 'time';
  if (/^(去|来|把|被|让|给|想|要|会|能)/.test(text) && Array.from(text).length >= 2) return 'verb';
  if (/(里|中|外|边|口|门口|路上|楼下|楼上|街上|店里|窗边|床边|天台|站台|路口|街角|台上|车上|床上|桌上)$/.test(text)) return 'place';
  if (/(了|着|过|走|来|去|掉|完|起|开|住|成|散|停|凉|淡|醒|睡|哭|笑|碎|下|上|回|进|出)$/.test(text)) return 'verb';
  if (/的$/.test(text)) return 'modifier';
  return 'noun';
}

function sampleGenerationWeight(sample) {
  const rating = Math.min(5, Math.max(1, Number(sample.rating) || 3));
  if (rating <= 1) return 0;
  const base = { 2: 0.12, 3: 0.6, 4: 2, 5: 3.5 }[rating] || 0.6;
  const sourceBoost = sample.source === '用户投喂' ? 2.4 : 0.18;
  const created = sample.createdAt ? Date.parse(sample.createdAt) : 0;
  const freshBoost = created && (Date.now() - created) < 1000 * 60 * 60 * 24 * 7 ? 1.3 : 1;
  return base * sourceBoost * freshBoost;
}

function buildLearningModel() {
  const entries = [];
  const groups = new Map();
  const chunkPools = new Map();
  learningSamples.forEach((sample, order) => {
    const weight = sampleGenerationWeight(sample);
    const skeleton = extractSkeleton(sample.text);
    if (!skeleton || !skeleton.slots.length) return;
    let group = groups.get(skeleton.shape);
    if (!group) {
      group = {
        id: `auto:${hashString(skeleton.shape).toString(36)}`,
        shape: skeleton.shape,
        entries: [],
        pools: {},
        weight: 0,
        userWeight: 0,
        userCount: 0,
        shortSig: compactSkeleton(skeleton)
      };
      groups.set(skeleton.shape, group);
    }
    if (!(weight > 0)) return;
    const entry = { sample, weight, skeleton, group, order };
    group.entries.push(entry);
    group.weight += weight;
    if (sample.source === '用户投喂') {
      group.userCount += 1;
      group.userWeight += weight;
    }
    skeleton.slots.forEach((value, index) => {
      if (!group.pools[index]) group.pools[index] = [];
      if (!group.pools[index].includes(value)) group.pools[index].push(value);
    });
    skeleton.slots.forEach(value => {
      const category = slotCategory(value);
      if (!chunkPools.has(category)) chunkPools.set(category, new Map());
      const bucket = chunkPools.get(category);
      bucket.set(value, (bucket.get(value) || 0) + 1);
    });
    entries.push(entry);
  });
  const groupList = Array.from(groups.values()).filter(group => group.entries.length);
  const byId = new Map(groupList.map(group => [group.id, group]));
  const userGroups = groupList.filter(group => group.userCount > 0).sort((a, b) => b.userWeight - a.userWeight);
  return { entries, groups: groupList, byId, userGroups, chunkPools };
}

function collectSlotOptions(skeleton, index, entry, model) {
  const original = skeleton.slots[index];
  const category = slotCategory(original);
  const originalLength = Array.from(original).length;
  const options = new Map();
  const add = (value, weight) => {
    if (!value || value === original) return;
    const length = Array.from(value).length;
    if (length < 1 || length > 9) return;
    if (original.length >= 2 && (value.includes(original) || original.includes(value))) return;
    // 不凭空改变句子里的“了/着/过/的”等虚词，避免“是撤回了的”这类别扭
    if ('了着过的吗呢吧'.split('').some(particle => !original.includes(particle) && value.includes(particle))) return;
    if (/^[去来]/.test(original) && !/^[去来]/.test(value)) return;
    if (/^[不没]/.test(original) && !/^[不没]/.test(value)) return;
    options.set(value, (options.get(value) || 0) + weight);
  };
  (entry.group.pools[index] || []).forEach(value => add(value, 3));
  const lexicon = (CONTENT_LEXICONS[activeWorkspace] || CONTENT_LEXICONS.abstract)[category] || [];
  const bucket = model.chunkPools.get(category);
  const maxDiff = category === 'modifier' ? 2 : (originalLength <= 2 ? 0 : 1);
  lexicon.forEach(value => {
    const length = Array.from(value).length;
    if (Math.abs(length - originalLength) > maxDiff) return;
    const usage = bucket ? Math.min(bucket.get(value) || 0, 3) * 0.2 : 0;
    add(value, (length === originalLength ? 1.2 : (category === 'modifier' ? 0.4 : 0.7)) + usage);
  });
  return Array.from(options.entries()).map(([value, weight]) => ({ value, weight }));
}

function buildSkeletonCopy(entry, model) {
  const { skeleton, sample: anchor } = entry;
  if (!skeleton.slots.length) return null;
  const allIndices = skeleton.slots.map((_, index) => index);
  const eligible = allIndices.filter(index => Array.from(skeleton.slots[index]).length >= 2);
  const slotIndices = eligible.length ? eligible : allIndices;
  const totalChars = slotIndices.reduce((sum, index) => sum + Array.from(skeleton.slots[index]).length, 0);
  const ratio = anchor.source === '用户投喂' ? 0.36 + Math.random() * 0.16 : 0.22 + Math.random() * 0.14;
  const targetChars = Math.max(2, Math.ceil(totalChars * ratio));
  const ordered = slotIndices.slice().sort(() => Math.random() - 0.5);
  const replacements = new Map();
  const usedValues = new Set();
  let changed = 0;
  for (const index of ordered) {
    if (changed >= targetChars) break;
    const options = collectSlotOptions(skeleton, index, entry, model).filter(option => !usedValues.has(option.value));
    if (!options.length) continue;
    const choice = weightedPick(options.map(option => option.value), options.map(option => option.weight));
    replacements.set(index, choice);
    usedValues.add(choice);
    changed += Array.from(choice).length;
  }
  if (!replacements.size) return null;
  let text = skeleton.parts
    .map(part => (part.type === 'text' ? part.value : (replacements.get(part.index) ?? skeleton.slots[part.index])))
    .join('');
  text = normalizeText(text);
  const length = Array.from(text).length;
  if (length < 6 || length > 72) return null;
  if (text === normalizeText(anchor.text)) return null;
  const patternKey = PATTERNS[anchor.pattern] ? anchor.pattern : Object.keys(PATTERNS)[0];
  const isUserGroup = entry.group.userCount > 0;
  return {
    id: makeId('copy'),
    pattern: patternKey,
    style: patternKey,
    label: isUserGroup ? `我的结构 · ${entry.group.shortSig}` : patternLabel(patternKey),
    text,
    fromSkeleton: true,
    anchorId: anchor.id,
    anchorSource: anchor.source || '',
    referenceId: anchor.id,
    referenceText: anchor.text,
    createdAt: new Date().toISOString(),
    feedback: null
  };
}

function chooseAnchorEntry(requested, model) {
  if (!model.entries.length) return null;
  if (typeof requested === 'string' && requested.startsWith('auto:')) {
    const group = model.byId.get(requested);
    if (!group) return null;
    return weightedPick(group.entries, group.entries.map(entry => entry.weight));
  }
  if (requested && PATTERNS[requested]) {
    const matches = model.entries.filter(entry => entry.sample.pattern === requested && entry.sample.source === '用户投喂');
    if (!matches.length) return null;
    return weightedPick(matches, matches.map(entry => entry.weight));
  }
  // 混合高分结构：内置种子和投喂样本一起参与
  if (requested === 'mixed') {
    const mixedGroup = weightedPick(model.groups, model.groups.map(item => item.weight));
    if (!mixedGroup) return null;
    return weightedPick(mixedGroup.entries, mixedGroup.entries.map(entry => entry.weight));
  }
  if (!model.userGroups.length) return null;
  // 跟随学习库：只从含用户投喂样本的结构里选，保证投喂真的改变输出
  const userShapes = new Set(model.userGroups.map(group => group.shape));
  const candidateGroups = model.groups.filter(group => userShapes.has(group.shape));
  const group = weightedPick(candidateGroups, candidateGroups.map(item => item.weight));
  if (!group) return null;
  return weightedPick(group.entries, group.entries.map(entry => entry.weight));
}

function makeSkeletonAttempt(requested, model) {
  const entry = chooseAnchorEntry(requested, model);
  if (!entry) return null;
  return buildSkeletonCopy(entry, model);
}

function refreshPatternOptions() {
  if (!elements.pattern) return;
  const previous = elements.pattern.value;
  const model = buildLearningModel();
  const userOptions = model.userGroups.slice(0, 10).map(group => ({
    value: group.id,
    label: `我的结构 · ${group.shortSig}`
  }));
  const options = [
    { value: 'learned', label: '跟随学习库' },
    { value: 'mixed', label: '混合高分结构' },
    ...userOptions,
    ...Object.entries(PATTERNS).map(([value, item]) => ({ value, label: item.label }))
  ];
  addOptions(elements.pattern, options);
  elements.pattern.value = options.some(option => option.value === previous) ? previous : 'learned';
}


function choosePattern(requested) {
  const patternKeys = Object.keys(PATTERNS);
  if (PATTERNS[requested]) return requested;
  const weights = patternKeys.map(pattern => {
    const samples = learningSamples.filter(sample => sample.pattern === pattern);
    if (!samples.length) return 1;
    return samples.reduce((sum, sample) => sum + Math.max(0, sample.rating - 1), 0.5);
  });
  return weightedPick(patternKeys, weights);
}

function chooseAnchor(pattern) {
  const preferred = learningSamples.filter(sample => sample.pattern === pattern && sample.rating >= 3);
  const pool = preferred.length ? preferred : learningSamples.filter(sample => sample.rating >= 3);
  if (!pool.length) return null;
  return weightedPick(pool, pool.map(sample => sample.rating));
}

function generateAbstractPattern(pattern, anchor) {
  const hasHotspot = anchor?.text.includes('热点');
  const hasDelivery = anchor?.text.includes('配送费');
  switch (pattern) {
    case 'pun':
      if (hasHotspot) return pick(['冷吗？我把你的体温开成热点。', '冷吗？我开热点给你，密码是别问。']);
      if (hasDelivery) return pick(['居然有人愿意大晚上给我送温暖，就是配送费按分钟算。', '我很感动有人给我送吃的，主要是他把配送费也送来了。']);
      return `${pick(['冷吗', '饿吗', '困吗', '想被理解吗'])}？${pick(['我给你开热点', '我把你的情绪接上充电器', '我让外卖员替我关心你', '我把收款码发给你的胃'])}。`;
    case 'brag':
      return `我${pick(['失恋', '被误会', '心情不好'])}的时候没多疯狂，就是${pick(['下着暴雨', '凌晨四点'])}，${pick(['露着腹肌', '穿着拖鞋'])}，${pick(['打球六个小时', '绕着小区跑到保安认识我', '把附近的风都跑顺了'])}。`;
    case 'conditional':
      return `如果${pick(['世界是一头大象', '下辈子让我投胎成鸟', '人生是一张收款码', '时间真的会解决问题'])}，那么${pick(['抽象就是对生活的反抗', '我就在人类头上拉一点道理', '我会先确认谁负责配送', '我只解决其中的付款问题'])}。`;
    case 'escalation':
      return `豆包，把我的${pick(['收款码', '购物车', '愿望清单', '待办事项'])}投给${pick(['全世界的人', '所有路过的老板', '今天还没睡的人'])}，${pick(['有钱人投两份', '看不懂的先投一份理解费', '拒绝的人自动报名复盘'])}。`;
    case 'compression':
      return `在${pick(['圆圆的地球', '很大的城市', '漫长的星期一', '一张越来越窄的床'])}上${pick(['扁扁地生活', '把自己折成一条通知', '小心地假装有方向', '压缩成一个不影响别人加载的我'])}。`;
    case 'dry':
      return pick([
        `有时候我真想发一句“${pick(['好感-1', '我没事', '你先忙'])}”，然后${pick(['什么也不说', '把手机调成飞行模式', '给对方发一张收款码'])}。`,
        '攒了好多要买的东西，但是没攒钱。',
        '我已经想通了，唯一没想通的是想通以后要干什么。'
      ]);
    case 'contrast':
    default:
      return pick([
        `居然真的有人愿意大晚上跑过来陪我聊天，我很感动，就是${pick(['他是外卖员', '配送费贵了点', '他把餐放门口就走了'])}。`,
        '我以为今天终于有人理解我了，结果是客服把“理解”点成了自动回复。',
        '大家都以为我在谈恋爱，其实我只是在和外卖软件确认地址。',
        '我本来只是想买一点生活，结果购物车先替我实现了梦想。'
      ]);
  }
}

function generateMelancholyPattern(pattern) {
  switch (pattern) {
    case 'quiet':
      return pick([
        `今天没有发生什么，只是${pick(['开心的时候', '看到好看的云', '路过熟悉的店'])}还是下意识想告诉你。`,
        `凌晨的${pick(['风', '雨', '灯'])}很懂事，它从不问我为什么还没睡。`,
        `我把生活过得很安静，安静到连${pick(['遗憾', '想念', '失望'])}都不敢出声。`,
        `房间没有变大，只是我越来越习惯把${pick(['话', '心事', '情绪'])}放在心里。`,
        `我没有刻意等天亮，只是${pick(['夜晚比较诚实', '白天需要假装没事', '灯关掉以后比较像自己'])}。`,
        `今天也把自己照顾得很好，除了${pick(['没有人分享晚餐', '还是会想起那句话', '忘了为什么要这么努力'])}。`
      ]);
    case 'heartbreak':
      return pick([
        `我把${pick(['聊天框', '合照', '你的备注'])}删了，${pick(['手机', '相册', '输入法'])}却还记得你。`,
        `我们没有吵架，只是把想说的话都留给了${pick(['下一次', '沉默', '已经不存在的以后'])}。`,
        `有些告别没有仪式，只是某天开始，${pick(['分享欲', '晚安', '想见面'])}先走了。`,
        `我没有等你回头，只是每次听到${pick(['脚步声', '消息提示音', '熟悉的歌'])}都会误会。`,
        `你没有正式离开，只是${pick(['不再问我的近况', '把故事讲给了别人', '把我从日常里删掉'])}。`,
        `我们后来都很体面，体面到${pick(['没有再见面', '连遗憾都互相点赞', '谁也没有追问原因'])}。`
      ]);
    case 'city':
      return pick([
        `城市的灯都亮着，只有我不知道该去哪一盏${pick(['停留', '借光', '等你'])}。`,
        `我站在${pick(['地铁', '公交站', '十字路口'])}里，所有人都有目的地，只有我在经过。`,
        `街上那么多人，刚好没有一个${pick(['认识我', '叫我的名字', '等我回去'])}。`,
        `城市把每个人都照得很清楚，唯独没有照见${pick(['我', '我的犹豫', '那个没赶上的人'])}。`,
        `下班的人把城市填满了，我只负责把${pick(['影子', '沉默', '没发出去的消息'])}带回家。`,
        `我在便利店门口站了很久，最后买走的只有${pick(['一瓶水', '一盏灯的倒影', '不需要解释的安静'])}。`
      ]);
    case 'existence':
      return pick([
        `我在人群里走了很久，最后发现最像路人的还是${pick(['自己', '昨天的我', '那句没有说完的话'])}。`,
        `如果时间真的会带走一切，它为什么还把${pick(['你的名字', '那天的天气', '我的期待'])}留下来。`,
        `有时候我怀疑自己不是在生活，只是在给日历增加${pick(['页数', '折痕', '一个看起来很忙的日期'])}。`,
        `我认真地存在过一整天，结果只给世界留下了${pick(['已读', '一个定位', '没有内容的浏览记录'])}。`,
        `我把人生想得很明白，明白到最后只剩下${pick(['下一顿吃什么', '明天几点起床', '还要不要回复那条消息'])}。`,
        `世界没有刻意忽略我，它只是${pick(['刚好没有需要我', '忙着记住别人', '把我的名字放在了下一页'])}。`
      ]);
    case 'contrast':
    default:
      return pick([
        `后来我学会了说没关系，代价是没人再问我有没有${pick(['关系', '认真听', '想说的话'])}。`,
        `我说没事的时候，通常只是事情已经${pick(['懒得解释了', '排不上队了', '找不到合适的词了'])}。`,
        `我看起来很会告别，因为每次离开的人都没有给我${pick(['练习机会', '挽留的题目', '重新介绍自己的时间'])}。`,
        `我把“随便”说得很自然，像真的${pick(['有得选', '不在意', '已经习惯失去'])}。`,
        `我把难过收拾得很整齐，方便别人以为那只是${pick(['一件外套', '晚回家的疲惫', '手机没电后的安静'])}。`,
        `我没有变得洒脱，只是把${pick(['在意', '委屈', '想问的问题'])}调成了静音。`
      ]);
  }
}

function generatePattern(pattern, anchor) {
  return activeWorkspace === 'melancholy' ? generateMelancholyPattern(pattern, anchor) : generateAbstractPattern(pattern, anchor);
}

function makeCopyOnce(requested, model) {
  const skeletonCandidate = model ? makeSkeletonAttempt(requested, model) : null;
  if (skeletonCandidate) return skeletonCandidate;
  // 没有可用骨架时，退回内置模板
  const pattern = choosePattern(requested);
  const anchor = chooseAnchor(pattern);
  return {
    id: makeId('copy'),
    pattern,
    style: pattern,
    label: patternLabel(pattern),
    text: generatePattern(pattern, anchor),
    referenceId: anchor?.id || null,
    referenceText: anchor?.text || '',
    createdAt: new Date().toISOString(),
    feedback: null
  };
}

function maxSimilarityWithHistory(text) {
  const history = progress.generatedTexts || [];
  if (!history.length) return 0;
  return Math.max(...history.slice(-80).map(previous => ngramSimilarity(text, previous)));
}

function isBlockedCopy(text) {
  const normalized = normalizeText(text);
  if ((progress.rejectedTexts || []).includes(normalized)) return true;
  if ((progress.likedTexts || []).includes(normalized)) return true;
  if ((progress.generatedTexts || []).includes(normalized)) return true;
  return maxSimilarityWithHistory(normalized) >= 0.82;
}

function makeCopy(requested) {
  const model = buildLearningModel();
  let best = null;
  let bestScore = Number.NEGATIVE_INFINITY;
  let fallback = null;
  let fallbackSimilarity = Number.POSITIVE_INFINITY;
  for (let attempt = 0; attempt < 48; attempt += 1) {
    const candidate = makeCopyOnce(requested, model);
    const anchorSimilarity = candidate.fromSkeleton && candidate.referenceText
      ? ngramSimilarity(candidate.text, candidate.referenceText)
      : 0;
    const similarity = maxSimilarityWithHistory(candidate.text);
    const blocked = isBlockedCopy(candidate.text) || anchorSimilarity >= 0.8;
    if (blocked) {
      if (similarity < fallbackSimilarity) {
        fallback = candidate;
        fallbackSimilarity = similarity;
      }
      continue;
    }
    const score = (1 - similarity) + (candidate.fromSkeleton ? Math.max(0, 0.66 - Math.abs(anchorSimilarity - 0.5)) : 0);
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
    if (score >= 1.08) break;
  }
  if (best) return best;
  if (fallback) {
    fallback.duplicateWarning = true;
    return fallback;
  }
  return makeCopyOnce(requested, model);
}

const statusTimers = new WeakMap();

function setStatus(message, target = elements.status, duration = 2400) {
  if (!target) return;
  target.textContent = message;
  const previous = statusTimers.get(target);
  if (previous) window.clearTimeout(previous);
  if (message && duration > 0) {
    statusTimers.set(target, window.setTimeout(() => { target.textContent = ''; }, duration));
  }
}

function isFavorite(text) {
  return favorites.some(item => item.text === text);
}

function characterNgrams(text, size = 2) {
  const normalized = text.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '');
  const grams = new Set();
  for (let index = 0; index <= normalized.length - size; index += 1) grams.add(normalized.slice(index, index + size));
  return grams;
}

function ngramSimilarity(first, second) {
  const left = characterNgrams(first);
  const right = characterNgrams(second);
  if (!left.size || !right.size) return 0;
  let overlap = 0;
  left.forEach(gram => { if (right.has(gram)) overlap += 1; });
  return overlap / (left.size + right.size - overlap);
}

function estimateNovelty(text) {
  const references = learningSamples.filter(sample => sample.rating >= 4);
  if (!references.length) return 1;
  const highestSimilarity = Math.max(...references.map(sample => ngramSimilarity(text, sample.text)));
  return Math.max(0, Math.min(1, 1 - highestSimilarity));
}

function recordGeneration(copy) {
  if (copy.generatedRecorded) return;
  copy.generatedRecorded = true;
  progress.generated += 1;
  const normalized = normalizeText(copy.text);
  progress.generatedTexts = Array.from(new Set([...(progress.generatedTexts || []), normalized])).slice(-300);
  progress.generationLog.push({ id: copy.id, novelty: estimateNovelty(copy.text), createdAt: copy.createdAt });
  progress.generationLog = progress.generationLog.slice(-100);
  saveProgress();
  renderLearningStats();
}

function feedbackRate(logs) {
  if (!logs.length) return null;
  return logs.filter(item => item.value > 0).length / logs.length;
}

function updateFeedbackButtons() {
  const disabled = !current;
  elements.feedbackUp.disabled = disabled;
  elements.feedbackDown.disabled = disabled;
  elements.feedbackUp.classList.toggle('selected', current?.feedback === 1);
  elements.feedbackDown.classList.toggle('selected', current?.feedback === -1);
}

function renderCurrent(copy) {
  current = copy;
  elements.resultStyle.textContent = copy.label;
  elements.resultText.textContent = copy.text;
  let referenceLine;
  if (copy.fromAi) {
    referenceLine = `AI 参考了 ${copy.referenceCount || 0} 条高分样本，写了一句新的`;
  } else if (copy.fromSkeleton) {
    const sourceLabel = copy.anchorSource === '用户投喂' ? '你投喂的句式' : '学习库里的句式';
    referenceLine = `仿写自：${copy.referenceText}（${sourceLabel}）`;
    if (copy.duplicateWarning) referenceLine = `${referenceLine} · 句式快用完了，可以再投喂几条新文案`;
  } else {
    referenceLine = copy.referenceText ? `学习库参考：${copy.referenceText}` : '当前没有可用的高评分样本';
    if (copy.duplicateWarning) referenceLine = `${referenceLine} · 句式快用完了，可以再投喂几条新文案`;
  }
  elements.resultReference.textContent = referenceLine;
  elements.favorite.disabled = false;
  elements.copy.disabled = false;
  if (elements.cardBtn) elements.cardBtn.disabled = false;
  elements.favorite.textContent = isFavorite(current.text) ? '已收藏' : '收藏';
  updateFeedbackButtons();
  if (elements.cardPanel && !elements.cardPanel.hidden) drawCard();
}

function generateLocal(requested, userInitiated = false) {
  const copy = makeCopy(requested);
  renderCurrent(copy);
  if (userInitiated) recordGeneration(copy);
}

const AI_CONFIG_KEY = 'abstract-copy-ai-config-v1';

const AI_PROVIDERS = {
  siliconflow: {
    label: '硅基流动',
    baseUrl: 'https://api.siliconflow.cn/v1',
    model: 'Qwen/Qwen3-8B',
    note: '有永久免费小模型（Qwen/Qwen3-8B、THUDM/GLM-4-9B-0414、Qwen/Qwen3.5-4B 等），不扣费也不用充值。手机号注册并实名后，在 cloud.siliconflow.cn 的“API 密钥”里创建 Key。'
  },
  dashscope: {
    label: '阿里云百炼',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    model: 'qwen-flash',
    note: '新开通百炼每个模型送 100 万 tokens，90 天内不用充值；建议在控制台打开“免费额度用完即停”。模型名可在模型广场换成 qwen-plus 等。'
  },
  deepseek: {
    label: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com',
    model: 'deepseek-flash',
    note: '按量付费，需要充值；中文写作质量好。'
  },
  custom: {
    label: '自定义',
    baseUrl: '',
    model: '',
    note: '任何允许浏览器跨域的 OpenAI 兼容接口，例如本机 Ollama 的 http://127.0.0.1:11434/v1 或 OpenRouter。需要该服务返回跨域许可，否则网页调不通。'
  }
};

function loadAiConfig() {
  let saved = {};
  try {
    saved = JSON.parse(safeGet(AI_CONFIG_KEY) || '{}') || {};
  } catch {
    saved = {};
  }
  const provider = AI_PROVIDERS[saved.provider] ? saved.provider : 'siliconflow';
  const preset = AI_PROVIDERS[provider];
  return {
    provider,
    baseUrl: typeof saved.baseUrl === 'string' && saved.baseUrl ? saved.baseUrl : preset.baseUrl,
    model: typeof saved.model === 'string' && saved.model ? saved.model : preset.model,
    apiKey: typeof saved.apiKey === 'string' ? saved.apiKey : '',
    enabled: Boolean(saved.enabled)
  };
}

let aiConfig = loadAiConfig();
let aiPending = false;

function saveAiConfig() {
  safeSet(AI_CONFIG_KEY, JSON.stringify(aiConfig));
  updateAiModeHint();
}

function aiIsReady(config = aiConfig) {
  return Boolean(config.enabled && config.apiKey && config.apiKey.trim() && config.model && config.model.trim() && config.baseUrl && config.baseUrl.trim());
}

function updateAiModeHint() {
  if (!elements.aiModeHint) return;
  if (aiIsReady()) {
    const preset = AI_PROVIDERS[aiConfig.provider] || AI_PROVIDERS.custom;
    elements.aiModeHint.textContent = `当前生成：AI 写作（${preset.label} · ${aiConfig.model}），失败自动退回本地句式仿写`;
    elements.aiModeHint.classList.add('active');
  } else if (aiConfig.enabled) {
    elements.aiModeHint.textContent = '当前生成：本地句式仿写（AI 已勾选，但还缺 API Key 或模型设置）';
    elements.aiModeHint.classList.remove('active');
  } else {
    elements.aiModeHint.textContent = '当前生成：本地句式仿写（不联网，从学习库样本学句式）';
    elements.aiModeHint.classList.remove('active');
  }
}

function renderAiSettings() {
  if (!elements.aiProvider) return;
  elements.aiProvider.value = aiConfig.provider;
  elements.aiModel.value = aiConfig.model;
  elements.aiBaseUrl.value = aiConfig.baseUrl;
  elements.aiKey.value = aiConfig.apiKey;
  elements.aiEnabled.checked = aiConfig.enabled;
  updateAiProviderNote();
  updateAiModeHint();
}

function updateAiProviderNote() {
  if (!elements.aiProviderNote) return;
  const preset = AI_PROVIDERS[elements.aiProvider.value] || AI_PROVIDERS.custom;
  elements.aiProviderNote.textContent = preset.note;
}

function applyAiProviderPreset() {
  const preset = AI_PROVIDERS[elements.aiProvider.value] || AI_PROVIDERS.custom;
  elements.aiModel.value = preset.model;
  elements.aiBaseUrl.value = preset.baseUrl;
  updateAiProviderNote();
}

function readAiForm() {
  return {
    provider: AI_PROVIDERS[elements.aiProvider.value] ? elements.aiProvider.value : 'custom',
    baseUrl: elements.aiBaseUrl.value.trim(),
    model: elements.aiModel.value.trim(),
    apiKey: elements.aiKey.value.trim(),
    enabled: Boolean(elements.aiEnabled.checked)
  };
}

function saveAiForm(extraMessage = '') {
  aiConfig = readAiForm();
  saveAiConfig();
  const message = extraMessage || (aiIsReady() ? '已保存，点击“再来一句”会优先用 AI 写' : '已保存；启用 AI 还需要填好 Key、模型和接口地址');
  setStatus(message, elements.aiStatus, 4200);
}

function aiEndpoint(baseUrl) {
  const trimmed = String(baseUrl || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/\/chat\/completions$/.test(trimmed)) return trimmed;
  return `${trimmed}/chat/completions`;
}

function describeAiError(status, payload, raw) {
  const message = String(payload?.error?.message || payload?.message || raw || '').slice(0, 90);
  if (status === 401 || status === 403) return `Key 无效或没有权限（${status}）${message ? `：${message}` : ''}`;
  if (status === 402) return '账户余额或免费额度不足（402）';
  if (status === 404) return `模型名或接口地址不对（404）${message ? `：${message}` : ''}`;
  if (status === 429) return '请求太频繁或免费额度用完了（429），稍后再试';
  if (status >= 500) return `服务商暂时出错（${status}），稍后再试`;
  return `请求失败（${status}）${message ? `：${message}` : ''}`;
}

async function requestAiCompletion(config, messages, options = {}) {
  const endpoint = aiEndpoint(config.baseUrl);
  if (!endpoint) throw new Error('还没有填接口地址');
  const controller = new AbortController();
  const timeoutMs = options.timeoutMs || 45000;
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const body = {
    model: config.model,
    messages,
    temperature: options.temperature ?? 0.95,
    max_tokens: options.maxTokens ?? 200,
    stream: false
  };
  if (/qwen3/i.test(config.model)) body.enable_thinking = false;
  if (/bigmodel\.cn/.test(endpoint)) body.thinking = { type: 'disabled' };
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const raw = await response.text();
    let payload = null;
    try { payload = JSON.parse(raw); } catch { payload = null; }
    if (!response.ok) throw new Error(describeAiError(response.status, payload, raw));
    const content = payload?.choices?.[0]?.message?.content;
    if (!content || !String(content).trim()) throw new Error('模型没有返回内容，可能免费模型不支持当前参数');
    return String(content);
  } catch (error) {
    if (error?.name === 'AbortError') throw new Error('AI 响应超时');
    if (error?.name === 'TypeError') throw new Error('连不上 AI 接口：可能该服务不允许浏览器直连、网络不通，或接口地址写错');
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

const AI_STYLE_GUIDES = {
  abstract: '风格：中文“抽象/荒诞文案”，一本正经地胡说八道，逻辑自洽但结论离谱，冷幽默、反差、偷换概念、夸张自嘲。要短、要能让人笑一下或愣一下，不要解释笑点，不要堆砌网络烂梗。',
  melancholy: '风格：中文“忧郁文案”，安静克制、有画面感，写关系余温、城市孤独、存在感、没说出口的话。可以低落，但不要自伤、不要伤害他人、不要鸡汤说教。'
};

function buildAiPrompt(requestedPattern, extraAvoid = []) {
  const config = workspaceConfig();
  const chosen = PATTERNS[requestedPattern] ? requestedPattern : null;
  const highRated = learningSamples.filter(sample => sample.rating >= 4).slice().sort((a, b) => b.rating - a.rating);
  const pool = chosen ? highRated.filter(sample => sample.pattern === chosen) : [];
  const seen = new Set(pool.map(sample => sample.id));
  const append = list => list.forEach(sample => {
    if (pool.length >= 14 || seen.has(sample.id)) return;
    seen.add(sample.id);
    pool.push(sample);
  });
  if (pool.length < 8) append(highRated);
  if (pool.length < 8) append(learningSamples.filter(sample => sample.rating === 3));
  if (pool.length < 8) append(learningSamples.slice().sort((a, b) => b.rating - a.rating));
  const references = pool.slice(0, 14);
  const styleLabel = chosen ? patternLabel(chosen) : (activeWorkspace === 'abstract' ? '跟随参考样本里最荒诞的结构' : '跟随参考样本里的气质');
  const avoid = Array.from(new Set([
    ...(progress.generatedTexts || []).slice(-12),
    ...(progress.rejectedTexts || []).slice(-6),
    ...extraAvoid
  ])).slice(-18);
  const sampleLines = references.map(sample => `- [${patternLabel(sample.pattern)}] ${sample.text}`).join('\n');
  const avoidLines = avoid.length ? avoid.map(text => `- ${text}`).join('\n') : '（暂无）';
  const system = [
    '你是一位很懂中文语感、但讨厌套路腔的短文案作者。',
    AI_STYLE_GUIDES[activeWorkspace] || AI_STYLE_GUIDES.abstract,
    '任务：读懂用户给的高分参考样本，抓住它们的语气、句式、长短和节奏，写一条全新的同风格文案。',
    '硬性要求：只输出文案正文一句话；不要标题、不要序号、不要引号、不要解释、不要 emoji；不要用引号或括号包住整句；30 到 48 个汉字为宜；不要照抄参考样本，也不要只替换其中一两个词；不要写参考样本或“避开列表”里出现过的句子或近似句。'
  ].join('\n');
  const user = [
    `专区：${config.label}`,
    `目标结构/气质：${styleLabel}`,
    '',
    '我给出高分的样本（这些是我真正喜欢的，重点学它们的语感和写法）：',
    sampleLines || '（暂无，按专区通用风格自由发挥）',
    '',
    '我不太想要 / 已经写过的（避开这些句子和它们的套路）：',
    avoidLines,
    '',
    '请直接输出一条全新的文案：'
  ].join('\n');
  return { messages: [{ role: 'system', content: system }, { role: 'user', content: user }], referenceCount: references.length, chosen };
}

function cleanAiText(raw) {
  let text = String(raw || '').replace(/\r/g, '').trim();
  const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
  text = lines[0] || '';
  text = text.replace(/^(文案|输出|答案|句子)\s*[:：]\s*/, '');
  text = text.replace(/^\d+\s*[.、)）]\s*/, '');
  text = text.replace(/^[-*•]\s*/, '');
  let previous = '';
  while (previous !== text) {
    previous = text;
    text = text.replace(/^["'“”‘’「」『』《》]+|["'“”‘’「」『』《》]+$/g, '').trim();
  }
  return text.replace(/\s+/g, ' ').trim();
}

async function generateWithAi() {
  if (aiPending) return;
  const requested = elements.pattern.value;
  if (!aiIsReady()) {
    generateLocal(requested, true);
    setStatus(aiConfig.enabled ? 'AI 还缺少 API Key 或模型设置，已用本地仿写生成' : 'AI 未启用，已用本地仿写生成', elements.status, 3600);
    return;
  }
  const config = { ...aiConfig };
  const workspaceAtStart = activeWorkspace;
  const patternAtStart = requested;
  aiPending = true;
  const originalLabel = elements.generate.textContent;
  elements.generate.disabled = true;
  elements.generate.textContent = 'AI 正在写…';
  setStatus('AI 正在参考你的高分样本写一句…', elements.status, 0);
  try {
    const prompt = buildAiPrompt(requested);
    const avoid = [];
    let candidateText = '';
    let lastError = null;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const built = attempt === 0 ? prompt : buildAiPrompt(requested, avoid);
        const raw = await requestAiCompletion(config, built.messages, { maxTokens: 220 });
        const text = cleanAiText(raw);
        if (!text) throw new Error('模型返回了空内容');
        if (isBlockedCopy(text)) {
          avoid.push(text);
          lastError = new Error('AI 写出的句子和已有记录太像');
          continue;
        }
        candidateText = text;
        break;
      } catch (error) {
        lastError = error;
        break;
      }
    }
    if (workspaceAtStart !== activeWorkspace || patternAtStart !== elements.pattern.value) return;
    if (!candidateText) throw lastError || new Error('AI 没有返回可用文案');
    const chosen = resolvedPattern(requested);
    const copy = {
      id: makeId('copy'),
      pattern: chosen || (activeWorkspace === 'abstract' ? 'learned' : 'quiet'),
      style: chosen || 'learned',
      label: `AI · ${chosen ? patternLabel(chosen) : '跟随样本'}`,
      text: candidateText,
      referenceId: null,
      referenceText: '',
      referenceCount: prompt.referenceCount,
      fromAi: true,
      createdAt: new Date().toISOString(),
      feedback: null
    };
    renderCurrent(copy);
    recordGeneration(copy);
    setStatus('AI 写好了一句，喜欢就点收藏', elements.status, 2600);
  } catch (error) {
    if (workspaceAtStart === activeWorkspace && patternAtStart === elements.pattern.value) {
      const message = error?.message || '未知错误';
      generateLocal(requested, true);
      setStatus(`AI 生成失败：${message}。已用本地规则兜底`, elements.status, 7000);
    }
  } finally {
    aiPending = false;
    elements.generate.disabled = false;
    elements.generate.textContent = originalLabel || '再来一句';
  }
}

function resolvedPattern(requested) {
  return PATTERNS[requested] ? requested : null;
}

function generate(userInitiated = false) {
  if (userInitiated && aiConfig.enabled) {
    generateWithAi();
    return;
  }
  generateLocal(elements.pattern.value, userInitiated);
}

function submitFeedback(value) {
  if (!current) return;
  recordGeneration(current);
  const existing = progress.feedbackLog.find(item => item.copyId === current.id);
  const normalized = normalizeText(current.text);
  if (existing && existing.value !== value) {
    progress.rejectedTexts = (progress.rejectedTexts || []).filter(text => text !== normalized);
    progress.likedTexts = (progress.likedTexts || []).filter(text => text !== normalized);
  }
  if (existing) existing.value = value;
  else progress.feedbackLog.push({ copyId: current.id, value, createdAt: new Date().toISOString() });
  if (value > 0) progress.likedTexts = Array.from(new Set([...(progress.likedTexts || []), normalized])).slice(-300);
  if (value < 0) progress.rejectedTexts = Array.from(new Set([...(progress.rejectedTexts || []), normalized])).slice(-300);
  progress.feedbackLog = progress.feedbackLog.slice(-100);
  current.feedback = value;
  saveProgress();
  updateFeedbackButtons();
  renderLearningStats();
  setStatus(value > 0 ? '已记录喜欢' : '已记录改进方向');
}

function toggleFavorite() {
  if (!current) return;
  const index = favorites.findIndex(item => item.text === current.text);
  if (index >= 0) {
    favorites.splice(index, 1);
    elements.favorite.textContent = '收藏';
    setStatus('已取消收藏');
  } else {
    favorites.unshift(current);
    elements.favorite.textContent = '已收藏';
    setStatus('已收藏到本机');
  }
  saveFavorites();
  renderFavorites();
}

async function copyCurrent() {
  if (!current) return;
  try {
    await navigator.clipboard.writeText(current.text);
    setStatus('已复制');
  } catch {
    setStatus('复制失败，请手动选择文字');
  }
}

const CARD_SIZES = {
  wide: { width: 1800, height: 600, margin: 90, fontSize: 68, signatureBottom: 56, topY: 62 },
  portrait: { width: 1080, height: 1350, margin: 88, fontSize: 78, signatureBottom: 88, topY: 76 }
};

const CARD_BACKGROUNDS = {
  'paper-cream': {
    style: 'paper', base: '#f5eddc', base2: '#e7dac1', ink: '#3a2d1f', muted: '#8a7557',
    accent: '#a4432f', seal: '#b4432d', light: '#fdf8ee', dark: '#2e2418', defaultColor: 'dark'
  },
  'paper-letter': {
    style: 'letter', base: '#f7f2e6', base2: '#ebe2cd', ink: '#2c2f3a', muted: '#8b8472',
    accent: '#3d5f74', seal: '#b4432d', light: '#fffdf6', dark: '#2a2a30', defaultColor: 'dark',
    rule: 'rgba(84, 116, 136, .22)'
  },
  'film-plum': {
    style: 'film', base: '#141223', base2: '#251d3c', base3: '#3a2749',
    ink: '#f6efff', light: '#f7f1ff', dark: '#1a1524', accent: '#ffbe86', textAccent: '#ffc48f',
    seal: '#e07a5f', leak: '#b46cff', muted: '#a79bc4', defaultColor: 'light',
    lights: ['#ffb37a', '#e7a0ff', '#7fcfff', '#ffd6a5', '#ff8fa3']
  },
  'film-amber': {
    style: 'film', base: '#15131a', base2: '#281c22', base3: '#3d2620',
    ink: '#fbf1e4', light: '#fbf1e4', dark: '#201714', accent: '#ffc06b', textAccent: '#ffc98a',
    seal: '#e07a5f', leak: '#ff8a4c', muted: '#a89484', defaultColor: 'light', rain: true,
    lights: ['#ffb35c', '#ff7a59', '#ffd98a', '#7fb6ff', '#ff9e6d']
  },
  'ink-mist': {
    style: 'ink', base: '#f5f2e9', base2: '#e8e3d5', ink: '#1f2428', muted: '#7d8187',
    accent: '#a4432f', seal: '#b23a2a', light: '#fbfaf4', dark: '#1c2125', defaultColor: 'dark',
    ranges: [{ top: 0.56, amp: 0.16, alpha: 0.07 }, { top: 0.66, amp: 0.14, alpha: 0.11 }, { top: 0.79, amp: 0.1, alpha: 0.17 }],
    mist: '#ffffff'
  },
  'ink-dawn': {
    style: 'ink', base: '#eff2f1', base2: '#dde6e4', ink: '#1c2c34', muted: '#6e8388',
    accent: '#3a687a', seal: '#b4432d', light: '#f8fbfa', dark: '#18272d', defaultColor: 'dark',
    ranges: [{ top: 0.5, amp: 0.18, alpha: 0.08 }, { top: 0.62, amp: 0.15, alpha: 0.12 }, { top: 0.77, amp: 0.12, alpha: 0.19 }],
    mist: '#ffffff'
  },
  'night-void': {
    style: 'void', base: '#060609', base2: '#0d0e14', ink: '#eceaf2', muted: '#5c6072',
    accent: '#b7bdd4', textAccent: '#c7cce2', seal: '#7e8498', light: '#efedf4', dark: '#15161d',
    defaultColor: 'light', glow: '#343a52'
  },
  'sketch-pale': {
    style: 'sketch', base: '#f2f1eb', base2: '#e7e5dd', ink: '#3c4048', muted: '#8d9098',
    accent: '#59636f', textAccent: '#4d5763', seal: '#b4432d', light: '#fbfaf6', dark: '#2c3037',
    defaultColor: 'dark'
  },
  'blossom-window': {
    style: 'blossom', base: '#eff1f4', base2: '#e0e5eb', ink: '#39424e', muted: '#96a2af',
    accent: '#7e93a8', textAccent: '#5e7890', seal: '#b96a72', light: '#ffffff', dark: '#2e3641',
    defaultColor: 'dark', petal: '#d8b7c1', leaf: '#9aa7b4'
  },
  'dusk-cloud': {
    style: 'dusk', base: '#232743', base2: '#4b4a66', ink: '#f6efe2', muted: '#a9a4b8',
    accent: '#eab074', textAccent: '#f2c389', seal: '#c96a4a', light: '#f8f1e4', dark: '#1a1c2e',
    defaultColor: 'light'
  }
};

const CARD_FONTS = {
  serif: '"Songti SC", "SimSun", "Noto Serif CJK SC", "Noto Serif SC", serif',
  sans: '"Microsoft YaHei", "Noto Sans CJK SC", "PingFang SC", sans-serif',
  kai: '"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", "SimSun", serif'
};

const CARD_AVATAR_PATHS = ['./assets/card-avatar.jpg', './数据/卡片素材/头像_墨沁心.jpg'];
let cardAvatar = null;
let cardAvatarPromise = null;

function loadAvatarImage(source) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = source;
  });
}

function loadCardAvatar() {
  if (cardAvatar) return Promise.resolve(cardAvatar);
  if (cardAvatarPromise) return cardAvatarPromise;
  if (typeof Image === 'undefined') return Promise.resolve(null);
  cardAvatarPromise = (async () => {
    for (const source of CARD_AVATAR_PATHS) {
      const image = await loadAvatarImage(source);
      if (image) {
        cardAvatar = image;
        return image;
      }
    }
    return null;
  })();
  return cardAvatarPromise;
}

function setCardStatus(message) {
  if (!elements.cardStatus) return;
  elements.cardStatus.textContent = message;
  if (message) window.setTimeout(() => { elements.cardStatus.textContent = ''; }, 3000);
}

const NO_LINE_START = new Set(Array.from('，。、；：！？）》」』”’…—·,.;:!?)'));

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const character of Array.from(text)) {
    const candidate = line + character;
    if (line && context.measureText(candidate).width > maxWidth) {
      if (NO_LINE_START.has(character)) {
        // 行首禁则：标点跟着上一行走，不单独落到下一行开头
        lines.push(candidate);
        line = '';
        continue;
      }
      lines.push(line);
      line = character;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function hashString(value) {
  let hash = 2166136261;
  const text = String(value || '');
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createSeededRandom(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function colorWithAlpha(hex, alpha) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
  if (!match) return hex;
  const value = parseInt(match[1], 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}

function traceRoundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function drawSoftGlow(context, x, y, radius, color, alpha = 0.2) {
  const glow = context.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, color);
  glow.addColorStop(1, 'transparent');
  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = glow;
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  context.restore();
}

function makeGrainPattern(context, random, options = {}) {
  const size = options.size || 180;
  const tile = document.createElement('canvas');
  tile.width = size;
  tile.height = size;
  const tileContext = tile.getContext('2d');
  if (!tileContext) return null;
  const image = tileContext.createImageData(size, size);
  const light = options.light ?? 255;
  const dark = options.dark ?? 30;
  const strength = options.strength ?? 0.16;
  for (let index = 0; index < image.data.length; index += 4) {
    const value = random() > 0.5 ? light : dark;
    image.data[index] = value;
    image.data[index + 1] = value;
    image.data[index + 2] = value;
    image.data[index + 3] = Math.floor(random() * 255 * strength);
  }
  tileContext.putImageData(image, 0, 0);
  return context.createPattern(tile, 'repeat');
}

function drawPaperFibers(context, random, width, height, color, density = 9000) {
  context.save();
  context.strokeStyle = color;
  context.lineWidth = 1;
  context.globalAlpha = 0.09;
  const count = Math.min(2600, Math.round((width * height) / density));
  for (let index = 0; index < count; index += 1) {
    const x = random() * width;
    const y = random() * height;
    const length = 5 + random() * 26;
    const angle = (random() - 0.5) * 0.9;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    context.stroke();
  }
  context.restore();
}

function drawSeal(context, x, y, size, color) {
  context.save();
  context.translate(x + size / 2, y + size / 2);
  context.rotate(-0.055);
  context.globalAlpha = 0.88;
  context.fillStyle = color;
  traceRoundRect(context, -size / 2, -size / 2, size, size, size * 0.1);
  context.fill();
  context.globalAlpha = 0.72;
  context.strokeStyle = '#fdf3e3';
  context.lineWidth = Math.max(2, size * 0.032);
  traceRoundRect(context, -size * 0.38, -size * 0.38, size * 0.76, size * 0.76, size * 0.06);
  context.stroke();
  context.globalAlpha = 0.9;
  context.fillStyle = '#fdf3e3';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = `700 ${Math.round(size * 0.34)}px "STKaiti", "KaiTi", "Songti SC", "SimSun", serif`;
  context.fillText('墨', 0, -size * 0.17);
  context.fillText('沁', 0, size * 0.19);
  context.restore();
}

function drawPaperBackground(context, background, width, height, random) {
  const base = context.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, background.base);
  base.addColorStop(1, background.base2);
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  drawSoftGlow(context, width * 0.14, height * 0.08, width * 0.45, '#fffdf6', 0.5);
  drawSoftGlow(context, width * 0.92, height * 0.96, width * 0.4, background.muted, 0.16);
  drawPaperFibers(context, random, width, height, background.muted);

  const grain = makeGrainPattern(context, random, { light: 255, dark: 90, strength: 0.12 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.55;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }

  if (background.style === 'letter') {
    const spacing = 96;
    context.save();
    context.strokeStyle = background.rule || 'rgba(84, 116, 136, .22)';
    context.lineWidth = 1.5;
    for (let y = 214; y < height - 100; y += spacing) {
      context.beginPath();
      context.moveTo(64, y);
      context.lineTo(width - 64, y);
      context.stroke();
    }
    context.restore();
  }

  context.save();
  context.strokeStyle = colorWithAlpha(background.ink, 0.42);
  context.lineWidth = 2.5;
  context.strokeRect(34, 34, width - 68, height - 68);
  context.strokeStyle = colorWithAlpha(background.ink, 0.16);
  context.lineWidth = 1;
  context.strokeRect(46, 46, width - 92, height - 92);
  context.restore();
}

function drawFilmBackground(context, background, width, height, random) {
  const base = context.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, background.base);
  base.addColorStop(0.55, background.base2);
  base.addColorStop(1, background.base3);
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  const lights = Array.isArray(background.lights) && background.lights.length ? background.lights : ['#ffb37a'];
  const lightCount = 14 + Math.round(width / 140);
  context.save();
  for (let index = 0; index < lightCount; index += 1) {
    const x = random() * width;
    const y = height * (0.28 + random() * 0.68);
    const radius = 14 + random() * Math.min(width, height) * 0.16;
    const color = lights[Math.floor(random() * lights.length)];
    const halo = context.createRadialGradient(x, y, 0, x, y, radius);
    halo.addColorStop(0, colorWithAlpha(color, 0.75));
    halo.addColorStop(0.55, colorWithAlpha(color, 0.3));
    halo.addColorStop(1, colorWithAlpha(color, 0));
    context.globalAlpha = 0.16 + random() * 0.22;
    context.fillStyle = halo;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();

  drawSoftGlow(context, width * 0.88, height * 0.1, width * 0.5, background.leak, 0.42);
  drawSoftGlow(context, width * 0.05, height * 0.95, width * 0.35, background.leak, 0.2);

  const rainCount = Math.round((width * height) / (background.rain ? 2400 : 8000));
  context.save();
  context.lineCap = 'round';
  context.strokeStyle = 'rgba(236, 240, 255, .9)';
  for (let index = 0; index < rainCount; index += 1) {
    const x = random() * (width + 60);
    const y = random() * height;
    const length = 12 + random() * 48;
    context.globalAlpha = 0.05 + random() * 0.16;
    context.lineWidth = 0.8 + random() * 1.4;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x - length * 0.26, y + length);
    context.stroke();
  }
  context.restore();

  const grain = makeGrainPattern(context, random, { light: 255, dark: 0, strength: 0.24 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.7;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }

  const vignette = context.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.3, width / 2, height / 2, Math.max(width, height) * 0.75);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(6, 4, 12, .62)');
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);

  context.save();
  context.strokeStyle = 'rgba(255, 240, 224, .22)';
  context.lineWidth = 1.5;
  context.strokeRect(32, 32, width - 64, height - 64);
  context.globalAlpha = 0.34;
  context.fillStyle = background.light;
  context.font = '500 18px "Courier New", "Consolas", monospace';
  context.textAlign = 'right';
  context.textBaseline = 'alphabetic';
  context.fillText(background.rain ? 'RAIN · NIGHT ROLL 07' : 'DUSK · NIGHT ROLL 07', width - 60, height - 50);
  context.restore();
}

function drawInkBackground(context, background, width, height, random) {
  const base = context.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, background.base);
  base.addColorStop(1, background.base2);
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  drawPaperFibers(context, random, width, height, background.muted, 11000);

  drawSoftGlow(context, width * 0.16, height * 0.2, width * 0.34, background.ink, 0.1);
  drawSoftGlow(context, width * 0.82, height * 0.8, width * 0.42, background.ink, 0.08);
  drawSoftGlow(context, width * 0.5, height * 0.42, width * 0.5, background.ink, 0.05);

  (background.ranges || []).forEach(range => {
    context.save();
    context.globalAlpha = range.alpha;
    context.fillStyle = background.ink;
    context.beginPath();
    context.moveTo(0, height);
    let x = 0;
    let y = height * range.top;
    context.lineTo(0, y);
    while (x < width) {
      const step = width * (0.1 + random() * 0.12);
      const nextX = Math.min(width, x + step);
      const nextY = height * (range.top + (random() - 0.5) * range.amp);
      context.quadraticCurveTo(x + step / 2, Math.min(y, nextY) - height * 0.03, nextX, nextY);
      x = nextX;
      y = nextY;
    }
    context.lineTo(width, height);
    context.closePath();
    context.fill();
    context.restore();

    if (background.mist) {
      const mist = context.createLinearGradient(0, height * (range.top - 0.04), 0, height);
      mist.addColorStop(0, colorWithAlpha(background.base, 0));
      mist.addColorStop(0.35, colorWithAlpha(background.base, 0.3));
      mist.addColorStop(1, colorWithAlpha(background.base, 0));
      context.save();
      context.fillStyle = mist;
      context.fillRect(0, height * (range.top - 0.05), width, height * (1 - range.top + 0.06));
      context.restore();
    }
  });

  const grain = makeGrainPattern(context, random, { light: 255, dark: 40, strength: 0.1 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.5;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }

  context.save();
  context.strokeStyle = colorWithAlpha(background.ink, 0.18);
  context.lineWidth = 1.2;
  context.strokeRect(44, 44, width - 88, height - 88);
  context.restore();
}

function drawWobbleLine(context, x1, y1, x2, y2, random, wobble = 2) {
  const segments = 5;
  context.beginPath();
  context.moveTo(x1, y1);
  for (let index = 1; index <= segments; index += 1) {
    const t = index / segments;
    const x = x1 + (x2 - x1) * t + (random() - 0.5) * wobble;
    const y = y1 + (y2 - y1) * t + (random() - 0.5) * wobble;
    context.lineTo(x, y);
  }
  context.stroke();
}

function drawVoidBackground(context, background, width, height, random) {
  const base = context.createLinearGradient(0, 0, 0, height);
  base.addColorStop(0, background.base);
  base.addColorStop(0.55, background.base2);
  base.addColorStop(1, '#07070b');
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  // 深夜中央一点极暗的灰蓝微光，像没关严的门缝
  drawSoftGlow(context, width * 0.5, height * 0.36, Math.max(width, height) * 0.5, background.glow || '#343a52', 0.4);
  drawSoftGlow(context, width * 0.12, height * 0.18, width * 0.3, '#1b1f2d', 0.55);
  const shaft = context.createLinearGradient(width * 0.66, 0, width * 0.8, height);
  shaft.addColorStop(0, 'rgba(150, 160, 190, 0)');
  shaft.addColorStop(0.45, 'rgba(150, 160, 190, .07)');
  shaft.addColorStop(1, 'rgba(150, 160, 190, 0)');
  context.save();
  context.fillStyle = shaft;
  context.fillRect(width * 0.62, 0, width * 0.2, height);
  context.restore();

  const mist = context.createLinearGradient(0, height * 0.52, 0, height);
  mist.addColorStop(0, 'rgba(120, 128, 152, 0)');
  mist.addColorStop(0.58, 'rgba(120, 128, 152, .07)');
  mist.addColorStop(1, 'rgba(92, 98, 120, .15)');
  context.fillStyle = mist;
  context.fillRect(0, height * 0.5, width, height * 0.5);

  const dustCount = Math.round((width * height) / 52000);
  context.save();
  for (let index = 0; index < dustCount; index += 1) {
    const x = width * (0.16 + random() * 0.68);
    const y = height * (random() * 0.88);
    context.globalAlpha = 0.05 + random() * 0.16;
    context.fillStyle = random() > 0.6 ? '#c8ccdd' : '#767c92';
    context.beginPath();
    context.arc(x, y, 0.8 + random() * 1.8, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();

  const grain = makeGrainPattern(context, random, { light: 255, dark: 0, strength: 0.2 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.55;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }

  const vignette = context.createRadialGradient(width / 2, height * 0.44, Math.min(width, height) * 0.18, width / 2, height * 0.46, Math.max(width, height) * 0.78);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, .74)');
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);
}

function drawSketchBackground(context, background, width, height, random) {
  const base = context.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, background.base);
  base.addColorStop(0.6, background.base2);
  base.addColorStop(1, '#dddcd4');
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  drawPaperFibers(context, random, width, height, background.muted, 9500);
  drawSoftGlow(context, width * 0.16, height * 0.24, width * 0.36, background.ink, 0.07);
  drawSoftGlow(context, width * 0.86, height * 0.82, width * 0.42, background.ink, 0.06);
  drawSoftGlow(context, width * 0.55, height * 0.62, width * 0.4, background.muted, 0.07);

  context.save();
  context.strokeStyle = background.ink;
  context.lineCap = 'round';
  const hatches = [
    { x: width * 0.06, y: height * 0.12, angle: 0.55, count: 16, spread: width * 0.18 },
    { x: width * 0.9, y: height * 0.16, angle: -0.5, count: 14, spread: width * 0.16 },
    { x: width * 0.1, y: height * 0.86, angle: -0.42, count: 15, spread: width * 0.2 },
    { x: width * 0.86, y: height * 0.9, angle: 0.48, count: 13, spread: width * 0.16 }
  ];
  hatches.forEach(group => {
    for (let index = 0; index < group.count; index += 1) {
      const offset = (random() - 0.5) * group.spread;
      const length = 26 + random() * 90;
      const x = group.x + offset + Math.cos(group.angle + Math.PI / 2) * (random() - 0.5) * group.spread * 0.5;
      const y = group.y + Math.sin(group.angle + Math.PI / 2) * (random() - 0.5) * 60;
      context.globalAlpha = 0.06 + random() * 0.1;
      context.lineWidth = 0.8 + random() * 1.4;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + Math.cos(group.angle) * length, y + Math.sin(group.angle) * length);
      context.stroke();
    }
  });
  for (let index = 0; index < 7; index += 1) {
    const startX = width * (random() * 0.4);
    const startY = height * (0.15 + random() * 0.7);
    context.globalAlpha = 0.05 + random() * 0.07;
    context.lineWidth = 1 + random() * 1.2;
    context.beginPath();
    context.moveTo(startX, startY);
    context.bezierCurveTo(
      startX + width * (0.08 + random() * 0.1), startY - height * (0.06 + random() * 0.08),
      startX + width * (0.14 + random() * 0.12), startY + height * (0.05 + random() * 0.1),
      startX + width * (0.22 + random() * 0.1), startY + (random() - 0.5) * height * 0.12
    );
    context.stroke();
  }
  context.restore();

  context.save();
  context.strokeStyle = colorWithAlpha(background.ink, 0.24);
  context.lineWidth = 1.6;
  drawWobbleLine(context, 38, 38, width - 38, 38, random, 2.4);
  drawWobbleLine(context, width - 38, 38, width - 38, height - 38, random, 2.4);
  drawWobbleLine(context, width - 38, height - 38, 38, height - 38, random, 2.4);
  drawWobbleLine(context, 38, height - 38, 38, 38, random, 2.4);
  context.strokeStyle = colorWithAlpha(background.ink, 0.1);
  context.lineWidth = 1;
  drawWobbleLine(context, 50, 50, width - 50, 50, random, 2);
  drawWobbleLine(context, width - 50, 50, width - 50, height - 50, random, 2);
  drawWobbleLine(context, width - 50, height - 50, 50, height - 50, random, 2);
  drawWobbleLine(context, 50, height - 50, 50, 50, random, 2);
  context.restore();

  const grain = makeGrainPattern(context, random, { light: 255, dark: 60, strength: 0.1 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.5;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }
}

function drawLeaf(context, x, y, length, width, angle, color, alpha) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.globalAlpha = alpha;
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, 0);
  context.quadraticCurveTo(length * 0.45, -width, length, 0);
  context.quadraticCurveTo(length * 0.45, width, 0, 0);
  context.fill();
  context.restore();
}

function drawPetal(context, x, y, size, angle, color, alpha) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.globalAlpha = alpha;
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, -size);
  context.bezierCurveTo(size * 0.9, -size * 0.6, size * 0.7, size * 0.7, 0, size);
  context.bezierCurveTo(-size * 0.7, size * 0.7, -size * 0.9, -size * 0.6, 0, -size);
  context.fill();
  context.restore();
}

function drawBlossomBackground(context, background, width, height, random) {
  const base = context.createLinearGradient(0, 0, width * 0.3, height);
  base.addColorStop(0, '#f4f6f8');
  base.addColorStop(0.55, background.base);
  base.addColorStop(1, background.base2);
  context.fillStyle = base;
  context.fillRect(0, 0, width, height);

  // 斜落窗光：亮带 + 窗棂淡影
  context.save();
  context.translate(width * 0.5, height * 0.5);
  context.rotate(-0.42);
  const span = Math.max(width, height) * 1.6;
  const bands = [
    { offset: -0.26, width: 0.2, bright: 0.42 },
    { offset: 0.02, width: 0.24, bright: 0.5 },
    { offset: 0.36, width: 0.16, bright: 0.3 }
  ];
  bands.forEach(band => {
    const x = span * band.offset;
    const grad = context.createLinearGradient(x, 0, x + span * band.width, 0);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(0.35, `rgba(255, 255, 255, ${band.bright})`);
    grad.addColorStop(0.75, `rgba(255, 255, 255, ${band.bright * 0.55})`);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    context.fillStyle = grad;
    context.fillRect(x, -span, span * band.width, span * 2);
  });
  const frames = [-0.38, -0.08, 0.26, 0.52];
  frames.forEach((offset, index) => {
    const x = span * offset;
    const frameWidth = span * (index === 0 || index === 3 ? 0.035 : 0.05);
    const grad = context.createLinearGradient(x, 0, x + frameWidth, 0);
    grad.addColorStop(0, 'rgba(120, 136, 158, 0)');
    grad.addColorStop(0.5, 'rgba(120, 136, 158, .16)');
    grad.addColorStop(1, 'rgba(120, 136, 158, 0)');
    context.fillStyle = grad;
    context.fillRect(x, -span, frameWidth, span * 2);
  });
  const cross = context.createLinearGradient(0, -span * 0.16, 0, -span * 0.16 + span * 0.05);
  cross.addColorStop(0, 'rgba(120, 136, 158, 0)');
  cross.addColorStop(0.5, 'rgba(120, 136, 158, .13)');
  cross.addColorStop(1, 'rgba(120, 136, 158, 0)');
  context.fillStyle = cross;
  context.fillRect(-span, -span * 0.16, span * 2, span * 0.05);
  context.restore();

  // 角落枝叶剪影
  const leafColor = background.leaf || '#9aa7b4';
  const branch = (originX, originY, directionX, directionY, count) => {
    context.save();
    context.strokeStyle = colorWithAlpha(leafColor, 0.45);
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(originX, originY);
    context.quadraticCurveTo(
      originX + directionX * 0.5 + width * 0.03 * (random() - 0.5),
      originY + directionY * 0.4,
      originX + directionX, originY + directionY
    );
    context.stroke();
    context.restore();
    for (let index = 0; index < count; index += 1) {
      const t = 0.12 + random() * 0.86;
      const x = originX + directionX * t + (random() - 0.5) * width * 0.08;
      const y = originY + directionY * t + (random() - 0.5) * height * 0.1;
      const length = Math.min(width, height) * (0.05 + random() * 0.055);
      const angle = Math.atan2(directionY, directionX) + (random() - 0.5) * 2.4;
      drawLeaf(context, x, y, length, length * 0.36, angle, leafColor, 0.24 + random() * 0.34);
      if (random() > 0.45) {
        context.save();
        context.strokeStyle = 'rgba(255, 255, 255, .35)';
        context.lineWidth = 1;
        context.translate(x, y);
        context.rotate(angle);
        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(length * 0.85, 0);
        context.stroke();
        context.restore();
      }
    }
  };
  branch(-width * 0.02, height * 0.05, width * 0.4, height * 0.1, 16);
  branch(width * 0.98, height * 0.02, -width * 0.36, height * 0.13, 14);
  branch(width * 0.4, -height * 0.02, width * 0.16, height * 0.12, 7);

  // 飘落的花瓣
  const petalColor = background.petal || '#d8b7c1';
  const petals = 9 + Math.round(width / 220);
  for (let index = 0; index < petals; index += 1) {
    const x = width * (0.08 + random() * 0.84);
    const y = height * (0.1 + random() * 0.8);
    const size = Math.min(width, height) * (0.008 + random() * 0.01);
    drawPetal(context, x, y, size, random() * Math.PI * 2, petalColor, 0.35 + random() * 0.4);
  }

  drawSoftGlow(context, width * 0.85, height * 0.9, width * 0.4, '#c9d6e4', 0.3);
  drawSoftGlow(context, width * 0.1, height * 0.12, width * 0.36, '#ffffff', 0.55);

  const grain = makeGrainPattern(context, random, { light: 255, dark: 80, strength: 0.08 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.45;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }
}

function drawCloudMass(context, cx, cy, spread, random, palette) {
  const blobs = [];
  const baseCount = 6;
  for (let index = 0; index < baseCount; index += 1) {
    const t = index / (baseCount - 1) - 0.5;
    blobs.push({
      x: cx + t * spread * 1.5 + (random() - 0.5) * spread * 0.12,
      y: cy + (random() - 0.5) * spread * 0.1 + Math.abs(t) * spread * 0.1,
      rx: spread * (0.28 + random() * 0.14),
      ry: spread * (0.14 + random() * 0.07)
    });
  }
  for (let index = 0; index < 3; index += 1) {
    const t = index / 2 - 0.5;
    blobs.push({
      x: cx + t * spread * 0.8 + (random() - 0.5) * spread * 0.08,
      y: cy - spread * (0.1 + random() * 0.07),
      rx: spread * (0.2 + random() * 0.1),
      ry: spread * (0.16 + random() * 0.07)
    });
  }
  context.save();
  const gradient = context.createLinearGradient(0, cy - spread * 0.34, 0, cy + spread * 0.26);
  gradient.addColorStop(0, palette.top);
  gradient.addColorStop(0.62, palette.mid);
  gradient.addColorStop(1, palette.bottom);
  context.fillStyle = gradient;
  context.shadowColor = 'rgba(247, 190, 122, .5)';
  context.shadowBlur = spread * 0.24;
  context.shadowOffsetY = spread * 0.045;
  context.beginPath();
  blobs.forEach(blob => {
    context.moveTo(blob.x + blob.rx, blob.y);
    context.ellipse(blob.x, blob.y, blob.rx, blob.ry, 0, 0, Math.PI * 2);
  });
  context.fill();
  context.restore();

  // 云底被落日照亮的暖色边
  context.save();
  context.strokeStyle = 'rgba(248, 199, 138, .5)';
  context.lineWidth = Math.max(2, spread * 0.014);
  context.shadowColor = 'rgba(248, 186, 116, .85)';
  context.shadowBlur = spread * 0.1;
  blobs.forEach((blob, index) => {
    if (index === 0 || index === baseCount - 1 || index % 3 === 0) return;
    context.beginPath();
    context.ellipse(blob.x, blob.y + blob.ry * 0.3, blob.rx * 0.62, blob.ry * 0.56, 0, 0.1 * Math.PI, 0.9 * Math.PI);
    context.stroke();
  });
  context.restore();
}

function drawDuskBackground(context, background, width, height, random) {
  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#232743');
  sky.addColorStop(0.36, '#3a3d5e');
  sky.addColorStop(0.62, '#6a5b78');
  sky.addColorStop(0.8, '#b07a58');
  sky.addColorStop(0.92, '#d99f63');
  sky.addColorStop(1, '#3b3348');
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  drawSoftGlow(context, width * 0.62, height * 0.86, width * 0.55, '#ffcf8a', 0.6);
  drawSoftGlow(context, width * 0.2, height * 0.72, width * 0.36, '#f3a55f', 0.35);

  context.save();
  const stars = Math.round((width * height) / 26000);
  for (let index = 0; index < stars; index += 1) {
    const x = random() * width;
    const y = height * (random() * 0.5);
    context.globalAlpha = 0.1 + random() * 0.35;
    context.fillStyle = '#e9e4f5';
    context.beginPath();
    context.arc(x, y, 0.7 + random() * 1.3, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();

  const scale = Math.min(width, height);
  const palette = { top: '#272c4c', mid: '#333960', bottom: '#4c476c' };
  const clouds = [
    { x: width * 0.14, y: height * 0.76, s: scale * 0.46 },
    { x: width * 0.5, y: height * 0.71, s: scale * 0.42 },
    { x: width * 0.88, y: height * 0.78, s: scale * 0.48 },
    { x: width * 0.33, y: height * 0.83, s: scale * 0.4 },
    { x: width * 0.7, y: height * 0.85, s: scale * 0.42 }
  ];
  clouds.forEach(cloud => {
    drawCloudMass(context, cloud.x, cloud.y, cloud.s, random, palette);
  });

  // 城市剪影
  const groundTop = height * 0.86;
  context.save();
  context.fillStyle = '#141628';
  context.beginPath();
  context.moveTo(0, height);
  let cursorX = 0;
  context.lineTo(0, groundTop);
  while (cursorX < width) {
    const blockWidth = width * (0.035 + random() * 0.05);
    const blockHeight = height * (0.02 + random() * 0.07);
    const top = Math.min(groundTop + blockHeight * 0.5, groundTop - blockHeight);
    context.lineTo(cursorX, top);
    context.lineTo(cursorX + blockWidth, top);
    if (random() > 0.8) {
      const towerWidth = blockWidth * 0.5;
      const towerHeight = height * (0.03 + random() * 0.04);
      context.lineTo(cursorX + towerWidth * 0.25, top - towerHeight);
      context.lineTo(cursorX + towerWidth * 0.75, top - towerHeight);
      context.lineTo(cursorX + towerWidth * 0.75, top);
    }
    cursorX += blockWidth;
  }
  context.lineTo(width, height);
  context.closePath();
  context.fill();
  context.restore();

  // 零星亮着的窗户
  context.save();
  context.fillStyle = '#f2b877';
  for (let index = 0; index < 26; index += 1) {
    context.globalAlpha = 0.25 + random() * 0.5;
    context.fillRect(random() * width, height * (0.88 + random() * 0.09), 2.5 + random() * 2, 3 + random() * 3);
  }
  context.restore();

  // 电线杆与下垂电线
  const poleX = width * 0.16;
  const poleTop = height * 0.64;
  context.save();
  context.strokeStyle = 'rgba(16, 18, 32, .88)';
  context.lineWidth = Math.max(2, width * 0.0035);
  context.beginPath();
  context.moveTo(poleX, poleTop);
  context.lineTo(poleX, height * 0.9);
  context.moveTo(poleX - width * 0.05, poleTop + height * 0.018);
  context.lineTo(poleX + width * 0.05, poleTop + height * 0.018);
  context.moveTo(poleX - width * 0.035, poleTop + height * 0.04);
  context.lineTo(poleX + width * 0.035, poleTop + height * 0.04);
  context.stroke();
  context.lineWidth = 1.1;
  context.strokeStyle = 'rgba(16, 18, 32, .55)';
  [0.012, 0.034, 0.056].forEach((offset, index) => {
    const startY = poleTop + height * offset;
    [0.86, 0.72, 0.58].forEach((sag, wireIndex) => {
      const endX = index % 2 ? -width * 0.05 : width * 1.05;
      context.beginPath();
      context.moveTo(poleX, startY);
      context.quadraticCurveTo(
        (poleX + endX) / 2,
        startY + height * (sag * 0.16 + wireIndex * 0.01),
        endX,
        startY + height * (0.03 + wireIndex * 0.012)
      );
      context.stroke();
    });
  });
  context.restore();

  const grain = makeGrainPattern(context, random, { light: 255, dark: 0, strength: 0.24 });
  if (grain) {
    context.save();
    context.globalAlpha = 0.6;
    context.fillStyle = grain;
    context.fillRect(0, 0, width, height);
    context.restore();
  }
  const vignette = context.createRadialGradient(width / 2, height * 0.5, Math.min(width, height) * 0.28, width / 2, height * 0.5, Math.max(width, height) * 0.78);
  vignette.addColorStop(0, 'rgba(8, 8, 20, 0)');
  vignette.addColorStop(1, 'rgba(8, 8, 20, .6)');
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);

  context.save();
  context.strokeStyle = 'rgba(246, 205, 150, .16)';
  context.lineWidth = 1.4;
  context.strokeRect(32, 32, width - 64, height - 64);
  context.restore();
}

function drawCardBackground(context, background, width, height, random) {
  if (background.style === 'film') drawFilmBackground(context, background, width, height, random);
  else if (background.style === 'ink') drawInkBackground(context, background, width, height, random);
  else if (background.style === 'void') drawVoidBackground(context, background, width, height, random);
  else if (background.style === 'sketch') drawSketchBackground(context, background, width, height, random);
  else if (background.style === 'blossom') drawBlossomBackground(context, background, width, height, random);
  else if (background.style === 'dusk') drawDuskBackground(context, background, width, height, random);
  else drawPaperBackground(context, background, width, height, random);
}

function drawCardAvatar(context, image, x, y, size) {
  if (image) {
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const side = Math.min(sourceWidth, sourceHeight);
    const sx = (sourceWidth - side) / 2;
    const sy = (sourceHeight - side) / 2;
    context.save();
    context.beginPath();
    context.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    context.clip();
    context.drawImage(image, sx, sy, side, side, x, y, size, size);
    context.restore();
  } else {
    context.save();
    const fallback = context.createLinearGradient(x, y, x + size, y + size);
    fallback.addColorStop(0, '#7e67d6');
    fallback.addColorStop(1, '#3b2b59');
    context.fillStyle = fallback;
    context.beginPath();
    context.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#f8f5ff';
    context.font = '700 34px "Microsoft YaHei", sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText('墨', x + size / 2, y + size / 2 + 1);
    context.restore();
  }
  context.save();
  context.strokeStyle = 'rgba(255, 250, 242, .85)';
  context.lineWidth = 3.5;
  context.shadowColor = 'rgba(0, 0, 0, .32)';
  context.shadowBlur = 10;
  context.beginPath();
  context.arc(x + size / 2, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
  context.stroke();
  context.restore();
}

function drawCard() {
  const target = cardTarget || current;
  if (!target || !elements.cardCanvas) return;
  const cardText = target.text;
  const context = elements.cardCanvas.getContext('2d');
  if (!context) return;
  const sizeKey = elements.cardSize?.value === 'portrait' ? 'portrait' : 'wide';
  const size = CARD_SIZES[sizeKey];
  const canvas = elements.cardCanvas;
  if (canvas.width !== size.width) canvas.width = size.width;
  if (canvas.height !== size.height) canvas.height = size.height;
  if (elements.cardPreviewWrap) elements.cardPreviewWrap.classList.toggle('portrait', sizeKey === 'portrait');

  const background = CARD_BACKGROUNDS[elements.cardBackground?.value] || CARD_BACKGROUNDS['paper-cream'];
  const colorMode = elements.cardColor?.value || background.defaultColor || 'dark';
  const textColor = colorMode === 'dark'
    ? background.dark
    : colorMode === 'accent'
      ? (background.textAccent || background.accent)
      : background.light;
  const fontFamily = CARD_FONTS[elements.cardFont?.value] || CARD_FONTS.serif;
  const width = canvas.width;
  const height = canvas.height;
  const margin = size.margin;
  const isDarkCard = ['film', 'void', 'dusk'].includes(background.style);

  context.clearRect(0, 0, width, height);
  const random = createSeededRandom(hashString(`${background.style}|${background.base}|${cardText}|${sizeKey}`));
  drawCardBackground(context, background, width, height, random);

  const topY = size.topY;
  const avatarSize = 72;
  drawCardAvatar(context, cardAvatar, margin, topY, avatarSize);

  context.save();
  context.fillStyle = textColor;
  context.textAlign = 'start';
  context.textBaseline = 'alphabetic';
  if (isDarkCard) {
    context.shadowColor = 'rgba(0, 0, 0, .5)';
    context.shadowBlur = 16;
  }
  context.font = `700 30px ${fontFamily}`;
  context.fillText('墨沁心', margin + avatarSize + 22, topY + 46);
  context.restore();

  if (!isDarkCard) drawSeal(context, width - margin - 74, topY - 6, 74, background.seal);

  const maxWidth = width - margin * 2;
  const bodyTop = topY + avatarSize + 46;
  const bodyBottom = height - (size.signatureBottom + 62);
  const availableHeight = bodyBottom - bodyTop;
  let fontSize = Number(elements.cardTextSize?.value) || size.fontSize;
  let lines = [];
  let lineHeight = Math.round(fontSize * 1.38);
  do {
    context.font = `700 ${fontSize}px ${fontFamily}`;
    lines = wrapCanvasText(context, cardText, maxWidth);
    lineHeight = Math.round(fontSize * 1.38);
    if (lines.length * lineHeight <= availableHeight || fontSize <= 30) break;
    fontSize -= 2;
  } while (fontSize > 30);
  while (lines.length * lineHeight > availableHeight && fontSize > 22) {
    fontSize -= 2;
    context.font = `700 ${fontSize}px ${fontFamily}`;
    lines = wrapCanvasText(context, cardText, maxWidth);
    lineHeight = Math.round(fontSize * 1.38);
  }
  const textHeight = lines.length * lineHeight;
  let y = bodyTop + (availableHeight - textHeight) / 2 + fontSize * 0.92;
  context.save();
  context.fillStyle = textColor;
  context.font = `700 ${fontSize}px ${fontFamily}`;
  context.textAlign = 'start';
  context.textBaseline = 'alphabetic';
  if (isDarkCard) {
    context.shadowColor = 'rgba(0, 0, 0, .45)';
    context.shadowBlur = 18;
  }
  lines.forEach(line => {
    context.fillText(line, margin, y);
    y += lineHeight;
  });
  context.restore();

  context.save();
  context.globalAlpha = isDarkCard ? 0.72 : 0.62;
  context.fillStyle = isDarkCard ? background.light : background.ink;
  context.font = 'italic 28px Georgia, "Times New Roman", serif';
  context.textAlign = 'start';
  context.textBaseline = 'alphabetic';
  context.fillText('come from crony', margin, height - size.signatureBottom);
  context.restore();
}

function showCardPanel() {
  if (!(cardTarget || current) || !elements.cardPanel) return;
  elements.cardPanel.hidden = false;
  updateCardSourceBar();
  drawCard();
  loadCardAvatar().then(() => drawCard());
  if (typeof elements.cardPanel.scrollIntoView === 'function') {
    elements.cardPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function updateCardSourceBar() {
  if (!elements.cardSource) return;
  elements.cardSource.hidden = !cardTarget;
  if (elements.cardSourceText && cardTarget) {
    const chars = Array.from(cardTarget.text);
    const snippet = `${chars.slice(0, 28).join('')}${chars.length > 28 ? '…' : ''}`;
    elements.cardSourceText.textContent = `正在为收藏文案做图：${snippet}`;
  }
}

function openCardForCurrent() {
  cardTarget = null;
  showCardPanel();
}

function openCardForFavorite(item) {
  if (!item || !item.text) return;
  cardTarget = { text: item.text, label: item.label || '', favoriteId: item.id || null };
  showCardPanel();
}

function closeCardPanel() {
  if (elements.cardPanel) elements.cardPanel.hidden = true;
  cardTarget = null;
  updateCardSourceBar();
}

function canvasToBlob() {
  return new Promise((resolve, reject) => {
    if (!elements.cardCanvas) return reject(new Error('canvas unavailable'));
    elements.cardCanvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('png unavailable')), 'image/png');
  });
}

function downloadCard() {
  canvasToBlob().then(blob => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `文案卡片-${new Date().toISOString().slice(0, 10)}.png`;
    link.click();
    URL.revokeObjectURL(url);
    setCardStatus('已下载 PNG');
  }).catch(() => setCardStatus('图片生成失败，请重试'));
}

async function shareCard() {
  try {
    const blob = await canvasToBlob();
    if (typeof File === 'undefined') {
      downloadCard();
      setCardStatus('当前浏览器不支持文件分享，已改为下载');
      return;
    }
    const file = new File([blob], `文案卡片-${new Date().toISOString().slice(0, 10)}.png`, { type: 'image/png' });
    if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
      await navigator.share({ title: '文案卡片', text: (cardTarget || current).text, files: [file] });
      setCardStatus('已打开系统分享');
    } else {
      downloadCard();
      setCardStatus('当前浏览器不支持文件分享，已改为下载');
    }
  } catch (error) {
    if (error?.name !== 'AbortError') setCardStatus('分享失败，可以先下载 PNG');
  }
}

function getFavoritePattern(item) {
  return item.pattern || item.style || '';
}

function renderFavorites() {
  const filter = elements.filter.value;
  const visible = favorites.filter(item => filter === 'all' || getFavoritePattern(item) === filter);
  elements.favoritesList.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = favorites.length ? '这个筛选条件下还没有收藏。' : '还没有收藏，先生成一句看看。';
    elements.favoritesList.append(empty);
    return;
  }
  visible.forEach(item => {
    const article = document.createElement('article');
    article.className = 'favorite-item';
    const content = document.createElement('div');
    const meta = document.createElement('span');
    meta.className = 'favorite-meta';
    meta.textContent = item.label || patternLabel(getFavoritePattern(item));
    const text = document.createElement('p');
    text.textContent = item.text;
    content.append(meta, text);
    const remove = document.createElement('button');
    remove.className = 'delete-btn';
    remove.textContent = '删除';
    remove.addEventListener('click', () => {
      favorites = favorites.filter(favorite => favorite.id !== item.id && favorite.text !== item.text);
      saveFavorites();
      if (current && current.text === item.text) elements.favorite.textContent = '收藏';
      renderFavorites();
      setStatus('已删除');
    });
    const actions = document.createElement('div');
    actions.className = 'favorite-actions';
    const makeCard = document.createElement('button');
    makeCard.type = 'button';
    makeCard.className = 'button ghost small';
    makeCard.textContent = '做成图片';
    makeCard.addEventListener('click', () => openCardForFavorite(item));
    actions.append(makeCard, remove);
    article.append(content, actions);
    elements.favoritesList.append(article);
  });
}

function renderLearningStats() {
  const loved = learningSamples.filter(sample => sample.rating >= 4).length;
  const totals = Object.keys(PATTERNS).map(pattern => ({
    pattern,
    score: learningSamples.filter(sample => sample.pattern === pattern).reduce((sum, sample) => sum + sample.rating, 0)
  })).sort((a, b) => b.score - a.score);
  const favoritePattern = totals[0] && totals[0].score ? patternLabel(totals[0].pattern) : '还没有偏好';
  const recentFeedback = progress.feedbackLog.slice(-10);
  const previousFeedback = progress.feedbackLog.slice(-20, -10);
  const recentRate = feedbackRate(recentFeedback);
  const previousRate = feedbackRate(previousFeedback);
  const recentGeneration = progress.generationLog.slice(-10);
  const novelty = recentGeneration.length ? recentGeneration.reduce((sum, item) => sum + item.novelty, 0) / recentGeneration.length : null;
  let trend = '趋势待积累';
  if (recentRate !== null && previousRate !== null) {
    const delta = recentRate - previousRate;
    trend = `趋势 ${delta > 0.05 ? '上升' : delta < -0.05 ? '下降' : '稳定'}`;
  }
  const rateText = recentRate === null ? '待记录' : `${Math.round(recentRate * 100)}%`;
  const noveltyText = novelty === null ? '待生成' : `${Math.round(novelty * 100)}%`;
  const learnedShapes = new Set(learningSamples
    .filter(sample => sample.source === '用户投喂' && (Number(sample.rating) || 3) >= 2)
    .map(sample => extractSkeleton(sample.text)?.shape)
    .filter(Boolean)).size;
  elements.learningStats.textContent = `学习库 ${learningSamples.length} 条 · 高评分 ${loved} 条 · 已学会 ${learnedShapes} 种句式 · 偏好结构 ${favoritePattern} · 已生成 ${progress.generated} 条 · 已避开 ${progress.rejectedTexts?.length || 0} 条 · 最近喜欢率 ${rateText} · 最近新鲜度 ${noveltyText} · ${trend}`;
}

function updateSampleRating(id, rating) {
  const sample = learningSamples.find(item => item.id === id);
  if (!sample) return;
  sample.rating = Math.min(5, Math.max(1, Number(rating) || 3));
  saveLearningSamples();
  renderLearning();
  setStatus('评分已更新', elements.learningStatus);
}

function deleteSample(id) {
  learningSamples = learningSamples.filter(sample => sample.id !== id);
  saveLearningSamples();
  renderLearning();
  setStatus('样本已删除', elements.learningStatus);
}

function renderLearning() {
  refreshPatternOptions();
  renderLearningStats();
  elements.learningList.replaceChildren();
  if (!learningSamples.length) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = '学习库还是空的，先投喂一条你认可的文案。';
    elements.learningList.append(empty);
    return;
  }
  learningSamples.forEach(sample => {
    const article = document.createElement('article');
    article.className = 'learning-item';
    const content = document.createElement('div');
    const top = document.createElement('div');
    top.className = 'learning-item-top';
    const badge = document.createElement('span');
    badge.className = 'badge small-badge';
    badge.textContent = patternLabel(sample.pattern);
    const source = document.createElement('span');
    source.className = 'favorite-meta';
    source.textContent = sample.source;
    top.append(badge, source);
    const text = document.createElement('p');
    text.textContent = sample.text;
    content.append(top, text);
    const skeleton = extractSkeleton(sample.text);
    if (skeleton && skeleton.slots.length) {
      const skeletonLine = document.createElement('div');
      skeletonLine.className = 'skeleton-chip';
      skeletonLine.textContent = `句式骨架：${skeleton.signature}`;
      content.append(skeletonLine);
    }
    const controls = document.createElement('div');
    controls.className = 'learning-controls';
    const imitate = document.createElement('button');
    imitate.className = 'button ghost small';
    imitate.type = 'button';
    imitate.textContent = '仿写这句';
    imitate.addEventListener('click', () => {
      if (!imitateSample(sample.id)) {
        setStatus('这条样本暂时换不出新句式，先把喜欢程度调到 3 星以上，或再投喂一条更完整的文案', elements.learningStatus, 3600);
      }
    });
    const rating = document.createElement('select');
    rating.className = 'rating-select';
    for (let value = 5; value >= 1; value -= 1) {
      const option = document.createElement('option');
      option.value = String(value);
      option.textContent = starString(value);
      option.selected = value === sample.rating;
      rating.append(option);
    }
    rating.addEventListener('change', event => updateSampleRating(sample.id, event.target.value));
    const remove = document.createElement('button');
    remove.className = 'delete-btn';
    remove.textContent = '删除';
    remove.addEventListener('click', () => deleteSample(sample.id));
    controls.append(imitate, rating, remove);
    article.append(content, controls);
    elements.learningList.append(article);
  });
}

function imitateSample(sampleId, auto = false) {
  const anchor = learningSamples.find(sample => sample.id === sampleId);
  if (!anchor) return false;
  const model = buildLearningModel();
  const entry = model.entries.find(item => item.sample.id === sampleId);
  if (!entry) return false;
  let best = null;
  let bestScore = Number.NEGATIVE_INFINITY;
  let fallback = null;
  let fallbackSimilarity = Number.POSITIVE_INFINITY;
  for (let attempt = 0; attempt < 36; attempt += 1) {
    const candidate = buildSkeletonCopy(entry, model);
    if (!candidate) continue;
    const anchorSimilarity = ngramSimilarity(candidate.text, anchor.text);
    const similarity = maxSimilarityWithHistory(candidate.text);
    const blocked = isBlockedCopy(candidate.text) || anchorSimilarity >= 0.8;
    if (blocked) {
      if (similarity < fallbackSimilarity) {
        fallback = candidate;
        fallbackSimilarity = similarity;
      }
      continue;
    }
    const score = (1 - similarity) + Math.max(0, 0.64 - Math.abs(anchorSimilarity - 0.5));
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
    if (score >= 1.06) break;
  }
  const copy = best || fallback;
  if (!copy) return false;
  if (!best) copy.duplicateWarning = true;
  renderCurrent(copy);
  recordGeneration(copy);
  setStatus(auto ? '已加入学习库，并按它的句式仿写了一句' : '已按这条样本的句式仿写一句', elements.learningStatus, 3600);
  return true;
}

function addLearningSample() {
  const text = normalizeText(elements.learningInput.value);
  if (text.length < 2) {
    setStatus('先输入一条完整文案', elements.learningStatus);
    return;
  }
  const rating = Number(elements.learningRating.value);
  const chosenPattern = elements.learningPattern.value === 'auto' ? inferPattern(text) : elements.learningPattern.value;
  const existing = learningSamples.find(sample => sample.text === text);
  let targetId;
  if (existing) {
    existing.rating = rating;
    existing.pattern = chosenPattern;
    existing.source = '用户投喂';
    targetId = existing.id;
  } else {
    targetId = makeId('sample');
    learningSamples.unshift({
      id: targetId,
      text,
      rating,
      pattern: chosenPattern,
      source: '用户投喂',
      createdAt: new Date().toISOString()
    });
  }
  saveLearningSamples();
  elements.learningInput.value = '';
  elements.learningPattern.value = 'auto';
  elements.learningRating.value = '5';
  renderLearning();
  if (rating >= 3 && imitateSample(targetId, true)) return;
  generate(false);
  setStatus(existing ? '这条样本已存在，评分和结构已更新' : '已加入学习库', elements.learningStatus);
}

function exportFavorites() {
  if (!favorites.length) {
    setStatus('收藏夹为空');
    return;
  }
  const lines = favorites.map((item, index) => `${index + 1}. 【${item.label || patternLabel(getFavoritePattern(item))}】${item.text}`);
  const blob = new Blob([lines.join('\n\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${workspaceConfig().label}-${new Date().toISOString().slice(0, 10)}.txt`;
  link.click();
  URL.revokeObjectURL(url);
  setStatus('已导出 TXT');
}

function addOptions(select, options) {
  select.replaceChildren();
  options.forEach(({ value, label }) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.append(option);
  });
}

function updateWorkspaceUI() {
  const config = workspaceConfig();
  PATTERNS = config.patterns;
  elements.workspaceSubtitle.textContent = config.subtitle;
  elements.learningInput.placeholder = config.placeholder;
  elements.workspaceTabs.forEach(tab => {
    const selected = tab.dataset.workspace === activeWorkspace;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', selected ? 'true' : 'false');
  });
  refreshPatternOptions();
  addOptions(elements.filter, [{ value: 'all', label: '全部结构' }, ...Object.entries(PATTERNS).map(([value, item]) => ({ value, label: item.label }))]);
  addOptions(elements.learningPattern, [{ value: 'auto', label: '自动识别' }, ...Object.entries(PATTERNS).map(([value, item]) => ({ value, label: item.label }))]);
  elements.pattern.value = 'learned';
  elements.filter.value = 'all';
  elements.learningPattern.value = 'auto';
}

function switchWorkspace(workspace) {
  if (!WORKSPACES[workspace] || workspace === activeWorkspace) return;
  activeWorkspace = workspace;
  PATTERNS = workspaceConfig().patterns;
  favorites = loadFavorites();
  learningSamples = loadLearningSamples();
  progress = loadProgress();
  current = null;
  cardTarget = null;
  updateCardSourceBar();
  updateWorkspaceUI();
  renderLearning();
  renderFavorites();
  generate(false);
  setStatus(`已切换到${workspaceConfig().label}`);
}

async function testAiConnection() {
  const form = readAiForm();
  if (!form.apiKey) return setStatus('先填 API Key 再测试', elements.aiStatus, 3600);
  if (!form.model) return setStatus('先填模型名再测试', elements.aiStatus, 3600);
  if (!form.baseUrl) return setStatus('先填接口地址再测试', elements.aiStatus, 3600);
  const original = elements.aiTest.textContent;
  elements.aiTest.disabled = true;
  elements.aiTest.textContent = '测试中…';
  setStatus('正在测试连接…', elements.aiStatus, 0);
  try {
    const reply = await requestAiCompletion(form, [
      { role: 'user', content: '只回复两个字：可用' }
    ], { maxTokens: 24, timeoutMs: 30000 });
    setStatus(`连接成功，模型回复：${String(reply).trim().slice(0, 30)}`, elements.aiStatus, 6000);
  } catch (error) {
    setStatus(`连接失败：${error?.message || '未知错误'}`, elements.aiStatus, 8000);
  } finally {
    elements.aiTest.disabled = false;
    elements.aiTest.textContent = original || '测试连接';
  }
}

function clearAiKey() {
  elements.aiKey.value = '';
  aiConfig = readAiForm();
  saveAiConfig();
  setStatus('已清除 Key；使用 AI 时需要重新粘贴', elements.aiStatus, 4200);
}

let deferredInstallPrompt = null;
let updateRequested = false;
let updateWaitingWorker = null;

function isStandaloneApp() {
  return (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches)
    || (typeof navigator !== 'undefined' && navigator.standalone === true);
}

function updateInstallButton() {
  if (!elements.installBtn) return;
  if (isStandaloneApp()) {
    elements.installBtn.textContent = '已安装到手机';
    elements.installBtn.disabled = true;
    if (elements.installStatus) elements.installStatus.textContent = '当前正以独立应用打开';
  } else if (deferredInstallPrompt) {
    elements.installBtn.textContent = '一键安装到手机';
    elements.installBtn.disabled = false;
    if (elements.installStatus) elements.installStatus.textContent = '点一下，在系统弹窗里确认';
  } else {
    elements.installBtn.textContent = '安装到手机';
    elements.installBtn.disabled = false;
    if (elements.installStatus) elements.installStatus.textContent = '';
  }
}

function openInstallDialog() {
  if (!elements.installDialog) return;
  if (typeof elements.installDialog.showModal === 'function') {
    if (!elements.installDialog.open) elements.installDialog.showModal();
  } else {
    elements.installDialog.setAttribute('open', '');
  }
}

function closeInstallDialog() {
  if (!elements.installDialog) return;
  if (typeof elements.installDialog.close === 'function' && elements.installDialog.open) elements.installDialog.close();
  else elements.installDialog.removeAttribute('open');
}

async function handleInstallClick() {
  if (isStandaloneApp()) {
    setStatus('当前已经在独立应用里打开了', elements.installStatus, 3600);
    return;
  }
  if (deferredInstallPrompt) {
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    promptEvent.prompt();
    try {
      const choice = await promptEvent.userChoice;
      updateInstallButton();
      setStatus(choice?.outcome === 'accepted' ? '已开始安装，请看手机桌面' : '已取消安装，需要时再点一次', elements.installStatus, 5200);
    } catch {
      updateInstallButton();
      openInstallDialog();
    }
    return;
  }
  openInstallDialog();
}

function setupInstallPrompt() {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    updateInstallButton();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updateInstallButton();
    setStatus('安装完成，可以从桌面图标启动', elements.installStatus, 5200);
  });
}

function showUpdateBanner(worker) {
  updateWaitingWorker = worker;
  if (elements.updateBanner) elements.updateBanner.hidden = false;
}

function setupServiceWorker() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || typeof location === 'undefined' || !/^https?:$/.test(location.protocol)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || !updateRequested || reloading) return;
    reloading = true;
    window.location.reload();
  });
  navigator.serviceWorker.register('sw.js').then(registration => {
    if (registration.waiting) showUpdateBanner(registration.waiting);
    registration.addEventListener('updatefound', () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner(installing);
      });
    });
    elements.updateBtn?.addEventListener('click', () => {
      if (!updateWaitingWorker) {
        window.location.reload();
        return;
      }
      updateRequested = true;
      updateWaitingWorker.postMessage({ type: 'SKIP_WAITING' });
      setStatus('正在更新，稍后自动刷新', elements.status, 4000);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => {});
    });
  }).catch(() => {});
}

elements.generate.addEventListener('click', () => generate(true));
elements.pattern.addEventListener('change', () => generate(false));
elements.favorite.addEventListener('click', toggleFavorite);
elements.copy.addEventListener('click', copyCurrent);
elements.feedbackUp.addEventListener('click', () => submitFeedback(1));
elements.feedbackDown.addEventListener('click', () => submitFeedback(-1));
elements.cardBtn?.addEventListener('click', openCardForCurrent);
elements.cardClose?.addEventListener('click', closeCardPanel);
elements.cardCurrentBtn?.addEventListener('click', openCardForCurrent);
elements.cardGenerate?.addEventListener('click', drawCard);
elements.cardShare?.addEventListener('click', shareCard);
elements.cardDownload?.addEventListener('click', downloadCard);
elements.cardBackground?.addEventListener('change', () => {
  const background = CARD_BACKGROUNDS[elements.cardBackground.value];
  if (background && elements.cardColor) elements.cardColor.value = background.defaultColor || 'dark';
  drawCard();
});
elements.cardSize?.addEventListener('change', drawCard);
elements.cardFont?.addEventListener('change', drawCard);
elements.cardColor?.addEventListener('change', drawCard);
elements.cardTextSize?.addEventListener('input', () => {
  if (elements.cardTextSizeValue) elements.cardTextSizeValue.textContent = `${elements.cardTextSize.value}px`;
  drawCard();
});
elements.aiProvider?.addEventListener('change', applyAiProviderPreset);
elements.aiSave?.addEventListener('click', () => saveAiForm());
elements.aiTest?.addEventListener('click', testAiConnection);
elements.aiClear?.addEventListener('click', clearAiKey);
elements.aiEnabled?.addEventListener('change', () => {
  aiConfig = readAiForm();
  saveAiConfig();
  const message = aiConfig.enabled
    ? (aiIsReady() ? '已启用 AI 写作' : '已勾选启用，还需要填好 Key、模型和接口地址')
    : '已关闭 AI 写作，回到本地规则';
  setStatus(message, elements.aiStatus, 3800);
});
elements.installBtn?.addEventListener('click', handleInstallClick);
elements.installDialogClose?.addEventListener('click', closeInstallDialog);
elements.export.addEventListener('click', exportFavorites);
elements.filter.addEventListener('change', renderFavorites);
elements.learn.addEventListener('click', addLearningSample);
elements.learningInput.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') addLearningSample();
});
elements.exportData.addEventListener('click', exportDataSnapshot);
elements.importData.addEventListener('click', () => elements.importDataInput.click());
elements.importDataInput.addEventListener('change', event => {
  const file = event.target.files?.[0];
  if (file) importDataFile(file);
  event.target.value = '';
});
elements.workspaceTabs.forEach(tab => tab.addEventListener('click', () => switchWorkspace(tab.dataset.workspace)));

renderAiSettings();
updateWorkspaceUI();
renderLearning();
renderFavorites();
generate(false);
initializeFileStorage();
setupInstallPrompt();
updateInstallButton();
setupServiceWorker();
if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
  // 尽量让手机浏览器不要自动清掉本地学习库
  navigator.storage.persist().catch(() => {});
}
