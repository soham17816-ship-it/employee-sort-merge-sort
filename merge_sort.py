def merge_sort(records, key="emp_id"):
    """
    Sorts a list of Employee objects using the Merge Sort algorithm.

    Parameters:
        records (list): List of Employee objects to sort.
        key (str): Attribute to sort by — "emp_id", "name", "salary", or "department".

    Returns:
        list: A new sorted list of Employee objects.
    """
    # Base case: a list of 0 or 1 elements is already sorted
    if len(records) <= 1:
        return records

    # Divide: split the list into two halves
    mid = len(records) // 2
    left_half = records[:mid]
    right_half = records[mid:]

    # Conquer: recursively sort each half
    sorted_left = merge_sort(left_half, key)
    sorted_right = merge_sort(right_half, key)

    # Combine: merge the two sorted halves
    return merge(sorted_left, sorted_right, key)


def merge(left, right, key):
    """
    Merges two sorted lists of Employee objects into one sorted list.

    Parameters:
        left (list): First sorted list of Employee objects.
        right (list): Second sorted list of Employee objects.
        key (str): Attribute to compare by.

    Returns:
        list: Merged sorted list.
    """
    merged = []
    i = 0  # pointer for left list
    j = 0  # pointer for right list

    while i < len(left) and j < len(right):
        left_val = getattr(left[i], key)
        right_val = getattr(right[j], key)

        # For salary (numeric), compare as numbers; for others, compare as strings
        if key == "salary":
            left_val = float(left_val)
            right_val = float(right_val)
        else:
            left_val = str(left_val).lower()
            right_val = str(right_val).lower()

        if left_val <= right_val:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1

    # Append any remaining elements
    merged.extend(left[i:])
    merged.extend(right[j:])

    return merged
