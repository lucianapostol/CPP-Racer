// C++ Circuit — 5 Difficulty Levels (15 handcrafted C++ questions each = 75 total)
// No database required; all state runs locally in the browser.

const LEVELS = [
  {
    id: 1,
    name: "Rookie Oval",
    difficulty: "Easy",
    subtitle: "C++ Basics, Types, I/O & Operators",
    trackType: "oval",
    accentHue: 152, // emerald
    questions: [
      {
        type: "Code Completion",
        prompt: 'Complete the statement to print "Hello, C++!" to standard output:',
        code: `#include <iostream>
int main() {
    std::____ << "Hello, C++!";
    return 0;
}`,
        options: ["cout", "cin", "print", "write"],
        answer: 0,
        explanation: "std::cout is the standard character output stream used with << to print text."
      },
      {
        type: "Concept",
        prompt: "Which standard header is required to use std::cout and std::cin?",
        code: `#include ____`,
        options: ["<iostream>", "<stdio>", "<console>", "<stream>"],
        answer: 0,
        explanation: "<iostream> declares std::cout, std::cin, std::cerr, and related I/O stream objects."
      },
      {
        type: "Output Prediction",
        prompt: "What does this C++ snippet print?",
        code: `int a = 7;
int b = 3;
std::cout << a + b * 2;`,
        options: ["13", "20", "17", "10"],
        answer: 0,
        explanation: "Multiplication (*) has higher precedence than addition (+), so 7 + (3 * 2) = 13."
      },
      {
        type: "Instruction",
        prompt: "Which instruction declares an integer variable named speed initialized to 120?",
        code: `// Declare speed with value 120`,
        options: [
          "int speed = 120;",
          "integer speed = 120;",
          "var speed: int = 120;",
          "int = speed 120;"
        ],
        answer: 0,
        explanation: "C++ variable declarations follow the form: type name = value;"
      },
      {
        type: "Code Completion",
        prompt: "Fill in the operator to read an integer from standard input into lap:",
        code: `int lap;
std::cin ____ lap;`,
        options: [">>", "<<", "=", "<-"],
        answer: 0,
        explanation: "The extraction operator >> reads data from std::cin into a variable."
      },
      {
        type: "Concept",
        prompt: "Which punctuation symbol terminates statements in C++?",
        code: `int points = 10____`,
        options: [";", ":", ".", ","],
        answer: 0,
        explanation: "Statements in C++ end with a semicolon (;)."
      },
      {
        type: "Concept",
        prompt: "Which fundamental type is designed to hold a single character such as 'A'?",
        code: `____ grade = 'A';`,
        options: ["char", "int", "bool", "double"],
        answer: 0,
        explanation: "char stores a single character literal enclosed in single quotes."
      },
      {
        type: "Output Prediction",
        prompt: "What value is printed by this code?",
        code: `int x = 10;
x += 5;
std::cout << x;`,
        options: ["15", "5", "10", "50"],
        answer: 0,
        explanation: "The compound assignment x += 5 is shorthand for x = x + 5, producing 15."
      },
      {
        type: "Output Prediction",
        prompt: "What does the expression 17 % 5 evaluate to in C++?",
        code: `std::cout << (17 % 5);`,
        options: ["2", "3", "3.4", "5"],
        answer: 0,
        explanation: "The modulo operator % returns the integer remainder of division: 17 = 5 * 3 + 2."
      },
      {
        type: "Code Completion",
        prompt: "What is the standard return type of the main() entry-point function?",
        code: `____ main() {
    return 0;
}`,
        options: ["int", "void", "main", "string"],
        answer: 0,
        explanation: "Standard C++ requires main() to return int (0 signals normal program termination)."
      },
      {
        type: "Instruction",
        prompt: "Which line is a valid single-line comment in C++?",
        code: `// Choose the valid comment syntax`,
        options: ["// lap counter", "# lap counter", "-- lap counter", "/* lap counter"],
        answer: 0,
        explanation: "// starts a single-line comment that extends to the end of the line."
      },
      {
        type: "Concept",
        prompt: "What are the only two literal values of a bool variable in C++?",
        code: `bool raceFinished = ____;`,
        options: ["true and false", "yes and no", "1 and 2", "'T' and 'F'"],
        answer: 0,
        explanation: "C++ booleans hold either true or false."
      },
      {
        type: "Output Prediction",
        prompt: "By default (without std::boolalpha), what does this snippet print?",
        code: `double pi = 3.14;
std::cout << (pi > 3.0);`,
        options: ["1", "true", "3.14", "0"],
        answer: 0,
        explanation: "pi > 3.0 evaluates to true, which std::cout prints as 1 unless std::boolalpha is enabled."
      },
      {
        type: "Instruction",
        prompt: "Which declaration defines a read-only integer constant named MAX_LAPS?",
        code: `// Value cannot be modified later`,
        options: [
          "const int MAX_LAPS = 5;",
          "fixed int MAX_LAPS = 5;",
          "final int MAX_LAPS = 5;",
          "static MAX_LAPS = 5;"
        ],
        answer: 0,
        explanation: "The const qualifier prevents a variable from being reassigned after initialization."
      },
      {
        type: "Output Prediction",
        prompt: "What does integer division print here?",
        code: `int a = 9, b = 2;
std::cout << a / b;`,
        options: ["4", "4.5", "5", "1"],
        answer: 0,
        explanation: "Dividing two int values performs integer division, truncating the fractional part toward zero."
      }
    ]
  },
  {
    id: 2,
    name: "Apex Chicane",
    difficulty: "Medium",
    subtitle: "Conditionals, Loops & Logic",
    trackType: "chicane",
    accentHue: 205, // sky blue
    questions: [
      {
        type: "Code Completion",
        prompt: "Complete the loop condition so it runs exactly 5 times (i = 0, 1, 2, 3, 4):",
        code: `for (int i = 0; i ____ 5; i++) {
    std::cout << i;
}`,
        options: ["<", "<=", "==", ">"],
        answer: 0,
        explanation: "Starting at 0 with i < 5 iterates for i = 0, 1, 2, 3, 4 (5 iterations total)."
      },
      {
        type: "Output Prediction",
        prompt: "What does postfix increment print here?",
        code: `int x = 5;
int y = x++;
std::cout << y << " " << x;`,
        options: ["5 6", "6 6", "5 5", "6 5"],
        answer: 0,
        explanation: "x++ yields the old value (5) for y, then increments x to 6."
      },
      {
        type: "Output Prediction",
        prompt: "What is the printed sum?",
        code: `int sum = 0;
for (int i = 1; i <= 4; ++i) {
    sum += i;
}
std::cout << sum;`,
        options: ["10", "6", "15", "4"],
        answer: 0,
        explanation: "The loop adds 1 + 2 + 3 + 4 = 10."
      },
      {
        type: "Concept",
        prompt: "Which keyword immediately exits the innermost loop?",
        code: `while (true) {
    if (finished) ____;
}`,
        options: ["break", "continue", "stop", "skip"],
        answer: 0,
        explanation: "break terminates the innermost enclosing loop or switch statement."
      },
      {
        type: "Output Prediction",
        prompt: "What does this do-while loop print?",
        code: `int n = 0;
do {
    n += 3;
} while (n < 0);
std::cout << n;`,
        options: ["3", "0", "6", "Infinite loop"],
        answer: 0,
        explanation: "A do-while loop always executes its body at least once before checking the condition."
      },
      {
        type: "Code Completion",
        prompt: "Check whether score is at least 50 AND strictly less than 100:",
        code: `if (score >= 50 ____ score < 100) {
    std::cout << "Racing!";
}`,
        options: ["&&", "||", "&", "=="],
        answer: 0,
        explanation: "&& is the logical AND operator; both conditions must be true."
      },
      {
        type: "Output Prediction",
        prompt: "What output does this loop produce?",
        code: `for (int i = 0; i < 5; ++i) {
    if (i == 2) continue;
    std::cout << i;
}`,
        options: ["0134", "01", "01234", "0124"],
        answer: 0,
        explanation: "continue skips the rest of the current iteration (when i == 2) and proceeds to i = 3."
      },
      {
        type: "Bug Hunt",
        prompt: "What happens when gear == 1 in this switch statement?",
        code: `switch (gear) {
    case 1: std::cout << "A";
    case 2: std::cout << "B"; break;
}`,
        options: [
          'Prints "AB" due to fallthrough',
          'Prints only "A"',
          "Compile error: missing break",
          'Prints only "B"'
        ],
        answer: 0,
        explanation: "Without break after case 1, execution falls through directly into case 2."
      },
      {
        type: "Output Prediction",
        prompt: "What value is stored in m by the ternary operator?",
        code: `int a = 4, b = 9;
int m = (a > b) ? a : b;
std::cout << m;`,
        options: ["9", "4", "1", "0"],
        answer: 0,
        explanation: "Since a > b is false, the ternary expression evaluates to the third operand, b (9)."
      },
      {
        type: "Instruction",
        prompt: "Which expression evaluates to true whenever integer n is even?",
        code: `if (____) { std::cout << "Even"; }`,
        options: ["n % 2 == 0", "n / 2 == 0", "n % 2 == 1", "n == 2"],
        answer: 0,
        explanation: "An integer is even when its remainder upon division by 2 equals 0."
      },
      {
        type: "Output Prediction",
        prompt: "How many times does this while loop run?",
        code: `int count = 0;
int x = 16;
while (x > 1) {
    x /= 2;
    count++;
}
std::cout << count;`,
        options: ["4", "3", "5", "8"],
        answer: 0,
        explanation: "x takes values 16 -> 8 -> 4 -> 2 -> 1, which takes 4 divisions."
      },
      {
        type: "Concept",
        prompt: "What does the logical expression (!false || false) evaluate to?",
        code: `bool ok = (!false || false);`,
        options: ["true", "false", "Compile error", "Undefined"],
        answer: 0,
        explanation: "!false is true, and true || false evaluates to true."
      },
      {
        type: "Output Prediction",
        prompt: "Which branch prints when x = 3?",
        code: `int x = 3;
if (x > 5) std::cout << "High";
else if (x > 2) std::cout << "Mid";
else std::cout << "Low";`,
        options: ["Mid", "High", "Low", "MidLow"],
        answer: 0,
        explanation: "x > 5 is false, then x > 2 is true, so only the else-if branch runs."
      },
      {
        type: "Code Completion",
        prompt: "Increment x before assigning to y so both y and x become 11:",
        code: `int x = 10;
int y = ____;
std::cout << y << " " << x;`,
        options: ["++x", "x++", "x + 1", "x += 0"],
        answer: 0,
        explanation: "Prefix ++x increments x first (to 11) and yields the updated value."
      },
      {
        type: "Output Prediction",
        prompt: "What does this nested loop print?",
        code: `int total = 0;
for (int i = 0; i < 3; ++i)
    for (int j = 0; j < 2; ++j)
        total++;
std::cout << total;`,
        options: ["6", "5", "3", "9"],
        answer: 0,
        explanation: "The outer loop runs 3 times and the inner loop runs 2 times per outer iteration: 3 * 2 = 6."
      }
    ]
  },
  {
    id: 3,
    name: "Street Circuit",
    difficulty: "Intermediate",
    subtitle: "Functions, Arrays, Strings & Vectors",
    trackType: "street",
    accentHue: 36, // amber
    questions: [
      {
        type: "Code Completion",
        prompt: "Pass x by reference so boost() modifies the caller's variable:",
        code: `void boost(int ____ x) {
    x += 20;
}`,
        options: ["&", "*", "ref", "%"],
        answer: 0,
        explanation: "int& declares a reference parameter bound directly to the caller's variable."
      },
      {
        type: "Output Prediction",
        prompt: "What value is printed from this array?",
        code: `int nums[] = {10, 20, 30, 40};
std::cout << nums[2];`,
        options: ["30", "20", "40", "10"],
        answer: 0,
        explanation: "C++ arrays are 0-indexed: nums[0]=10, nums[1]=20, nums[2]=30."
      },
      {
        type: "Instruction",
        prompt: "Which header defines the std::vector container?",
        code: `#include ____
std::vector<int> laps;`,
        options: ["<vector>", "<array>", "<list>", "<containers>"],
        answer: 0,
        explanation: "std::vector is declared in the <vector> standard library header."
      },
      {
        type: "Code Completion",
        prompt: "Append 99 to the end of std::vector<int> v:",
        code: `std::vector<int> v = {1, 2};
v.____(99);`,
        options: ["push_back", "append", "add", "push_front"],
        answer: 0,
        explanation: "push_back() adds a new element to the end of a std::vector."
      },
      {
        type: "Output Prediction",
        prompt: "What does s.size() return for this string?",
        code: `std::string s = "Turbo";
std::cout << s.size();`,
        options: ["5", "6", "4", "1"],
        answer: 0,
        explanation: "std::string::size() returns the number of characters (excluding the null terminator): 5."
      },
      {
        type: "Output Prediction",
        prompt: "What does main() print after calling bump(a)?",
        code: `void bump(int x) { x += 10; }
int main() {
    int a = 5;
    bump(a);
    std::cout << a;
}`,
        options: ["5", "15", "10", "0"],
        answer: 0,
        explanation: "bump(int x) receives a copy by value, leaving the caller's variable a unchanged."
      },
      {
        type: "Output Prediction",
        prompt: "What value does fact(4) return?",
        code: `int fact(int n) {
    return (n <= 1) ? 1 : n * fact(n - 1);
}`,
        options: ["24", "12", "6", "16"],
        answer: 0,
        explanation: "fact(4) = 4 * 3 * 2 * 1 = 24."
      },
      {
        type: "Code Completion",
        prompt: "Access the last element of a non-empty std::vector<int>:",
        code: `std::vector<int> laps = {10, 20, 30};
int last = laps.____();`,
        options: ["back", "end", "last", "tail"],
        answer: 0,
        explanation: "back() returns a reference to the last element; end() returns a past-the-end iterator."
      },
      {
        type: "Concept",
        prompt: "What allows two functions in the same scope to share the same name (overloading)?",
        code: `int calc(int a);
double calc(double a);`,
        options: [
          "Different parameter types or counts",
          "Different return types only",
          "Adding the overload keyword",
          "Different parameter names only"
        ],
        answer: 0,
        explanation: "Overloaded functions must differ in their parameter list (types and/or number of parameters)."
      },
      {
        type: "Output Prediction",
        prompt: "What does string concatenation print here?",
        code: `std::string a = "C";
std::string b = "++";
std::cout << a + b;`,
        options: ["C++", "Compile error", "C ++", "67"],
        answer: 0,
        explanation: "std::string overloads operator+ to concatenate strings directly."
      },
      {
        type: "Instruction",
        prompt: "Which function signature properly gives step a default argument of 1?",
        code: `// Default arguments go on the trailing parameters`,
        options: [
          "int advance(int pos, int step = 1)",
          "int advance(int pos = 1, int step)",
          "int advance(int pos, default int step = 1)",
          "int advance(int pos, int step : 1)"
        ],
        answer: 0,
        explanation: "Default arguments use = value and must appear from right to left without gaps."
      },
      {
        type: "Output Prediction",
        prompt: "What does v.size() print after pop_back()?",
        code: `std::vector<int> v = {3, 6, 9};
v.pop_back();
std::cout << v.size();`,
        options: ["2", "3", "9", "1"],
        answer: 0,
        explanation: "pop_back() removes the last element (9), leaving 2 elements in v."
      },
      {
        type: "Concept",
        prompt: "What is the valid index range for int arr[5];?",
        code: `int arr[5]; // Valid indices?`,
        options: ["0 to 4", "1 to 5", "0 to 5", "1 to 4"],
        answer: 0,
        explanation: "An array of size N has valid indices from 0 through N - 1."
      },
      {
        type: "Output Prediction",
        prompt: "What does this string mutation print?",
        code: `std::string s = "Racer";
s[0] = 'P';
std::cout << s;`,
        options: ["Pacer", "Racer", "PRacer", "Compile error"],
        answer: 0,
        explanation: "std::string is mutable in C++, so s[0] = 'P' replaces the first character in place."
      },
      {
        type: "Code Completion",
        prompt: "Pass a large std::string without copying AND without allowing modifications:",
        code: `void log(____ std::string& msg);`,
        options: ["const", "static", "inline", "mutable"],
        answer: 0,
        explanation: "Passing by const reference avoids copying while guaranteeing the function cannot mutate msg."
      }
    ]
  },
  {
    id: 4,
    name: "Night Grand Prix",
    difficulty: "Hard",
    subtitle: "Pointers, References, Memory & OOP",
    trackType: "grandprix",
    accentHue: 14, // racing crimson-orange
    questions: [
      {
        type: "Output Prediction",
        prompt: "What does std::cout << x print after dereferencing p?",
        code: `int x = 42;
int* p = &x;
*p = 99;
std::cout << x;`,
        options: ["99", "42", "Memory address of x", "Compile error"],
        answer: 0,
        explanation: "p stores the address of x, so assigning to *p modifies x directly."
      },
      {
        type: "Concept",
        prompt: "What is the default member access in a C++ class compared to a struct?",
        code: `class Car { int speed; };
struct Bike { int speed; };`,
        options: [
          "class is private, struct is public",
          "Both are private",
          "Both are public",
          "class is public, struct is private"
        ],
        answer: 0,
        explanation: "In C++, the only language difference between struct and class is default public vs private access."
      },
      {
        type: "Code Completion",
        prompt: "Access the speed member through a pointer Car* c:",
        code: `Car* c = &myCar;
std::cout << c____speed;`,
        options: ["->", ".", "::", "*"],
        answer: 0,
        explanation: "The arrow operator (->) dereferences a pointer and accesses a member in one step."
      },
      {
        type: "Instruction",
        prompt: "Which keyword represents a type-safe null pointer in modern C++?",
        code: `Car* activeCar = ____;`,
        options: ["nullptr", "NIL", "None", "void*"],
        answer: 0,
        explanation: "nullptr (introduced in C++11) has type std::nullptr_t and avoids integer overload ambiguity."
      },
      {
        type: "Output Prediction",
        prompt: "What is printed after assigning through reference r?",
        code: `int a = 10;
int& r = a;
r = 25;
std::cout << a;`,
        options: ["25", "10", "Compile error", "0"],
        answer: 0,
        explanation: "r is an alias for a; modifying r directly modifies a."
      },
      {
        type: "Code Completion",
        prompt: "Enable runtime dynamic dispatch (polymorphism) for drive() in Vehicle:",
        code: `class Vehicle {
public:
    ____ void drive() const;
};`,
        options: ["virtual", "dynamic", "abstract", "poly"],
        answer: 0,
        explanation: "Marking a base member function virtual allows derived classes to override it dynamically."
      },
      {
        type: "Concept",
        prompt: "When is a class destructor (~Car()) automatically called for a local stack object?",
        code: `{
    Car c;
} // <- right here`,
        options: [
          "When the object goes out of scope",
          "Only when delete is manually called",
          "At program startup",
          "Only if an exception is thrown"
        ],
        answer: 0,
        explanation: "Stack-allocated objects have automatic storage duration and are destroyed when leaving scope."
      },
      {
        type: "Code Completion",
        prompt: "Complete the constructor member initializer list:",
        code: `class Engine {
    int hp;
public:
    Engine(int h) ____ hp(h) {}
};`,
        options: [":", "->", "::", "="],
        answer: 0,
        explanation: "A single colon (:) introduces a constructor's member initializer list."
      },
      {
        type: "Bug Hunt",
        prompt: "What is wrong with this heap deallocation?",
        code: `int* scores = new int[10];
delete scores;`,
        options: [
          "Must use delete[] scores; for arrays",
          "Nothing, it is completely valid",
          "Arrays cannot be allocated with new",
          "Must call free(scores); instead"
        ],
        answer: 0,
        explanation: "Memory allocated with new[] must always be paired with delete[] to avoid undefined behavior."
      },
      {
        type: "Concept",
        prompt: "What does the trailing const mean on int getSpeed() const;?",
        code: `class Car {
public:
    int getSpeed() const { return speed; }
};`,
        options: [
          "The method cannot modify non-mutable members",
          "The return value cannot be copied",
          "The method can only be called once",
          "The function always runs at compile time"
        ],
        answer: 0,
        explanation: "A const member function treats *this as const and can be called on const objects."
      },
      {
        type: "Output Prediction",
        prompt: "What does pointer arithmetic print here?",
        code: `int arr[] = {5, 10, 15};
int* p = arr;
std::cout << *(p + 2);`,
        options: ["15", "7", "10", "5"],
        answer: 0,
        explanation: "p + 2 advances by 2 int elements to point at arr[2], which holds 15."
      },
      {
        type: "Concept",
        prompt: "Which specifier lets the compiler verify a derived method overrides a base virtual function?",
        code: `void drive() const ____;`,
        options: ["override", "inherits", "super", "final_base"],
        answer: 0,
        explanation: "override causes a compile error if the signature does not match a base virtual function."
      },
      {
        type: "Output Prediction",
        prompt: "What does this inheritance snippet print?",
        code: `struct A { int x = 7; };
struct B : A { int y = 3; };
B b;
std::cout << b.x + b.y;`,
        options: ["10", "Compile error", "3", "7"],
        answer: 0,
        explanation: "Struct inheritance is public by default, so b inherits x = 7 and adds y = 3."
      },
      {
        type: "Concept",
        prompt: "What makes a C++ class abstract (cannot be instantiated directly)?",
        code: `class Track {
public:
    virtual double length() const = 0;
};`,
        options: [
          "Having at least one pure virtual function (= 0)",
          "Putting the abstract keyword before class",
          "Declaring a public constructor",
          "Having no data members"
        ],
        answer: 0,
        explanation: "A class with one or more pure virtual functions (= 0) is abstract in C++."
      },
      {
        type: "Concept",
        prompt: "How does a C++ reference (int&) differ from a pointer (int*)?",
        code: `int x = 1;
int& ref = x;
int* ptr = &x;`,
        options: [
          "A reference must be initialized and cannot be reseated",
          "A reference can be set to nullptr",
          "A pointer cannot point to stack variables",
          "References use -> instead of ."
        ],
        answer: 0,
        explanation: "Once bound to an object at initialization, a reference always refers to that same object."
      }
    ]
  },
  {
    id: 5,
    name: "Championship Finale",
    difficulty: "Expert",
    subtitle: "Modern C++, Templates, Lambdas & STL",
    trackType: "championship",
    accentHue: 345, // championship crimson
    questions: [
      {
        type: "Code Completion",
        prompt: "Deduce the variable's type automatically from its initializer:",
        code: `____ speed = 312.5; // deduced as double`,
        options: ["auto", "var", "let", "any"],
        answer: 0,
        explanation: "auto instructs the compiler to deduce the static type at compile time."
      },
      {
        type: "Output Prediction",
        prompt: "What does this lambda expression print?",
        code: `auto add = [](int a, int b) { return a + b; };
std::cout << add(4, 6);`,
        options: ["10", "46", "Compile error", "0"],
        answer: 0,
        explanation: "Lambdas create callable function objects; add(4, 6) evaluates to 10."
      },
      {
        type: "Code Completion",
        prompt: "Capture factor by value inside the lambda capture list:",
        code: `int factor = 3;
auto scale = [____](int x) { return x * factor; };`,
        options: ["factor", "&factor", "*factor", "int factor"],
        answer: 0,
        explanation: "Listing [factor] captures a copy by value; [&factor] would capture by reference."
      },
      {
        type: "Instruction",
        prompt: "Which smart pointer enforces exclusive, non-copyable ownership of a heap object?",
        code: `#include <memory>
____<Car> car = std::make_unique<Car>();`,
        options: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "std::raw_ptr"],
        answer: 0,
        explanation: "std::unique_ptr owns an object exclusively and can only be moved, not copied."
      },
      {
        type: "Code Completion",
        prompt: "Complete this generic function template header:",
        code: `____ <typename T>
T maxVal(T a, T b) { return a > b ? a : b; }`,
        options: ["template", "generic", "typename", "meta"],
        answer: 0,
        explanation: "Function and class templates are introduced with the template keyword."
      },
      {
        type: "Output Prediction",
        prompt: "What does std::sort produce here?",
        code: `std::vector<int> v = {3, 1, 2};
std::sort(v.begin(), v.end());
std::cout << v[0] << v[2];`,
        options: ["13", "31", "12", "32"],
        answer: 0,
        explanation: "std::sort sorts in ascending order ({1, 2, 3}), so v[0] is 1 and v[2] is 3."
      },
      {
        type: "Concept",
        prompt: "What is the average time complexity of key lookup in std::unordered_map?",
        code: `std::unordered_map<std::string, int> times;`,
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 0,
        explanation: "std::unordered_map is hash-table based, offering O(1) average lookup (vs O(log n) for std::map)."
      },
      {
        type: "Code Completion",
        prompt: "Transfer ownership from unique_ptr p1 to p2:",
        code: `auto p1 = std::make_unique<int>(7);
auto p2 = std::____(p1);`,
        options: ["move", "copy", "share", "transfer"],
        answer: 0,
        explanation: "std::move casts p1 to an rvalue reference so ownership moves into p2, leaving p1 null."
      },
      {
        type: "Concept",
        prompt: "What does the constexpr specifier indicate?",
        code: `constexpr int sq(int x) { return x * x; }`,
        options: [
          "The value or function can be evaluated at compile time",
          "The object is always allocated on the heap",
          "The variable is thread-local",
          "The function cannot be inlined"
        ],
        answer: 0,
        explanation: "constexpr enables compile-time evaluation when given constant arguments."
      },
      {
        type: "Output Prediction",
        prompt: "What does this range-based for loop print?",
        code: `int sum = 0;
for (int x : {2, 4, 6}) sum += x;
std::cout << sum;`,
        options: ["12", "6", "Compile error", "246"],
        answer: 0,
        explanation: "Range-based for iterates over each element in the braced initializer list: 2 + 4 + 6 = 12."
      },
      {
        type: "Concept",
        prompt: "In C++, what does RAII tie resource cleanup (memory, files, locks) to?",
        code: `std::lock_guard<std::mutex> lock(mtx);`,
        options: [
          "Object lifetime and destructors",
          "A periodic garbage collector",
          "Manual free() calls before main() exits",
          "Global static variables"
        ],
        answer: 0,
        explanation: "RAII acquires resources in constructors and deterministically releases them in destructors."
      },
      {
        type: "Instruction",
        prompt: "Which C++17 vocabulary type represents a value that may or may not be present?",
        code: `#include <optional>
____ findWinner();`,
        options: [
          "std::optional<int>",
          "std::nullable<int>",
          "std::maybe<int>",
          "std::either<int>"
        ],
        answer: 0,
        explanation: "std::optional<T> models an optional value without heap allocation or sentinel values."
      },
      {
        type: "Output Prediction",
        prompt: "What happens when accessing a missing key with operator[] on std::map?",
        code: `std::map<std::string, int> m;
m["lap"] = 5;
std::cout << m["missing"];`,
        options: ["0", "Throws std::out_of_range", "Compile error", "-1"],
        answer: 0,
        explanation: "std::map::operator[] default-inserts a value-initialized entry (0 for int) if the key is absent."
      },
      {
        type: "Code Completion",
        prompt: "Use C++17 structured bindings to unpack a std::pair:",
        code: `std::pair<int, int> p = {10, 20};
auto ____ = p;`,
        options: ["[x, y]", "(x, y)", "{x, y}", "<x, y>"],
        answer: 0,
        explanation: "Structured bindings use square brackets: auto [x, y] = p;"
      },
      {
        type: "Concept",
        prompt: "Why is std::make_unique<Car>() preferred over std::unique_ptr<Car>(new Car())?",
        code: `auto car = std::make_unique<Car>();`,
        options: [
          "Exception safety and avoiding raw new",
          "It allocates on the stack instead of the heap",
          "It makes the unique_ptr copyable",
          "It skips calling the Car destructor"
        ],
        answer: 0,
        explanation: "std::make_unique avoids raw new, reduces type repetition, and prevents leaks in complex expressions."
      }
    ]
  }
];
