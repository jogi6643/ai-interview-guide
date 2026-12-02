// AI/ML & Full Stack Interview Coach — Interactive App Logic

(function () {
  const D = window.COACH_DATA;
  const STORAGE_KEY = 'ai_interview_coach_state_v1';

  const defaultState = {
    theme: 'dark',
    dailyDone: {},
    roadmapDone: {},
    topicsDone: {},
    weakTopics: ['KV Cache & VRAM Sizing', 'PSI / Concept Drift', 'HNSW Filtering'],
    questionsAnswered: 0,
    depthScore: 0,
    englishScore: 0,
    activeView: 'dashboard',
    activeTrack: 'sbi',
    selectedTopicId: 1,
    selectedDiagramId: 'rag',
    selectedNodeId: 'n1',
    activeQuestionIdx: 0
  };

  let state = loadState();
  let timerSeconds = 30 * 60;
  let timerInterval = null;
  let timerBlockIdx = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateReadinessBadge();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Theme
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

  // Mobile sidebar
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  function toggleSidebar(open) {
    sidebar.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
  }
  document.getElementById('open-sidebar-btn').addEventListener('click', () => toggleSidebar(true));
  document.getElementById('close-sidebar-btn').addEventListener('click', () => toggleSidebar(false));
  overlay.addEventListener('click', () => toggleSidebar(false));

  // Navigation
  const viewTitles = {
    dashboard: ['Dashboard & Daily 2-Hour Coach', 'Track progress, run your 2-hour daily routine, and jump into high-priority prep'],
    tracks: ['3 Role Tracks & Syllabus', 'SBI Manager (DS) · UCO Manager (AI/ML) · NeGD Full Stack AI'],
    roadmap: ['60-Day Interview Roadmap', '6 structured phases from Python/ML Core to Final Mock Interviews'],
    topics: ['35 Deep-Dive Topics (6-Level System)', 'Click any topic for Hinglish explanation, Internal Working, Code & Cross-Questions'],
    visuals: ['Visual Architecture Lab', 'Interactive diagrams — click any component to inspect data flow & design rationale'],
    projects: ['3 Projects — Complete Defence', 'Defend architecture choices, alternatives, banking scenarios & honest scope'],
    sysdesign: ['Senior System Design Arena', '8 enterprise AI architectures with requirements, schemas, APIs & trade-offs'],
    interviewer: ['Real Interviewer Mode', 'One question at a time · 5-Dimension Rubric · Hinglish Hints & Ideal English Answers']
  };

  function switchView(viewId) {
    state.activeView = viewId;
    saveState();
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === viewId));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewId}`));
    const [title, sub] = viewTitles[viewId] || viewTitles.dashboard;
    document.getElementById('page-title').textContent = title;
    document.getElementById('page-subtitle').textContent = sub;
    toggleSidebar(false);
    renderActiveView(viewId);
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  function updateReadinessBadge() {
    const totalTopics = D.topics.length + D.additionalTopics.length;
    const doneTopics = Object.values(state.topicsDone).filter(Boolean).length;
    const totalDays = D.roadmap60.reduce((acc, p) => acc + p.days.length, 0);
    const doneDays = Object.values(state.roadmapDone).filter(Boolean).length;
    const pct = Math.round(((doneTopics / totalTopics) * 0.5 + (doneDays / totalDays) * 0.5) * 100);
    const el = document.getElementById('header-readiness');
    if (el) el.textContent = `${pct}% Ready`;
  }

  function renderActiveView(viewId) {
    if (viewId === 'dashboard') renderDashboard();
    else if (viewId === 'tracks') renderTracks();
    else if (viewId === 'roadmap') renderRoadmap();
    else if (viewId === 'topics') renderTopics();
    else if (viewId === 'visuals') renderVisuals();
    else if (viewId === 'projects') renderProjects();
    else if (viewId === 'sysdesign') renderSysDesign();
    else if (viewId === 'interviewer') renderInterviewer();
  }

  // 1. DASHBOARD
  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function renderDashboard() {
    const el = document.getElementById('view-dashboard');
    const totalTopics = D.topics.length + D.additionalTopics.length;
    const doneTopics = Object.values(state.topicsDone).filter(Boolean).length;
    const totalDays = D.roadmap60.reduce((a, p) => a + p.days.length, 0);
    const doneDays = Object.values(state.roadmapDone).filter(Boolean).length;
    const dailyDoneCount = D.dailyBlocks.filter(b => state.dailyDone[b.id]).length;

    el.innerHTML = `
      <div class="grid grid-4" style="margin-bottom:18px;">
        <div class="card">
          <div class="kpi-label">Topics Completed</div>
          <div class="kpi-value">${doneTopics} / ${totalTopics}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((doneTopics/totalTopics)*100)}%"></div></div>
        </div>
        <div class="card">
          <div class="kpi-label">60-Day Roadmap</div>
          <div class="kpi-value">${doneDays} / ${totalDays}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((doneDays/totalDays)*100)}%"></div></div>
        </div>
        <div class="card">
          <div class="kpi-label">Mock Questions Answered</div>
          <div class="kpi-value">${state.questionsAnswered}</div>
          <div class="card-sub">Avg Depth: ${state.depthScore || '—'}/10 · English: ${state.englishScore || '—'}/10</div>
        </div>
        <div class="card">
          <div class="kpi-label">Today's 2-Hour Routine</div>
          <div class="kpi-value">${dailyDoneCount} / ${D.dailyBlocks.length}</div>
          <div class="card-sub">120 mins structured prep</div>
        </div>
      </div>

      <div class="grid grid-2" style="margin-bottom:18px;">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">⏱️ Daily 2-Hour Study Timer</div>
              <div class="card-sub">Current Block: <strong>${D.dailyBlocks[timerBlockIdx].title}</strong> (${D.dailyBlocks[timerBlockIdx].mins}m)</div>
            </div>
            <select id="timer-block-select" class="select" style="width:auto;">
              ${D.dailyBlocks.map((b, i) => `<option value="${i}" ${i === timerBlockIdx ? 'selected' : ''}>${b.mins}m · ${b.title}</option>`).join('')}
            </select>
          </div>
          <div id="timer-readout" class="timer-display">${formatTime(timerSeconds)}</div>
          <p class="card-sub" style="margin-bottom:14px;">${D.dailyBlocks[timerBlockIdx].desc}</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="timer-start" class="btn btn-primary">${timerInterval ? '⏸ Pause' : '▶ Start Block'}</button>
            <button id="timer-reset" class="btn btn-ghost">↺ Reset</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">✅ Daily 2-Hour Checklist</div>
              <div class="card-sub">Check off each block as you finish today</div>
            </div>
            <button id="reset-daily" class="btn btn-ghost btn-sm">New Day</button>
          </div>
          <div class="checklist">
            ${D.dailyBlocks.map(b => `
              <label class="check-row ${state.dailyDone[b.id] ? 'done' : ''}">
                <div style="display:flex; align-items:center; gap:10px;">
                  <input type="checkbox" data-daily="${b.id}" ${state.dailyDone[b.id] ? 'checked' : ''} />
                  <span class="label-text">${b.title}</span>
                </div>
                <span class="badge badge-accent">${b.mins} min</span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">🚀 Start Here: Highest-Priority Common Topic</div>
              <div class="card-sub">RAG Architecture, Hybrid Search & Reranking</div>
            </div>
            <span class="badge badge-p0">P0 CRITICAL</span>
          </div>
          <p style="font-size:13.5px; color:var(--text-soft); margin-bottom:14px;">
            Covers all 3 roles (SBI, UCO, NeGD). Bridges your 8+ yrs backend/DB experience directly into enterprise GenAI architecture.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary" data-jump-topic="1">Open 6-Level Deep Dive</button>
            <button class="btn btn-ghost" data-jump-view="interviewer">Attempt Mock Question #1</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">📌 Weak Concepts & Revision Queue</div>
              <div class="card-sub">Add concepts you struggled with during mock interviews</div>
            </div>
          </div>
          <div style="display:flex; gap:8px; margin-bottom:10px;">
            <input id="weak-input" class="input" placeholder="e.g., HNSW ef_search, LoRA rank, PSI..." />
            <button id="add-weak-btn" class="btn btn-primary">Add</button>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${state.weakTopics.map((w, idx) => `
              <span class="badge badge-p1" style="gap:6px; padding:5px 10px;">
                ${escapeHtml(w)}
                <button data-del-weak="${idx}" style="background:none;border:none;color:inherit;cursor:pointer;font-weight:700;">×</button>
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    el.querySelector('#timer-block-select').addEventListener('change', (e) => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerBlockIdx = Number(e.target.value);
      timerSeconds = D.dailyBlocks[timerBlockIdx].mins * 60;
      renderDashboard();
    });

    el.querySelector('#timer-start').addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        renderDashboard();
      } else {
        timerInterval = setInterval(() => {
          if (timerSeconds > 0) {
            timerSeconds--;
            const r = document.getElementById('timer-readout');
            if (r) r.textContent = formatTime(timerSeconds);
          } else {
            clearInterval(timerInterval);
            timerInterval = null;
            renderDashboard();
          }
        }, 1000);
        renderDashboard();
      }
    });

    el.querySelector('#timer-reset').addEventListener('click', () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerSeconds = D.dailyBlocks[timerBlockIdx].mins * 60;
      renderDashboard();
    });

    el.querySelectorAll('input[data-daily]').forEach(cb => {
      cb.addEventListener('change', () => {
        state.dailyDone[cb.dataset.daily] = cb.checked;
        saveState();
        renderDashboard();
      });
    });

    el.querySelector('#reset-daily').addEventListener('click', () => {
      state.dailyDone = {};
      saveState();
      renderDashboard();
    });

    el.querySelector('#add-weak-btn').addEventListener('click', () => {
      const inp = el.querySelector('#weak-input');
      if (inp.value.trim()) {
        state.weakTopics.push(inp.value.trim());
        saveState();
        renderDashboard();
      }
    });

    el.querySelectorAll('[data-del-weak]').forEach(b => {
      b.addEventListener('click', () => {
        state.weakTopics.splice(Number(b.dataset.delWeak), 1);
        saveState();
        renderDashboard();
      });
    });

    el.querySelector('[data-jump-topic]').addEventListener('click', () => {
      state.selectedTopicId = 1;
      switchView('topics');
    });
    el.querySelector('[data-jump-view]').addEventListener('click', () => switchView('interviewer'));
  }

  // 2. ROLE TRACKS & SYLLABUS
  function renderTracks() {
    const el = document.getElementById('view-tracks');
    const track = D.roleTracks.find(t => t.id === state.activeTrack) || D.roleTracks[0];

    el.innerHTML = `
      <div class="tabs">
        ${D.roleTracks.map(t => `
          <button class="tab-btn ${t.id === track.id ? 'active' : ''}" data-track="${t.id}">${t.name}</button>
        `).join('')}
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <div class="card-title">${track.name}</div>
            <div class="card-sub">${track.summary}</div>
          </div>
          <span class="badge badge-accent">${track.badge}</span>
        </div>

        <div class="grid grid-2">
          <div>
            <h4 style="font-size:13.5px; margin-bottom:10px; color:var(--accent-2);">📋 Notification / Track Core Requirements</h4>
            <ul class="clean-list">
              ${track.notificationRequirements.map(r => `<li>${escapeHtml(r)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 style="font-size:13.5px; margin-bottom:10px; color:var(--warning);">💡 Additional Interview Prep Recommendations</h4>
            <ul class="clean-list">
              ${track.recommendedPrep.map(r => `<li>${escapeHtml(r)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="card-title" style="margin-bottom:10px;">🔗 Common High-Priority Topics (All 3 Roles)</div>
          <div class="checklist">
            ${D.commonVsSpecific.common.map(c => `
              <div class="check-row" style="cursor:default;">
                <span>${escapeHtml(c.topic)}</span>
                <span class="badge badge-${c.priority.toLowerCase()}">${c.priority}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-title" style="margin-bottom:10px;">🎯 Role-Specific Focus Areas</div>
          <div class="checklist">
            ${D.commonVsSpecific.specific.map(s => `
              <div class="check-row" style="cursor:default;">
                <div>
                  <strong>${escapeHtml(s.role)}:</strong>
                  <span style="color:var(--text-soft);">${escapeHtml(s.topic)}</span>
                </div>
                <span class="badge badge-${s.priority.toLowerCase()}">${s.priority}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-track]').forEach(b => {
      b.addEventListener('click', () => {
        state.activeTrack = b.dataset.track;
        saveState();
        renderTracks();
      });
    });
  }

  // 3. 60-DAY ROADMAP
  function renderRoadmap() {
    const el = document.getElementById('view-roadmap');
    const total = D.roadmap60.reduce((a, p) => a + p.days.length, 0);
    const done = Object.values(state.roadmapDone).filter(Boolean).length;

    el.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <div class="card-title">60-Day Structured Mastery Plan (2 Hours / Day)</div>
            <div class="card-sub">${done} of ${total} days completed (${Math.round((done/total)*100)}%)</div>
          </div>
          <button id="clear-roadmap" class="btn btn-ghost btn-sm">Reset Progress</button>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round((done/total)*100)}%"></div></div>
      </div>

      <div class="grid grid-2">
        ${D.roadmap60.map((phase, pIdx) => `
          <div class="card">
            <div class="card-title" style="margin-bottom:12px;">${escapeHtml(phase.phase)}</div>
            <div class="checklist">
              ${phase.days.map((day, dIdx) => {
                const key = `p${pIdx}_d${dIdx}`;
                return `
                  <label class="check-row ${state.roadmapDone[key] ? 'done' : ''}">
                    <div style="display:flex; align-items:flex-start; gap:10px;">
                      <input type="checkbox" data-rm="${key}" ${state.roadmapDone[key] ? 'checked' : ''} />
                      <span class="label-text">${escapeHtml(day)}</span>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    el.querySelectorAll('input[data-rm]').forEach(cb => {
      cb.addEventListener('change', () => {
        state.roadmapDone[cb.dataset.rm] = cb.checked;
        saveState();
        renderRoadmap();
      });
    });

    el.querySelector('#clear-roadmap').addEventListener('click', () => {
      state.roadmapDone = {};
      saveState();
      renderRoadmap();
    });
  }

  // 4. 35 DEEP-DIVE TOPICS (GUIDED SEQUENTIAL ORDER)
  let topicFilter = 'ALL';
  let topicSearch = '';

  const LEARNING_SEQUENCE = [
    // Step 1: Python & Full Stack AI Foundations
    { id: 21, stage: 'Step 1 · Backend & Full Stack' },
    { id: 4,  stage: 'Step 1 · Backend & Full Stack' },
    { id: 33, stage: 'Step 1 · Backend & Full Stack' },
    { id: 11, stage: 'Step 1 · Backend & Full Stack' },
    // Step 2: Classical ML, Banking Risk & Stats
    { id: 12, stage: 'Step 2 · Classical ML & Risk' },
    { id: 24, stage: 'Step 2 · Classical ML & Risk' },
    { id: 13, stage: 'Step 2 · Classical ML & Risk' },
    { id: 14, stage: 'Step 2 · Classical ML & Risk' },
    { id: 29, stage: 'Step 2 · Classical ML & Risk' },
    // Step 3: Deep Learning, Transformers & LLMs
    { id: 35, stage: 'Step 3 · Deep Learning & LLMs' },
    { id: 23, stage: 'Step 3 · Deep Learning & LLMs' },
    { id: 2,  stage: 'Step 3 · Deep Learning & LLMs' },
    { id: 25, stage: 'Step 3 · Deep Learning & LLMs' },
    { id: 15, stage: 'Step 3 · Deep Learning & LLMs' },
    { id: 22, stage: 'Step 3 · Deep Learning & LLMs' },
    // Step 4: RAG, Vector Search & LangChain
    { id: 1,  stage: 'Step 4 · RAG & LangChain' },
    { id: 7,  stage: 'Step 4 · RAG & LangChain' },
    { id: 10, stage: 'Step 4 · RAG & LangChain' },
    { id: 20, stage: 'Step 4 · RAG & LangChain' },
    { id: 9,  stage: 'Step 4 · RAG & LangChain' },
    { id: 31, stage: 'Step 4 · RAG & LangChain' },
    // Step 5: Agentic AI, MCP & Voice AI
    { id: 3,  stage: 'Step 5 · Agents, MCP & Voice' },
    { id: 26, stage: 'Step 5 · Agents, MCP & Voice' },
    { id: 6,  stage: 'Step 5 · Agents, MCP & Voice' },
    // Step 6: Streaming, MLOps, Security & Governance
    { id: 5,  stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 32, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 28, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 27, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 16, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 17, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 19, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 18, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 8,  stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 34, stage: 'Step 6 · Streaming, MLOps & Security' },
    { id: 30, stage: 'Step 6 · Streaming, MLOps & Security' }
  ];

  function getOrderedTopics() {
    const rawMap = new Map();
    D.topics.forEach(t => rawMap.set(t.id, { ...t, full: true }));
    D.additionalTopics.forEach(t => rawMap.set(t.id, { ...t, full: false }));
    return LEARNING_SEQUENCE.map((item, idx) => ({
      ...rawMap.get(item.id),
      seq: idx + 1,
      stage: item.stage
    })).filter(Boolean);
  }

  function renderTopics() {
    const el = document.getElementById('view-topics');
    const ordered = getOrderedTopics();
    const doneCount = ordered.filter(t => state.topicsDone[t.id]).length;
    const nextUnmastered = ordered.find(t => !state.topicsDone[t.id]) || ordered[0];

    const filtered = ordered.filter(t => {
      const matchTrack = topicFilter === 'ALL' || t.tracks.includes(topicFilter);
      const matchQuery = !topicSearch || t.title.toLowerCase().includes(topicSearch.toLowerCase());
      return matchTrack && matchQuery;
    });

    // Auto-select next unmastered topic if current selection isn't set or user hasn't picked
    let selected = ordered.find(t => t.id === state.selectedTopicId);
    if (!selected) {
      selected = nextUnmastered;
      state.selectedTopicId = selected.id;
    }

    el.innerHTML = `
      <div class="card" style="margin-bottom:18px; padding:16px 20px;">
        <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <div>
            <div class="card-title">Guided Topic-Wise Study (${doneCount} / ${ordered.length} Mastered)</div>
            <div class="card-sub">Ordered from Foundations → ML → LLMs → RAG → Agents → MLOps &amp; Security. Just click <strong>Complete &amp; Next →</strong>!</div>
          </div>
          <button id="resume-next-btn" class="btn btn-primary btn-sm">▶ Continue Next Unmastered (#${nextUnmastered.seq})</button>
        </div>
        <div class="progress-track" style="margin-bottom:14px;"><div class="progress-fill" style="width:${Math.round((doneCount/ordered.length)*100)}%"></div></div>
        <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between;">
          <input id="topic-search" class="input" style="max-width:320px;" placeholder="Search 35 deep-dive topics..." value="${escapeHtml(topicSearch)}" />
          <div class="tabs" style="margin-bottom:0;">
            ${['ALL', 'Common', 'SBI', 'UCO', 'NeGD'].map(f => `
              <button class="tab-btn ${topicFilter === f ? 'active' : ''}" data-tfilter="${f}">${f}</button>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="topics-layout">
        <div class="topic-list">
          ${filtered.map(t => `
            <button class="topic-item ${t.id === selected.id ? 'active' : ''}" data-tid="${t.id}">
              <div style="font-size:10.5px; font-weight:700; color:var(--accent-2); margin-bottom:3px;">${escapeHtml(t.stage)}</div>
              <div class="topic-item-title">${state.topicsDone[t.id] ? '✅ ' : ''}${t.seq}. ${escapeHtml(t.title)}</div>
              <div class="topic-meta">
                <span class="badge badge-${t.priority.toLowerCase()}">${t.priority}</span>
                ${t.tracks.map(tr => `<span class="badge badge-accent">${tr}</span>`).join('')}
                ${t.full ? '<span class="badge badge-success">15-Pt Deep Dive</span>' : ''}
              </div>
            </button>
          `).join('')}
        </div>

        <div class="card" id="topic-detail-pane">
          ${renderTopicDetail(selected, ordered)}
        </div>
      </div>
    `;

    el.querySelector('#resume-next-btn').addEventListener('click', () => {
      state.selectedTopicId = nextUnmastered.id;
      saveState();
      renderTopics();
    });

    el.querySelector('#topic-search').addEventListener('input', (e) => {
      topicSearch = e.target.value;
      renderTopics();
    });

    el.querySelectorAll('[data-tfilter]').forEach(b => {
      b.addEventListener('click', () => {
        topicFilter = b.dataset.tfilter;
        renderTopics();
      });
    });

    el.querySelectorAll('[data-tid]').forEach(b => {
      b.addEventListener('click', () => {
        state.selectedTopicId = Number(b.dataset.tid);
        saveState();
        renderTopics();
      });
    });

    bindTopicDetailEvents(el, selected, ordered);
  }

  function renderTopicDetail(t, ordered) {
    const isDone = !!state.topicsDone[t.id];
    const totalCount = ordered.length;
    const prevTopic = ordered[t.seq - 2];
    const nextTopic = ordered[t.seq];

    const navFooter = `
      <div class="divider"></div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <button id="prev-topic-btn" class="btn btn-ghost btn-sm" ${!prevTopic ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>← Previous (#${prevTopic ? prevTopic.seq : '-'})</button>
        <span class="card-sub">Step ${t.seq} of ${totalCount}</span>
        <button id="complete-next-btn" class="btn btn-primary">${nextTopic ? `✓ Complete &amp; Next (#${nextTopic.seq}) →` : '✓ Mark Final Topic Mastered'}</button>
      </div>
    `;

    if (!t.full) {
      return `
        <div class="topic-reader">
          <div class="card-header">
            <div>
              <div class="topic-section-label">${escapeHtml(t.stage)} · Topic ${t.seq} of ${totalCount}</div>
              <div class="card-title" style="font-size:18px;">${t.seq}. ${escapeHtml(t.title)}</div>
              <div class="card-sub">Tracks: ${t.tracks.join(', ')} · Priority ${t.priority}</div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button id="toggle-topic-done" class="btn ${isDone ? 'btn-success' : 'btn-ghost'} btn-sm">${isDone ? '✓ Mastered' : 'Mark Mastered'}</button>
            </div>
          </div>

          <div class="callout answer">
            <span class="topic-section-label">1. Interview Question</span><br/>
            <strong>${escapeHtml(t.question)}</strong>
          </div>

          <div class="callout hinglish">
            <span class="topic-section-label" style="color:var(--warning);">2. Simple Hinglish Explanation</span><br/>
            ${escapeHtml(t.hinglish)}
          </div>

          <div class="level-card open">
            <button class="level-head"><span>3. Internal Working &amp; Deep Technical Explanation</span><span>▾</span></button>
            <div class="level-body">${escapeHtml(t.deepTech)}</div>
          </div>

          <div class="level-card open">
            <button class="level-head"><span>4. Ideal Professional English Interview Answer</span><span>▾</span></button>
            <div class="level-body">
              <div class="callout answer" style="margin:0;">"${escapeHtml(t.idealAnswer)}"</div>
            </div>
          </div>

          <div class="level-card open">
            <button class="level-head"><span>5. Challenging Cross-Question</span><span>▾</span></button>
            <div class="level-body">
              <div class="callout" style="margin:0;">${escapeHtml(t.crossQuestion)}</div>
            </div>
          </div>
          ${navFooter}
        </div>
      `;
    }

    return `
      <div class="topic-reader">
        <div class="card-header">
          <div>
            <div class="topic-section-label">${escapeHtml(t.stage)} · Topic ${t.seq} of ${totalCount}</div>
            <div class="card-title" style="font-size:18px;">${t.seq}. ${escapeHtml(t.title)}</div>
            <div class="card-sub">Tracks: ${t.tracks.join(', ')} · Priority ${t.priority}</div>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="expand-all-btn" class="btn btn-ghost btn-sm">Expand All</button>
            <button id="toggle-topic-done" class="btn ${isDone ? 'btn-success' : 'btn-ghost'} btn-sm">${isDone ? '✓ Mastered' : 'Mark Mastered'}</button>
          </div>
        </div>

        <div class="callout answer">
          <span class="topic-section-label" style="color:var(--success);">1. Interview Question</span><br/>
          <strong>${escapeHtml(t.question)}</strong><br/>
          <span style="font-size:13px; color:var(--text-muted); display:inline-block; margin-top:6px;"><strong>2. What Interviewer Tests:</strong> ${escapeHtml(t.testing)}</span>
        </div>

        <div class="callout hinglish">
          <span class="topic-section-label" style="color:var(--warning);">3. Simple Hinglish Explanation</span><br/>
          ${escapeHtml(t.hinglish)}
        </div>

        <div class="level-card open">
          <button class="level-head"><span>4–5. Deep Technical Explanation &amp; Internal Architecture (Levels 1–2)</span><span>▾</span></button>
          <div class="level-body">
            <p style="margin-bottom:10px;">${escapeHtml(t.deepTech)}</p>
            <p><strong>Execution Flow:</strong> <code>${escapeHtml(t.architecture)}</code></p>
            <p style="margin-top:10px;"><strong>7. Enterprise Example:</strong> ${escapeHtml(t.enterpriseExample)}</p>
          </div>
        </div>

        <div class="level-card open">
          <button class="level-head"><span>8–9. Working Python Code &amp; Line-by-Line Explanation (Level 3)</span><span>▾</span></button>
          <div class="level-body">
            <pre class="code-block">${escapeHtml(t.code)}</pre>
            <p>${escapeHtml(t.codeExplain)}</p>
          </div>
        </div>

        <div class="level-card">
          <button class="level-head"><span>10–12. Latency, Cost, Security &amp; Common Mistakes (Levels 4–5)</span><span>▾</span></button>
          <div class="level-body">
            <p><strong>Latency / Cost / Memory:</strong> ${escapeHtml(t.perfCost)}</p>
            <p style="margin-top:10px;"><strong>Security &amp; Production:</strong> ${escapeHtml(t.security)}</p>
            <p style="margin-top:10px;"><strong>Common Mistakes:</strong></p>
            <ul class="clean-list" style="margin-top:6px;">
              ${t.mistakes.map(m => `<li>${escapeHtml(m)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="level-card open">
          <button class="level-head"><span>13. Ideal Professional English Interview Answer</span><span>▾</span></button>
          <div class="level-body">
            <div class="callout answer" style="margin:0;">"${escapeHtml(t.idealAnswer)}"</div>
          </div>
        </div>

        <div class="level-card">
          <button class="level-head"><span>14–15. Follow-Ups &amp; Challenging Cross-Question (Level 6)</span><span>▾</span></button>
          <div class="level-body">
            <p><strong>5 Possible Follow-Up Questions:</strong></p>
            <ul class="clean-list" style="margin:8px 0 14px;">
              ${t.followUps.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
            <div class="callout"><strong>Challenging Cross-Question:</strong> ${escapeHtml(t.crossQuestion)}</div>
          </div>
        </div>
        ${navFooter}
      </div>
    `;
  }

  function bindTopicDetailEvents(el, topic, ordered) {
    const prevTopic = ordered[topic.seq - 2];
    const nextTopic = ordered[topic.seq];

    const doneBtn = el.querySelector('#toggle-topic-done');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        state.topicsDone[topic.id] = !state.topicsDone[topic.id];
        saveState();
        renderTopics();
      });
    }
    const expandAllBtn = el.querySelector('#expand-all-btn');
    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', () => {
        const cards = [...el.querySelectorAll('.level-card')];
        const anyClosed = cards.some(c => !c.classList.contains('open'));
        cards.forEach(c => c.classList.toggle('open', anyClosed));
        expandAllBtn.textContent = anyClosed ? 'Collapse All' : 'Expand All';
      });
    }
    const prevBtn = el.querySelector('#prev-topic-btn');
    if (prevBtn && prevTopic) {
      prevBtn.addEventListener('click', () => {
        state.selectedTopicId = prevTopic.id;
        saveState();
        renderTopics();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    const completeNextBtn = el.querySelector('#complete-next-btn');
    if (completeNextBtn) {
      completeNextBtn.addEventListener('click', () => {
        state.topicsDone[topic.id] = true;
        if (nextTopic) state.selectedTopicId = nextTopic.id;
        saveState();
        renderTopics();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    el.querySelectorAll('.level-head').forEach(head => {
      head.addEventListener('click', () => {
        head.parentElement.classList.toggle('open');
      });
    });
  }

  // 5. VISUAL ARCHITECTURE LAB (INTERACTIVE 3D + POINT-BY-POINT)
  let camRotX = 18;
  let camRotY = -12;
  let flowTimer = null;

  function renderNode3D(n, idx, selectedId) {
    const parts = n.label.split('\n');
    return `
      ${idx > 0 ? '<div class="connector-3d" aria-hidden="true"></div>' : ''}
      <button class="node-3d ${n.id === selectedId ? 'selected' : ''}" data-node="${n.id}">
        <span class="node-3d-step">${escapeHtml(parts[0])}</span>
        <span class="node-3d-title">${escapeHtml(parts.slice(1).join(' ') || n.title)}</span>
      </button>
    `;
  }

  function renderVisuals() {
    const el = document.getElementById('view-visuals');
    const diag = D.diagrams.find(d => d.id === state.selectedDiagramId) || D.diagrams[0];
    const nodeIdx = Math.max(0, diag.nodes.findIndex(n => n.id === state.selectedNodeId));
    const node = diag.nodes[nodeIdx] || diag.nodes[0];

    // Group into lanes if present
    const lanes = [];
    diag.nodes.forEach(n => {
      const laneName = n.lane || 'End-to-End Architecture Flow';
      let group = lanes.find(l => l.name === laneName);
      if (!group) {
        group = { name: laneName, items: [] };
        lanes.push(group);
      }
      group.items.push(n);
    });

    el.innerHTML = `
      <div class="tabs">
        ${D.diagrams.map(d => `
          <button class="tab-btn ${d.id === diag.id ? 'active' : ''}" data-diag="${d.id}">${d.name}</button>
        `).join('')}
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <div class="card-title">🧊 3D Architecture: ${diag.name}</div>
            <div class="card-sub">${diag.desc} Drag to rotate in 3D or play the step-by-step walkthrough.</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button id="play-flow-btn" class="btn btn-primary btn-sm">${flowTimer ? '⏸ Pause Flow' : '▶ Play Walkthrough'}</button>
            <button id="next-node-btn" class="btn btn-ghost btn-sm">Next Step →</button>
            <button class="btn btn-ghost btn-sm" data-cam="iso">3D Iso</button>
            <button class="btn btn-ghost btn-sm" data-cam="front">Front</button>
            <button class="btn btn-ghost btn-sm" data-cam="top">Top</button>
          </div>
        </div>

        <div id="stage-3d-wrap" class="stage-3d-wrap">
          <div class="stage-3d-grid"></div>
          <div id="scene-3d" class="scene-3d" style="transform: rotateX(${camRotX}deg) rotateY(${camRotY}deg);">
            ${lanes.map(lane => `
              <div class="lane-3d">
                ${lanes.length > 1 ? `<div class="lane-3d-label">${escapeHtml(lane.name)}</div>` : ''}
                <div class="lane-3d-row">
                  ${lane.items.map((n, i) => renderNode3D(n, i, node.id)).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div class="card-title">🔍 3D Component Inspector: ${escapeHtml(node.title)}</div>
          <span class="badge badge-success">Step ${nodeIdx + 1} of ${diag.nodes.length}</span>
        </div>
        <div class="grid grid-3">
          <div class="callout" style="margin:0;">
            <strong>What It Does</strong><br/>${escapeHtml(node.role)}
          </div>
          <div class="callout hinglish" style="margin:0;">
            <strong>Data Flow</strong><br/><code>${escapeHtml(node.flow)}</code>
            ${node.hinglish ? `<div style="margin-top:8px;"><strong>Hinglish:</strong> ${escapeHtml(node.hinglish)}</div>` : ''}
          </div>
          <div class="callout answer" style="margin:0;">
            <strong>Why It Exists</strong><br/>${escapeHtml(node.why)}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">📋 Point-by-Point Architecture Breakdown</div>
            <div class="card-sub">Click any point to focus its 3D block above</div>
          </div>
        </div>
        <div class="grid grid-2">
          ${diag.nodes.map((n, idx) => `
            <button class="point-card ${n.id === node.id ? 'active' : ''}" data-node="${n.id}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
                <strong style="font-size:13.5px;">${escapeHtml(n.title)}</strong>
                ${n.lane ? `<span class="badge badge-accent">${escapeHtml(n.lane.split('(')[0].trim())}</span>` : `<span class="badge badge-accent">Step ${idx + 1}</span>`}
              </div>
              <div style="font-size:13px; color:var(--text-soft); line-height:1.55;">${escapeHtml(n.role)}</div>
              ${n.hinglish ? `<div style="font-size:12.5px; color:var(--warning); margin-top:5px;">💡 ${escapeHtml(n.hinglish)}</div>` : ''}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const stage = el.querySelector('#stage-3d-wrap');
    const scene = el.querySelector('#scene-3d');
    let dragging = false;
    let startX = 0;
    let startY = 0;

    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.node-3d')) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = e.clientX;
      startY = e.clientY;
      camRotY = Math.max(-45, Math.min(45, camRotY + dx * 0.35));
      camRotX = Math.max(-10, Math.min(55, camRotX - dy * 0.35));
      if (scene) scene.style.transform = `rotateX(${camRotX}deg) rotateY(${camRotY}deg)`;
    });

    window.addEventListener('pointerup', () => {
      dragging = false;
    });

    el.querySelector('#next-node-btn').addEventListener('click', () => {
      const next = diag.nodes[(nodeIdx + 1) % diag.nodes.length];
      state.selectedNodeId = next.id;
      saveState();
      renderVisuals();
    });

    el.querySelector('#play-flow-btn').addEventListener('click', () => {
      if (flowTimer) {
        clearInterval(flowTimer);
        flowTimer = null;
        renderVisuals();
      } else {
        flowTimer = setInterval(() => {
          const curDiag = D.diagrams.find(d => d.id === state.selectedDiagramId) || D.diagrams[0];
          const curIdx = Math.max(0, curDiag.nodes.findIndex(n => n.id === state.selectedNodeId));
          const next = curDiag.nodes[(curIdx + 1) % curDiag.nodes.length];
          state.selectedNodeId = next.id;
          saveState();
          renderVisuals();
        }, 2500);
        renderVisuals();
      }
    });

    el.querySelectorAll('[data-cam]').forEach(b => {
      b.addEventListener('click', () => {
        if (b.dataset.cam === 'iso') { camRotX = 18; camRotY = -12; }
        else if (b.dataset.cam === 'front') { camRotX = 0; camRotY = 0; }
        else if (b.dataset.cam === 'top') { camRotX = 45; camRotY = 0; }
        scene.style.transform = `rotateX(${camRotX}deg) rotateY(${camRotY}deg)`;
      });
    });

    el.querySelectorAll('[data-diag]').forEach(b => {
      b.addEventListener('click', () => {
        if (flowTimer) { clearInterval(flowTimer); flowTimer = null; }
        state.selectedDiagramId = b.dataset.diag;
        const newDiag = D.diagrams.find(d => d.id === state.selectedDiagramId);
        state.selectedNodeId = newDiag.nodes[0].id;
        saveState();
        renderVisuals();
      });
    });

    el.querySelectorAll('[data-node]').forEach(g => {
      g.addEventListener('click', () => {
        state.selectedNodeId = g.dataset.node;
        saveState();
        renderVisuals();
      });
    });
  }

  // 6. 3 PROJECTS DEFENCE
  function renderProjects() {
    const el = document.getElementById('view-projects');
    el.innerHTML = `
      <div class="grid" style="gap:20px;">
        ${D.projects.map(p => `
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">${escapeHtml(p.title)}</div>
                <div class="card-sub">${escapeHtml(p.stack)}</div>
              </div>
              <span class="badge badge-p0">Senior Defence</span>
            </div>
            <p style="font-size:13.5px; margin-bottom:12px;"><strong>End-to-End Flow:</strong> <code>${escapeHtml(p.architecture)}</code></p>
            <div class="grid grid-2" style="margin-bottom:12px;">
              <div>
                <h4 style="font-size:13px; margin-bottom:8px; color:var(--accent-2);">Why Each Component vs. Alternatives</h4>
                <ul class="clean-list">
                  ${p.choices.map(c => `<li><strong>${escapeHtml(c.comp)}:</strong> ${escapeHtml(c.reason)}</li>`).join('')}
                </ul>
              </div>
              <div>
                <h4 style="font-size:13px; margin-bottom:8px; color:var(--warning);">Tough Interview Cross-Questions</h4>
                <ul class="clean-list">
                  ${p.crossQuestions.map(q => `<li>${escapeHtml(q)}</li>`).join('')}
                </ul>
              </div>
            </div>
            <div class="callout" style="margin:0;">
              <strong>Honesty &amp; Verification Rule:</strong> ${escapeHtml(p.honestyNote)}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 7. SYSTEM DESIGN ARENA
  function renderSysDesign() {
    const el = document.getElementById('view-sysdesign');
    el.innerHTML = `
      <div class="grid grid-2">
        ${D.systemDesigns.map((sd, idx) => `
          <div class="card">
            <div class="card-header">
              <div class="card-title">${idx + 1}. ${escapeHtml(sd.title)}</div>
              <span class="badge badge-accent">10-Step Blueprint</span>
            </div>
            <p style="font-size:13px; margin-bottom:8px;"><strong>1–2. Requirements:</strong> ${escapeHtml(sd.reqs)}</p>
            <p style="font-size:13px; margin-bottom:8px;"><strong>3–4. Architecture:</strong> ${escapeHtml(sd.arch)}</p>
            <p style="font-size:13px; margin-bottom:8px;"><strong>5. Schema / State:</strong> <code>${escapeHtml(sd.schema)}</code></p>
            <div class="callout hinglish" style="margin:0;">
              <strong>10. Key Trade-Off:</strong> ${escapeHtml(sd.tradeoffs)}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // 8. REAL INTERVIEWER MODE
  let showHint = false;
  let showEval = false;
  let userAnswerText = '';

  function renderInterviewer() {
    const el = document.getElementById('view-interviewer');
    const q = D.interviewBank[state.activeQuestionIdx % D.interviewBank.length];

    el.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <div class="card-title">🎙️ Real Senior Technical Interviewer</div>
            <div class="card-sub">One question at a time · Answer first before revealing the evaluation</div>
          </div>
          <div style="display:flex; gap:8px;">
            ${D.interviewBank.map((item, idx) => `
              <button class="btn btn-sm ${idx === state.activeQuestionIdx ? 'btn-primary' : 'btn-ghost'}" data-qidx="${idx}">Q${idx + 1} (${item.track})</button>
            `).join('')}
          </div>
        </div>

        <div class="callout answer" style="font-size:14.5px; font-weight:500;">
          <span class="badge badge-p0" style="margin-bottom:6px;">${escapeHtml(q.track)} · ${escapeHtml(q.level)}</span><br/>
          ${escapeHtml(q.question)}
        </div>

        <label style="display:block; font-size:13px; font-weight:600; margin:12px 0 6px;">Your Professional English Answer:</label>
        <textarea id="mock-answer-box" class="textarea" placeholder="Type your structured answer here (Architecture -> Internals -> Trade-offs -> Security)...">${escapeHtml(userAnswerText)}</textarea>

        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:12px;">
          <button id="btn-submit-mock" class="btn btn-primary">Submit &amp; Evaluate</button>
          <button id="btn-hint-hinglish" class="btn btn-ghost">💡 Hint in Hinglish</button>
          <button id="btn-idk" class="btn btn-ghost">🤷 I Don't Know (Explain Concept)</button>
        </div>

        ${showHint ? `
          <div class="callout hinglish" style="margin-top:14px;">
            <strong>Hinglish Mentor Hint:</strong> ${escapeHtml(q.hintHinglish)}
          </div>
        ` : ''}

        ${showEval ? `
          <div class="divider"></div>
          <h4 style="font-size:14.5px; margin-bottom:10px;">📊 Self-Evaluation Rubric (Rate Your Answer Honestly)</h4>
          <div class="grid grid-5" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px,1fr)); gap:10px; margin-bottom:14px;">
            ${['Technical Correctness', 'Conceptual Depth', 'Practical Understanding', 'Architecture Knowledge', 'English Communication'].map((dim, i) => `
              <div style="background:var(--bg); border:1px solid var(--border); padding:10px; border-radius:var(--radius-sm);">
                <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:4px;">${dim}</div>
                <input type="number" min="1" max="10" value="7" class="input rubric-score" data-ridx="${i}" style="padding:6px 8px;" />
              </div>
            `).join('')}
          </div>
          <button id="save-rubric-btn" class="btn btn-success btn-sm" style="margin-bottom:14px;">Save Scores to Dashboard</button>

          <div class="callout answer">
            <strong>Ideal Professional English Answer:</strong><br/>
            "${escapeHtml(q.idealAnswer)}"
          </div>

          <div class="callout" style="margin-top:10px;">
            <strong>🔥 Deeper Follow-Up Question:</strong><br/>
            ${escapeHtml(q.followUp)}
          </div>
        ` : ''}
      </div>
    `;

    el.querySelectorAll('[data-qidx]').forEach(b => {
      b.addEventListener('click', () => {
        state.activeQuestionIdx = Number(b.dataset.qidx);
        showHint = false;
        showEval = false;
        userAnswerText = '';
        saveState();
        renderInterviewer();
      });
    });

    el.querySelector('#mock-answer-box').addEventListener('input', (e) => {
      userAnswerText = e.target.value;
    });

    el.querySelector('#btn-hint-hinglish').addEventListener('click', () => {
      showHint = !showHint;
      renderInterviewer();
    });

    el.querySelector('#btn-submit-mock').addEventListener('click', () => {
      showEval = true;
      renderInterviewer();
    });

    el.querySelector('#btn-idk').addEventListener('click', () => {
      showHint = true;
      showEval = true;
      renderInterviewer();
    });

    const saveRubricBtn = el.querySelector('#save-rubric-btn');
    if (saveRubricBtn) {
      saveRubricBtn.addEventListener('click', () => {
        const scores = [...el.querySelectorAll('.rubric-score')].map(i => Math.min(10, Math.max(1, Number(i.value) || 7)));
        state.questionsAnswered += 1;
        state.depthScore = Math.round(((scores[0] + scores[1] + scores[2] + scores[3]) / 4) * 10) / 10;
        state.englishScore = scores[4];
        saveState();
        saveRubricBtn.textContent = '✓ Saved to Dashboard!';
      });
    }
  }

  // Init
  applyTheme();
  updateReadinessBadge();
  switchView(state.activeView || 'dashboard');
})();

