from tabulate import tabulate


def print_table(records, title="Employee Records"):
    """
    Prints a list of Employee objects as a formatted table.

    Parameters:
        records (list): List of Employee objects.
        title (str): Title to display above the table.
    """
    print(f"\n{'=' * 60}")
    print(f"  {title}")
    print(f"{'=' * 60}")

    headers = ["Emp ID", "Name", "Department", "Salary"]
    rows = [emp.to_row() for emp in records]
    print(tabulate(rows, headers=headers, tablefmt="grid"))
    print()


def print_comparison(before, after, key):
    """
    Prints the unsorted and sorted tables side by side (vertically stacked).

    Parameters:
        before (list): Unsorted list of Employee objects.
        after (list): Sorted list of Employee objects.
        key (str): The attribute used for sorting.
    """
    print_table(before, title="BEFORE Sorting (Unsorted)")
    print_table(after, title=f"AFTER Sorting by '{key}'")
