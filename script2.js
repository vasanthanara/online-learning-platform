// Initialize course progress and scores
let progress = [];
let scores = {}; // Store quiz scores by course title

// Start course and show video player
function startCourse(title, videoPath) {
  document.getElementById('courseTitle').innerText = title;
  const player = document.getElementById('videoPlayer');
  player.src = videoPath;
  player.load();
  document.getElementById('player').style.display = 'block';
  resetQuizUI();
}

// Mark lesson complete and update progress
function completeLesson() {
  const title = document.getElementById('courseTitle').innerText;
  if (!progress.includes(title)) {
    progress.push(title);
    updateProgress();
  }
  alert("Lesson marked as complete. Proceed to quiz.");
}

// Update user progress in the UI
function updateProgress() {
  const list = document.getElementById('progressList');
  list.innerHTML = '';
  progress.forEach(p => {
    const li = document.createElement('li');
    const score = scores[p] !== undefined ? ` - Score: ${scores[p]}%` : '';
    li.innerText = p + score;
    list.appendChild(li);
  });
  if (progress.length >= 3) {
    document.getElementById('certificate').style.display = 'block';
  }
}

// Handle quiz answer selection and scoring
function checkAnswer(elem, correct) {
  const title = document.getElementById('courseTitle').innerText;
  const answers = elem.parentNode.querySelectorAll('li');
  answers.forEach(li => li.style.pointerEvents = 'none'); // Disable further attempts

  if (correct) {
    elem.style.backgroundColor = 'lightgreen';
    scores[title] = 100;
    alert("Correct answer! Score: 100%");
  } else {
    elem.style.backgroundColor = 'lightcoral';
    scores[title] = 0;
    alert("Wrong answer. Score: 0%. Try again next time.");
  }
  updateProgress();
}

// Reset quiz UI for next lesson
function resetQuizUI() {
  const answers = document.querySelectorAll('#quizSection li');
  answers.forEach(li => {
    li.style.backgroundColor = '';
    li.style.pointerEvents = 'auto';
  });
}

// Generate and download certificate
function downloadCertificate() {
  const element = document.createElement('a');
  const blob = new Blob([
    'Certificate of Completion\n\nThis is to certify that you have completed the course during your internship at CodTech.\n\nDate: 2025-09-30'
  ], { type: 'text/plain' });
  element.href = URL.createObjectURL(blob);
  element.download = "CodTech_Certificate.txt";
  document.body.appendChild(element);
  element.click();
}
