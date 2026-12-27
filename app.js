(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    try { tg.setHeaderColor('#090910'); tg.setBackgroundColor('#090910'); } catch (_) {}
  }

  const state = {
    xp: Number(localStorage.getItem('clipup_xp') || 120),
    completed: JSON.parse(localStorage.getItem('clipup_completed') || '[]'),
    joined: localStorage.getItem('clipup_joined') === 'true',
    style: localStorage.getItem('clipup_style') || 'Natural curls',
  };

  const sampleRanks = [
    { name: 'Creator A', score: 980, initials: 'CA' },
    { name: 'Creator B', score: 920, initials: 'CB' },
    { name: 'Creator C', score: 870, initials: 'CC' },
    { name: 'Creator D', score: 810, initials: 'CD' },
    { name: 'Creator E', score: 760, initials: 'CE' },
  ];

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function updateXP() {
    const xp = state.xp;
    const level = Math.floor(xp / 200) + 1;
    const within = xp % 200;
    $('#xpValue').textContent = xp;
    $('#levelValue').textContent = level;
    $('#xpProgress').style.width = `${within / 2}%`;
    $('#xpToNext').textContent = within;
    localStorage.setItem('clipup_xp', String(xp));
  }

  function awardXP(amount, reason) {
    state.xp += amount;
    updateXP();
    showToast(`+${amount} XP · ${reason}`);
  }

  function renderRanking() {
    const rowHTML = (user, index) => `
      <div class="rank-row">
        <span class="rank-number ${index === 0 ? 'first' : ''}">${String(index + 1).padStart(2, '0')}</span>
        <span class="rank-avatar" aria-hidden="true">${user.initials}</span>
        <span class="rank-name">${user.name}</span>
        <span class="rank-score">${user.score.toLocaleString()} XP</span>
      </div>`;
    $('#homeRanking').innerHTML = sampleRanks.slice(0, 3).map(rowHTML).join('');
    $('#fullRanking').innerHTML = sampleRanks.map(rowHTML).join('');
  }

  const validViews = ['home', 'style', 'care', 'food', 'routine', 'ranking'];
  function navigate(name) {
    if (!validViews.includes(name)) return;
    $$('.view').forEach(view => view.classList.toggle('active', view.id === `view-${name}`));
    $$('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.nav === name));
    window.location.hash = name;
    $('#appMain').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('click', event => {
    const nav = event.target.closest('[data-nav]');
    if (nav) {
      event.preventDefault();
      navigate(nav.dataset.nav);
    }
  });

  $('#notificationsBtn').addEventListener('click', () => showToast('You are all caught up.'));

  $('#joinChallengeBtn').addEventListener('click', () => {
    if (state.joined) return showToast('You have already joined this challenge.');
    state.joined = true;
    localStorage.setItem('clipup_joined', 'true');
    $('#joinedNote').classList.remove('hidden');
    $('#joinChallengeBtn').textContent = 'Joined ✓';
    showToast('You joined the 7-Day Care Reset.');
  });
  if (state.joined) {
    $('#joinedNote').classList.remove('hidden');
    $('#joinChallengeBtn').textContent = 'Joined ✓';
  }

  const styleDescriptions = {
    'Natural curls': 'Explore ways to care for natural texture and browse hairstyle inspiration.',
    'Classic looks': 'Browse timeless hair and outfit references for different occasions.',
    'Modern casual': 'Explore relaxed everyday combinations and practical styling ideas.',
    'Minimal style': 'Discover simple outfit ideas, versatile pieces and clean styling references.',
  };
  function selectStyle(style) {
    state.style = style;
    localStorage.setItem('clipup_style', style);
    $$('#styleChoices .choice-card').forEach(card => card.classList.toggle('selected', card.dataset.style === style));
    $('#styleSelectedTitle').textContent = style;
    $('#styleSelectedCopy').textContent = styleDescriptions[style];
  }
  $$('#styleChoices .choice-card').forEach(card => card.addEventListener('click', () => selectStyle(card.dataset.style)));
  selectStyle(state.style in styleDescriptions ? state.style : 'Natural curls');

  const guideContent = {
    skin: {
      title: 'Skin care basics',
      body: '<p>A simple routine is often easier to keep up with than a long list of products.</p><ul><li>Use a gentle cleanser suitable for everyday use.</li><li>Moisturiser can help keep skin comfortable.</li><li>When outdoors, follow the sunscreen label and reapply as directed.</li><li>Introduce new products one at a time and stop if irritation occurs.</li></ul><p>Persistent irritation or skin concerns are best discussed with a qualified healthcare professional.</p>',
    },
    hair: {
      title: 'Hair care basics',
      body: '<p>Hair needs vary by texture, length and routine. These are general starting points.</p><ul><li>Choose a shampoo that suits your scalp and hair.</li><li>Condition the lengths when needed.</li><li>Be gentle when detangling, especially when hair is wet.</li><li>Limit excessive heat and follow product safety instructions.</li></ul>',
    },
    wellbeing: {
      title: 'Everyday wellbeing',
      body: '<p>Daily wellbeing is built from ordinary habits.</p><ul><li>Keep a regular sleep schedule where possible.</li><li>Drink water regularly throughout the day.</li><li>Take screen breaks and get some comfortable movement.</li><li>Eat a varied range of foods and avoid labelling foods as “good” or “bad”.</li></ul>',
    },
  };
  const guideDialog = $('#guideDialog');
  $$('[data-guide]').forEach(button => button.addEventListener('click', () => {
    const guide = guideContent[button.dataset.guide];
    $('#guideTitle').textContent = guide.title;
    $('#guideBody').innerHTML = guide.body;
    guideDialog.showModal();
  }));
  $('#closeGuide').addEventListener('click', () => guideDialog.close());
  guideDialog.addEventListener('click', event => {
    if (event.target === guideDialog) guideDialog.close();
  });

  const foodInfo = {
    balanced: { title: 'A balanced plate', copy: 'A mix of vegetables, grains and a protein source can offer a range of nutrients. Different foods contribute different things to a varied eating pattern.' },
    fruit: { title: 'A fruit bowl', copy: 'Fruit provides fibre, vitamins and a variety of plant compounds. Different colours and types can add variety to meals and snacks.' },
    soup: { title: 'Vegetable soup', copy: 'Vegetable soups can contribute fluids, fibre and a range of vegetables. Ingredients and recipes vary from one soup to another.' },
  };
  $$('#foodOptions .food-option').forEach(button => button.addEventListener('click', () => {
    $$('#foodOptions .food-option').forEach(option => option.classList.toggle('selected', option === button));
    const info = foodInfo[button.dataset.food];
    $('#foodFactTitle').textContent = info.title;
    $('#foodFactCopy').textContent = info.copy;
  }));

  const fileInput = $('#foodPhotoInput');
  let currentObjectUrl = null;
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return showToast('Please choose an image file.');
    if (file.size > 8 * 1024 * 1024) {
      fileInput.value = '';
      return showToast('Please choose an image smaller than 8 MB.');
    }
    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = URL.createObjectURL(file);
    $('#foodPreviewImage').src = currentObjectUrl;
    $('#foodPhotoPreview').classList.remove('hidden');
    $('#foodUploadStatus').textContent = 'Photo preview only. It stays in this browser and is not sent to a server.';
  });
  $('#removeFoodPhoto').addEventListener('click', () => {
    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
    fileInput.value = '';
    $('#foodPreviewImage').removeAttribute('src');
    $('#foodPhotoPreview').classList.add('hidden');
    $('#foodUploadStatus').textContent = 'Preview only — the photo is not uploaded or analysed.';
  });

  const routineInputs = $$('[data-task]');
  const savedTasks = new Set(state.completed);
  routineInputs.forEach(input => {
    input.checked = savedTasks.has(input.dataset.task);
    input.addEventListener('change', () => {
      const task = input.dataset.task;
      if (input.checked && !savedTasks.has(task)) {
        savedTasks.add(task);
        state.completed = [...savedTasks];
        localStorage.setItem('clipup_completed', JSON.stringify(state.completed));
        awardXP(5, 'habit completed');
      } else if (!input.checked && savedTasks.has(task)) {
        savedTasks.delete(task);
        state.completed = [...savedTasks];
        localStorage.setItem('clipup_completed', JSON.stringify(state.completed));
        state.xp = Math.max(0, state.xp - 5);
        updateXP();
        showToast('Habit unchecked. 5 XP removed.');
      }
      updateRoutineProgress();
    });
  });
  function updateRoutineProgress() {
    const count = routineInputs.filter(input => input.checked).length;
    const percent = count * 25;
    $('#routineCount').textContent = count;
    $('#routinePercent').textContent = `${percent}%`;
    $('#routineCircle').style.background = `conic-gradient(#b38ce7 ${percent * 3.6}deg,#342a40 0deg)`;
  }

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (validViews.includes(hash)) navigate(hash);
  });
  updateXP();
  updateRoutineProgress();
  renderRanking();
  const initialView = window.location.hash.replace('#', '');
  navigate(validViews.includes(initialView) ? initialView : 'home');
})();
