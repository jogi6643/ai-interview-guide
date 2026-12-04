// Simple Senior AI / GenAI / LLMOps Interview Guide App

(function () {
  const G = window.GUIDE_DATA;
  const STORAGE_KEY = 'simple_ai_guide_v2';

  const defaultState = {
    theme: 'dark',
    view: 'study',
    topicId: 1,
    done: {},
    flowId: 'rag',
    flowStep: 0,
    mockIdx: 0
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    updateProgress();
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  function updateProgress() {
    const total = G.topics.length;
    const doneCount = G.topics.filter(t => state.done[t.id]).length;
    const el = document.getElementById('progress-pill');
    if (el) el.textContent = `${doneCount} / ${total} Done`;
  }

  function switchView(view) {
    state.view = view;
    saveState();
    document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.view === view));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
    if (view === 'study') renderStudy();
    else if (view === 'visuals') renderVisuals();
    else if (view === 'revision') renderRevision();
    else if (view === 'mock') renderMock();
    else if (view === 'roles') renderRoles();
  }

  document.querySelectorAll('.nav-tab').forEach(b => {
    b.addEventListener('click', () => switchView(b.dataset.view));
  });

  // 1. STUDY TOPICS (10-Section Format + Role Filter)
  let roleFilter = 'ALL';

  function renderStudy() {
    const el = document.getElementById('view-study');
    const visibleTopics = G.topics.filter(item =>
      roleFilter === 'ALL' || (item.roles && item.roles.includes(roleFilter))
    );
    let idx = visibleTopics.findIndex(t => t.id === state.topicId);
    if (idx === -1) idx = 0;
    const t = visibleTopics[idx] || G.topics[0];
    state.topicId = t.id;
    const nextTopic = visibleTopics[idx + 1];
    const isDone = !!state.done[t.id];

    const filterHtml = `
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
        ${['ALL', 'SBI', 'UCO', 'NeGD'].map(r => `
          <button class="btn btn-sm ${roleFilter === r ? 'btn-primary' : 'btn-ghost'}" data-rfilter="${r}">${r}</button>
        `).join('')}
      </div>
    `;

    el.innerHTML = `
      <div class="mobile-topic-picker">
        ${filterHtml}
        <select id="mobile-topic-select" class="select" aria-label="Select Topic">
          ${visibleTopics.map((item, i) => `
            <option value="${item.id}" ${item.id === t.id ? 'selected' : ''}>${state.done[item.id] ? '✅ ' : `${i + 1}. `}${esc(item.title)}</option>
          `).join('')}
        </select>
      </div>

      <div class="study-layout">
        <aside class="topic-sidebar">
          <div class="muted" style="margin-bottom:8px; font-weight:600;">ROLE FILTER &amp; SEQUENCE</div>
          ${filterHtml}
          ${visibleTopics.map((item, i) => `
            <button class="topic-btn ${item.id === t.id ? 'active' : ''}" data-tid="${item.id}">
              ${state.done[item.id] ? '✅ ' : `${i + 1}. `}${esc(item.title)}
            </button>
          `).join('')}
        </aside>

        <div>
          <div class="card">
            <div class="card-head">
              <div>
                <span class="badge">${esc(t.tag)} · Topic ${idx + 1} of ${visibleTopics.length}</span>
                <h1 class="h2" style="margin-top:8px;">${idx + 1}. ${esc(t.title)}</h1>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button id="toggle-all-acc" class="btn btn-ghost btn-sm">Expand All</button>
                <button id="mark-done-btn" class="btn ${isDone ? 'btn-success' : 'btn-ghost'} btn-sm">${isDone ? '✓ Completed' : 'Mark Done'}</button>
                ${nextTopic ? `<button id="done-next-btn" class="btn btn-primary btn-sm">✓ Done &amp; Next →</button>` : ''}
              </div>
            </div>

            <!-- 1. Basic Understanding -->
            <details class="sec-acc" open>
              <summary class="sec-acc-head"><span>1. Basic Understanding (Hindi + English)</span></summary>
              <div class="sec-acc-body">
                <div class="box-hindi"><strong>Hindi (Samajhne ke liye):</strong><br/>${esc(t.basic.hindi)}</div>
                <div class="box-english"><strong>English (Definition):</strong><br/>${esc(t.basic.english)}</div>
                <div class="muted"><strong>Where Used:</strong> ${esc(t.basic.whereUsed)}</div>
              </div>
            </details>

            <!-- 2. Important Keywords -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>2. Important Keywords Dictionary (${t.keywords.length})</span></summary>
              <div class="sec-acc-body">
                <div class="table-wrap">
                  <table class="clean-table">
                    <thead>
                      <tr>
                        <th>Keyword</th>
                        <th>Hindi Meaning</th>
                        <th>English Definition</th>
                        <th>Example &amp; Importance</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${t.keywords.map(k => `
                        <tr>
                          <td><strong>${esc(k.term)}</strong></td>
                          <td>${esc(k.hindi)}</td>
                          <td>${esc(k.english)}</td>
                          <td><code>${esc(k.example)}</code><br/><span class="muted">${esc(k.importance)}</span></td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>

            <!-- 3. How It Works -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>3. How It Works (Step-by-Step)</span></summary>
              <div class="sec-acc-body">
                <ul class="bullets">
                  ${t.howItWorks.map(step => `<li>${esc(step)}</li>`).join('')}
                </ul>
              </div>
            </details>

            <!-- 4. Real-World Example -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>4. Real-World Example (Production Scenario)</span></summary>
              <div class="sec-acc-body">
                <div class="box-note" style="margin:0;">${esc(t.realWorld)}</div>
              </div>
            </details>

            <!-- 5. Code Implementation -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>5. Code Implementation &amp; Explanation</span></summary>
              <div class="sec-acc-body">
                <pre class="code">${esc(t.code.snippet)}</pre>
                <p style="font-size:14px; margin-bottom:6px;"><strong>Line-by-Line:</strong> ${esc(t.code.lineByLine)}</p>
                <p style="font-size:14px; margin-bottom:6px;"><strong>Input / Output:</strong> ${esc(t.code.io)}</p>
                <p style="font-size:14px;"><strong>Production Best Practice:</strong> ${esc(t.code.bestPractice)}</p>
              </div>
            </details>

            <!-- 6. Technical Deep Dive -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>6. Technical Deep Dive (Perf, Security &amp; Cost)</span></summary>
              <div class="sec-acc-body">
                <div class="grid-2" style="font-size:14px;">
                  <div><strong>Architecture:</strong> ${esc(t.deepDive.architecture)}</div>
                  <div><strong>Performance:</strong> ${esc(t.deepDive.performance)}</div>
                  <div><strong>Scalability:</strong> ${esc(t.deepDive.scalability)}</div>
                  <div><strong>Security:</strong> ${esc(t.deepDive.security)}</div>
                  <div><strong>Cost Optimization:</strong> ${esc(t.deepDive.cost)}</div>
                  <div><strong>Common Failures:</strong> ${esc(t.deepDive.failures)}</div>
                </div>
              </div>
            </details>

            <!-- 7. Comparison -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>7. Comparison: ${esc(t.comparison.title)}</span></summary>
              <div class="sec-acc-body">
                <div class="table-wrap">
                  <table class="clean-table">
                    <thead>
                      <tr>
                        <th>Aspect</th>
                        <th>${esc(t.comparison.colA)}</th>
                        <th>${esc(t.comparison.colB)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${t.comparison.rows.map(r => `
                        <tr>
                          <td><strong>${esc(r[0])}</strong></td>
                          <td>${esc(r[1])}</td>
                          <td>${esc(r[2])}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>

            <!-- 8. Interview Questions (Short 30-45s + Detailed 1-2m) -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>8. Interview Questions (${t.questions.length} · Short &amp; Detailed)</span></summary>
              <div class="sec-acc-body">
                ${t.questions.map((q, qi) => `
                  <details class="q-item" ${qi === 0 ? 'open' : ''}>
                    <summary>[${esc(q.level)}] ${esc(q.qEn)}</summary>
                    <div class="muted" style="margin-bottom:8px;"><strong>Hindi Meaning:</strong> ${esc(q.qHi)}</div>
                    <div class="box-english"><strong>A. Short Answer (30–45 sec):</strong><br/>"${esc(q.shortEn)}"</div>
                    <div class="box-english"><strong>B. Detailed Answer (1–2 min):</strong><br/>"${esc(q.detailedEn)}"</div>
                    <div class="box-hindi"><strong>Hindi Explanation:</strong> ${esc(q.hindiExplain)}</div>
                    <div style="font-size:13.5px;"><strong>Real Example:</strong> ${esc(q.example)} &nbsp;|&nbsp; <strong>Follow-up:</strong> ${esc(q.followUp)}</div>
                  </details>
                `).join('')}
              </div>
            </details>

            <!-- 9. Production Challenges -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>9. Production-Level Challenges &amp; Fixes</span></summary>
              <div class="sec-acc-body">
                <ul class="bullets">
                  ${t.prodChallenges.map(c => `<li><strong>${esc(c.problem)}:</strong> ${esc(c.fix)}</li>`).join('')}
                </ul>
              </div>
            </details>

            <!-- 10. Quick Revision -->
            <details class="sec-acc">
              <summary class="sec-acc-head"><span>10. Quick Revision Sheet</span></summary>
              <div class="sec-acc-body">
                <p style="font-size:13.5px; font-weight:600; margin-bottom:4px;">One-Line Definitions:</p>
                <ul class="bullets" style="margin-bottom:10px;">
                  ${t.revision.oneLiners.map(o => `<li>${esc(o)}</li>`).join('')}
                </ul>
                <p style="font-size:13.5px; font-weight:600; margin-bottom:4px;">Common Mistakes to Avoid:</p>
                <ul class="bullets" style="margin-bottom:10px;">
                  ${t.revision.mistakes.map(m => `<li>${esc(m)}</li>`).join('')}
                </ul>
                <div class="box-note" style="margin:0;"><strong>Interview Points to Remember:</strong> ${t.revision.remember.map(esc).join(' · ')}</div>
              </div>
            </details>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px; flex-wrap:wrap; gap:10px;">
              <button id="prev-btn" class="btn btn-ghost btn-sm" ${idx === 0 ? 'disabled style="opacity:0.4;"' : ''}>← Previous Topic</button>
              <button id="bottom-next-btn" class="btn btn-primary">${nextTopic ? `✓ Done &amp; Next: ${esc(nextTopic.title)} →` : '✓ Complete Final Topic'}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-rfilter]').forEach(b => {
      b.addEventListener('click', () => {
        roleFilter = b.dataset.rfilter;
        renderStudy();
      });
    });

    el.querySelectorAll('[data-tid]').forEach(b => {
      b.addEventListener('click', () => {
        state.topicId = Number(b.dataset.tid);
        saveState();
        renderStudy();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const mobileSelect = el.querySelector('#mobile-topic-select');
    if (mobileSelect) {
      mobileSelect.addEventListener('change', (e) => {
        state.topicId = Number(e.target.value);
        saveState();
        renderStudy();
      });
    }

    const toggleAllBtn = el.querySelector('#toggle-all-acc');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const accs = [...el.querySelectorAll('details.sec-acc')];
        const anyClosed = accs.some(d => !d.open);
        accs.forEach(d => { d.open = anyClosed; });
        toggleAllBtn.textContent = anyClosed ? 'Collapse All' : 'Expand All';
      });
    }

    el.querySelector('#mark-done-btn').addEventListener('click', () => {
      state.done[t.id] = !state.done[t.id];
      saveState();
      renderStudy();
    });

    const goNext = () => {
      state.done[t.id] = true;
      if (nextTopic) state.topicId = nextTopic.id;
      saveState();
      renderStudy();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const doneNextBtn = el.querySelector('#done-next-btn');
    if (doneNextBtn) doneNextBtn.addEventListener('click', goNext);
    el.querySelector('#bottom-next-btn').addEventListener('click', goNext);

    const prevBtn = el.querySelector('#prev-btn');
    if (prevBtn && idx > 0) {
      prevBtn.addEventListener('click', () => {
        state.topicId = visibleTopics[idx - 1].id;
        saveState();
        renderStudy();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // 2. VISUAL FLOWS (Simple Step-by-Step)
  function renderVisuals() {
    const el = document.getElementById('view-visuals');
    const flow = G.visualFlows.find(f => f.id === state.flowId) || G.visualFlows[0];
    const stepIdx = Math.min(state.flowStep, flow.steps.length - 1);
    const activeStep = flow.steps[stepIdx];

    el.innerHTML = `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
        ${G.visualFlows.map(f => `
          <button class="nav-tab ${f.id === flow.id ? 'active' : ''}" data-fid="${f.id}">${esc(f.name)}</button>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="h2">${esc(flow.name)}</h2>
            <p class="muted">Click any block or press Next Step to understand the flow in Hindi &amp; English</p>
          </div>
          <button id="next-flow-step" class="btn btn-primary btn-sm">Next Step →</button>
        </div>

        <div class="flow-grid">
          ${flow.steps.map((s, i) => `
            ${i > 0 ? '<span class="flow-arrow">→</span>' : ''}
            <button class="flow-step ${i === stepIdx ? 'active' : ''}" data-fstep="${i}">
              <div class="muted" style="font-size:11px; font-weight:700;">STEP ${i + 1}</div>
              <div style="font-weight:700; font-size:14px; margin-top:4px;">${esc(s.title)}</div>
            </button>
          `).join('')}
        </div>

        <div class="grid-2" style="margin-top:16px;">
          <div class="box-english" style="margin:0;">
            <strong>English (What happens here):</strong><br/>${esc(activeStep.en)}
          </div>
          <div class="box-hindi" style="margin:0;">
            <strong>Hindi (Simple Samajh):</strong><br/>${esc(activeStep.hi)}
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-fid]').forEach(b => {
      b.addEventListener('click', () => {
        state.flowId = b.dataset.fid;
        state.flowStep = 0;
        saveState();
        renderVisuals();
      });
    });

    el.querySelectorAll('[data-fstep]').forEach(b => {
      b.addEventListener('click', () => {
        state.flowStep = Number(b.dataset.fstep);
        saveState();
        renderVisuals();
      });
    });

    el.querySelector('#next-flow-step').addEventListener('click', () => {
      state.flowStep = (stepIdx + 1) % flow.steps.length;
      saveState();
      renderVisuals();
    });
  }

  // 3. QUICK REVISION (All Keywords & 1-Liners)
  let revSearch = '';
  function renderRevision() {
    const el = document.getElementById('view-revision');
    const allKeywords = G.topics.flatMap(t => t.keywords.map(k => ({ ...k, topic: t.title })));
    const filtered = allKeywords.filter(k =>
      !revSearch ||
      k.term.toLowerCase().includes(revSearch.toLowerCase()) ||
      k.hindi.toLowerCase().includes(revSearch.toLowerCase()) ||
      k.english.toLowerCase().includes(revSearch.toLowerCase())
    );

    el.innerHTML = `
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="h2">Quick Revision &amp; Keyword Dictionary</h2>
            <p class="muted">Fast last-minute revision: all technical keywords with Hindi meanings &amp; 1-line definitions</p>
          </div>
          <input id="rev-search" class="input" style="max-width:300px;" placeholder="Search keyword (e.g. RRF, KV Cache, HITL)..." value="${esc(revSearch)}" />
        </div>

        <div class="table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>Keyword</th>
                <th>Hindi Meaning</th>
                <th>English Definition</th>
                <th>Topic</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(k => `
                <tr>
                  <td><strong>${esc(k.term)}</strong></td>
                  <td>${esc(k.hindi)}</td>
                  <td>${esc(k.english)}</td>
                  <td><span class="badge">${esc(k.topic.split('(')[0].trim())}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    el.querySelector('#rev-search').addEventListener('input', (e) => {
      revSearch = e.target.value;
      renderRevision();
    });
  }

  // 4. MOCK INTERVIEW (One Question at a Time)
  let showMockAnswer = false;
  let mockText = '';

  function renderMock() {
    const el = document.getElementById('view-mock');
    const allQs = G.topics.flatMap(t => t.questions.map(q => ({ ...q, topic: t.title })));
    const q = allQs[state.mockIdx % allQs.length];

    el.innerHTML = `
      <div class="card" style="max-width:900px; margin:0 auto;">
        <div class="card-head">
          <div>
            <span class="badge">${esc(q.level)} · ${esc(q.topic)}</span>
            <h2 class="h2" style="margin-top:8px;">Question ${(state.mockIdx % allQs.length) + 1} of ${allQs.length}</h2>
          </div>
          <button id="next-mock-btn" class="btn btn-ghost btn-sm">Next Question →</button>
        </div>

        <div class="box-note" style="font-size:15.5px; font-weight:600;">
          ${esc(q.qEn)}
          <div class="muted" style="font-weight:400; margin-top:4px;">Hindi: ${esc(q.qHi)}</div>
        </div>

        <label style="display:block; font-weight:600; font-size:13.5px; margin:12px 0 6px;">Type or speak your English answer first:</label>
        <textarea id="mock-input" class="textarea" placeholder="Write your 30-45s short answer or 1-2m detailed answer...">${esc(mockText)}</textarea>

        <div style="display:flex; gap:10px; margin-top:12px;">
          <button id="reveal-mock-btn" class="btn btn-primary">${showMockAnswer ? 'Hide Ideal Answers' : 'Check Ideal Answers'}</button>
        </div>

        ${showMockAnswer ? `
          <div style="margin-top:16px;">
            <div class="box-english"><strong>A. Short Answer (30–45 sec):</strong><br/>"${esc(q.shortEn)}"</div>
            <div class="box-english"><strong>B. Detailed Answer (1–2 min):</strong><br/>"${esc(q.detailedEn)}"</div>
            <div class="box-hindi"><strong>Hindi Explanation:</strong><br/>${esc(q.hindiExplain)}</div>
            <div class="box-note"><strong>Real Example:</strong> ${esc(q.example)}<br/><strong>Follow-Up:</strong> ${esc(q.followUp)}</div>
          </div>
        ` : ''}
      </div>
    `;

    el.querySelector('#mock-input').addEventListener('input', (e) => { mockText = e.target.value; });
    el.querySelector('#reveal-mock-btn').addEventListener('click', () => {
      showMockAnswer = !showMockAnswer;
      renderMock();
    });
    el.querySelector('#next-mock-btn').addEventListener('click', () => {
      state.mockIdx = (state.mockIdx + 1) % allQs.length;
      showMockAnswer = false;
      mockText = '';
      saveState();
      renderMock();
    });
  }

  // 5. ROLE TRACKS & 3 PROJECTS DEFENCE
  function renderRoles() {
    const el = document.getElementById('view-roles');
    el.innerHTML = `
      <div class="card">
        <h2 class="h2" style="margin-bottom:6px;">Target Role Tracks (SBI · UCO Bank · NeGD)</h2>
        <p class="muted" style="margin-bottom:14px;">Tap any role or project to expand its focus areas and interview defence pitch.</p>

        ${G.roleTracks.map((r, i) => `
          <details class="sec-acc" ${i === 0 ? 'open' : ''}>
            <summary class="sec-acc-head"><span>${esc(r.name)}</span></summary>
            <div class="sec-acc-body">
              <p style="font-size:14px; margin-bottom:10px;"><strong>Core Focus:</strong> ${esc(r.focus)}</p>
              <p style="font-size:13.5px; font-weight:600; margin-bottom:4px;">Must-Master Topics:</p>
              <ul class="bullets" style="margin-bottom:10px;">
                ${r.mustMaster.map(m => `<li>${esc(m)}</li>`).join('')}
              </ul>
              <div class="box-hindi" style="margin:0;"><strong>Interview Tip:</strong> ${esc(r.tip)}</div>
            </div>
          </details>
        `).join('')}

        <h3 class="h3" style="margin-top:20px;">3 Projects — Quick Interview Defence</h3>
        ${G.projects.map(p => `
          <details class="sec-acc">
            <summary class="sec-acc-head"><span>${esc(p.title)}</span></summary>
            <div class="sec-acc-body">
              <div class="muted" style="margin-bottom:8px;"><strong>Tech Stack:</strong> ${esc(p.stack)}</div>
              <div class="box-english" style="margin:0;"><strong>30-Sec Defence Pitch:</strong><br/>${esc(p.pitch)}</div>
            </div>
          </details>
        `).join('')}
      </div>
    `;
  }

  // Init
  applyTheme();
  updateProgress();
  switchView(state.view || 'study');
})();
