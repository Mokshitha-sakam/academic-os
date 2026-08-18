// State Management
const STORAGE_KEY = 'academic_os_state';

// Default data structures to populate on first run
const DEFAULT_COURSES = [
  { id: 'la', name: 'Linear Algebra', faculty: 'Dr. Sarah Vance', credits: 4, type: 'theory', syllabus: ['Vector Spaces', 'Linear Transformations', 'Eigenvalues & Eigenvectors', 'Orthogonality', 'Symmetric Matrices'], completedTopics: ['Vector Spaces'], attendance: { attended: 12, total: 12 } },
  { id: 'wt', name: 'Web Technology and Internet Programming', faculty: 'Prof. Alan Turing', credits: 4, type: 'theory', syllabus: ['HTML5 & CSS3', 'JavaScript & DOM', 'HTTP Protocol & REST API', 'NodeJS & Express', 'Databases & Web Security'], completedTopics: ['HTML5 & CSS3', 'JavaScript & DOM'], attendance: { attended: 10, total: 11 } },
  { id: 'daa', name: 'Design and Analysis of Algorithms', faculty: 'Dr. Donald Knuth', credits: 4, type: 'theory', syllabus: ['Asymptotic Analysis', 'Divide and Conquer', 'Greedy Algorithms', 'Dynamic Programming', 'NP-Completeness'], completedTopics: ['Asymptotic Analysis'], attendance: { attended: 9, total: 10 } },
  { id: 'fde', name: 'Foundations of Data Engineering', faculty: 'Prof. Grace Hopper', credits: 4, type: 'theory', syllabus: ['Data Modeling & Relational Algebra', 'SQL & Query Optimization', 'NoSQL Databases', 'ETL Pipelines', 'Big Data Architectures (Spark/Hadoop)'], completedTopics: ['Data Modeling & Relational Algebra'], attendance: { attended: 11, total: 11 } },
  { id: 'ies', name: 'Intelligent Embedded Systems', faculty: 'Dr. James Gosling', credits: 3, type: 'theory', syllabus: ['Embedded C & Architectures', 'Real-Time Operating Systems (RTOS)', 'Sensor Interfaces & ADC', 'IoT Communication Protocols', 'Edge AI & TinyML'], completedTopics: ['Embedded C & Architectures'], attendance: { attended: 8, total: 9 } },
  { id: 'eta', name: 'Emerging Tools and Applications', faculty: 'Dr. Yann LeCun', credits: 3, type: 'theory', syllabus: ['Git & GitHub Advanced', 'Docker & Containerization', 'CI/CD Pipelines', 'Cloud Deployments (AWS/GCP)', 'Kubernetes Orchestration'], completedTopics: ['Git & GitHub Advanced'], attendance: { attended: 9, total: 9 } },
  { id: 'ic7', name: 'Interdisciplinary Core 7', faculty: 'Prof. Margaret Hamilton', credits: 3, type: 'theory', syllabus: ['Systems Engineering', 'Human-Computer Interaction', 'Technical Communication', 'Project Management', 'Ethics in Tech'], completedTopics: ['Systems Engineering'], attendance: { attended: 10, total: 10 } },
  // Labs
  { id: 'daa-lab', name: 'Design and Analysis of Algorithms (Lab)', faculty: 'Dr. Donald Knuth', credits: 1, type: 'lab', syllabus: ['Divide & Conquer Code', 'Greedy Algorithm Code', 'Dynamic Programming Code', 'Graph Algorithms Code'], completedTopics: ['Divide & Conquer Code'], attendance: { attended: 3, total: 3 } },
  { id: 'ies-lab', name: 'Intelligent Embedded Systems (Lab)', faculty: 'Dr. James Gosling', credits: 1, type: 'lab', syllabus: ['Microcontroller LED & Interrupts', 'RTOS Task Scheduling', 'ADC Interface Sensor Read', 'TinyML Edge Deployment'], completedTopics: ['Microcontroller LED & Interrupts'], attendance: { attended: 3, total: 3 } },
  { id: 'fde-lab', name: 'Foundations of Data Engineering (Lab)', faculty: 'Prof. Grace Hopper', credits: 1, type: 'lab', syllabus: ['SQL Schema & Queries', 'ETL Pipeline Scripting', 'Spark DataFrame Processing', 'NoSQL Database Operations'], completedTopics: ['SQL Schema & Queries'], attendance: { attended: 4, total: 4 } },
  { id: 'eta-lab', name: 'Emerging Tools and Applications (Lab)', faculty: 'Dr. Yann LeCun', credits: 1, type: 'lab', syllabus: ['Dockerizing Web Applications', 'Creating CI/CD Workflows', 'Deploying to Cloud Platform'], completedTopics: ['Dockerizing Web Applications'], attendance: { attended: 3, total: 3 } }
];

const DEFAULT_STATE = {
  courses: DEFAULT_COURSES,
  journalEntries: [
    {
      date: '2026-08-17',
      courseId: 'la',
      whatHappened: 'Completed today\'s class. Studied orthogonality & projection matrices.',
      topicsCompleted: 'Orthogonality',
      notesWritten: true,
      homeworkAssigned: 'Solve Linear Algebra problems 1-10.',
      workFinished: 'Solved problem 1, 2 and 3.',
      isTestAnnounced: true,
      revisedToday: true,
      studyDuration: 60,
      doubts: 'Need to review QR Decomposition derivation.',
      tomorrowGoals: 'Revise projection matrices and finish homework.'
    },
    {
      date: '2026-08-18',
      courseId: 'wt',
      whatHappened: 'Learned about Event delegation and bubbling in DOM elements.',
      topicsCompleted: 'JavaScript & DOM',
      notesWritten: true,
      homeworkAssigned: 'Build a small event listener app.',
      workFinished: 'Completed prototype.',
      isTestAnnounced: false,
      revisedToday: true,
      studyDuration: 90,
      doubts: 'Why does e.stopPropagation run into issues in older browsers?',
      tomorrowGoals: 'Practice Node.js event emitter module.'
    }
  ],
  weeklyPlanner: {
    'Monday': [
      { id: 'wp-1', type: 'class', title: 'Linear Algebra Class', time: '09:00 - 10:30', done: true },
      { id: 'wp-2', type: 'revision', title: 'Revise Orthogonal projections', time: '', done: true }
    ],
    'Tuesday': [
      { id: 'wp-3', type: 'class', title: 'Web Technology Class', time: '10:45 - 12:15', done: true },
      { id: 'wp-4', type: 'class', title: 'DAA Lab Session', time: '14:00 - 16:30', done: true },
      { id: 'wp-5', type: 'study', title: 'Solve dynamic programming problem set', time: '', done: false }
    ],
    'Wednesday': [
      { id: 'wp-6', type: 'class', title: 'Data Engineering Class', time: '09:00 - 10:30', done: false },
      { id: 'wp-7', type: 'assignment', title: 'Finish Web Tech HTML assignment', time: '', done: false }
    ],
    'Thursday': [
      { id: 'wp-8', type: 'class', title: 'Intelligent Embedded Systems Class', time: '13:00 - 14:30', done: false },
      { id: 'wp-9', type: 'revision', title: 'Review Embedded C bits logic', time: '', done: false }
    ],
    'Friday': [
      { id: 'wp-10', type: 'class', title: 'Emerging Tools Lecture', time: '10:45 - 12:15', done: false },
      { id: 'wp-11', type: 'test', title: 'Prepare for Algorithms Weekly Test', time: '', done: false }
    ],
    'Saturday': [
      { id: 'wp-12', type: 'study', title: 'Work on Interdisciplinary Project', time: '', done: false },
      { id: 'wp-13', type: 'revision', title: 'Revise Web Tech express routing', time: '', done: false }
    ],
    'Sunday': [
      { id: 'wp-14', type: 'personal', title: 'Plan next week classes & organize repository', time: '', done: false }
    ]
  },
  assignments: [
    { id: 'a-1', title: 'Matrix Eigenvalues & Eigenvectors Practice Sheet', courseId: 'la', dateAssigned: '2026-08-12', deadline: '2026-08-20', priority: 'High', status: 'In progress', submissionStatus: 'Not submitted' },
    { id: 'a-2', title: 'Interactive Responsive Dashboard HTML/CSS', courseId: 'wt', dateAssigned: '2026-08-08', deadline: '2026-08-16', priority: 'Medium', status: 'Completed', submissionStatus: 'Submitted' },
    { id: 'a-3', title: 'Dynamic Programming LCS & Edit Distance Solutions', courseId: 'daa', dateAssigned: '2026-08-15', deadline: '2026-08-25', priority: 'High', status: 'Not started', submissionStatus: 'Not submitted' },
    { id: 'a-4', title: 'ETL Pipeline Schema Design & Normalization', courseId: 'fde', dateAssigned: '2026-08-14', deadline: '2026-08-28', priority: 'High', status: 'In progress', submissionStatus: 'Not submitted' }
  ],
  tests: [
    { id: 't-1', title: 'Linear Algebra Orthogonality Quiz', courseId: 'la', date: '2026-08-25', preparationStatus: 'Preparing', topicsToRevise: 'Inner products, projection onto line, Gram-Schmidt orthogonalization', marksObtained: null },
    { id: 't-2', title: 'Asymptotic Complexity Quiz 1', courseId: 'daa', date: '2026-08-16', preparationStatus: 'Ready', topicsToRevise: 'Big-O notation, master theorem, recursion tree analysis', marksObtained: 92 },
    { id: 't-3', title: 'SQL & Query Processing Midterm', courseId: 'fde', date: '2026-08-30', preparationStatus: 'Not started', topicsToRevise: 'SQL query optimization, physical operators, indexing strategies', marksObtained: null }
  ],
  labs: [
    { id: 'l-1', courseId: 'daa-lab', expNum: 1, title: 'Implement Heap Sort and track swap comparisons', codeCompleted: true, recordWritten: true, submitted: true, facultyFeedback: 'Clean modular implementation.' },
    { id: 'l-2', courseId: 'daa-lab', expNum: 2, title: 'Implement Quick Sort with median-of-three pivot', codeCompleted: true, recordWritten: true, submitted: false, facultyFeedback: '' },
    { id: 'l-3', courseId: 'ies-lab', expNum: 1, title: 'GPIO manipulation & interrupt service routine implementation', codeCompleted: true, recordWritten: false, submitted: false, facultyFeedback: '' },
    { id: 'l-4', courseId: 'fde-lab', expNum: 1, title: 'DDL operations & Schema normalization constraints', codeCompleted: true, recordWritten: true, submitted: true, facultyFeedback: 'Normalized schemas match guidelines.' }
  ],
  notes: [
    {
      id: 'n-1',
      courseId: 'la',
      title: 'Orthogonality & Projections',
      content: '### Key Concepts\n- Vectors $u$ and $v$ are orthogonal if $u \\cdot v = 0$.\n- A set of vectors is orthogonal if all pairs are orthogonal.\n- Projections formula: $\\text{proj}_u y = \\frac{y \\cdot u}{u \\cdot u} u$\n\n### Application to Gram-Schmidt\nUsed to generate an orthonormal basis from any basis: \n1. $v_1 = x_1$\n2. $v_2 = x_2 - \\text{proj}_{v_1} x_2$',
      timestamp: '2026-08-17T15:00:00.000Z'
    },
    {
      id: 'n-2',
      courseId: 'wt',
      title: 'DOM Event Propagation Model',
      content: '### Phases of Event Propagation\n1. **Capturing phase**: The event goes down to the element.\n2. **Target phase**: The event reaches the target element.\n3. **Bubbling phase**: The event bubbles up from the element.\n\n### Code Snippet\n```javascript\nelement.addEventListener("click", (e) => {\n  e.stopPropagation(); // Stops bubbling up\n  e.preventDefault();  // Cancels browser default behavior\n}, false);\n```',
      timestamp: '2026-08-18T10:30:00.000Z'
    }
  ],
  stickyNotes: [
    { id: 'sn-1', text: 'Revise Web Tech Express routing guidelines for Friday class.', x: 40, y: 120, color: 'bg-yellow-100 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-900/50' },
    { id: 'sn-2', text: 'Ask Dr. Sarah Vance about the extra credits assignment submission portal.', x: 260, y: 150, color: 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 border-indigo-200 dark:border-indigo-900/50' }
  ],
  settings: {
    semesterStart: '2026-08-01',
    semesterEnd: '2026-12-15',
    dailyTargetHours: 3,
    theme: 'light'
  }
};

let appState = {};
let activeView = 'dashboard';
let charts = {};

// Helper functions for loading and saving state
function loadState() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState();
  } else {
    try {
      appState = JSON.parse(data);
      // Merge in any missing defaults if updates are done
      if (!appState.courses) appState.courses = DEFAULT_COURSES;
      if (!appState.settings) appState.settings = DEFAULT_STATE.settings;
      if (!appState.weeklyPlanner) appState.weeklyPlanner = DEFAULT_STATE.weeklyPlanner;
      if (!appState.stickyNotes) appState.stickyNotes = DEFAULT_STATE.stickyNotes;
    } catch (e) {
      console.error('Failed to parse localStorage data. Reverting to default.', e);
      appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
      saveState();
    }
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

// Router Navigation
function navigateTo(viewId) {
  // Hide all screens
  document.querySelectorAll('.app-view').forEach(view => {
    view.classList.add('hidden');
  });
  
  // Show active screen
  const targetView = document.getElementById(`${viewId}-view`);
  if (targetView) {
    targetView.classList.remove('hidden');
  }

  // Manage navigation link highlights
  document.querySelectorAll('[data-target]').forEach(link => {
    const target = link.getAttribute('data-target');
    if (target === viewId) {
      link.classList.add('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-950/40', 'dark:text-indigo-400');
      link.classList.remove('text-slate-600', 'dark:text-slate-400', 'hover:bg-slate-50', 'dark:hover:bg-slate-800/40');
    } else {
      link.classList.remove('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-950/40', 'dark:text-indigo-400');
      link.classList.add('text-slate-600', 'dark:text-slate-400', 'hover:bg-slate-50', 'dark:hover:bg-slate-800/40');
    }
  });

  activeView = viewId;
  
  // Clean up existing charts before re-rendering views that need them
  destroyCharts();

  // Render view-specific content
  if (viewId === 'dashboard') renderDashboard();
  else if (viewId === 'journal') renderJournal();
  else if (viewId === 'planner') renderPlanner();
  else if (viewId === 'courses') renderCourses();
  else if (viewId === 'assignments') renderAssignments();
  else if (viewId === 'tests') renderTests();
  else if (viewId === 'labs') renderLabs();
  else if (viewId === 'notes') renderNotes();
  else if (viewId === 'analytics') renderAnalytics();
  else if (viewId === 'calendar') renderCalendar();
  else if (viewId === 'settings') renderSettings();
}

// Destroy all charts to prevent canvas reuse errors
function destroyCharts() {
  Object.keys(charts).forEach(key => {
    if (charts[key]) {
      charts[key].destroy();
      delete charts[key];
    }
  });
}

// Format Dates
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getDayOfWeek(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { weekday: 'long' });
}

// ----------------------------------------------------------------
// View Renderers
// ----------------------------------------------------------------

// RENDER: Dashboard
function renderDashboard() {
  const now = new Date('2026-08-18T19:09:18+05:30'); // System Date from metadata
  document.getElementById('dash-date').innerText = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  
  // Semester Progress
  const semStart = new Date(appState.settings.semesterStart);
  const semEnd = new Date(appState.settings.semesterEnd);
  const totalSemTime = semEnd - semStart;
  const elapsedSemTime = now - semStart;
  let semPercent = Math.round((elapsedSemTime / totalSemTime) * 100);
  semPercent = Math.max(0, Math.min(100, semPercent));
  document.getElementById('dash-sem-progress-bar').style.width = `${semPercent}%`;
  document.getElementById('dash-sem-percent').innerText = `${semPercent}%`;

  // Countdown days remaining
  const daysDiff = Math.ceil((semEnd - now) / (1000 * 60 * 60 * 24));
  document.getElementById('dash-sem-countdown').innerText = daysDiff > 0 ? `${daysDiff} Days Left` : 'Semester Completed';

  // Counts
  const totalCourses = appState.courses.length;
  document.getElementById('dash-total-courses').innerText = totalCourses;

  // Journal study hours this week
  // Calculate total study minutes in the last 7 days
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const weeklyStudyMinutes = appState.journalEntries
    .filter(entry => new Date(entry.date) >= sevenDaysAgo)
    .reduce((sum, entry) => sum + (Number(entry.studyDuration) || 0), 0);
  const weeklyStudyHours = (weeklyStudyMinutes / 60).toFixed(1);
  document.getElementById('dash-study-hours').innerText = `${weeklyStudyHours}h`;

  // Assignments Stats
  const totalAssignments = appState.assignments.length;
  const completedAssignments = appState.assignments.filter(a => a.status === 'Completed').length;
  const pendingAssignments = totalAssignments - completedAssignments;
  document.getElementById('dash-completed-assignments').innerText = completedAssignments;
  document.getElementById('dash-pending-assignments').innerText = pendingAssignments;

  // Classes completed today (Look up in planner or daily journal entries)
  const todayStr = '2026-08-18'; // fixed date from metadata
  const journalsToday = appState.journalEntries.filter(j => j.date === todayStr).length;
  document.getElementById('dash-classes-today').innerText = journalsToday;

  // Pending Tasks from planner
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const todaysTasks = appState.weeklyPlanner[dayName] || [];
  const pendingTasksCount = todaysTasks.filter(t => !t.done).length;
  document.getElementById('dash-pending-tasks').innerText = pendingTasksCount;

  // Render Upcoming Tests Card List
  const upcomingTestsList = document.getElementById('dash-upcoming-tests-list');
  upcomingTestsList.innerHTML = '';
  const upcomingTests = appState.tests
    .filter(t => new Date(t.date) >= now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  if (upcomingTests.length === 0) {
    upcomingTestsList.innerHTML = `<p class="text-sm text-slate-500 dark:text-slate-400 italic">No upcoming tests scheduled.</p>`;
  } else {
    upcomingTests.forEach(test => {
      const course = appState.courses.find(c => c.id === test.courseId);
      const daysLeft = Math.ceil((new Date(test.date) - now) / (1000 * 60 * 60 * 24));
      const badgeColor = daysLeft <= 3 ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400' : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400';
      upcomingTestsList.innerHTML += `
        <div class="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
          <div>
            <h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">${test.title}</h4>
            <p class="text-xs text-slate-500 dark:text-slate-400">${course ? course.name : test.courseId} • ${formatDate(test.date)}</p>
          </div>
          <span class="text-xs font-medium px-2 py-1 rounded-full ${badgeColor}">${daysLeft} days left</span>
        </div>
      `;
    });
  }

  // Render Upcoming Assignment Deadlines Card List
  const upcomingAssignmentsList = document.getElementById('dash-upcoming-assignments-list');
  upcomingAssignmentsList.innerHTML = '';
  const upcomingAssignments = appState.assignments
    .filter(a => a.status !== 'Completed' && new Date(a.deadline) >= now)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  if (upcomingAssignments.length === 0) {
    upcomingAssignmentsList.innerHTML = `<p class="text-sm text-slate-500 dark:text-slate-400 italic">No pending assignments.</p>`;
  } else {
    upcomingAssignments.forEach(assignment => {
      const course = appState.courses.find(c => c.id === assignment.courseId);
      const daysLeft = Math.ceil((new Date(assignment.deadline) - now) / (1000 * 60 * 60 * 24));
      const priorityColor = assignment.priority === 'High' ? 'text-red-500' : (assignment.priority === 'Medium' ? 'text-amber-500' : 'text-emerald-500');
      upcomingAssignmentsList.innerHTML += `
        <div class="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
          <div>
            <h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200">${assignment.title}</h4>
            <p class="text-xs text-slate-500 dark:text-slate-400">${course ? course.name : assignment.courseId} • Due: ${formatDate(assignment.deadline)}</p>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[10px] uppercase font-bold ${priorityColor}"><i class="fa-solid fa-circle text-[6px] mr-1"></i>${assignment.priority}</span>
            <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${daysLeft}d left</span>
          </div>
        </div>
      `;
    });
  }

  // Update Mini Progress Indicators
  renderDashboardProgress();
  renderStickyNotesPanel();
}

function renderDashboardProgress() {
  // Course Syllabus Completion Gauge
  const totalTopics = appState.courses.reduce((sum, c) => sum + c.syllabus.length, 0);
  const completedTopics = appState.courses.reduce((sum, c) => sum + c.completedTopics.length, 0);
  const topicPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  
  document.getElementById('dash-syllabus-progress').style.width = `${topicPercent}%`;
  document.getElementById('dash-syllabus-percent').innerText = `${topicPercent}%`;
  document.getElementById('dash-syllabus-completed').innerText = `${completedTopics}/${totalTopics} Topics`;

  // Assignments Gauge
  const totalAsg = appState.assignments.length;
  const compAsg = appState.assignments.filter(a => a.status === 'Completed').length;
  const asgPercent = totalAsg > 0 ? Math.round((compAsg / totalAsg) * 100) : 0;
  
  document.getElementById('dash-asg-progress').style.width = `${asgPercent}%`;
  document.getElementById('dash-asg-percent').innerText = `${asgPercent}%`;
  document.getElementById('dash-asg-completed').innerText = `${compAsg}/${totalAsg} Completed`;
}

// RENDER: Daily Journal
function renderJournal() {
  const courseSelect = document.getElementById('journal-course');
  courseSelect.innerHTML = '<option value="">Choose a course...</option>';
  appState.courses.forEach(course => {
    courseSelect.innerHTML += `<option value="${course.id}">${course.name}</option>`;
  });

  // Load chronological journal entries
  const listContainer = document.getElementById('journal-list');
  listContainer.innerHTML = '';

  const sortedEntries = [...appState.journalEntries].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (sortedEntries.length === 0) {
    listContainer.innerHTML = `
      <div class="text-center py-12 text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 rounded-2xl shadow-sm">
        <i class="fa-solid fa-book-open text-4xl mb-3 text-slate-300"></i>
        <p class="font-medium text-slate-500 dark:text-slate-400">No journal entries written yet.</p>
        <p class="text-xs text-slate-400 mt-1">Submit the journal form to log your first academic entry.</p>
      </div>
    `;
    return;
  }

  sortedEntries.forEach(entry => {
    const course = appState.courses.find(c => c.id === entry.courseId);
    listContainer.innerHTML += `
      <div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/50 pb-4 mb-4">
          <div>
            <span class="text-xs font-bold text-indigo-500 uppercase tracking-wider">${getDayOfWeek(entry.date)}</span>
            <h3 class="text-lg font-bold text-slate-800 dark:text-slate-200">${formatDate(entry.date)}</h3>
          </div>
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400 rounded-md">
              ${course ? course.name : entry.courseId}
            </span>
            <span class="px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-50 dark:bg-slate-800 dark:text-slate-300 rounded-md">
              <i class="fa-regular fa-clock mr-1"></i>${entry.studyDuration || 0} mins study
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-4">
            <div>
              <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">What happened in class</h4>
              <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">${entry.whatHappened || 'No details provided.'}</p>
            </div>
            <div>
              <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Topic Completed</h4>
              <p class="text-sm text-slate-700 dark:text-slate-300 mt-1 font-medium text-indigo-600 dark:text-indigo-400">${entry.topicsCompleted || 'None'}</p>
            </div>
            <div class="flex gap-6">
              <div>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Notes Written</h4>
                <div class="mt-1 flex items-center">
                  ${entry.notesWritten 
                    ? '<span class="text-emerald-500 text-xs font-medium"><i class="fa-solid fa-circle-check mr-1"></i>Yes</span>' 
                    : '<span class="text-slate-400 text-xs font-medium"><i class="fa-solid fa-circle-xmark mr-1"></i>No</span>'}
                </div>
              </div>
              <div>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Revised Today</h4>
                <div class="mt-1 flex items-center">
                  ${entry.revisedToday 
                    ? '<span class="text-emerald-500 text-xs font-medium"><i class="fa-solid fa-circle-check mr-1"></i>Yes</span>' 
                    : '<span class="text-slate-400 text-xs font-medium"><i class="fa-solid fa-circle-xmark mr-1"></i>No</span>'}
                </div>
              </div>
              <div>
                <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Test Announced</h4>
                <div class="mt-1 flex items-center">
                  ${entry.isTestAnnounced 
                    ? '<span class="text-amber-500 text-xs font-medium"><i class="fa-solid fa-bell mr-1"></i>Yes</span>' 
                    : '<span class="text-slate-400 text-xs font-medium">No</span>'}
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-4 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800/50 md:pl-6">
            <div>
              <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Homework Assigned</h4>
              <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">${entry.homeworkAssigned || 'None'}</p>
            </div>
            <div>
              <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">What I Completed</h4>
              <p class="text-sm text-slate-700 dark:text-slate-300 mt-1">${entry.workFinished || 'None'}</p>
            </div>
            ${entry.doubts ? `
            <div>
              <h4 class="text-xs font-bold text-rose-500 uppercase tracking-wider">Doubts & Questions</h4>
              <p class="text-sm text-rose-600 dark:text-rose-400 mt-1 italic"><i class="fa-solid fa-circle-question mr-1"></i>${entry.doubts}</p>
            </div>` : ''}
            <div>
              <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Tomorrow's Goals</h4>
              <p class="text-sm text-slate-700 dark:text-slate-300 mt-1 font-medium">${entry.tomorrowGoals || 'None'}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

// RENDER: Weekly Planner
function renderPlanner() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const columnsContainer = document.getElementById('planner-columns');
  columnsContainer.innerHTML = '';

  days.forEach(day => {
    const tasks = appState.weeklyPlanner[day] || [];
    let tasksHTML = '';

    if (tasks.length === 0) {
      tasksHTML = `<p class="text-xs text-slate-400 dark:text-slate-500 italic text-center py-6">No tasks added.</p>`;
    } else {
      tasks.forEach((task, index) => {
        const typeIcons = {
          class: '<i class="fa-solid fa-chalkboard-user text-indigo-500"></i>',
          study: '<i class="fa-solid fa-book text-emerald-500"></i>',
          assignment: '<i class="fa-solid fa-file-signature text-amber-500"></i>',
          test: '<i class="fa-solid fa-triangle-exclamation text-rose-500"></i>',
          revision: '<i class="fa-solid fa-rotate-left text-cyan-500"></i>',
          personal: '<i class="fa-solid fa-user text-purple-500"></i>'
        };
        const activeIcon = typeIcons[task.type] || '<i class="fa-solid fa-square-check text-slate-400"></i>';

        tasksHTML += `
          <div class="flex items-start justify-between gap-2 p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all ${task.done ? 'opacity-60 line-through' : ''}">
            <div class="flex items-start gap-2.5">
              <button onclick="togglePlannerTask('${day}', ${index})" class="mt-0.5 text-slate-400 hover:text-indigo-500 transition-colors">
                ${task.done 
                  ? '<i class="fa-solid fa-square-check text-indigo-500 text-base"></i>' 
                  : '<i class="fa-regular fa-square text-slate-400 hover:text-indigo-500 text-base"></i>'}
              </button>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-tight">${task.title}</p>
                <div class="flex items-center gap-1.5 mt-1 text-[10px] text-slate-400">
                  ${activeIcon}
                  <span class="capitalize">${task.type}</span>
                  ${task.time ? `• <span>${task.time}</span>` : ''}
                </div>
              </div>
            </div>
            <button onclick="deletePlannerTask('${day}', ${index})" class="text-slate-300 hover:text-rose-500 transition-colors">
              <i class="fa-regular fa-trash-can text-xs"></i>
            </button>
          </div>
        `;
      });
    }

    columnsContainer.innerHTML += `
      <div class="flex-1 min-w-[280px] bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 p-4 flex flex-col h-[520px]">
        <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
          <h3 class="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full ${day === 'Saturday' || day === 'Sunday' ? 'bg-amber-400' : 'bg-indigo-500'}"></span>
            ${day}
          </h3>
          <button onclick="openPlannerModal('${day}')" class="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 dark:text-indigo-400 font-bold px-2 py-1 rounded transition-colors">
            <i class="fa-solid fa-plus mr-1"></i>Add
          </button>
        </div>
        <div class="flex-1 overflow-y-auto space-y-3 pr-1">
          ${tasksHTML}
        </div>
      </div>
    `;
  });
}

// RENDER: Course Pages
function renderCourses() {
  const select = document.getElementById('course-selector');
  const courseId = select.value || appState.courses[0].id;
  
  // Re-populate select if it's empty
  if (select.innerHTML.trim() === '') {
    select.innerHTML = '';
    appState.courses.forEach(course => {
      select.innerHTML += `<option value="${course.id}">${course.name}</option>`;
    });
    select.value = courseId;
  }

  const course = appState.courses.find(c => c.id === courseId);
  if (!course) return;

  // Render Course Information
  document.getElementById('course-info-name').innerText = course.name;
  document.getElementById('course-info-faculty').innerText = course.faculty;
  document.getElementById('course-info-credits').innerText = `${course.credits} Credits`;
  document.getElementById('course-info-type').innerText = course.type === 'lab' ? 'Lab Course' : 'Theory Course';

  // Syllabus Completion Status
  const syllabusList = document.getElementById('course-syllabus-list');
  syllabusList.innerHTML = '';

  course.syllabus.forEach(topic => {
    const isCompleted = course.completedTopics.includes(topic);
    syllabusList.innerHTML += `
      <label class="flex items-center gap-3 p-3 rounded-lg border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer">
        <input type="checkbox" onchange="toggleSyllabusTopic('${course.id}', '${topic}')" ${isCompleted ? 'checked' : ''} class="w-4.5 h-4.5 text-indigo-600 border-slate-300 dark:border-slate-700 rounded focus:ring-indigo-500">
        <span class="text-sm font-medium ${isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300'}">${topic}</span>
      </label>
    `;
  });

  const totalTopics = course.syllabus.length;
  const completedTopics = course.completedTopics.length;
  const progressPercent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  document.getElementById('course-syllabus-progress-bar').style.width = `${progressPercent}%`;
  document.getElementById('course-syllabus-percent').innerText = `${progressPercent}%`;
  document.getElementById('course-syllabus-ratio').innerText = `${completedTopics}/${totalTopics} Topics`;

  // Assignments & Notes count
  const courseAssignments = appState.assignments.filter(a => a.courseId === course.id);
  const completedAsgCount = courseAssignments.filter(a => a.status === 'Completed').length;
  document.getElementById('course-assignments-count').innerText = `${completedAsgCount}/${courseAssignments.length} Completed`;

  const courseNotes = appState.notes.filter(n => n.courseId === course.id);
  document.getElementById('course-notes-count').innerText = `${courseNotes.length} Notes Saved`;

  // Attendance Tracker
  const attended = course.attendance.attended || 0;
  const totalClasses = course.attendance.total || 0;
  const attendancePercent = totalClasses > 0 ? Math.round((attended / totalClasses) * 100) : 100;
  
  document.getElementById('course-attendance-percent').innerText = `${attendancePercent}%`;
  document.getElementById('course-attendance-ratio').innerText = `${attended}/${totalClasses} Classes`;
  
  // Set radial progress indicator
  const circle = document.getElementById('attendance-radial-indicator');
  const radius = circle.r.baseVal.value;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (attendancePercent / 100) * circumference;
  circle.style.strokeDasharray = `${circumference} ${circumference}`;
  circle.style.strokeDashoffset = offset;

  // Course To-Do List
  renderCourseTodoList(course.id);
}

function renderCourseTodoList(courseId) {
  const container = document.getElementById('course-todo-list');
  container.innerHTML = '';

  // Filter tasks from planner for this course
  // We'll search in weekly planner tasks matching this course name or custom todo tasks stored in course settings
  // Let's create a lightweight dedicated tasks array inside the course object if it doesn't exist, to support [ ] study, [ ] write notes, [ ] complete assignment etc.
  const course = appState.courses.find(c => c.id === courseId);
  if (!course.todos) {
    // default core syllabus list
    course.todos = [
      { text: 'Study course handbook & textbooks', done: false },
      { text: 'Review lecture notes weekly', done: false },
      { text: 'Complete ongoing homework sheets', done: false },
      { text: 'Revise topics before tests', done: false },
      { text: 'Prepare notes repository items', done: false }
    ];
    saveState();
  }

  course.todos.forEach((todo, index) => {
    container.innerHTML += `
      <div class="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-shadow">
        <label class="flex items-center gap-3 cursor-pointer select-none">
          <input type="checkbox" onchange="toggleCourseTodo('${courseId}', ${index})" ${todo.done ? 'checked' : ''} class="w-4 h-4 text-indigo-600 rounded border-slate-300 dark:border-slate-700">
          <span class="text-sm font-medium ${todo.done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-200'}">${todo.text}</span>
        </label>
        <button onclick="deleteCourseTodo('${courseId}', ${index})" class="text-slate-300 hover:text-rose-500 transition-colors">
          <i class="fa-regular fa-trash-can text-xs"></i>
        </button>
      </div>
    `;
  });
}

// RENDER: Assignment Manager
function renderAssignments() {
  const filter = document.getElementById('assignment-filter').value;
  const tbody = document.getElementById('assignment-table-body');
  tbody.innerHTML = '';

  const now = new Date('2026-08-18T19:09:18+05:30');
  
  let filtered = [...appState.assignments];
  if (filter === 'completed') {
    filtered = filtered.filter(a => a.status === 'Completed');
  } else if (filter === 'pending') {
    filtered = filtered.filter(a => a.status !== 'Completed');
  } else if (filter === 'overdue') {
    filtered = filtered.filter(a => a.status !== 'Completed' && new Date(a.deadline) < now);
  }

  // Populate Select inputs in assignment forms
  const courseSelect = document.getElementById('asg-course');
  courseSelect.innerHTML = '<option value="">Select subject...</option>';
  appState.courses.forEach(course => {
    courseSelect.innerHTML += `<option value="${course.id}">${course.name}</option>`;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center py-10 text-slate-400 dark:text-slate-500">
          <i class="fa-solid fa-folder-open text-3xl mb-2 text-slate-300"></i>
          <p class="text-sm font-medium">No assignments found matching filter.</p>
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(asg => {
    const course = appState.courses.find(c => c.id === asg.courseId);
    
    // Priorities badge style
    let priorityBadge = '';
    if (asg.priority === 'High') {
      priorityBadge = '<span class="px-2 py-1 text-[10px] uppercase font-bold text-red-700 bg-red-50 dark:bg-red-950/40 dark:text-red-400 rounded-md">High</span>';
    } else if (asg.priority === 'Medium') {
      priorityBadge = '<span class="px-2 py-1 text-[10px] uppercase font-bold text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400 rounded-md">Medium</span>';
    } else {
      priorityBadge = '<span class="px-2 py-1 text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-md">Low</span>';
    }

    // Status classes
    let statusSelect = `
      <select onchange="updateAssignmentStatus('${asg.id}', this.value)" class="text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded px-2 py-1 text-slate-700 dark:text-slate-300">
        <option value="Not started" ${asg.status === 'Not started' ? 'selected' : ''}>Not started</option>
        <option value="In progress" ${asg.status === 'In progress' ? 'selected' : ''}>In progress</option>
        <option value="Completed" ${asg.status === 'Completed' ? 'selected' : ''}>Completed</option>
      </select>
    `;

    // Submission Status Check
    const submissionBtn = `
      <button onclick="toggleAssignmentSubmission('${asg.id}')" class="text-xs font-semibold px-2.5 py-1 rounded transition-colors ${
        asg.submissionStatus === 'Submitted' 
          ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' 
          : 'bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
      }">
        ${asg.submissionStatus === 'Submitted' ? '<i class="fa-solid fa-square-check mr-1"></i>Submitted' : '<i class="fa-regular fa-square mr-1"></i>Not Submitted'}
      </button>
    `;

    tbody.innerHTML += `
      <tr class="border-b border-slate-100 dark:border-slate-800/80 hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
        <td class="px-6 py-4 text-sm font-semibold text-slate-800 dark:text-slate-200 max-w-[200px] truncate">${asg.title}</td>
        <td class="px-6 py-4 text-xs font-medium text-slate-500 dark:text-slate-400">${course ? course.name : asg.courseId}</td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400">${formatDate(asg.dateAssigned)}</td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 font-semibold">${formatDate(asg.deadline)}</td>
        <td class="px-6 py-4 text-center">${priorityBadge}</td>
        <td class="px-6 py-4">${statusSelect}</td>
        <td class="px-6 py-4 text-center">${submissionBtn}</td>
        <td class="px-6 py-4 text-center">
          <button onclick="deleteAssignment('${asg.id}')" class="text-slate-300 hover:text-rose-500 transition-colors">
            <i class="fa-regular fa-trash-can text-sm"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

// RENDER: Test Tracker
function renderTests() {
  const tbody = document.getElementById('tests-table-body');
  tbody.innerHTML = '';

  // Populate course selects
  const courseSelect = document.getElementById('test-course');
  courseSelect.innerHTML = '<option value="">Choose Course...</option>';
  appState.courses.forEach(course => {
    courseSelect.innerHTML += `<option value="${course.id}">${course.name}</option>`;
  });

  if (appState.tests.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-10 text-slate-400 dark:text-slate-500">
          <i class="fa-solid fa-graduation-cap text-3xl mb-2 text-slate-300"></i>
          <p class="text-sm font-medium">No tests registered yet.</p>
        </td>
      </tr>
    `;
    return;
  }

  const sortedTests = [...appState.tests].sort((a, b) => new Date(a.date) - new Date(b.date));

  sortedTests.forEach(test => {
    const course = appState.courses.find(c => c.id === test.courseId);
    
    let prepBadge = '';
    if (test.preparationStatus === 'Ready') {
      prepBadge = '<span class="px-2 py-0.5 text-xs font-semibold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 rounded-md">Ready</span>';
    } else if (test.preparationStatus === 'Preparing') {
      prepBadge = '<span class="px-2 py-0.5 text-xs font-semibold text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400 rounded-md">Preparing</span>';
    } else {
      prepBadge = '<span class="px-2 py-0.5 text-xs font-semibold text-rose-700 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400 rounded-md">Not started</span>';
    }

    tbody.innerHTML += `
      <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
        <td class="px-6 py-4 text-sm font-semibold text-slate-800 dark:text-slate-200">${test.title}</td>
        <td class="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400">${course ? course.name : test.courseId}</td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400">${formatDate(test.date)}</td>
        <td class="px-6 py-4 text-center">${prepBadge}</td>
        <td class="px-6 py-4 text-xs text-slate-600 dark:text-slate-400 max-w-[200px] truncate" title="${test.topicsToRevise || 'None'}">${test.topicsToRevise || 'None'}</td>
        <td class="px-6 py-4 text-center">
          <input type="number" placeholder="--" value="${test.marksObtained !== null ? test.marksObtained : ''}" onchange="updateTestMarks('${test.id}', this.value)" class="w-16 text-center text-sm font-bold bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded px-2 py-1">
        </td>
        <td class="px-6 py-4 text-center">
          <button onclick="deleteTest('${test.id}')" class="text-slate-300 hover:text-rose-500 transition-colors">
            <i class="fa-regular fa-trash-can text-sm"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

// RENDER: Lab Tracker
function renderLabs() {
  const container = document.getElementById('labs-course-grids');
  container.innerHTML = '';

  // Get Lab Courses
  const labCourses = appState.courses.filter(c => c.type === 'lab');

  // Populate lab course options inside Experiment Modal Select
  const modalLabSelect = document.getElementById('lab-course');
  modalLabSelect.innerHTML = '<option value="">Select Lab Subject...</option>';
  labCourses.forEach(lab => {
    modalLabSelect.innerHTML += `<option value="${lab.id}">${lab.name}</option>`;
  });

  if (labCourses.length === 0) {
    container.innerHTML = '<p class="text-sm text-slate-500 italic">No lab courses configured.</p>';
    return;
  }

  labCourses.forEach(lab => {
    const experiments = appState.labs.filter(e => e.courseId === lab.id);
    let cardsHTML = '';

    if (experiments.length === 0) {
      cardsHTML = `<p class="text-xs text-slate-400 dark:text-slate-500 italic py-4">No experiments added for this lab.</p>`;
    } else {
      experiments.forEach((exp, idx) => {
        cardsHTML += `
          <div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl p-4 shadow-sm space-y-3">
            <div class="flex justify-between items-start">
              <div>
                <span class="text-[10px] uppercase font-bold text-slate-400">Experiment ${exp.expNum}</span>
                <h4 class="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">${exp.title}</h4>
              </div>
              <button onclick="deleteLabExp('${exp.id}')" class="text-slate-300 hover:text-rose-500 transition-colors ml-2">
                <i class="fa-regular fa-trash-can text-xs"></i>
              </button>
            </div>

            <div class="grid grid-cols-3 gap-2 border-t border-b border-slate-100 dark:border-slate-800/60 py-2.5 my-2">
              <button onclick="toggleLabCheck('${exp.id}', 'codeCompleted')" class="flex flex-col items-center p-1.5 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <i class="fa-solid ${exp.codeCompleted ? 'fa-code text-indigo-500' : 'fa-code text-slate-300'} text-base"></i>
                <span class="text-[10px] font-semibold mt-1 text-slate-500">Code</span>
                <span class="text-[9px] mt-0.5 ${exp.codeCompleted ? 'text-indigo-600 font-bold' : 'text-slate-400'}">${exp.codeCompleted ? 'Done' : 'Pending'}</span>
              </button>
              <button onclick="toggleLabCheck('${exp.id}', 'recordWritten')" class="flex flex-col items-center p-1.5 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <i class="fa-solid ${exp.recordWritten ? 'fa-pen-nib text-indigo-500' : 'fa-pen-nib text-slate-300'} text-base"></i>
                <span class="text-[10px] font-semibold mt-1 text-slate-500">Record</span>
                <span class="text-[9px] mt-0.5 ${exp.recordWritten ? 'text-indigo-600 font-bold' : 'text-slate-400'}">${exp.recordWritten ? 'Written' : 'Pending'}</span>
              </button>
              <button onclick="toggleLabCheck('${exp.id}', 'submitted')" class="flex flex-col items-center p-1.5 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <i class="fa-solid ${exp.submitted ? 'fa-cloud-arrow-up text-emerald-500' : 'fa-cloud-arrow-up text-slate-300'} text-base"></i>
                <span class="text-[10px] font-semibold mt-1 text-slate-500">Submit</span>
                <span class="text-[9px] mt-0.5 ${exp.submitted ? 'text-emerald-600 font-bold' : 'text-slate-400'}">${exp.submitted ? 'Submitted' : 'Pending'}</span>
              </button>
            </div>

            <div>
              <span class="text-[9px] uppercase font-bold text-slate-400">Faculty Feedback</span>
              <input type="text" placeholder="Add feedback..." value="${exp.facultyFeedback || ''}" onchange="updateLabFeedback('${exp.id}', this.value)" class="w-full text-xs bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded px-2 py-1 mt-1 text-slate-600 dark:text-slate-300">
            </div>
          </div>
        `;
      });
    }

    container.innerHTML += `
      <div class="border border-slate-100 dark:border-slate-800/80 rounded-xl p-5 bg-slate-50/50 dark:bg-slate-900/10">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-4">
          <div>
            <h3 class="font-bold text-slate-700 dark:text-slate-300">${lab.name}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Faculty: ${lab.faculty} • Credits: ${lab.credits}</p>
          </div>
          <button onclick="openLabModal('${lab.id}')" class="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 dark:text-indigo-400 font-bold px-2 py-1 rounded">
            <i class="fa-solid fa-plus mr-1"></i>Experiment
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cardsHTML}
        </div>
      </div>
    `;
  });
}

// RENDER: Notes Repository
function renderNotes() {
  const container = document.getElementById('notes-grid');
  container.innerHTML = '';

  // Populate course selects
  const courseSelect = document.getElementById('note-course');
  courseSelect.innerHTML = '<option value="">Subject...</option>';
  appState.courses.forEach(course => {
    courseSelect.innerHTML += `<option value="${course.id}">${course.name}</option>`;
  });

  if (appState.notes.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 text-slate-400 dark:text-slate-500">
        <i class="fa-regular fa-clipboard text-4xl mb-3 text-slate-300"></i>
        <p class="font-medium text-slate-500">No notes written yet.</p>
        <p class="text-xs mt-1">Use the editor above to write down key concepts, formulas or code.</p>
      </div>
    `;
    return;
  }

  // Group by Course
  appState.notes.forEach(note => {
    const course = appState.courses.find(c => c.id === note.courseId);
    
    // Very simple renderer that formats markdown equations if needed, or displays simple HTML
    // We will render simple markdown to html using a very small helper
    const formattedContent = formatMarkdown(note.content);

    container.innerHTML += `
      <div class="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-3 relative group">
        <div class="flex justify-between items-start">
          <div>
            <span class="text-[10px] uppercase font-bold text-indigo-500 tracking-wide">${course ? course.name : note.courseId}</span>
            <h4 class="text-base font-bold text-slate-800 dark:text-slate-200 leading-tight mt-0.5">${note.title}</h4>
          </div>
          <div class="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
            <button onclick="editNote('${note.id}')" class="text-slate-400 hover:text-indigo-500 transition-colors">
              <i class="fa-regular fa-pen-to-square text-xs"></i>
            </button>
            <button onclick="deleteNote('${note.id}')" class="text-slate-400 hover:text-rose-500 transition-colors">
              <i class="fa-regular fa-trash-can text-xs"></i>
            </button>
          </div>
        </div>

        <div class="prose prose-slate dark:prose-invert prose-sm max-w-none text-slate-600 dark:text-slate-300 border-t border-slate-50 dark:border-slate-800/50 pt-3 text-xs leading-relaxed max-h-[220px] overflow-y-auto">
          ${formattedContent}
        </div>
        
        <div class="text-[9px] text-slate-400 dark:text-slate-500 pt-1 text-right">
          ${formatDate(note.timestamp || new Date())}
        </div>
      </div>
    `;
  });
}

// Light markdown helper to support basic headings, lists, inline codes, equations and code snippets
function formatMarkdown(text) {
  if (!text) return '';
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Headers
  html = html.replace(/^### (.*$)/gim, '<h5 class="font-bold text-slate-800 dark:text-slate-200 mt-2 mb-1">$1</h5>');
  html = html.replace(/^## (.*$)/gim, '<h4 class="font-bold text-slate-800 dark:text-slate-200 mt-3 mb-1.5">$1</h4>');
  html = html.replace(/^# (.*$)/gim, '<h3 class="font-bold text-slate-900 dark:text-slate-100 mt-4 mb-2">$1</h3>');

  // Multi-line code block: ```javascript ... ```
  html = html.replace(/```(?:[a-zA-Z]*)\n([\s\S]*?)\n```/gim, '<pre class="bg-slate-50 dark:bg-slate-950 p-2.5 rounded font-mono text-[11px] overflow-x-auto text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800/80 my-2">$1</pre>');

  // Inline codes: `code`
  html = html.replace(/`([^`]+)`/gim, '<code class="bg-slate-50 dark:bg-slate-800 text-indigo-500 dark:text-indigo-400 px-1 py-0.5 rounded font-mono text-[10px] border border-slate-100 dark:border-slate-700">$1</code>');

  // Math equations block: $$eq$$
  html = html.replace(/\$\$([\s\S]*?)\$\$/gim, '<div class="my-2 p-2 bg-slate-50 dark:bg-slate-950 rounded text-center font-mono text-[11px] border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-indigo-400">$1</div>');

  // Math equations inline: $eq$
  html = html.replace(/\$([^\$]+)\$/gim, '<span class="font-mono text-indigo-600 dark:text-indigo-400">$1</span>');

  // Bullet Lists
  html = html.replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc text-slate-600 dark:text-slate-300">$1</li>');
  html = html.replace(/^- (.*$)/gim, '<li class="ml-4 list-disc text-slate-600 dark:text-slate-300">$1</li>');

  // Line breaks
  html = html.replace(/\n/g, '<br>');

  return html;
}

// RENDER: Analytics
function renderAnalytics() {
  const ctxWeekly = document.getElementById('chart-weekly-hours');
  const ctxCompletion = document.getElementById('chart-completion-percent');
  const ctxAssignments = document.getElementById('chart-assignments-completion');
  const ctxTests = document.getElementById('chart-tests-scores');

  if (!window.Chart) {
    console.error('Chart.js was not loaded properly via CDN.');
    return;
  }

  // Chart 1: Study hours this week (derived from actual journal entries)
  const now = new Date('2026-08-18T19:09:18+05:30');
  const days = [];
  const hoursData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateString = d.toISOString().split('T')[0];
    
    // Find study duration in journals
    const duration = appState.journalEntries
      .filter(e => e.date === dateString)
      .reduce((sum, e) => sum + (Number(e.studyDuration) || 0), 0);
    
    days.push(dayName);
    hoursData.push((duration / 60).toFixed(1));
  }

  charts.weekly = new Chart(ctxWeekly, {
    type: 'bar',
    data: {
      labels: days,
      datasets: [{
        label: 'Study Hours',
        data: hoursData,
        backgroundColor: 'rgba(99, 102, 241, 0.75)',
        borderColor: 'rgb(99, 102, 241)',
        borderWidth: 1.5,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
        x: { grid: { display: false } }
      }
    }
  });

  // Chart 2: Course completion percentage (completed syllabus topics / total topics)
  const courseLabels = appState.courses.map(c => c.name.length > 20 ? c.name.substring(0, 18) + '..' : c.name);
  const completionData = appState.courses.map(c => {
    const total = c.syllabus.length;
    const completed = c.completedTopics.length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  });

  charts.completion = new Chart(ctxCompletion, {
    type: 'bar',
    data: {
      labels: courseLabels,
      datasets: [{
        label: 'Completion %',
        data: completionData,
        backgroundColor: 'rgba(16, 185, 129, 0.75)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1.5,
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, max: 100, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
        y: { grid: { display: false } }
      }
    }
  });

  // Chart 3: Assignment statuses (Completed, In progress, Not started)
  const compAsg = appState.assignments.filter(a => a.status === 'Completed').length;
  const ipAsg = appState.assignments.filter(a => a.status === 'In progress').length;
  const nsAsg = appState.assignments.filter(a => a.status === 'Not started').length;

  charts.assignments = new Chart(ctxAssignments, {
    type: 'doughnut',
    data: {
      labels: ['Completed', 'In Progress', 'Not Started'],
      datasets: [{
        data: [compAsg, ipAsg, nsAsg],
        backgroundColor: [
          'rgba(16, 185, 129, 0.75)',
          'rgba(245, 158, 11, 0.75)',
          'rgba(239, 68, 68, 0.75)'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 15 } }
      }
    }
  });

  // Chart 4: Test scores (for tests that have marks set)
  const scoredTests = appState.tests.filter(t => t.marksObtained !== null);
  const testLabels = scoredTests.map(t => t.title);
  const testScores = scoredTests.map(t => t.marksObtained);

  charts.tests = new Chart(ctxTests, {
    type: 'line',
    data: {
      labels: testLabels.length > 0 ? testLabels : ['No graded tests'],
      datasets: [{
        label: 'Quiz Scores (%)',
        data: testScores.length > 0 ? testScores : [0],
        borderColor: 'rgb(139, 92, 246)',
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: 'rgb(139, 92, 246)',
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, grid: { color: 'rgba(148, 163, 184, 0.1)' } }
      }
    }
  });

  // Calculate circular stats metrics
  // Average test score
  const avgScore = testScores.length > 0 ? Math.round(testScores.reduce((sum, score) => sum + score, 0) / testScores.length) : 0;
  document.getElementById('analytics-avg-score').innerText = `${avgScore}%`;

  // Total Study Hours
  const totalMin = appState.journalEntries.reduce((sum, e) => sum + (Number(e.studyDuration) || 0), 0);
  document.getElementById('analytics-total-hours').innerText = `${(totalMin / 60).toFixed(1)} hrs`;
}

// RENDER: Calendar View
function renderCalendar() {
  const container = document.getElementById('calendar-grid-container');
  container.innerHTML = '';

  const now = new Date('2026-08-18T19:09:18+05:30');
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 7 (August)

  // Title with name of month
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  document.getElementById('calendar-month-title').innerText = `${monthNames[currentMonth]} ${currentYear}`;

  // First day of month (August 1, 2026)
  const firstDay = new Date(currentYear, currentMonth, 1);
  const startDayIndex = firstDay.getDay(); // index 0-6 (6 for Saturday)
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate(); // 31 days in August

  // Day header titles
  const daysHeader = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let headerHTML = '';
  daysHeader.forEach(d => {
    headerHTML += `<div class="text-center font-bold text-xs text-slate-400 py-2 border-b border-slate-100 dark:border-slate-800">${d}</div>`;
  });

  let gridHTML = '';

  // Empty slots before first day
  for (let i = 0; i < startDayIndex; i++) {
    gridHTML += `<div class="bg-slate-50/50 dark:bg-slate-950/20 border-b border-r border-slate-100 dark:border-slate-800/80 min-h-[90px]"></div>`;
  }

  // Calendar cells
  for (let day = 1; day <= totalDays; day++) {
    const cellDateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const cellDate = new Date(cellDateStr);
    const isToday = cellDate.toDateString() === now.toDateString();

    // Check deadlines, labs and exam dates for this day
    const dayAssignments = appState.assignments.filter(a => a.deadline === cellDateStr);
    const dayTests = appState.tests.filter(t => t.date === cellDateStr);
    const dayJournals = appState.journalEntries.filter(j => j.date === cellDateStr);

    let eventIndicators = '';
    dayAssignments.forEach(asg => {
      eventIndicators += `
        <div class="text-[9px] leading-tight font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 px-1 py-0.5 rounded truncate mb-0.5 border border-amber-100 dark:border-amber-900/50" title="Assignment: ${asg.title}">
          <i class="fa-solid fa-file-signature text-[8px] mr-1"></i>${asg.title}
        </div>
      `;
    });
    dayTests.forEach(test => {
      eventIndicators += `
        <div class="text-[9px] leading-tight font-semibold bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 px-1 py-0.5 rounded truncate mb-0.5 border border-rose-100 dark:border-rose-900/50" title="Test: ${test.title}">
          <i class="fa-solid fa-graduation-cap text-[8px] mr-1"></i>${test.title}
        </div>
      `;
    });
    dayJournals.forEach(j => {
      const c = appState.courses.find(course => course.id === j.courseId);
      eventIndicators += `
        <div class="text-[9px] leading-tight font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 px-1 py-0.5 rounded truncate mb-0.5 border border-indigo-100 dark:border-indigo-900/50" title="Class Log: ${c ? c.name : j.courseId}">
          <i class="fa-solid fa-book text-[8px] mr-1"></i>Log: ${c ? c.name : j.courseId}
        </div>
      `;
    });

    gridHTML += `
      <div class="relative bg-white dark:bg-slate-900 border-b border-r border-slate-100 dark:border-slate-800 p-2 min-h-[90px] flex flex-col justify-between hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
        <div class="flex justify-between items-center mb-1">
          <span class="text-xs font-bold ${
            isToday 
              ? 'bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-sm' 
              : 'text-slate-700 dark:text-slate-300'
          }">${day}</span>
        </div>
        <div class="flex-1 overflow-y-auto space-y-0.5 custom-scrollbar pr-0.5">
          ${eventIndicators}
        </div>
      </div>
    `;
  }

  // Render complete calendar
  container.innerHTML = `
    <div class="grid grid-cols-7 border-t border-l border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
      ${headerHTML}
      ${gridHTML}
    </div>
  `;
}

// RENDER: Settings View
function renderSettings() {
  document.getElementById('settings-sem-start').value = appState.settings.semesterStart;
  document.getElementById('settings-sem-end').value = appState.settings.semesterEnd;
  document.getElementById('settings-target-hours').value = appState.settings.dailyTargetHours;
}

// ----------------------------------------------------------------
// Form & CRUD Actions
// ----------------------------------------------------------------

// ACTION: Save Daily Journal
function saveJournalEntry(e) {
  e.preventDefault();
  const form = document.getElementById('journal-form');
  const entry = {
    date: document.getElementById('journal-date').value,
    courseId: document.getElementById('journal-course').value,
    whatHappened: document.getElementById('journal-whathappened').value,
    topicsCompleted: document.getElementById('journal-topics').value,
    notesWritten: document.getElementById('journal-notes-written').checked,
    homeworkAssigned: document.getElementById('journal-homework').value,
    workFinished: document.getElementById('journal-finished').value,
    isTestAnnounced: document.getElementById('journal-test-announced').checked,
    revisedToday: document.getElementById('journal-revised').checked,
    studyDuration: Number(document.getElementById('journal-study-duration').value) || 0,
    doubts: document.getElementById('journal-doubts').value,
    tomorrowGoals: document.getElementById('journal-tomorrow').value
  };

  if (!entry.date || !entry.courseId) {
    alert('Please choose a Date and Select a Course.');
    return;
  }

  // Remove existing entry for the same date/course if overwriting, or just push
  const index = appState.journalEntries.findIndex(j => j.date === entry.date && j.courseId === entry.courseId);
  if (index !== -1) {
    appState.journalEntries[index] = entry;
  } else {
    appState.journalEntries.push(entry);
  }

  // If topic is marked completed, automatically update syllabus tracking in course details
  if (entry.topicsCompleted) {
    const course = appState.courses.find(c => c.id === entry.courseId);
    if (course && !course.completedTopics.includes(entry.topicsCompleted)) {
      // Find matching topic in standard syllabus or add it
      const hasTopic = course.syllabus.some(t => t.toLowerCase() === entry.topicsCompleted.toLowerCase());
      if (hasTopic) {
        const index = course.syllabus.findIndex(t => t.toLowerCase() === entry.topicsCompleted.toLowerCase());
        course.completedTopics.push(course.syllabus[index]);
      } else {
        // dynamic addition to syllabus
        course.syllabus.push(entry.topicsCompleted);
        course.completedTopics.push(entry.topicsCompleted);
      }
    }
  }

  saveState();
  form.reset();
  alert('Journal entry successfully logged!');
  renderJournal();
}

// ACTION: Weekly Planner Tasks
function openPlannerModal(day) {
  document.getElementById('planner-modal-day').innerText = day;
  document.getElementById('planner-modal-day-input').value = day;
  document.getElementById('planner-modal').classList.remove('hidden');
  document.getElementById('planner-modal').classList.add('flex');
}

function closePlannerModal() {
  document.getElementById('planner-modal').classList.remove('flex');
  document.getElementById('planner-modal').classList.add('hidden');
  document.getElementById('planner-task-form').reset();
}

function addPlannerTask(e) {
  e.preventDefault();
  const day = document.getElementById('planner-modal-day-input').value;
  const title = document.getElementById('planner-task-title').value;
  const type = document.getElementById('planner-task-type').value;
  const time = document.getElementById('planner-task-time').value;

  if (!title) return;

  const newTask = {
    id: 'wp-' + Date.now(),
    type,
    title,
    time,
    done: false
  };

  if (!appState.weeklyPlanner[day]) {
    appState.weeklyPlanner[day] = [];
  }
  appState.weeklyPlanner[day].push(newTask);
  saveState();
  closePlannerModal();
  renderPlanner();
}

function togglePlannerTask(day, index) {
  if (appState.weeklyPlanner[day] && appState.weeklyPlanner[day][index]) {
    appState.weeklyPlanner[day][index].done = !appState.weeklyPlanner[day][index].done;
    saveState();
    renderPlanner();
  }
}

function deletePlannerTask(day, index) {
  if (appState.weeklyPlanner[day]) {
    appState.weeklyPlanner[day].splice(index, 1);
    saveState();
    renderPlanner();
  }
}

// ACTION: Course syllabus / attendance actions
function toggleSyllabusTopic(courseId, topic) {
  const course = appState.courses.find(c => c.id === courseId);
  if (!course) return;
  
  const idx = course.completedTopics.indexOf(topic);
  if (idx === -1) {
    course.completedTopics.push(topic);
  } else {
    course.completedTopics.splice(idx, 1);
  }
  saveState();
  renderCourses();
}

function adjustAttendance(type) {
  const courseId = document.getElementById('course-selector').value;
  const course = appState.courses.find(c => c.id === courseId);
  if (!course) return;

  if (type === 'attend') {
    course.attendance.attended = (course.attendance.attended || 0) + 1;
    course.attendance.total = (course.attendance.total || 0) + 1;
  } else if (type === 'miss') {
    course.attendance.total = (course.attendance.total || 0) + 1;
  } else if (type === 'reset') {
    course.attendance.attended = 0;
    course.attendance.total = 0;
  }
  saveState();
  renderCourses();
}

function toggleCourseTodo(courseId, index) {
  const course = appState.courses.find(c => c.id === courseId);
  if (course && course.todos[index]) {
    course.todos[index].done = !course.todos[index].done;
    saveState();
    renderCourseTodoList(courseId);
  }
}

function addCourseTodo() {
  const courseId = document.getElementById('course-selector').value;
  const course = appState.courses.find(c => c.id === courseId);
  const input = document.getElementById('course-todo-input');
  const text = input.value.trim();

  if (!course || !text) return;

  if (!course.todos) course.todos = [];
  course.todos.push({ text, done: false });
  input.value = '';
  saveState();
  renderCourseTodoList(courseId);
}

function deleteCourseTodo(courseId, index) {
  const course = appState.courses.find(c => c.id === courseId);
  if (course && course.todos) {
    course.todos.splice(index, 1);
    saveState();
    renderCourseTodoList(courseId);
  }
}

// ACTION: Assignments Actions
function openAssignmentModal() {
  document.getElementById('asg-modal').classList.remove('hidden');
  document.getElementById('asg-modal').classList.add('flex');
}

function closeAssignmentModal() {
  document.getElementById('asg-modal').classList.remove('flex');
  document.getElementById('asg-modal').classList.add('hidden');
  document.getElementById('asg-form').reset();
}

function addAssignment(e) {
  e.preventDefault();
  const title = document.getElementById('asg-title').value;
  const courseId = document.getElementById('asg-course').value;
  const dateAssigned = document.getElementById('asg-date-assigned').value;
  const deadline = document.getElementById('asg-deadline').value;
  const priority = document.getElementById('asg-priority').value;

  if (!title || !courseId || !deadline) return;

  const newAsg = {
    id: 'asg-' + Date.now(),
    title,
    courseId,
    dateAssigned: dateAssigned || new Date().toISOString().split('T')[0],
    deadline,
    priority,
    status: 'Not started',
    submissionStatus: 'Not submitted'
  };

  appState.assignments.push(newAsg);
  saveState();
  closeAssignmentModal();
  renderAssignments();
}

function updateAssignmentStatus(id, newStatus) {
  const asg = appState.assignments.find(a => a.id === id);
  if (asg) {
    asg.status = newStatus;
    if (newStatus === 'Completed') {
      asg.submissionStatus = 'Submitted';
    }
    saveState();
    renderAssignments();
  }
}

function toggleAssignmentSubmission(id) {
  const asg = appState.assignments.find(a => a.id === id);
  if (asg) {
    asg.submissionStatus = asg.submissionStatus === 'Submitted' ? 'Not submitted' : 'Submitted';
    if (asg.submissionStatus === 'Submitted') {
      asg.status = 'Completed';
    }
    saveState();
    renderAssignments();
  }
}

function deleteAssignment(id) {
  if (confirm('Are you sure you want to delete this assignment?')) {
    appState.assignments = appState.assignments.filter(a => a.id !== id);
    saveState();
    renderAssignments();
  }
}

// ACTION: Tests Actions
function openTestModal() {
  document.getElementById('test-modal').classList.remove('hidden');
  document.getElementById('test-modal').classList.add('flex');
}

function closeTestModal() {
  document.getElementById('test-modal').classList.remove('flex');
  document.getElementById('test-modal').classList.add('hidden');
  document.getElementById('test-form').reset();
}

function addTest(e) {
  e.preventDefault();
  const title = document.getElementById('test-title').value;
  const courseId = document.getElementById('test-course').value;
  const date = document.getElementById('test-date').value;
  const topics = document.getElementById('test-topics').value;
  const status = document.getElementById('test-status').value;

  if (!title || !courseId || !date) return;

  const newTest = {
    id: 't-' + Date.now(),
    title,
    courseId,
    date,
    preparationStatus: status,
    topicsToRevise: topics,
    marksObtained: null
  };

  appState.tests.push(newTest);
  saveState();
  closeTestModal();
  renderTests();
}

function updateTestMarks(id, marks) {
  const test = appState.tests.find(t => t.id === id);
  if (test) {
    test.marksObtained = marks === '' ? null : Number(marks);
    saveState();
  }
}

function deleteTest(id) {
  if (confirm('Are you sure you want to delete this test tracker?')) {
    appState.tests = appState.tests.filter(t => t.id !== id);
    saveState();
    renderTests();
  }
}

// ACTION: Lab tracker actions
function openLabModal(labCourseId) {
  document.getElementById('lab-course').value = labCourseId || '';
  document.getElementById('lab-modal').classList.remove('hidden');
  document.getElementById('lab-modal').classList.add('flex');
}

function closeLabModal() {
  document.getElementById('lab-modal').classList.remove('flex');
  document.getElementById('lab-modal').classList.add('hidden');
  document.getElementById('lab-form').reset();
}

function addLabExperiment(e) {
  e.preventDefault();
  const courseId = document.getElementById('lab-course').value;
  const expNum = Number(document.getElementById('lab-exp-num').value);
  const title = document.getElementById('lab-exp-title').value;

  if (!courseId || !expNum || !title) return;

  const newExp = {
    id: 'l-' + Date.now(),
    courseId,
    expNum,
    title,
    codeCompleted: false,
    recordWritten: false,
    submitted: false,
    facultyFeedback: ''
  };

  appState.labs.push(newExp);
  saveState();
  closeLabModal();
  renderLabs();
}

function toggleLabCheck(id, property) {
  const exp = appState.labs.find(e => e.id === id);
  if (exp) {
    exp[property] = !exp[property];
    saveState();
    renderLabs();
  }
}

function updateLabFeedback(id, feedback) {
  const exp = appState.labs.find(e => e.id === id);
  if (exp) {
    exp.facultyFeedback = feedback;
    saveState();
  }
}

function deleteLabExp(id) {
  if (confirm('Are you sure you want to delete this lab experiment?')) {
    appState.labs = appState.labs.filter(e => e.id !== id);
    saveState();
    renderLabs();
  }
}

// ACTION: Notes Repository actions
function saveNote(e) {
  e.preventDefault();
  const title = document.getElementById('note-title').value;
  const courseId = document.getElementById('note-course').value;
  const content = document.getElementById('note-content').value;
  const noteId = document.getElementById('note-id-hidden').value;

  if (!title || !courseId || !content) return;

  if (noteId) {
    // Editing
    const note = appState.notes.find(n => n.id === noteId);
    if (note) {
      note.title = title;
      note.courseId = courseId;
      note.content = content;
      note.timestamp = new Date().toISOString();
    }
  } else {
    // New
    const newNote = {
      id: 'n-' + Date.now(),
      courseId,
      title,
      content,
      timestamp: new Date().toISOString()
    };
    appState.notes.push(newNote);
  }

  saveState();
  document.getElementById('note-id-hidden').value = '';
  document.getElementById('notes-submit-btn').innerText = 'Save Note';
  document.getElementById('note-form').reset();
  renderNotes();
}

function editNote(id) {
  const note = appState.notes.find(n => n.id === id);
  if (note) {
    document.getElementById('note-title').value = note.title;
    document.getElementById('note-course').value = note.courseId;
    document.getElementById('note-content').value = note.content;
    document.getElementById('note-id-hidden').value = note.id;
    document.getElementById('notes-submit-btn').innerText = 'Update Note';
    document.getElementById('note-title').focus();
  }
}

function deleteNote(id) {
  if (confirm('Delete this note permanently?')) {
    appState.notes = appState.notes.filter(n => n.id !== id);
    saveState();
    renderNotes();
  }
}

// ACTION: Save Settings
function saveSettings(e) {
  e.preventDefault();
  appState.settings.semesterStart = document.getElementById('settings-sem-start').value;
  appState.settings.semesterEnd = document.getElementById('settings-sem-end').value;
  appState.settings.dailyTargetHours = Number(document.getElementById('settings-target-hours').value) || 3;
  saveState();
  alert('Settings successfully updated!');
  navigateTo('dashboard');
}

// ACTION: Sticky Notes Widget Logic
function renderStickyNotesPanel() {
  const board = document.getElementById('sticky-notes-board');
  if (!board) return;
  board.innerHTML = '';

  appState.stickyNotes.forEach(note => {
    board.innerHTML += `
      <div id="${note.id}" class="sticky-note ${note.color} border absolute select-none flex flex-col justify-between" style="left: ${note.x}px; top: ${note.y}px;">
        <div class="flex-1 overflow-y-auto cursor-text text-sm font-medium focus:outline-none pr-1" contenteditable="true" onblur="updateStickyText('${note.id}', this.innerText)">
          ${note.text}
        </div>
        <div class="flex justify-between items-center mt-3 pt-2 border-t border-black/10 dark:border-white/10 no-print">
          <div class="flex gap-1">
            <button onclick="changeStickyColor('${note.id}', 'yellow')" class="w-3.5 h-3.5 bg-yellow-100 rounded-full border border-yellow-300"></button>
            <button onclick="changeStickyColor('${note.id}', 'indigo')" class="w-3.5 h-3.5 bg-indigo-100 rounded-full border border-indigo-300"></button>
            <button onclick="changeStickyColor('${note.id}', 'green')" class="w-3.5 h-3.5 bg-emerald-100 rounded-full border border-emerald-300"></button>
            <button onclick="changeStickyColor('${note.id}', 'rose')" class="w-3.5 h-3.5 bg-rose-100 rounded-full border border-rose-300"></button>
          </div>
          <button onclick="deleteStickyNote('${note.id}')" class="text-black/40 hover:text-rose-600 dark:text-white/40 dark:hover:text-rose-400 transition-colors">
            <i class="fa-regular fa-trash-can text-xs"></i>
          </button>
        </div>
      </div>
    `;
  });

  makeNotesDraggable();
}

function addStickyNote() {
  const colors = [
    'bg-yellow-100 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-900/50',
    'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 border-indigo-200 dark:border-indigo-900/50',
    'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-900/50',
    'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-900/50'
  ];
  const newNote = {
    id: 'sn-' + Date.now(),
    text: 'Click here to edit this sticky note.',
    x: 40 + Math.random() * 200,
    y: 80 + Math.random() * 100,
    color: colors[0]
  };
  appState.stickyNotes.push(newNote);
  saveState();
  renderStickyNotesPanel();
}

function updateStickyText(id, newText) {
  const note = appState.stickyNotes.find(n => n.id === id);
  if (note) {
    note.text = newText;
    saveState();
  }
}

function changeStickyColor(id, colorName) {
  const note = appState.stickyNotes.find(n => n.id === id);
  if (note) {
    if (colorName === 'yellow') {
      note.color = 'bg-yellow-100 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-900/50';
    } else if (colorName === 'indigo') {
      note.color = 'bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-200 border-indigo-200 dark:border-indigo-900/50';
    } else if (colorName === 'green') {
      note.color = 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-900/50';
    } else if (colorName === 'rose') {
      note.color = 'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-900/50';
    }
    saveState();
    renderStickyNotesPanel();
  }
}

function deleteStickyNote(id) {
  appState.stickyNotes = appState.stickyNotes.filter(n => n.id !== id);
  saveState();
  renderStickyNotesPanel();
}

function makeNotesDraggable() {
  appState.stickyNotes.forEach(note => {
    const el = document.getElementById(note.id);
    if (!el) return;

    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    el.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
      // Don't drag when editing text inside note
      if (e.target.hasAttribute('contenteditable')) return;
      e.preventDefault();
      pos3 = e.clientX;
      pos4 = e.clientY;
      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
      e.preventDefault();
      pos1 = pos3 - e.clientX;
      pos2 = pos4 - e.clientY;
      pos3 = e.clientX;
      pos4 = e.clientY;
      
      const newTop = el.offsetTop - pos2;
      const newLeft = el.offsetLeft - pos1;

      el.style.top = newTop + "px";
      el.style.left = newLeft + "px";
    }

    function closeDragElement() {
      document.onmouseup = null;
      document.onmousemove = null;

      // Save position to state
      note.x = el.offsetLeft;
      note.y = el.offsetTop;
      saveState();
    }
  });
}

// ----------------------------------------------------------------
// Extra Features (Pomodoro, Backup, Exporter, Search Engine)
// ----------------------------------------------------------------

// POMODORO TIMER
let pomodoroInterval = null;
let pomodoroState = {
  minutes: 25,
  seconds: 0,
  isActive: false,
  mode: 'work' // work, shortBreak, longBreak
};

function initPomodoro() {
  const display = document.getElementById('pomo-display');
  const actionBtn = document.getElementById('pomo-toggle');
  const timerPill = document.getElementById('pomo-pill');

  display.innerText = "25:00";

  actionBtn.onclick = () => {
    if (pomodoroState.isActive) {
      pausePomodoro();
    } else {
      startPomodoro();
    }
  };

  document.querySelectorAll('[data-pomo-mode]').forEach(btn => {
    btn.onclick = () => {
      setPomodoroMode(btn.getAttribute('data-pomo-mode'));
    };
  });
}

function startPomodoro() {
  pomodoroState.isActive = true;
  document.getElementById('pomo-toggle').innerHTML = '<i class="fa-solid fa-pause"></i>';
  document.getElementById('pomo-pill').classList.add('pulse-timer', 'bg-red-500', 'text-white');
  document.getElementById('pomo-pill').classList.remove('bg-indigo-50', 'text-indigo-600', 'dark:bg-indigo-950/40', 'dark:text-indigo-400');

  pomodoroInterval = setInterval(() => {
    if (pomodoroState.seconds === 0) {
      if (pomodoroState.minutes === 0) {
        // Finished session!
        clearInterval(pomodoroInterval);
        pomodoroState.isActive = false;
        triggerNotification('Pomodoro Session Complete!', 'Time for a well-deserved break!');
        
        // Toggle mode automatically
        if (pomodoroState.mode === 'work') {
          setPomodoroMode('shortBreak');
        } else {
          setPomodoroMode('work');
        }
        return;
      }
      pomodoroState.minutes--;
      pomodoroState.seconds = 59;
    } else {
      pomodoroState.seconds--;
    }
    updatePomodoroDisplay();
  }, 1000);
}

function pausePomodoro() {
  pomodoroState.isActive = false;
  clearInterval(pomodoroInterval);
  document.getElementById('pomo-toggle').innerHTML = '<i class="fa-solid fa-play"></i>';
  document.getElementById('pomo-pill').classList.remove('pulse-timer');
}

function resetPomodoro() {
  pausePomodoro();
  const times = { work: 25, shortBreak: 5, longBreak: 15 };
  pomodoroState.minutes = times[pomodoroState.mode];
  pomodoroState.seconds = 0;
  updatePomodoroDisplay();
}

function setPomodoroMode(mode) {
  pomodoroState.mode = mode;
  document.querySelectorAll('[data-pomo-mode]').forEach(btn => {
    if (btn.getAttribute('data-pomo-mode') === mode) {
      btn.classList.add('bg-indigo-100', 'text-indigo-800', 'dark:bg-indigo-900', 'dark:text-indigo-200');
    } else {
      btn.classList.remove('bg-indigo-100', 'text-indigo-800', 'dark:bg-indigo-900', 'dark:text-indigo-200');
    }
  });
  resetPomodoro();
}

function updatePomodoroDisplay() {
  const minStr = String(pomodoroState.minutes).padStart(2, '0');
  const secStr = String(pomodoroState.seconds).padStart(2, '0');
  document.getElementById('pomo-display').innerText = `${minStr}:${secStr}`;
  document.getElementById('pomo-header-btn-text').innerText = `${minStr}:${secStr}`;
}

// Notifications API Integration
function triggerNotification(title, body) {
  if (Notification.permission === 'granted') {
    new Notification(title, { body });
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        new Notification(title, { body });
      }
    });
  }
  // Also show a toast alert in HTML page
  showToastNotification(title, body);
}

function showToastNotification(title, body) {
  const toast = document.getElementById('toast-notification');
  toast.querySelector('#toast-title').innerText = title;
  toast.querySelector('#toast-body').innerText = body;
  toast.classList.remove('hidden');
  toast.classList.add('flex');

  setTimeout(() => {
    toast.classList.remove('flex');
    toast.classList.add('hidden');
  }, 4000);
}

// SEARCH ENGINE
function initSearch() {
  const searchInput = document.getElementById('global-search');
  const searchResults = document.getElementById('search-results-dropdown');

  searchInput.oninput = (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      searchResults.classList.add('hidden');
      return;
    }

    let results = [];

    // Search Notes
    appState.notes.forEach(note => {
      if (note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query)) {
        results.push({ type: 'Note', title: note.title, action: () => { navigateTo('notes'); editNote(note.id); } });
      }
    });

    // Search Assignments
    appState.assignments.forEach(asg => {
      if (asg.title.toLowerCase().includes(query)) {
        results.push({ type: 'Assignment', title: asg.title, action: () => navigateTo('assignments') });
      }
    });

    // Search Courses
    appState.courses.forEach(course => {
      if (course.name.toLowerCase().includes(query) || course.faculty.toLowerCase().includes(query)) {
        results.push({ type: 'Course', title: course.name, action: () => { navigateTo('courses'); document.getElementById('course-selector').value = course.id; renderCourses(); } });
      }
    });

    // Display search results
    searchResults.innerHTML = '';
    if (results.length === 0) {
      searchResults.innerHTML = '<p class="text-xs text-slate-500 italic p-3">No matching results found.</p>';
    } else {
      results.slice(0, 5).forEach(res => {
        const item = document.createElement('button');
        item.className = "w-full text-left p-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex flex-col border-b border-slate-100 dark:border-slate-800/60 last:border-0";
        item.innerHTML = `
          <span class="text-[10px] font-bold text-indigo-500 uppercase">${res.type}</span>
          <span class="text-xs text-slate-800 dark:text-slate-200 font-semibold mt-0.5">${res.title}</span>
        `;
        item.onclick = () => {
          res.action();
          searchResults.classList.add('hidden');
          searchInput.value = '';
        };
        searchResults.appendChild(item);
      });
    }
    searchResults.classList.remove('hidden');
  };

  // Close search results dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.add('hidden');
    }
  });
}

// DATA EXPORTERS
function exportToCSV(type) {
  let csvContent = "data:text/csv;charset=utf-8,";
  
  if (type === 'assignments') {
    csvContent += "Title,Subject,Date Assigned,Deadline,Priority,Status,Submission Status\n";
    appState.assignments.forEach(a => {
      const course = appState.courses.find(c => c.id === a.courseId);
      const subjectName = course ? course.name : a.courseId;
      csvContent += `"${a.title}","${subjectName}","${a.dateAssigned}","${a.deadline}","${a.priority}","${a.status}","${a.submissionStatus}"\n`;
    });
  } else if (type === 'labs') {
    csvContent += "Lab Course,Experiment Number,Experiment Title,Code Completed,Record Written,Submitted,Feedback\n";
    appState.labs.forEach(l => {
      const course = appState.courses.find(c => c.id === l.courseId);
      const courseName = course ? course.name : l.courseId;
      csvContent += `"${courseName}",${l.expNum},"${l.title}",${l.codeCompleted},${l.recordWritten},${l.submitted},"${l.facultyFeedback}"\n`;
    });
  } else if (type === 'journals') {
    csvContent += "Date,Course,What Happened,Topics Completed,Notes Written,Homework Assigned,Study Duration (m)\n";
    appState.journalEntries.forEach(j => {
      const course = appState.courses.find(c => c.id === j.courseId);
      const courseName = course ? course.name : j.courseId;
      csvContent += `"${j.date}","${courseName}","${j.whatHappened}","${j.topicsCompleted}",${j.notesWritten},"${j.homeworkAssigned}",${j.studyDuration}\n`;
    });
  }

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `academic_os_${type}_export.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function backupData() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState, null, 2));
  const link = document.createElement("a");
  link.setAttribute("href", dataStr);
  link.setAttribute("download", "academic_os_backup.json");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function restoreData(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const data = JSON.parse(event.target.result);
      if (data.courses && data.journalEntries) {
        appState = data;
        saveState();
        alert('Data successfully restored from backup file!');
        navigateTo('dashboard');
      } else {
        alert('Invalid backup file formatting.');
      }
    } catch (err) {
      alert('Error parsing JSON backup file.');
    }
  };
  reader.readAsText(file);
}

function exportToPDF() {
  window.print();
}

// ----------------------------------------------------------------
// Theme Toggle (Dark / Light Mode)
// ----------------------------------------------------------------
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const currentTheme = appState.settings.theme || 'light';
  
  if (currentTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  toggleBtn.onclick = () => {
    const isDark = document.documentElement.classList.contains('dark');
    if (isDark) {
      document.documentElement.classList.remove('dark');
      appState.settings.theme = 'light';
    } else {
      document.documentElement.classList.add('dark');
      appState.settings.theme = 'dark';
    }
    saveState();
    // Update theme toggle icon
    updateThemeIcon();
  };
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-toggle-icon');
  const isDark = document.documentElement.classList.contains('dark');
  if (isDark) {
    icon.className = "fa-solid fa-sun text-amber-400 text-lg";
  } else {
    icon.className = "fa-solid fa-moon text-indigo-600 text-lg";
  }
}

// APP INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  initTheme();
  initSearch();
  initPomodoro();
  
  // Set default view routing
  navigateTo('dashboard');

  // Set up forms submit handlers
  document.getElementById('journal-form').onsubmit = saveJournalEntry;
  document.getElementById('planner-task-form').onsubmit = addPlannerTask;
  document.getElementById('asg-form').onsubmit = addAssignment;
  document.getElementById('test-form').onsubmit = addTest;
  document.getElementById('lab-form').onsubmit = addLabExperiment;
  document.getElementById('note-form').onsubmit = saveNote;
  document.getElementById('settings-form').onsubmit = saveSettings;

  // Add event listener to restore file loader
  document.getElementById('settings-import').onchange = restoreData;
});
