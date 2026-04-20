// ==================== DATA ====================
const FIRST_NAMES = ["Aisha","Rahul","Sneha","Vikram","Priya","Arjun","Kavya","Rohan","Neha","Amit","Divya","Suresh","Meera","Karan","Pooja","Sahil","Anjali","Manish","Riya","Deepak","Tanvi","Rajesh","Simran","Varun","Nisha","Aarav","Ishita","Yash","Sanya","Vivek"];
const LAST_NAMES = ["Sharma","Patel","Gupta","Singh","Kumar","Verma","Joshi","Mehta","Reddy","Nair","Rao","Das","Iyer","Khan","Desai","Bhosale","Gharat","Ghorpade","Kale","Pawar"];
const DEPARTMENTS = ["IT","HR","Finance","Sales","Marketing","Operations"];

function randChoice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function generateEmployees(n) {
  const emps = [];
  for (let i = 1; i <= n; i++) {
    emps.push({
      emp_id: `E${String(i).padStart(3, '0')}`,
      name: `${randChoice(FIRST_NAMES)} ${randChoice(LAST_NAMES)}`,
      department: randChoice(DEPARTMENTS),
      salary: randInt(25000, 150000),
    });
  }
  // Shuffle
  for (let i = emps.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [emps[i], emps[j]] = [emps[j], emps[i]];
  }
  return emps;
}

function getSampleEmployees() {
  return [
    { emp_id: "E101", name: "Aisha", department: "HR", salary: 52000 },
    { emp_id: "E102", name: "Vikram", department: "IT", salary: 60000 },
    { emp_id: "E103", name: "Rahul", department: "IT", salary: 45000 },
    { emp_id: "E104", name: "Sneha", department: "Finance", salary: 58000 },
    { emp_id: "E105", name: "Priya", department: "Sales", salary: 50000 },
    { emp_id: "E106", name: "Arjun", department: "Marketing", salary: 47000 },
    { emp_id: "E107", name: "Kavya", department: "Operations", salary: 53000 },
    { emp_id: "E108", name: "Rohan", department: "HR", salary: 49000 },
    { emp_id: "E109", name: "Neha", department: "Finance", salary: 62000 },
    { emp_id: "E110", name: "Amit", department: "Sales", salary: 55000 },
  ];
}

// ==================== MERGE SORT ====================
let comparisonCount = 0;

function mergeSort(arr, key) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid), key);
  const right = mergeSort(arr.slice(mid), key);
  return merge(left, right, key);
}

function merge(left, right, key) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    comparisonCount++;
    let lv = left[i][key], rv = right[j][key];
    if (key === 'salary') { lv = Number(lv); rv = Number(rv); }
    else { lv = String(lv).toLowerCase(); rv = String(rv).toLowerCase(); }
    if (lv <= rv) { result.push(left[i++]); }
    else { result.push(right[j++]); }
  }
  return result.concat(left.slice(i), right.slice(j));
}

// ==================== STATE ====================
let currentKey = 'emp_id';
let currentEmployees = [];
let complexityChart = null;

const KEY_LABELS = { emp_id: 'Employee ID', name: 'Name', salary: 'Salary', department: 'Department' };

// ==================== DOM HELPERS ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function formatSalary(s) { return '₹' + Number(s).toLocaleString('en-IN'); }

function deptClass(d) { return `dept-${d}`; }

function renderTable(tableId, employees) {
  const tbody = $(`#${tableId} tbody`);
  tbody.innerHTML = employees.map((e, i) => `
    <tr class="table-row" style="animation: fadeUp 0.3s ${i * 0.03}s both">
      <td>${i + 1}</td>
      <td><strong>${e.emp_id}</strong></td>
      <td>${e.name}</td>
      <td><span class="dept-badge ${deptClass(e.department)}">${e.department}</span></td>
      <td class="salary-cell">${formatSalary(e.salary)}</td>
    </tr>
  `).join('');
}

// ==================== SORT SECTION ====================
function performSort(employees, key) {
  comparisonCount = 0;
  const before = employees.map(e => ({ ...e }));
  const t0 = performance.now();
  const sorted = mergeSort(employees.map(e => ({ ...e })), key);
  const elapsed = performance.now() - t0;

  // Show stats
  $('#statsRow').style.display = '';
  $('#statRecords').textContent = sorted.length;
  $('#statTime').textContent = elapsed.toFixed(3) + ' ms';
  $('#statComparisons').textContent = comparisonCount;
  $('#statKey').textContent = KEY_LABELS[key];

  // Show tables
  $('#tablesGrid').style.display = '';
  renderTable('unsortedTable', before);
  renderTable('sortedTable', sorted);
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
  // Nav links
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      $$('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Dataset size slider
  const sizeSlider = $('#datasetSize');
  const sizeValue = $('#datasetSizeValue');
  sizeSlider.addEventListener('input', () => { sizeValue.textContent = sizeSlider.value; });

  // Sort key buttons
  $$('.key-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.key-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentKey = btn.dataset.key;
    });
  });

  // Generate & Sort
  $('#generateBtn').addEventListener('click', () => {
    const n = parseInt(sizeSlider.value);
    currentEmployees = generateEmployees(n);
    performSort(currentEmployees, currentKey);
  });

  // Use Sample Data
  $('#useSampleBtn').addEventListener('click', () => {
    sizeSlider.value = 10;
    sizeValue.textContent = '10';
    currentEmployees = getSampleEmployees();
    performSort(currentEmployees, currentKey);
  });

  // ==================== VISUALIZATION ====================
  const vizSizeSlider = $('#vizSize');
  const vizSizeValue = $('#vizSizeValue');
  const vizSpeedSlider = $('#vizSpeed');
  const vizSpeedValue = $('#vizSpeedValue');

  vizSizeSlider.addEventListener('input', () => { vizSizeValue.textContent = vizSizeSlider.value; });
  vizSpeedSlider.addEventListener('input', () => { vizSpeedValue.textContent = vizSpeedSlider.value + 'x'; });

  let vizRunning = false;
  let vizArray = [];

  function renderBars(arr, highlights = {}) {
    const container = $('#vizBars');
    const maxVal = Math.max(...arr);
    const barWidth = Math.max(20, Math.min(50, 680 / arr.length - 4));
    container.innerHTML = arr.map((val, i) => {
      let cls = '';
      if (highlights.comparing && highlights.comparing.includes(i)) cls = 'comparing';
      if (highlights.sorted && highlights.sorted.includes(i)) cls = 'sorted';
      const h = (val / maxVal) * 200 + 20;
      return `<div class="viz-bar ${cls}" style="height:${h}px;width:${barWidth}px;background:${cls ? '' : `hsl(${240 + (i / arr.length) * 60}, 70%, 65%)`}">
        <span>${val}</span>
      </div>`;
    }).join('');
  }

  function generateVizArray(n) {
    const arr = [];
    for (let i = 0; i < n; i++) arr.push(randInt(5, 99));
    return arr;
  }

  function initViz() {
    vizArray = generateVizArray(parseInt(vizSizeSlider.value));
    renderBars(vizArray);
    $('#vizStatus').innerHTML = 'Press <strong>Start</strong> to begin the visualization';
  }

  async function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  async function vizMergeSort(arr, l, r) {
    if (!vizRunning) return;
    if (r - l <= 1) return;
    const mid = Math.floor((l + r) / 2);
    $('#vizStatus').innerHTML = `<strong>Dividing:</strong> splitting [${l}..${r - 1}] at index ${mid}`;
    await sleep(getDelay());
    await vizMergeSort(arr, l, mid);
    await vizMergeSort(arr, mid, r);
    await vizMerge(arr, l, mid, r);
  }

  async function vizMerge(arr, l, mid, r) {
    if (!vizRunning) return;
    const left = arr.slice(l, mid);
    const right = arr.slice(mid, r);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      if (!vizRunning) return;
      renderBars(arr, { comparing: [l + i, mid + j] });
      $('#vizStatus').innerHTML = `<strong>Comparing:</strong> ${left[i]} vs ${right[j]}`;
      await sleep(getDelay());
      if (left[i] <= right[j]) { arr[k++] = left[i++]; }
      else { arr[k++] = right[j++]; }
      renderBars(arr, { sorted: Array.from({ length: k - l }, (_, idx) => l + idx) });
      await sleep(getDelay() / 2);
    }
    while (i < left.length) { arr[k++] = left[i++]; }
    while (j < right.length) { arr[k++] = right[j++]; }
    const sortedIndices = Array.from({ length: r - l }, (_, idx) => l + idx);
    renderBars(arr, { sorted: sortedIndices });
    $('#vizStatus').innerHTML = `<strong>Merged:</strong> range [${l}..${r - 1}]`;
    await sleep(getDelay());
  }

  function getDelay() {
    const speed = parseInt(vizSpeedSlider.value);
    return Math.max(50, 800 - speed * 75);
  }

  $('#vizStartBtn').addEventListener('click', async () => {
    if (vizRunning) return;
    vizRunning = true;
    $('#vizStartBtn').disabled = true;
    vizArray = generateVizArray(parseInt(vizSizeSlider.value));
    renderBars(vizArray);
    await sleep(300);
    await vizMergeSort(vizArray, 0, vizArray.length);
    if (vizRunning) {
      renderBars(vizArray, { sorted: vizArray.map((_, i) => i) });
      $('#vizStatus').innerHTML = '✅ <strong>Sorting complete!</strong> Array is now fully sorted.';
    }
    vizRunning = false;
    $('#vizStartBtn').disabled = false;
  });

  $('#vizResetBtn').addEventListener('click', () => {
    vizRunning = false;
    $('#vizStartBtn').disabled = false;
    initViz();
  });

  initViz();

  // ==================== COMPLEXITY ANALYSIS ====================
  $('#runBenchmarkBtn').addEventListener('click', async () => {
    const sizes = [10, 50, 100, 500, 1000, 5000, 10000];
    const times = [];
    const progress = $('#benchmarkProgress');
    const fill = $('#progressFill');
    const text = $('#progressText');
    progress.style.display = '';
    $('#runBenchmarkBtn').disabled = true;

    for (let idx = 0; idx < sizes.length; idx++) {
      const n = sizes[idx];
      const data = generateEmployees(n);
      comparisonCount = 0;
      const t0 = performance.now();
      mergeSort(data, 'salary');
      const elapsed = performance.now() - t0;
      times.push(elapsed);
      fill.style.width = `${((idx + 1) / sizes.length) * 100}%`;
      text.textContent = `n = ${n} done`;
      await sleep(100);
    }

    // Render table
    const nlogn = sizes.map(n => n * Math.log2(n));
    const nsq = sizes.map(n => n * n);
    const tbody = $('#benchmarkBody');
    tbody.innerHTML = sizes.map((n, i) => `
      <tr style="animation: fadeUp 0.3s ${i * 0.05}s both">
        <td><strong>${n.toLocaleString()}</strong></td>
        <td class="salary-cell">${times[i].toFixed(4)}</td>
        <td class="salary-cell">${nlogn[i].toFixed(0)}</td>
        <td class="salary-cell">${nsq[i].toLocaleString()}</td>
      </tr>
    `).join('');

    // Render chart
    const scale = times[times.length - 1] / nlogn[nlogn.length - 1];
    const nlognScaled = nlogn.map(v => v * scale);
    const scaleSq = (times[times.length - 1] / nsq[nsq.length - 1]) * 3;
    const nsqScaled = nsq.map(v => v * scaleSq);

    if (complexityChart) complexityChart.destroy();
    const ctx = $('#complexityChart').getContext('2d');
    complexityChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: sizes.map(String),
        datasets: [
          {
            label: 'Merge Sort (measured)',
            data: times,
            borderColor: '#818cf8',
            backgroundColor: 'rgba(129,140,248,0.1)',
            borderWidth: 2.5,
            pointRadius: 5,
            pointBackgroundColor: '#818cf8',
            fill: true,
            tension: 0.3,
          },
          {
            label: 'O(n log n) theoretical',
            data: nlognScaled,
            borderColor: '#34d399',
            borderWidth: 2,
            borderDash: [8, 4],
            pointRadius: 3,
            pointBackgroundColor: '#34d399',
            fill: false,
            tension: 0.3,
          },
          {
            label: 'O(n²) theoretical',
            data: nsqScaled,
            borderColor: '#f87171',
            borderWidth: 2,
            borderDash: [8, 4],
            pointRadius: 3,
            pointBackgroundColor: '#f87171',
            fill: false,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#94a3b8', font: { family: 'Inter', size: 12 } } },
        },
        scales: {
          x: {
            title: { display: true, text: 'Input Size (n)', color: '#94a3b8', font: { family: 'Inter' } },
            ticks: { color: '#64748b' },
            grid: { color: 'rgba(255,255,255,0.04)' },
          },
          y: {
            title: { display: true, text: 'Time (ms)', color: '#94a3b8', font: { family: 'Inter' } },
            ticks: { color: '#64748b' },
            grid: { color: 'rgba(255,255,255,0.04)' },
          },
        },
      },
    });

    text.textContent = 'Complete!';
    setTimeout(() => { progress.style.display = 'none'; }, 2000);
    $('#runBenchmarkBtn').disabled = false;
  });

  // ==================== TEST CASES ====================
  $('#runTestsBtn').addEventListener('click', () => {
    const tests = [];
    const t0All = performance.now();

    // Test 1
    let data = [
      { emp_id: "E101", name: "Aisha", department: "HR", salary: 52000 },
      { emp_id: "E102", name: "Vikram", department: "IT", salary: 60000 },
      { emp_id: "E103", name: "Rahul", department: "IT", salary: 45000 },
    ];
    let sorted = mergeSort(data, 'emp_id');
    tests.push({
      name: 'Already Sorted List',
      desc: 'Sorting a pre-sorted list by Employee ID should maintain order.',
      passed: sorted.map(e => e.emp_id).join(',') === 'E101,E102,E103',
    });

    // Test 2
    data = [
      { emp_id: "E105", name: "Priya", department: "Sales", salary: 50000 },
      { emp_id: "E104", name: "Sneha", department: "Finance", salary: 58000 },
      { emp_id: "E103", name: "Rahul", department: "IT", salary: 45000 },
      { emp_id: "E102", name: "Vikram", department: "IT", salary: 60000 },
      { emp_id: "E101", name: "Aisha", department: "HR", salary: 52000 },
    ];
    sorted = mergeSort(data, 'emp_id');
    tests.push({
      name: 'Reverse Sorted List',
      desc: 'Sorting a reverse-sorted list should produce correct ascending order.',
      passed: sorted.map(e => e.emp_id).join(',') === 'E101,E102,E103,E104,E105',
    });

    // Test 3
    data = [{ emp_id: "E103", name: "Rahul", department: "IT", salary: 45000 }];
    sorted = mergeSort(data, 'emp_id');
    tests.push({
      name: 'Single Element',
      desc: 'A single-element array should remain unchanged.',
      passed: sorted.length === 1 && sorted[0].emp_id === 'E103',
    });

    // Test 4
    data = [
      { emp_id: "E201", name: "Alice", department: "HR", salary: 50000 },
      { emp_id: "E202", name: "Bob", department: "IT", salary: 50000 },
    ];
    sorted = mergeSort(data, 'salary');
    tests.push({
      name: 'Equal Values (Stability)',
      desc: 'Records with equal salary should preserve original order (stable sort).',
      passed: sorted[0].emp_id === 'E201' && sorted[1].emp_id === 'E202',
    });

    // Test 5
    const t0 = performance.now();
    data = generateEmployees(10000);
    sorted = mergeSort(data, 'salary');
    const elapsed = performance.now() - t0;
    let isSorted = true;
    for (let k = 0; k < sorted.length - 1; k++) {
      if (sorted[k].salary > sorted[k + 1].salary) { isSorted = false; break; }
    }
    tests.push({
      name: 'Large Dataset (10,000 records)',
      desc: 'Sort 10K records by salary in under 1 second and verify order.',
      passed: elapsed < 1000 && sorted.length === 10000 && isSorted,
      time: elapsed.toFixed(2) + ' ms',
    });

    // Test 6
    data = [
      { emp_id: "E301", name: "Zara", department: "Sales", salary: 40000 },
      { emp_id: "E302", name: "Amit", department: "IT", salary: 55000 },
      { emp_id: "E303", name: "Maya", department: "HR", salary: 48000 },
    ];
    sorted = mergeSort(data, 'name');
    const names = sorted.map(e => e.name);
    const sortedNames = [...names].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    tests.push({
      name: 'Alphabetical Sort (by Name)',
      desc: 'Sorting by name should produce alphabetical order.',
      passed: names.join(',') === sortedNames.join(','),
    });

    // Test 7
    sorted = mergeSort([], 'emp_id');
    tests.push({
      name: 'Empty List',
      desc: 'Sorting an empty array should return an empty array.',
      passed: sorted.length === 0,
    });

    const totalTime = performance.now() - t0All;

    // Render results
    const grid = $('#testsGrid');
    grid.innerHTML = tests.map((t, i) => `
      <div class="test-card glass-card ${t.passed ? 'pass' : 'fail'}" style="animation: fadeUp 0.4s ${i * 0.07}s both">
        <div class="test-icon">${t.passed ? '✅' : '❌'}</div>
        <div class="test-info">
          <div class="test-name">${t.name}</div>
          <div class="test-desc">${t.desc}</div>
          ${t.time ? `<div class="test-time">⏱ ${t.time}</div>` : ''}
        </div>
      </div>
    `).join('');

    const passed = tests.filter(t => t.passed).length;
    const failed = tests.length - passed;
    $('#testsSummary').style.display = '';
    $('#totalTests').textContent = tests.length;
    $('#passedTests').textContent = passed;
    $('#failedTests').textContent = failed;
    $('#totalTime').textContent = totalTime.toFixed(2) + ' ms';
  });

  // Scroll-based nav highlighting
  const sections = ['sort', 'visualize', 'complexity', 'tests'];
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    for (const id of sections) {
      const sec = document.getElementById(id);
      if (sec && scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.section === id));
      }
    }
  });
});
