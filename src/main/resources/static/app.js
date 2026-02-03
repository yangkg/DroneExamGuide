async function fetchJson(url, fallback) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`请求失败: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(`使用本地示例数据: ${url}`, error);
    return fallback;
  }
}

async function loadStudy() {
  const data = await fetchJson('/api/study/summary', {
    questionsDone: 4,
    accuracy: 0,
  });
  document.querySelector('#questions').textContent = data.questionsDone;
  document.querySelector('#accuracy').textContent = data.accuracy;
}

async function loadPractice() {
  const items = await fetchJson('/api/study/practice', [
    { title: '顺序练习', subtitle: '5/1306' },
    { title: '随机练习', subtitle: '随机30题' },
    { title: '智能练习', subtitle: 'AI精准推荐' },
    { title: '专项练习', subtitle: '薄弱突破' },
  ]);
  const grid = document.querySelector('#practice-grid');
  grid.innerHTML = '';
  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<h4>${item.title}</h4><p>${item.subtitle}</p>`;
    grid.appendChild(card);
  });
}

async function loadExam() {
  const summary = await fetchJson('/api/exam/summary', {
    latest: '暂无记录',
    callToAction: '立即开始模拟考试',
  });
  document.querySelector('#latest').textContent = summary.latest;
  document.querySelector('#exam-cta').textContent = summary.callToAction;

  const items = await fetchJson('/api/exam/options', [
    { title: '模拟考试', subtitle: '100题 · 120分钟' },
    { title: '综合问答', subtitle: '10题 · 20分钟' },
    { title: '真实考场模拟', subtitle: '全真界面还原 · 沉浸式体验' },
  ]);
  const list = document.querySelector('#exam-list');
  list.innerHTML = '';
  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'list-item';
    row.innerHTML = `<div><strong>${item.title}</strong><br /><span>${item.subtitle}</span></div><div>›</div>`;
    list.appendChild(row);
  });
}

async function loadProfile() {
  const profile = await fetchJson('/api/user/profile', {
    username: '用户369581',
    session: '第81期',
    coach: '教员：徐道超',
    latestExam: '--',
    days: 1,
    totalQuestions: 4,
    joinedAt: '2023-11-01',
  });
  document.querySelector('#username').textContent = profile.username;
  document.querySelector('#session').textContent = `${profile.session} · ${profile.joinedAt}`;
  document.querySelector('#coach').textContent = profile.coach;
  document.querySelector('#latest-exam').textContent = profile.latestExam;
  document.querySelector('#days').textContent = profile.days;
  document.querySelector('#total').textContent = profile.totalQuestions;
}

Promise.all([loadStudy(), loadPractice(), loadExam(), loadProfile()]).catch((error) => {
  console.error('加载数据失败', error);
});
