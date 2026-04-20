import time
import sys
import io

# Fix Windows console encoding for Unicode output
if sys.stdout.encoding != "utf-8":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

import matplotlib
matplotlib.use("Agg")  # Non-interactive backend so it works without a display
import matplotlib.pyplot as plt
import math

from data_generator import generate_employees
from merge_sort import merge_sort


def run_complexity_analysis():
    """
    Measures the execution time of Merge Sort for various input sizes,
    prints the results, and saves a comparison graph as complexity_graph.png.
    """
    sizes = [10, 100, 500, 1000, 5000, 10000]
    merge_sort_times = []  # in milliseconds

    print("\n" + "=" * 60)
    print("  COMPLEXITY ANALYSIS — Merge Sort")
    print("=" * 60)
    print(f"{'Input Size (n)':<20}{'Time (ms)':<15}")
    print("-" * 35)

    for n in sizes:
        employees = generate_employees(n)

        start = time.perf_counter()
        merge_sort(employees, key="salary")
        end = time.perf_counter()

        elapsed_ms = (end - start) * 1000
        merge_sort_times.append(elapsed_ms)
        print(f"{n:<20}{elapsed_ms:<15.4f}")

    print("-" * 35)

    # --- Plot the graph ---
    fig, ax = plt.subplots(figsize=(10, 6))

    # Actual Merge Sort measured times
    ax.plot(sizes, merge_sort_times, "bo-", linewidth=2, markersize=8, label="Merge Sort (measured)")

    # Theoretical O(n log n) reference curve — scaled to match the largest measured value
    n_log_n_ref = [n * math.log2(n) for n in sizes]
    scale = merge_sort_times[-1] / n_log_n_ref[-1]
    n_log_n_scaled = [val * scale for val in n_log_n_ref]
    ax.plot(sizes, n_log_n_scaled, "g--", linewidth=1.5, label="O(n log n) theoretical")

    # Theoretical O(n²) reference curve — scaled so the largest point matches
    n_sq_ref = [n * n for n in sizes]
    scale_sq = merge_sort_times[-1] / n_sq_ref[-1] * 3  # scale up a bit for visibility
    n_sq_scaled = [val * scale_sq for val in n_sq_ref]
    ax.plot(sizes, n_sq_scaled, "r--", linewidth=1.5, label="O(n²) theoretical (e.g. Bubble Sort)")

    ax.set_xlabel("Number of Records (n)", fontsize=12)
    ax.set_ylabel("Time (milliseconds)", fontsize=12)
    ax.set_title("Merge Sort — Time Complexity Analysis", fontsize=14, fontweight="bold")
    ax.legend(fontsize=11)
    ax.grid(True, linestyle="--", alpha=0.7)

    plt.tight_layout()
    plt.savefig("complexity_graph.png", dpi=150)
    print(f"\n[OK] Graph saved as complexity_graph.png")


if __name__ == "__main__":
    run_complexity_analysis()
