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
  cardGenerate: document.querySelector('#card-generate-btn'),
  cardShare: document.querySelector('#card-share-btn'),
  cardDownload: document.querySelector('#card-download-btn'),
  cardStatus: document.querySelector('#card-status'),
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

function makeCopyOnce(requested) {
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
  let fallback = null;
  let lowestSimilarity = Number.POSITIVE_INFINITY;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const candidate = makeCopyOnce(requested);
    const similarity = maxSimilarityWithHistory(candidate.text);
    if (similarity < lowestSimilarity) {
      lowestSimilarity = similarity;
      fallback = candidate;
    }
    if (!isBlockedCopy(candidate.text)) return candidate;
  }
  if (fallback) fallback.duplicateWarning = true;
  return fallback || makeCopyOnce(requested);
}

function setStatus(message, target = elements.status) {
  target.textContent = message;
  if (message) window.setTimeout(() => { target.textContent = ''; }, 2400);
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

function generate(userInitiated = false) {
  current = makeCopy(elements.pattern.value);
  elements.resultStyle.textContent = current.label;
  elements.resultText.textContent = current.text;
  const reference = current.referenceText ? `学习库参考：${current.referenceText}` : '当前没有可用的高评分样本';
  elements.resultReference.textContent = current.duplicateWarning ? `${reference} · 当前结构池接近用尽，建议投喂更多样本` : reference;
  elements.favorite.disabled = false;
  elements.copy.disabled = false;
  if (elements.cardBtn) elements.cardBtn.disabled = false;
  elements.favorite.textContent = isFavorite(current.text) ? '已收藏' : '收藏';
  updateFeedbackButtons();
  if (elements.cardPanel && !elements.cardPanel.hidden) drawCard();
  if (userInitiated) recordGeneration(current);
  setStatus('');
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

const CARD_BACKGROUNDS = {
  ink: { background: '#17141f', secondary: '#3b2b59', accent: '#b49cff', light: '#f8f5ff', dark: '#211e2a', texture: 'night' },
  cream: { background: '#f1e7d4', secondary: '#d7b58e', accent: '#a76743', light: '#fffaf0', dark: '#382d28', texture: 'paper' },
  blue: { background: '#bcced5', secondary: '#7699a9', accent: '#3e667b', light: '#f6fbff', dark: '#233640', texture: 'mist' },
  rose: { background: '#e3c4cc', secondary: '#c48b9b', accent: '#914d62', light: '#fff7f8', dark: '#432b35', texture: 'rose' }
};

const CARD_FONTS = {
  serif: '"SimSun", "Songti SC", serif',
  sans: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif',
  rounded: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'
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

function wrapCanvasText(context, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const character of Array.from(text)) {
    const candidate = line + character;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = character;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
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

function drawCardBackground(context, palette, width, height) {
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, palette.background);
  gradient.addColorStop(1, palette.secondary);
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  drawSoftGlow(context, width * 0.88, height * 0.08, width * 0.42, palette.accent, 0.22);
  drawSoftGlow(context, width * 0.05, height * 0.86, width * 0.34, palette.accent, 0.12);

  context.save();
  context.globalAlpha = 0.18;
  context.strokeStyle = palette.accent;
  context.lineWidth = 2;
  context.beginPath();
  if (palette.texture === 'paper') {
    context.moveTo(width * 0.58, height * 0.98);
    context.lineTo(width * 0.92, height * 0.08);
    context.arc(width * 0.92, height * 0.08, width * 0.25, Math.PI * 0.5, Math.PI * 1.4);
  } else if (palette.texture === 'mist') {
    context.moveTo(width * 0.02, height * 0.78);
    context.bezierCurveTo(width * 0.26, height * 0.48, width * 0.58, height * 0.98, width * 0.98, height * 0.56);
  } else {
    context.arc(width * 0.92, height * 0.1, width * 0.25, Math.PI * 0.55, Math.PI * 1.5);
    context.moveTo(width * 0.05, height * 0.92);
    context.bezierCurveTo(width * 0.28, height * 0.62, width * 0.54, height * 1.08, width * 0.94, height * 0.74);
  }
  context.stroke();
  context.restore();

  context.save();
  context.globalAlpha = 0.08;
  context.fillStyle = palette.accent;
  context.beginPath();
  context.ellipse(width * 0.78, height * 0.84, width * 0.24, height * 0.18, -0.18, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawCardAvatar(context, image) {
  const x = 90;
  const y = 62;
  const size = 72;
  if (image) {
    const side = Math.min(image.naturalWidth || image.width, image.naturalHeight || image.height);
    const sx = ((image.naturalWidth || image.width) - side) / 2;
    const sy = ((image.naturalHeight || image.height) - side) / 2;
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
    context.textAlign = 'start';
    context.textBaseline = 'alphabetic';
    context.restore();
  }
  context.save();
  context.strokeStyle = 'rgba(255,255,255,.72)';
  context.lineWidth = 4;
  context.beginPath();
  context.arc(x + size / 2, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
  context.stroke();
  context.restore();
}

function drawCard() {
  if (!current || !elements.cardCanvas) return;
  const context = elements.cardCanvas.getContext('2d');
  if (!context) return;
  const palette = CARD_BACKGROUNDS[elements.cardBackground?.value] || CARD_BACKGROUNDS.ink;
  const textColor = elements.cardColor?.value === 'dark' ? palette.dark : elements.cardColor?.value === 'accent' ? palette.accent : palette.light;
  const fontFamily = CARD_FONTS[elements.cardFont?.value] || CARD_FONTS.sans;
  const width = elements.cardCanvas.width;
  const height = elements.cardCanvas.height;
  context.clearRect(0, 0, width, height);
  drawCardBackground(context, palette, width, height);
  drawCardAvatar(context, cardAvatar);
  context.fillStyle = textColor;
  context.font = `700 30px ${fontFamily}`;
  context.fillText('墨沁心', 184, 108);
  context.fillStyle = textColor;
  const requestedFontSize = Number(elements.cardTextSize?.value) || 68;
  let fontSize = requestedFontSize;
  let lines;
  let lineHeight;
  const maxTextHeight = height - 250;
  do {
    context.font = `700 ${fontSize}px ${fontFamily}`;
    lines = wrapCanvasText(context, current.text, width - 180);
    lineHeight = Math.round(fontSize * 1.35);
    if (lines.length * lineHeight <= maxTextHeight || fontSize <= 32) break;
    fontSize -= 2;
  } while (fontSize > 32);
  const textHeight = lines.length * lineHeight;
  let y = (150 + height - 92 - textHeight) / 2 + fontSize;
  lines.forEach(line => {
    context.fillText(line, 90, y);
    y += lineHeight;
  });
  context.globalAlpha = 0.7;
  context.font = 'italic 28px Georgia, "Times New Roman", serif';
  context.fillText('come from crony', 90, height - 54);
  context.globalAlpha = 1;
}

function showCardPanel() {
  if (!current || !elements.cardPanel) return;
  elements.cardPanel.hidden = false;
  drawCard();
  loadCardAvatar().then(() => drawCard());
  if (typeof elements.cardPanel.scrollIntoView === 'function') {
    elements.cardPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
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
      await navigator.share({ title: '文案卡片', text: current.text, files: [file] });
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
    article.append(content, remove);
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
  elements.learningStats.textContent = `学习库 ${learningSamples.length} 条 · 高评分 ${loved} 条 · 偏好结构 ${favoritePattern} · 已生成 ${progress.generated} 条 · 已避开 ${progress.rejectedTexts?.length || 0} 条 · 最近喜欢率 ${rateText} · 最近新鲜度 ${noveltyText} · ${trend}`;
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
    const controls = document.createElement('div');
    controls.className = 'learning-controls';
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
    controls.append(rating, remove);
    article.append(content, controls);
    elements.learningList.append(article);
  });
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
  if (existing) {
    existing.rating = rating;
    existing.pattern = chosenPattern;
    existing.source = '用户投喂';
    setStatus('这条样本已存在，评分和结构已更新', elements.learningStatus);
  } else {
    learningSamples.unshift({
      id: makeId('sample'),
      text,
      rating,
      pattern: chosenPattern,
      source: '用户投喂',
      createdAt: new Date().toISOString()
    });
    setStatus('已加入学习库', elements.learningStatus);
  }
  saveLearningSamples();
  elements.learningInput.value = '';
  elements.learningPattern.value = 'auto';
  elements.learningRating.value = '5';
  renderLearning();
  generate(false);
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
  const patternOptions = [
    { value: 'learned', label: '跟随学习库' },
    { value: 'mixed', label: '混合高分结构' },
    ...Object.entries(PATTERNS).map(([value, item]) => ({ value, label: item.label }))
  ];
  addOptions(elements.pattern, patternOptions);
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
  updateWorkspaceUI();
  renderLearning();
  renderFavorites();
  generate(false);
  setStatus(`已切换到${workspaceConfig().label}`);
}

elements.generate.addEventListener('click', () => generate(true));
elements.pattern.addEventListener('change', () => generate(false));
elements.favorite.addEventListener('click', toggleFavorite);
elements.copy.addEventListener('click', copyCurrent);
elements.feedbackUp.addEventListener('click', () => submitFeedback(1));
elements.feedbackDown.addEventListener('click', () => submitFeedback(-1));
elements.cardBtn?.addEventListener('click', showCardPanel);
elements.cardClose?.addEventListener('click', () => { if (elements.cardPanel) elements.cardPanel.hidden = true; });
elements.cardGenerate?.addEventListener('click', drawCard);
elements.cardShare?.addEventListener('click', shareCard);
elements.cardDownload?.addEventListener('click', downloadCard);
elements.cardBackground?.addEventListener('change', drawCard);
elements.cardFont?.addEventListener('change', drawCard);
elements.cardColor?.addEventListener('change', drawCard);
elements.cardTextSize?.addEventListener('input', () => {
  if (elements.cardTextSizeValue) elements.cardTextSizeValue.textContent = `${elements.cardTextSize.value}px`;
  drawCard();
});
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

updateWorkspaceUI();
renderLearning();
renderFavorites();
generate(false);
initializeFileStorage();

if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof location !== 'undefined' && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
