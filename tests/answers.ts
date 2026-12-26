/** A right answer for every exercise where the student writes Python. */
export const answers: Record<string, string> = {
  'print-a-message': 'print("Hello")',
  'use-variables': 'price = 10\nquantity = 3\nprint(price * quantity)',
  'ask-for-a-number': 'n = int(input("Number? "))\nprint(n * 2)',
  'print-many-things': 'day = 15\nmonth = 8\nyear = 1947\nprint(day, month, year, sep="-")',
  'divide-and-remainder': 'm = int(input())\nprint(m // 60)\nprint(m % 60)',
  'use-math-tools': 'import math\narea = int(input())\nprint(math.sqrt(area))',
  'find-the-bug': 'a = int(input())\nb = int(input())\naverage = (a + b) / 2\nprint(average)',

  'if-in-python': 'mark = int(input())\nif mark >= 50:\n    print("Pass")\nelse:\n    print("Fail")',
  'elif-in-python': 'n = int(input())\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")',
  'add-with-a-loop': 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total = total + i\nprint(total)',
  'while-in-python': 'n = int(input())\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Go!")',
  'change-a-list': 'bag = ["pen", "book"]\nbag.append("bottle")\nbag[0] = "pencil"\nprint(bag)',
  'largest-in-a-list': 'numbers = [int(x) for x in input().split()]\nlargest = numbers[0]\nfor n in numbers:\n    if n > largest:\n        largest = n\nprint(largest)',
  'same-both-ways': 'word = input()\nif word == word[::-1]:\n    print("Yes")\nelse:\n    print("No")',
  'make-a-phone-book': 'book = {"Asha": 100, "Rahul": 200}\nname = input()\nprint(book.get(name, "Not found"))',
  'numbers-in-a-grid': 'import numpy as np\n\na = np.array([[1, 2], [3, 4]])\nb = np.array([[5, 6], [7, 8]])\nprint(np.add(a, b))',
  'write-a-function': 'def larger(a, b):\n    if a > b:\n        return a\n    return b\n\nprint(larger(int(input()), int(input())))',
  'return-two-things': 'def rectangle(l, w):\n    return l * w, 2 * (l + w)\n\narea, perimeter = rectangle(int(input()), int(input()))\nprint(area)\nprint(perimeter)',
  'never-ending-calls': 'def list_sum(numbers):\n    if not numbers:\n        return 0\n    return numbers[0] + list_sum(numbers[1:])\n\nprint(list_sum([1, 2, 3, 4]))',
  'write-with-recursion': 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(int(input())))',
};
