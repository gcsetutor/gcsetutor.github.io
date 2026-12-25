const navContainer = document.getElementById("subject-nav");
const appContent = document.getElementById("app-content");

function initNav() {
  navContainer.innerHTML = "";
  for (const subjectKey in gcseData) {
    const subject = gcseData[subjectKey];
    const dropdown = document.createElement("div");
    dropdown.className = "dropdown";

    const btn = document.createElement("button");
    btn.className = "dropbtn";
    btn.textContent = subject.name + " ▾";

    const dropdownContent = document.createElement("div");
    dropdownContent.className = "dropdown-content";

    for (const boardKey in subject.boards) {
      const boardBtn = document.createElement("button");
      boardBtn.textContent = subject.boards[boardKey].boardName;
      boardBtn.onclick = () => showBoardPage(subjectKey, boardKey);
      dropdownContent.appendChild(boardBtn);
    }

    dropdown.appendChild(btn);
    dropdown.appendChild(dropdownContent);
    navContainer.appendChild(dropdown);
  }
}

function goHome() {
  appContent.innerHTML = `
    <div class="card" style="margin-bottom: 1.5rem;">
      <h3>How to Reach Grades 7–9</h3>
      <p style="color: var(--muted);">Select a subject and exam board from the bar above. Every subtopic is mapped to your specification so you can revise with active recall instead of passive reading.</p>
    </div>
    <div class="grid">
      <div class="card">
        <h3>1. Active Recall (Blurting)</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Close your notes and write down everything you remember on a blank page, then fill in the gaps in a different colour using the specification.</p>
      </div>
      <div class="card">
        <h3>2. Mark Scheme Language</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Examiners look for exact keywords. Complete topic questions under timed conditions and study the exact phrasing in the mark scheme.</p>
      </div>
      <div class="card">
        <h3>3. Target Weak Areas</h3>
        <p style="color: var(--muted); font-size: 0.92rem;">Spend 80% of your revision time on red/amber subtopics rather than reviewing content you already know.</p>
      </div>
    </div>
  `;
}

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
    <button class="back-btn" onclick="goHome()">← Home</button>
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
initNav();
