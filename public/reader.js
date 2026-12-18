(() => {
  const section = document.querySelector('[data-reader]');
  if (!section) return;
  const voteForm = section.querySelector('[data-poll]');
  const commentForm = section.querySelector('[data-comment-form]');
  const comments = section.querySelector('[data-comments]');
  const more = section.querySelector('[data-comments-more]');
  const retry = section.querySelector('[data-reader-retry]');
  const fieldsets = section.querySelectorAll('form fieldset');
  const options = [...voteForm.querySelectorAll('[name="choice"]')];
  const results = [...section.querySelectorAll('[data-result]')];
  const states = { reader: '', vote: '', comment: '' };
  const dateNodes = new Map();
  let state = null;
  let submitting = false;
  let loading = false;
  let paging = false;
  let pendingComment = null;

  const strings = {
    en: {
      loading: 'Loading the discussion and poll…',
      unavailable: 'The discussion and poll are temporarily unavailable.',
      session: 'The session expired. Try submitting again.',
      invalid: 'Check your submission and try again.',
      limit: 'You’ve sent several updates. Wait a while, then try again.',
      sending: 'Saving…',
      voted: 'Your vote has been saved.',
      posted: 'Your comment has been published.',
      pageFailed: 'Could not load more comments. Try again.',
      empty: 'Be the first to share an experience or an idea.',
      votes: (count, n) => n.format(count) + (count === 1 ? ' vote' : ' votes'),
      comments: (count, n) => n.format(count) + (count === 1 ? ' comment' : ' comments')
    },
    vi: {
      loading: 'Đang tải bình luận và kết quả bình chọn…',
      unavailable: 'Hiện chưa thể kết nối phần bình luận và bình chọn.',
      session: 'Phiên đã hết hạn. Hãy thử gửi lại.',
      invalid: 'Hãy kiểm tra nội dung rồi gửi lại.',
      limit: 'Bạn đã gửi nhiều lần. Hãy đợi một lúc rồi thử lại.',
      sending: 'Đang lưu…',
      voted: 'Phiếu của bạn đã được lưu.',
      posted: 'Bình luận của bạn đã được đăng.',
      pageFailed: 'Chưa tải được các bình luận cũ. Hãy thử lại.',
      empty: 'Hãy là người đầu tiên chia sẻ một trải nghiệm hoặc ý tưởng.',
      votes: (count, n) => n.format(count) + ' phiếu',
      comments: (count, n) => n.format(count) + ' bình luận'
    }
  };
  const lang = () => document.documentElement.lang === 'vi' ? 'vi' : 'en';
  const messageNodes = Object.fromEntries(Object.keys(states).map(key => [key, section.querySelector('[data-status="' + key + '"]')]));
  const voteTotal = section.querySelector('[data-vote-total]');
  const commentTotal = section.querySelector('[data-comment-total]');
  const empty = section.querySelector('[data-comments-empty]');

  function renderText() {
    const locale = lang() === 'vi' ? 'vi-VN' : 'en-GB';
    const copy = strings[lang()];
    const n = new Intl.NumberFormat(locale);
    const percent = new Intl.NumberFormat(locale, { style: 'percent' });
    const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' });
    for (const key in states) {
      const node = messageNodes[key];
      node.textContent = copy[states[key]] || '';
      node.hidden = !states[key];
    }
    empty.textContent = copy.empty;
    for (const [node, time] of dateNodes) node.textContent = date.format(time);
    if (!state) return;
    const total = state.counts.reduce((sum, count) => sum + count, 0);
    voteTotal.textContent = copy.votes(total, n);
    commentTotal.textContent = copy.comments(state.commentCount, n);
    results.forEach((item, index) => {
      const share = total ? state.counts[index] / total : 0;
      item.querySelector('.result-percent').textContent = percent.format(share);
      item.querySelector('.result-fill').style.setProperty('--share', share);
    });
  }

  function renderControls() {
    for (const fields of fieldsets) fields.disabled = !state || submitting;
    retry.hidden = loading || Boolean(state);
    more.hidden = !state?.next;
    more.disabled = paging || submitting;
  }

  function appendComments(entries) {
    for (const entry of entries) {
      const item = document.createElement('li');
      const line = document.createElement('div');
      const name = document.createElement('strong');
      const date = document.createElement('time');
      const body = document.createElement('p');
      line.className = 'reader-comment-meta';
      name.textContent = entry.name;
      body.textContent = entry.body;
      name.dir = 'auto';
      body.dir = 'auto';
      date.dateTime = entry.createdAt;
      dateNodes.set(date, new Date(entry.createdAt));
      line.append(name, date);
      item.append(line, body);
      comments.append(item);
    }
  }

  function update(next, syncChoice = true) {
    state = next;
    if (syncChoice) {
      for (const option of options) option.checked = option.value === state.choice;
    }
    section.querySelector('[data-poll-results]').hidden = false;
    comments.replaceChildren();
    dateNodes.clear();
    appendComments(state.comments);
    empty.hidden = Boolean(comments.childElementCount);
    renderText();
  }

  async function request(before = '', payload) {
    const response = await fetch('/api/reader' + (before ? '?before=' + encodeURIComponent(before) : ''),
      payload ? {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      } : undefined);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }

  async function load() {
    loading = true;
    states.reader = 'loading';
    renderText();
    renderControls();
    try {
      update(await request());
      states.reader = '';
    } catch {
      states.reader = 'unavailable';
    } finally {
      loading = false;
      renderText();
      renderControls();
    }
  }

  async function submit(kind, payload) {
    if (submitting || paging) return;
    submitting = true;
    states[kind] = 'sending';
    renderText();
    renderControls();
    try {
      const next = await request('', payload);
      if (kind === 'vote') {
        state.choice = next.choice;
        state.counts = next.counts;
      } else {
        update(next, false);
      }
      states[kind] = kind === 'vote' ? 'voted' : 'posted';
      if (kind === 'comment') {
        commentForm.elements.body.value = '';
        pendingComment = null;
      }
    } catch (error) {
      states[kind] = ['limit', 'invalid', 'session'].includes(error.message) ? error.message : 'unavailable';
    } finally {
      submitting = false;
      renderText();
      renderControls();
    }
  }

  voteForm.addEventListener('submit', event => {
    event.preventDefault();
    const choice = new FormData(voteForm).get('choice');
    if (choice) void submit('vote', { action: 'vote', choice });
  });
  commentForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(commentForm);
    const name = data.get('name').trim();
    const body = data.get('body').trim();
    if (!name || body.length < 5) {
      states.comment = 'invalid';
      renderText();
      return;
    }
    if (pendingComment?.name !== name || pendingComment?.body !== body) {
      pendingComment = { action: 'comment', id: crypto.randomUUID(), name, body };
    }
    void submit('comment', { ...pendingComment, website: data.get('website') });
  });
  more.addEventListener('click', async () => {
    paging = true;
    renderControls();
    try {
      const next = await request(state.next);
      appendComments(next.comments);
      state.next = next.next;
      state.commentCount = next.commentCount;
      states.comment = '';
    } catch {
      states.comment = 'pageFailed';
    } finally {
      paging = false;
      renderText();
      renderControls();
    }
  });
  retry.addEventListener('click', load);
  document.addEventListener('echoes:lang', renderText);
  void load();
})();
