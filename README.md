# 📊 Employee Record Sorting System — Merge Sort

> **ADSA Micro-Project | Shah & Anchor Kutchhi Engineering College (SAKEC)**

An interactive Employee Record Sorting System built with **Python** and a **Web-based UI**, demonstrating the **Merge Sort algorithm** with step-by-step visualization, complexity analysis, and automated test cases.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔄 **Multi-Key Sorting** | Sort employee records by ID, Name, Salary, or Department |
| 📊 **Merge Sort Visualization** | Animated step-by-step breakdown of divide-and-conquer |
| ⚡ **Complexity Analysis** | Live benchmarks with O(n log n) vs O(n²) comparison charts |
| ✅ **Automated Test Suite** | 7 test cases covering edge cases, stability, and performance |
| 🎨 **Interactive Web UI** | Beautiful dark-themed dashboard — no installation needed |
| 🖥️ **CLI Interface** | Terminal-based menu-driven interface with formatted tables |

---

## 🖼️ Screenshots

### Web UI — Sorting Dashboard
Open `ui/index.html` in any browser to access the interactive demo.

### CLI — Terminal Interface
Run `python main.py` for the command-line version with tabulated output.

---

## 🗂️ Project Structure

```
employee_sort_adsa/
├── main.py                  # CLI entry point — interactive menu
├── employee.py              # Employee class definition
├── merge_sort.py            # Merge Sort algorithm implementation
├── data_generator.py        # Random employee data generator
├── display.py               # Formatted table display (tabulate)
├── complexity_analysis.py   # Benchmarking & graph generation
├── complexity_graph.png     # Generated performance graph
├── requirements.txt         # Python dependencies
├── README.md                # This file
├── .gitignore               # Git ignore rules
└── ui/                      # Web-based demonstration UI
    ├── index.html           # Main HTML page
    ├── style.css            # Dark glassmorphism theme
    └── app.js               # Sorting engine, visualizer & tests
```

---

## 🚀 Getting Started

### Option 1: Web UI (No Installation)

Simply open the HTML file in your browser:

```
ui/index.html
```

> 💡 No server, no build tools, no dependencies — just double-click and go!

### Option 2: Python CLI

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the application:**
   ```bash
   python main.py
   ```

3. **Choose from the menu:**
   ```
   ==================================================
     Employee Record Sorter (Merge Sort)
     ADSA Micro-Project — SAKEC
   ==================================================
     1. Sort by Employee ID
     2. Sort by Name
     3. Sort by Salary
     4. Sort by Department
     5. Run complexity analysis
     6. Run all test cases
     7. Exit
   --------------------------------------------------
   ```

---

## 🔧 Algorithm: Merge Sort

Merge Sort is a **divide-and-conquer** sorting algorithm with guaranteed **O(n log n)** time complexity.

### How It Works

```
[E105, E103, E101, E104, E102]      ← Unsorted
         /              \
   [E105, E103]    [E101, E104, E102]   ← Divide
    /       \        /          \
 [E105]  [E103]  [E101]  [E104, E102]  ← Divide
                          /       \
                      [E104]   [E102]   ← Divide
                          \       /
                      [E102, E104]      ← Merge
                  \          /
            [E101, E102, E104]          ← Merge
      \              /
[E101, E102, E103, E104, E105]         ← Merge (Sorted!)
```

### Complexity

| Case | Time | Space |
|------|------|-------|
| Best | O(n log n) | O(n) |
| Average | O(n log n) | O(n) |
| Worst | O(n log n) | O(n) |

### Why Merge Sort?

- ✅ **Stable sort** — preserves relative order of equal elements
- ✅ **Guaranteed O(n log n)** — no worst-case degradation like QuickSort
- ✅ **Predictable performance** — ideal for large datasets
- ❌ **O(n) extra space** — uses additional memory for merging

---

## ✅ Test Cases

| # | Test Case | Description |
|---|-----------|-------------|
| 1 | Already Sorted List | Verifies pre-sorted data remains in order |
| 2 | Reverse Sorted List | Sorts fully reversed data correctly |
| 3 | Single Element | Handles edge case of 1-element array |
| 4 | Equal Values (Stability) | Confirms stable sort behavior |
| 5 | Large Dataset (10K) | Sorts 10,000 records in under 1 second |
| 6 | Alphabetical Sort | Verifies name-based alphabetical ordering |
| 7 | Empty List | Handles edge case of empty input |

---

## 🛠️ Technologies Used

- **Python 3** — Core sorting logic & CLI
- **HTML / CSS / JavaScript** — Interactive web UI
- **Matplotlib** — Complexity analysis graphs
- **Chart.js** — Browser-based performance charts
- **Tabulate** — Formatted terminal table output

---

## 👥 Team

**ADSA Micro-Project — Shah & Anchor Kutchhi Engineering College (SAKEC)**

---

## 📄 License

This project is developed for academic purposes as part of the ADSA (Advanced Data Structures & Algorithms) course.
