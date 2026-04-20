import time
import copy
import sys
import io

# Fix Windows console encoding for Unicode output
if sys.stdout.encoding != "utf-8":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

from employee import Employee
from merge_sort import merge_sort
from data_generator import get_sample_employees, generate_employees
from display import print_table, print_comparison
from complexity_analysis import run_complexity_analysis


KEY_MAP = {
    "1": "emp_id",
    "2": "name",
    "3": "salary",
    "4": "department",
}

KEY_LABELS = {
    "emp_id": "Employee ID",
    "name": "Name",
    "salary": "Salary",
    "department": "Department",
}


def show_menu():
    """Display the main menu and return the user's choice."""
    print("\n" + "=" * 50)
    print("  Employee Record Sorter (Merge Sort)")
    print("  ADSA Micro-Project — SAKEC")
    print("=" * 50)
    print("  1. Sort by Employee ID")
    print("  2. Sort by Name")
    print("  3. Sort by Salary")
    print("  4. Sort by Department")
    print("  5. Run complexity analysis")
    print("  6. Run all test cases")
    print("  7. Exit")
    print("-" * 50)
    return input("  Enter your choice (1-7): ").strip()


def sort_and_display(employees, key):
    """Sort the employee list by the given key and display results."""
    before = copy.deepcopy(employees)

    start = time.time()
    sorted_employees = merge_sort(employees, key=key)
    elapsed_ms = (time.time() - start) * 1000

    print_comparison(before, sorted_employees, key=KEY_LABELS.get(key, key))
    print(f"  ⏱  Time taken: {elapsed_ms:.4f} ms")
    print(f"  📊 Records sorted: {len(sorted_employees)}")


def run_tests():
    """Run all specified test cases and report results."""
    print("\n" + "=" * 60)
    print("  RUNNING TEST CASES")
    print("=" * 60)

    results = []

    # Test 1: Already sorted list
    test_name = "Already sorted list"
    data = [
        Employee("E101", "Aisha", "HR", 52000),
        Employee("E102", "Vikram", "IT", 60000),
        Employee("E103", "Rahul", "IT", 45000),
    ]
    sorted_data = merge_sort(data, key="emp_id")
    passed = [e.emp_id for e in sorted_data] == ["E101", "E102", "E103"]
    results.append((test_name, passed))

    # Test 2: Reverse sorted list
    test_name = "Reverse sorted list"
    data = [
        Employee("E105", "Priya", "Sales", 50000),
        Employee("E104", "Sneha", "Finance", 58000),
        Employee("E103", "Rahul", "IT", 45000),
        Employee("E102", "Vikram", "IT", 60000),
        Employee("E101", "Aisha", "HR", 52000),
    ]
    sorted_data = merge_sort(data, key="emp_id")
    passed = [e.emp_id for e in sorted_data] == ["E101", "E102", "E103", "E104", "E105"]
    results.append((test_name, passed))

    # Test 3: Single element
    test_name = "Single element"
    data = [Employee("E103", "Rahul", "IT", 45000)]
    sorted_data = merge_sort(data, key="emp_id")
    passed = len(sorted_data) == 1 and sorted_data[0].emp_id == "E103"
    results.append((test_name, passed))

    # Test 4: Equal salary values (stability)
    test_name = "Equal salary values (stability)"
    data = [
        Employee("E201", "Alice", "HR", 50000),
        Employee("E202", "Bob", "IT", 50000),
    ]
    sorted_data = merge_sort(data, key="salary")
    passed = (sorted_data[0].emp_id == "E201" and sorted_data[1].emp_id == "E202")
    results.append((test_name, passed))

    # Test 5: Large dataset (10,000 employees in < 1 sec)
    test_name = "Large dataset (10,000 records)"
    data = generate_employees(10000)
    start = time.time()
    sorted_data = merge_sort(data, key="salary")
    elapsed = time.time() - start
    passed = elapsed < 1.0 and len(sorted_data) == 10000
    # Also verify sorted order
    for k in range(len(sorted_data) - 1):
        if sorted_data[k].salary > sorted_data[k + 1].salary:
            passed = False
            break
    results.append((test_name, passed, f"{elapsed * 1000:.2f} ms"))

    # Test 6: Sort by name (alphabetical)
    test_name = "Sort by name (alphabetical)"
    data = [
        Employee("E301", "Zara", "Sales", 40000),
        Employee("E302", "Amit", "IT", 55000),
        Employee("E303", "Maya", "HR", 48000),
    ]
    sorted_data = merge_sort(data, key="name")
    names = [e.name for e in sorted_data]
    passed = names == sorted(names, key=str.lower)
    results.append((test_name, passed))

    # Test 7: Empty list
    test_name = "Empty list"
    sorted_data = merge_sort([], key="emp_id")
    passed = sorted_data == []
    results.append((test_name, passed))

    # Print results
    print(f"\n{'Test':<40}{'Result':<10}{'Notes'}")
    print("-" * 65)
    all_passed = True
    for entry in results:
        name = entry[0]
        status = "✅ PASS" if entry[1] else "❌ FAIL"
        notes = entry[2] if len(entry) > 2 else ""
        if not entry[1]:
            all_passed = False
        print(f"  {name:<38}{status:<10}{notes}")
    print("-" * 65)
    print(f"  {'ALL TESTS PASSED ✅' if all_passed else 'SOME TESTS FAILED ❌'}")
    print()
    return all_passed


def main():
    """Main entry point — interactive menu loop."""
    employees = get_sample_employees()

    while True:
        choice = show_menu()

        if choice in KEY_MAP:
            key = KEY_MAP[choice]
            sort_and_display(employees, key)

        elif choice == "5":
            run_complexity_analysis()

        elif choice == "6":
            run_tests()

        elif choice == "7":
            print("\n  Goodbye! 👋\n")
            break

        else:
            print("\n  ⚠  Invalid choice. Please enter 1-7.")


if __name__ == "__main__":
    main()
