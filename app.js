const navContainer = document.getElementById("subject-nav");
const appContent = document.getElementById("app-content");

// Build the navigation bar with exam board dropdowns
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

// Return to Home screen
function goHome() {
  appContent.innerHTML = `
    <section class="card">
      <h2>How to Use This Site for Grades 7–9</h2>
      <p>Choose your subject and exam board from the menu above. Every subject is broken down by paper and specification subtopic so you can target weak areas using active recall, past papers, and mark schemes.</p>
    </section>
  `;
}

// Show Exam Board Page (Past Papers + Papers & Subtopics)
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
        <p style="color: var(--muted); font-size: 0.9rem;">${paper.details}</p>
        ${subtopicsHtml}
      </div>
    `;
  });

  appContent.innerHTML = `
    <button class="back-btn" onclick="goHome()">← Back to Home</button>
    <h2>${subject.name} (${board.boardName})</h2>
    
    <div class="card" style="margin-bottom: 1.5rem;">
      <h3>Official Past Papers, Mark Schemes & Specification</h3>
      <p>Always practise under timed conditions and mark your work strictly using the official mark scheme keywords.</p>
      <a class="resource-link" href="${board.pastPapersUrl}" target="_blank">Official Past Papers & Mark Schemes ↗</a>
      <a class="resource-link" href="${board.specUrl}" target="_blank">Official Specification ↗</a>
    </div>

    <h3>Papers & Specification Subtopics</h3>
    <div class="grid">
      ${papersHtml}
    </div>
  `;
  window.scrollTo(0, 0);
}

// Show Individual Subtopic Page (Notes + PMT Questions + Videos)
function showSubtopicPage(subjectKey, boardKey, pIndex, sIndex) {
  const subject = gcseData[subjectKey];
  const board = subject.boards[boardKey];
  const paper = board.papers[pIndex];
  const sub = paper.subtopics[sIndex];

  const notesList = sub.notes.map(point => `<li>${point}</li>`).join("");

  appContent.innerHTML = `
    <button class="back-btn" onclick="showBoardPage('${subjectKey}', '${boardKey}')">← Back to ${subject.name} (${board.boardName})</button>
    <h2>${sub.title}</h2>
    <p style="color: var(--muted); font-weight: 600;">${subject.name} • ${board.boardName} • ${paper.paperName}</p>

    <div class="card" style="margin-bottom: 1.25rem;">
      <h3>Top-Band (Grade 7–9) Key Revision Notes</h3>
      <ul>${notesList}</ul>
    </div>

    <div class="grid">
      <div class="card">
        <h3>Topic Exam Questions & Mark Schemes</h3>
        <p>Complete exam-style questions specifically for <strong>${sub.title}</strong> and check the exact mark scheme phrasing.</p>
        <a class="resource-link" href="${sub.pmtUrl}" target="_blank">Open PMT Topic Questions ↗</a>
      </div>

      <div class="card">
        <h3>Recommended Video Revision</h3>
        <p>Watch concise, spec-aligned explanations before doing your active recall blurting.</p>
        <a class="resource-link" href="${sub.videoUrl}" target="_blank">${sub.videoLabel} ↗</a>
      </div>
    </div>
  `;
  window.scrollTo(0, 0);
}

initNav();
