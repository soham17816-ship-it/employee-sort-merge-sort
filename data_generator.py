import random
from employee import Employee

# Pool of sample first names
FIRST_NAMES = [
    "Aisha", "Rahul", "Sneha", "Vikram", "Priya",
    "Arjun", "Kavya", "Rohan", "Neha", "Amit",
    "Divya", "Suresh", "Meera", "Karan", "Pooja",
    "Sahil", "Anjali", "Manish", "Riya", "Deepak",
    "Tanvi", "Rajesh", "Simran", "Varun", "Nisha",
    "Aarav", "Ishita", "Yash", "Sanya", "Vivek"
]

# Pool of sample last names
LAST_NAMES = [
    "Sharma", "Patel", "Gupta", "Singh", "Kumar",
    "Verma", "Joshi", "Mehta", "Reddy", "Nair",
    "Rao", "Das", "Iyer", "Khan", "Desai",
    "Bhosale", "Gharat", "Ghorpade", "Kale", "Pawar"
]

# Department options
DEPARTMENTS = ["IT", "HR", "Finance", "Sales", "Marketing", "Operations"]


def generate_employees(n):
    """
    Generates a list of n random Employee objects.

    Parameters:
        n (int): Number of employees to generate.

    Returns:
        list: List of Employee objects with random data.
    """
    employees = []
    for i in range(1, n + 1):
        emp_id = f"E{i:03d}"  # E001, E002, ..., E999, E1000, ...
        first = random.choice(FIRST_NAMES)
        last = random.choice(LAST_NAMES)
        name = f"{first} {last}"
        department = random.choice(DEPARTMENTS)
        salary = random.randint(25000, 150000)
        employees.append(Employee(emp_id, name, department, salary))

    # Shuffle so the list is not already sorted by ID
    random.shuffle(employees)
    return employees


def get_sample_employees():
    """
    Returns the 5 sample employees from the SLA report (E101–E105),
    plus 5 additional records for a richer demo.
    """
    samples = [
        Employee("E101", "Aisha", "HR", 52000),
        Employee("E102", "Vikram", "IT", 60000),
        Employee("E103", "Rahul", "IT", 45000),
        Employee("E104", "Sneha", "Finance", 58000),
        Employee("E105", "Priya", "Sales", 50000),
        Employee("E106", "Arjun", "Marketing", 47000),
        Employee("E107", "Kavya", "Operations", 53000),
        Employee("E108", "Rohan", "HR", 49000),
        Employee("E109", "Neha", "Finance", 62000),
        Employee("E110", "Amit", "Sales", 55000),
    ]
    return samples
