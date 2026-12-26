const appContent = document.getElementById("app-content");
const sidebarTree = document.getElementById("sidebar-tree");
const sidebar = document.getElementById("sidebar");
const searchInput = document.getElementById("search-input");
const themeToggleBtn = document.getElementById("theme-toggle");

function initTheme() {
  const savedTheme = localStorage.getItem("gcseTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggleBtn.textContent = "🌙 Dark";
  } else {
    themeToggleBtn.textContent = "☀️ Light";
  }
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  localStorage.setItem("gcseTheme", isLight ? "light" : "dark");
  themeToggleBtn.textContent = isLight ? "🌙 Dark" : "☀️ Light";
}

function toggleSidebar() {
  sidebar.classList.toggle("mobile-open");
}

function buildSidebar(activeSubject = "", activeBoard = "") {
  sidebarTree.innerHTML = "";
  for (const subjectKey in gcseData) {
    const subject = gcseData[subjectKey];
    const group = document.createElement("div");
    group.className = "side-subject-group";

    const subBtn = document.createElement("button");
    subBtn.className = "side-subject-btn";
    subBtn.innerHTML = `<span>${subject.name}</span><span>▾</span>`;

    const boardList = document.createElement("div");
    boardList.className = "side-boards" + (subjectKey === activeSubject ? " open" : "");

    subBtn.onclick = () => {
      boardList.classList.toggle("open");
    };

    for (const boardKey in subject.boards) {
      const board = subject.boards[boardKey];
      const bBtn = document.createElement("button");
      bBtn.className = "side-board-btn" + (subjectKey === activeSubject && boardKey === activeBoard ? " active" : "");
      bBtn.textContent = board.boardName;
      bBtn.onclick = () => {
        sidebar.classList.remove("mobile-open");
        showBoardPage(subjectKey, boardKey);
      };
      boardList.appendChild(bBtn);
    }

    group.appendChild(subBtn);
    group.appendChild(boardList);
    sidebarTree.appendChild(group);
  }
}

function goHome() {
  if (searchInput) searchInput.value = "";
  buildSidebar();

  let cardsHtml = "";
  for (const subjectKey in gcseData) {
    const subject = gcseData[subjectKey];
    let chipsHtml = "";
    for (const boardKey in subject.boards) {
      const board = subject.boards[boardKey];
      chipsHtml += `
        <button class="board-chip" onclick="showBoardPage('${subjectKey}', '${boardKey}')">
          ${board.boardName}
        </button>
      `;
    }

    cardsHtml += `
      <div class="subject-card">
        <h3 style="margin:0 0 0.4rem 0;">${subject.name}</h3>
        <p style="color: var(--muted); font-size: 0.86rem; margin: 0 0 0.6rem 0;">Select your exam board:</p>
        <div>${chipsHtml}</div>
      </div>
    `;
  }

  appContent.innerHTML = `
    <div class="banner-card">
      <h2 style="margin:0 0 0.4rem 0;">GCSE Top-Band Revision Hub</h2>
      <p style="color: var(--muted); margin:0;">Specification-aligned notes, PMT topic questions, past papers, and high-yield videos for Grades 7–9.</p>
    </div>
    <div class="grid">${cardsHtml}</div>
  `;
  window.scrollTo(0, 0);
}

function showHowToRevise() {
  if (searchInput) searchInput.value = "";
  buildSidebar();

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← Back to Courses</button>
    <h2>How to Revise Effectively (Grades 7–9)</h2>
    <div class="grid">
      <div class="card"><h3>1. Active Recall</h3><p style="color: var(--muted); font-size: 0.92rem;">Blurting topics from memory before checking your notes.</p></div>
      <div class="card"><h3>2. Mark Schemes</h3><p style="color: var(--muted); font-size: 0.92rem;">Practise timed PMT questions and mirror examiner keywords.</p></div>
      <div class="card"><h3>3. Specification Check</h3><p style="color: var(--muted); font-size: 0.92rem;">Traffic-light your spec and focus 80% of time on weak areas.</p></div>
      <div class="card"><h3>4. Spaced Repetition</h3><p style="color: var(--muted); font-size: 0.92rem;">Revisit tough subtopics after 1, 3, 7, and 21 days.</p></div>
    </div>
  `;
  window.scrollTo(0, 0);
}

function handleSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) return goHome();

  let resultsHtml = "";
  for (const subjectKey in gcseData) {
    const subject = gcseData[subjectKey];
    for (const boardKey in subject.boards) {
      const board = subject.boards[boardKey];
      board.papers.forEach((paper, pIndex) => {
        paper.subtopics.forEach((sub, sIndex) => {
          const text = `${subject.name} ${board.boardName} ${paper.paperName} ${sub.title} ${sub.notes.join(" ")}`.toLowerCase();
          if (text.includes(q)) {
            resultsHtml += `
              <button class="subtopic-row" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex}, ${sIndex})">
                <span><strong>${sub.title}</strong> — <span style="color:var(--muted);">${subject.name} (${board.boardName})</span></span>
                <span>→</span>
              </button>
            `;
          }
        });
      });
    }
  }

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← Clear Search</button>
    <h2>Search Results for "${query}"</h2>
    <div class="card">${resultsHtml || `<p style="color:var(--muted); margin:0;">No matching subtopics found.</p>`}</div>
  `;
}

function showBoardPage(subjectKey, boardKey) {
  buildSidebar(subjectKey, boardKey);
  const subject = gcseData[subjectKey];
  const board = subject.boards[boardKey];

  let papersHtml = "";
  board.papers.forEach((paper, pIndex) => {
    let subtopicsHtml = "";
    paper.subtopics.forEach((sub, sIndex) => {
      subtopicsHtml += `
        <button class="subtopic-row" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex}, ${sIndex})">
          <span>${sub.title}</span>
          <span>→</span>
        </button>
      `;
    });

    papersHtml += `
      <div class="card">
        <h3>${paper.paperName}</h3>
        <p style="color: var(--muted); font-size: 0.88rem; margin-top:-0.4rem;">${paper.details}</p>
        ${subtopicsHtml}
      </div>
    `;
  });

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← All Courses</button>
    <h2 style="margin-top:0;">${subject.name} — ${board.boardName}</h2>
    
    <div class="card">
      <h3>Past Papers, Mark Schemes & Specification</h3>
      <p style="color: var(--muted); font-size: 0.92rem;">Access official past papers, mark schemes, and examiner reports for ${board.boardName}.</p>
      <a class="resource-link" href="${board.pastPapersUrl}" target="_blank">Past Papers & Mark Schemes ↗</a>
      <a class="resource-link" href="${board.specUrl}" target="_blank">Official Specification ↗</a>
    </div>

    <div class="grid">${papersHtml}</div>
  `;
  window.scrollTo(0, 0);
}

function showSubtopicPage(subjectKey, boardKey, pIndex, sIndex) {
  buildSidebar(subjectKey, boardKey);
  const subject = gcseData[subjectKey];
  const board = subject.boards[boardKey];
  const paper = board.papers[pIndex];
  const sub = paper.subtopics[sIndex];
  const notesList = sub.notes.map(point => `<li>${point}</li>`).join("");

  let prevBtn = `<span></span>`;
  let nextBtn = `<span></span>`;

  if (sIndex > 0) {
    prevBtn = `<button class="step-btn" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex}, ${sIndex - 1})">← Previous Subtopic</button>`;
  } else if (pIndex > 0) {
    const prevPaper = board.papers[pIndex - 1];
    prevBtn = `<button class="step-btn" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex - 1}, ${prevPaper.subtopics.length - 1})">← Previous Paper</button>`;
  }

  if (sIndex < paper.subtopics.length - 1) {
    nextBtn = `<button class="step-btn" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex}, ${sIndex + 1})">Next Subtopic →</button>`;
  } else if (pIndex < board.papers.length - 1) {
    nextBtn = `<button class="step-btn" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex + 1}, 0)">Next Paper →</button>`;
  }

  appContent.innerHTML = `
    <button class="back-btn" onclick="showBoardPage('${subjectKey}', '${boardKey}')">← Back to ${subject.name} (${board.boardName})</button>
    <h2 style="margin:0 0 0.25rem 0;">${sub.title}</h2>
    <p style="color: var(--muted); font-size: 0.9rem; margin-top:0;">${subject.name} • ${board.boardName} • ${paper.paperName}</p>

    <div class="card">
      <h3>Grade 7–9 High-Yield Revision Notes</h3>
      <ul>${notesList}</ul>
    </div>

    <div class="grid">
      <div class="card">
        <h3>Topic Exam Questions (PMT)</h3>
        <p style="color: var(--muted); font-size: 0.9rem;">Practise exam-style questions for <strong>${sub.title}</strong> and check the mark scheme.</p>
        <a class="resource-link" href="${sub.pmtUrl}" target="_blank">Open PMT Questions ↗</a>
      </div>

      <div class="card">
        <h3>Video Revision</h3>
        <p style="color: var(--muted); font-size: 0.9rem;">Watch a concise explanation before doing your active recall blurting.</p>
        <a class="resource-link" href="${sub.videoUrl}" target="_blank">${sub.videoLabel} ↗</a>
      </div>
    </div>

    <div class="step-nav">${prevBtn}${nextBtn}</div>
  `;
  window.scrollTo(0, 0);
}

initTheme();
goHome();
