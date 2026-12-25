const appContent = document.getElementById("app-content");
const searchInput = document.getElementById("search-input");

// Home Screen (Description Box + 2-Column Subject Grid)
function goHome() {
  if (searchInput) searchInput.value = "";

  let tilesHtml = "";
  for (const subjectKey in gcseData) {
    const subject = gcseData[subjectKey];
    let boardsHtml = "";

    for (const boardKey in subject.boards) {
      const board = subject.boards[boardKey];
      boardsHtml += `
        <button class="board-pill" onclick="showBoardPage('${subjectKey}', '${boardKey}')">
          ${board.boardName}
        </button>
      `;
    }

    tilesHtml += `
      <div class="subject-tile">
        <div class="subject-title-btn">${subject.name}</div>
        <div class="board-pills">${boardsHtml}</div>
      </div>
    `;
  }

  appContent.innerHTML = `
    <div class="description-box">
      <p>Welcome to <strong>GCSE Revision</strong> — a distraction-free hub built to help you find specification-aligned notes, past papers, mark schemes, and high-yield videos faster. Pick your subject and exam board below, or search any topic at the top.</p>
    </div>
    <div class="subject-grid">
      ${tilesHtml}
    </div>
  `;
  window.scrollTo(0, 0);
}

// Dedicated "How to revise" Page (from wireframe)
function showHowToRevise() {
  if (searchInput) searchInput.value = "";

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← Back to Subjects</button>
    <h2 style="margin-top:0;">How to revise</h2>

    <div class="description-box">
      <p>Top-band (Grade 7–9) students do not rely on passive re-reading or highlighting. Effective revision forces your brain to retrieve information and trains you to write in exact mark-scheme language.</p>
    </div>

    <div class="grid">
      <div class="card">
        <h3>1. Active Recall & Blurting</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Pick one subtopic, close your notes, and write everything you know on a blank sheet. Open the Grade 7–9 notes on this site and fill in missing points in a different colour.</p>
      </div>
      <div class="card">
        <h3>2. Past Papers & Mark Schemes</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Complete PMT topic questions under timed conditions. Mark strictly using the official mark scheme—highlight exact phrases underlined or bolded by examiners.</p>
      </div>
      <div class="card">
        <h3>3. Spaced Repetition</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Revisit weak subtopics after 1 day, 3 days, 7 days, and 21 days. Spend 80% of your time on Red/Amber topics rather than topics you already find comfortable.</p>
      </div>
      <div class="card">
        <h3>4. Use Your Specification</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Every exam question is written directly from your exam board's specification. Use the links on each subject page to treat every bullet point as a checklist.</p>
      </div>
    </div>
  `;
  window.scrollTo(0, 0);
}

// Live Search Across All Subjects, Boards & Subtopics
function handleSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    goHome();
    return;
  }

  let resultsHtml = "";
  for (const subjectKey in gcseData) {
    const subject = gcseData[subjectKey];
    for (const boardKey in subject.boards) {
      const board = subject.boards[boardKey];
      board.papers.forEach((paper, pIndex) => {
        paper.subtopics.forEach((sub, sIndex) => {
          const matchText = `${subject.name} ${board.boardName} ${paper.paperName} ${sub.title} ${sub.notes.join(" ")}`.toLowerCase();
          if (matchText.includes(q)) {
            resultsHtml += `
              <button class="subtopic-btn" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex}, ${sIndex})">
                <strong>${sub.title}</strong> — <span style="color: var(--muted);">${subject.name} (${board.boardName}) • ${paper.paperName}</span> →
              </button>
            `;
          }
        });
      });
    }
  }

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← Clear Search</button>
    <h2 style="margin-top:0;">Search Results for "${query}"</h2>
    <div class="card">
      ${resultsHtml || `<p style="color: var(--muted); margin: 0;">No matching subtopics found. Try searching a keyword like "Cell", "Quadratics", "Cold War", or "Electricity".</p>`}
    </div>
  `;
}

// Subject & Exam Board Page
function showBoardPage(subjectKey, boardKey) {
  const subject = gcseData[subjectKey];
  const board = subject.boards[boardKey];

  let papersHtml = "";
  board.papers.forEach((paper, pIndex) => {
    let subtopicsHtml = "";
    paper.subtopics.forEach((sub, sIndex) => {
      subtopicsHtml += `
        <button class="subtopic-btn" onclick="showSubtopicPage('${subjectKey}', '${boardKey}', ${pIndex}, ${sIndex})">
          ${sub.title} →
        </button>
      `;
    });

    papersHtml += `
      <div class="card">
        <h3>${paper.paperName}</h3>
        <p style="color: var(--muted); font-size: 0.88rem;">${paper.details}</p>
        ${subtopicsHtml}
      </div>
    `;
  });

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← Back to Subjects</button>
    <h2 style="margin-top:0;">${subject.name} — ${board.boardName}</h2>
    
    <div class="card" style="margin-bottom: 1.5rem;">
      <h3>Past Papers, Mark Schemes & Specification</h3>
      <p style="color: var(--muted); font-size: 0.92rem;">Download full past papers and examiner reports directly from ${board.boardName}.</p>
      <a class="resource-link" href="${board.pastPapersUrl}" target="_blank">Past Papers & Mark Schemes ↗</a>
      <a class="resource-link" href="${board.specUrl}" target="_blank">Official Specification ↗</a>
    </div>

    <div class="grid">
      ${papersHtml}
    </div>
  `;
  window.scrollTo(0, 0);
}

// Individual Subtopic Page
function showSubtopicPage(subjectKey, boardKey, pIndex, sIndex) {
  const subject = gcseData[subjectKey];
  const board = subject.boards[boardKey];
  const paper = board.papers[pIndex];
  const sub = paper.subtopics[sIndex];

  const notesList = sub.notes.map(point => `<li>${point}</li>`).join("");

  appContent.innerHTML = `
    <button class="back-btn" onclick="showBoardPage('${subjectKey}', '${boardKey}')">← Back to ${subject.name} (${board.boardName})</button>
    <h2 style="margin-top:0;">${sub.title}</h2>
    <p style="color: var(--muted); font-size: 0.92rem;">${subject.name} • ${board.boardName} • ${paper.paperName}</p>

    <div class="card" style="margin-bottom: 1.25rem;">
      <h3>Grade 7–9 High-Yield Notes</h3>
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
  `;
  window.scrollTo(0, 0);
}

goHome();
