class Employee:
    """Represents a single employee record."""

    def __init__(self, emp_id, name, department, salary):
        self.emp_id = emp_id          # e.g., "E101"
        self.name = name              # e.g., "Aisha"
        self.department = department  # e.g., "HR"
        self.salary = salary          # e.g., 52000

    def __repr__(self):
        return f"[{self.emp_id}, {self.name}, {self.department}, {self.salary}]"

    def to_row(self):
        """Return a list representation for tabulate display."""
        return [self.emp_id, self.name, self.department, self.salary]
