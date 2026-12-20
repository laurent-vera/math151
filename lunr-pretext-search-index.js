var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "welcome",
  "level": "1",
  "url": "welcome.html",
  "type": "Preface",
  "number": "",
  "title": "Welcome",
  "body": " Welcome  This book contains the course materials for Math 151: Calculus I at Rutgers University. It follows the course schedule: each chapter is one class meeting, numbered as in the syllabus schedule. The numbers in parentheses, such as (§3.1 3.2), are the matching sections of the textbook.   How to use this book   Each lecture has two pages. The Lecture Notes present the topic of the class: definitions, theorems, formulas and worked examples. The Worksheet gives practice problems on the same topic.  Every example and problem has a worked solution, hidden until you click on Solution . We recommend that you try every problem first, then check your work with the solutions.  Exam days (Lectures , and ) hold what you need to prepare for each midterm exam: a Study Guide, Practice Problems and Previous Exams, all with solutions.    The Appendices are reference sheets for the whole course.         Schedule         Lecture Topic Notes Practice  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Study Guide Practice Problems , Previous Exams  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Study Guide Practice Problems , Previous Exams  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Study Guide Practice Problems , Previous Exams  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet  Lecture Notes Worksheet    "
},
{
  "id": "sec-2-1",
  "level": "1",
  "url": "sec-2-1.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 1: Introduction to Calculus and Limits (§2.1)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating average rates of change  Understanding why limits calculate instantaneous rates of change  Interpreting limits graphically and algebraically       What is calculus about?  Given some discrete data, you already know how to calculate average rates of change .  In Calculus I, we will learn how to calculate instantaneous rates of change and accumulation for functions of a continuous variable .       Recall:   Average rate of change  If represents the position of an object moving on an axis as a function of the time , then the average rate of change \/ average velocity on is:     Suppose that you are driving on a straight road. The position at the time (in hours) is given by (in miles).   A number line starting at 0, with a car at the point s(t).    Find the average velocity on and .     In our example,       Keeping as in , estimate , the instantaneous velocity at .    = instantaneous velocity (what you read on speedometer) measured in mi\/h.    IDEA: find the values of the average velocity on small intervals . The closer is to 0, the closer the average velocity is to the instantaneous velocity.  Put         (in hours) (in mi\/h)   0.1 14.7  0.01 14.07  0.001 14.007  0 undef.  -0.001 13.993  -0.01 13.93  -0.1 13.3    Observe: as gets closer to 0, gets closer to 14. Here is the mathematical way to write this observation:     So we estimate that .      Use algebra to confirm the estimate from .     Now we can calculate the limit as to find :          Limit (informal)   means that gets arbitrarily close to when gets close to (but ).  This equation is pronounced the limit of as goes to is .    Graphically:    A curve through (1,2), with the point (1,2) filled in; arrows along the curve and the x-axis approach x = 1 from both sides.     The same curve with an open circle at (1,2), labelled L = 2, and a filled point at (1,3), labelled f(1) = 3.     The same curve with an open circle at (1,2), labelled L = 2, and no point above x = 1.     In all 3 cases, .  Note that does not depend on the value of at , only on the tendency of as gets close to .    Limits may or may not exist.    Jump: y = f(x) is a horizontal line below the x-axis for x < 0, ending at a filled point on the y-axis, and a horizontal line above the x-axis for x > 0, starting at an open circle on the y-axis.     Vertical asymptote: left of the y-axis the curve dips below the x-axis and then shoots up along the y-axis; right of it the curve comes up from far below the x-axis and rises slowly; f(0) is a filled point at the origin.     Infinite oscillation: y = f(x) oscillates between two heights, faster and faster as x approaches 0 from either side.     In all 3 cases, Does Not Exist (DNE).       Suppose that is the function graphed below.     Graph of f: from the left, the curve rises to an open circle at (-2,2), falls through the x-axis near x = -0.7 to the filled point (0,-1); a separate filled point sits at (-2,-1). A second piece starts at an open circle at (0,3), falls through the filled point (2,1), crosses the x-axis near x = 2.8 and continues down to the right.    Find and for .    and .  : approaches 0 from the left ( ).  : approaches 0 from the right ( ).    Since , has a jump at and does not exist, but .    and .      Suppose that the position of a particle moving along an axis is given by Find:      the average velocity on .     and , so      the instantaneous velocity at , .    To find we first find and simplify the average velocity between and , and then we take the limit as .  So      For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-2-1",
  "level": "2",
  "url": "sec-2-1.html#obj-2-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating average rates of change  Understanding why limits calculate instantaneous rates of change  Interpreting limits graphically and algebraically   "
},
{
  "id": "ex-2-1-1",
  "level": "2",
  "url": "sec-2-1.html#ex-2-1-1",
  "type": "Example",
  "number": "1.1",
  "title": "",
  "body": "  Suppose that you are driving on a straight road. The position at the time (in hours) is given by (in miles).   A number line starting at 0, with a car at the point s(t).    Find the average velocity on and .     In our example,   "
},
{
  "id": "ex-2-1-2",
  "level": "2",
  "url": "sec-2-1.html#ex-2-1-2",
  "type": "Example",
  "number": "1.2",
  "title": "",
  "body": "  Keeping as in , estimate , the instantaneous velocity at .    = instantaneous velocity (what you read on speedometer) measured in mi\/h.    IDEA: find the values of the average velocity on small intervals . The closer is to 0, the closer the average velocity is to the instantaneous velocity.  Put         (in hours) (in mi\/h)   0.1 14.7  0.01 14.07  0.001 14.007  0 undef.  -0.001 13.993  -0.01 13.93  -0.1 13.3    Observe: as gets closer to 0, gets closer to 14. Here is the mathematical way to write this observation:     So we estimate that .   "
},
{
  "id": "ex-2-1-3",
  "level": "2",
  "url": "sec-2-1.html#ex-2-1-3",
  "type": "Example",
  "number": "1.3",
  "title": "",
  "body": "  Use algebra to confirm the estimate from .     Now we can calculate the limit as to find :   "
},
{
  "id": "def-2-1-limit",
  "level": "2",
  "url": "sec-2-1.html#def-2-1-limit",
  "type": "Definition",
  "number": "1.4",
  "title": "Limit (informal).",
  "body": " Limit (informal)   means that gets arbitrarily close to when gets close to (but ).  This equation is pronounced the limit of as goes to is .   "
},
{
  "id": "rem-2-1-dne",
  "level": "2",
  "url": "sec-2-1.html#rem-2-1-dne",
  "type": "Remark",
  "number": "1.5",
  "title": "",
  "body": " Limits may or may not exist.    Jump: y = f(x) is a horizontal line below the x-axis for x < 0, ending at a filled point on the y-axis, and a horizontal line above the x-axis for x > 0, starting at an open circle on the y-axis.     Vertical asymptote: left of the y-axis the curve dips below the x-axis and then shoots up along the y-axis; right of it the curve comes up from far below the x-axis and rises slowly; f(0) is a filled point at the origin.     Infinite oscillation: y = f(x) oscillates between two heights, faster and faster as x approaches 0 from either side.     In all 3 cases, Does Not Exist (DNE).  "
},
{
  "id": "ex-2-1-4",
  "level": "2",
  "url": "sec-2-1.html#ex-2-1-4",
  "type": "Example",
  "number": "1.6",
  "title": "",
  "body": "  Suppose that is the function graphed below.     Graph of f: from the left, the curve rises to an open circle at (-2,2), falls through the x-axis near x = -0.7 to the filled point (0,-1); a separate filled point sits at (-2,-1). A second piece starts at an open circle at (0,3), falls through the filled point (2,1), crosses the x-axis near x = 2.8 and continues down to the right.    Find and for .    and .  : approaches 0 from the left ( ).  : approaches 0 from the right ( ).    Since , has a jump at and does not exist, but .    and .   "
},
{
  "id": "ex-2-1-5",
  "level": "2",
  "url": "sec-2-1.html#ex-2-1-5",
  "type": "Example",
  "number": "1.7",
  "title": "",
  "body": "  Suppose that the position of a particle moving along an axis is given by Find:      the average velocity on .     and , so      the instantaneous velocity at , .    To find we first find and simplify the average velocity between and , and then we take the limit as .  So    "
},
{
  "id": "ws-2-1",
  "level": "1",
  "url": "ws-2-1.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 1: Introduction to Calculus and Limits (§2.1)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Calculate the average rate of change of the following functions on the given intervals.       on the interval .          on the interval .          on the interval .           The graph of the function is given below.   Graph of y = f(x) on a grid from x = -5 to 5: a branch of -1\/(x+3) left of x = -3 rising without bound as x approaches -3; a line from the filled point (-3,1) down to the open point (1,-3), with an open circle at (-2,0) and a filled point at (-2,-4); a parabola from the open point (1,1) up to the open circle (2,3) and back down to (3,1); then a parabola dipping to (4,-1), an open circle, with a filled point at (4,5).    Evaluate and for the following values of , or say if the quantity does not exist.           and .          and .          and .          and .           and .        The following table of values is given for the functions and . Use this to estimate and or say if a limit does not exist.            2.9 2.999 2.99999 3 3.0001 3.01    4.15 4.05 4.0005 -37 3.9993 3.95    7.98 7.997 7.99992 8 1.0002 1.001      and .       Using a limit of average rates of change, find the instantaneous rate of change of the following functions at the given value of .      at .          at .          [Advanced]  at .            The position of an object moving along an axis is given by the function .      Find the average velocity of the object between and .          Find the position and instantaneous velocity of the object at .    At , the position is The velocity is     "
},
{
  "id": "ws-2-1-ex-1",
  "level": "2",
  "url": "ws-2-1.html#ws-2-1-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Calculate the average rate of change of the following functions on the given intervals.       on the interval .          on the interval .          on the interval .       "
},
{
  "id": "ws-2-1-ex-2",
  "level": "2",
  "url": "ws-2-1.html#ws-2-1-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  The graph of the function is given below.   Graph of y = f(x) on a grid from x = -5 to 5: a branch of -1\/(x+3) left of x = -3 rising without bound as x approaches -3; a line from the filled point (-3,1) down to the open point (1,-3), with an open circle at (-2,0) and a filled point at (-2,-4); a parabola from the open point (1,1) up to the open circle (2,3) and back down to (3,1); then a parabola dipping to (4,-1), an open circle, with a filled point at (4,5).    Evaluate and for the following values of , or say if the quantity does not exist.           and .          and .          and .          and .           and .    "
},
{
  "id": "ws-2-1-ex-3",
  "level": "2",
  "url": "ws-2-1.html#ws-2-1-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  The following table of values is given for the functions and . Use this to estimate and or say if a limit does not exist.            2.9 2.999 2.99999 3 3.0001 3.01    4.15 4.05 4.0005 -37 3.9993 3.95    7.98 7.997 7.99992 8 1.0002 1.001      and .   "
},
{
  "id": "ws-2-1-ex-4",
  "level": "2",
  "url": "ws-2-1.html#ws-2-1-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Using a limit of average rates of change, find the instantaneous rate of change of the following functions at the given value of .      at .          at .          [Advanced]  at .       "
},
{
  "id": "ws-2-1-ex-5",
  "level": "2",
  "url": "ws-2-1.html#ws-2-1-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "   The position of an object moving along an axis is given by the function .      Find the average velocity of the object between and .          Find the position and instantaneous velocity of the object at .    At , the position is The velocity is    "
},
{
  "id": "sec-1-2-6",
  "level": "1",
  "url": "sec-1-2-6.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 2: Review of Selected Precalculus Topics (§1.2–1.6)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating with composites and inverses of common functions  Evaluating expressions and solving equations involving exponential, logarithmic, trigonometric and inverse trigonometric functions      A. Function composition    Composition of functions   Recall that if are two functions, then is the function defined by:        Let and . Evaluate , and .           Let .  Given a function or , find the function or such that .           If , then .  If , then .  If , then .  If , then .        B. Inverse functions    Inverse function   If is one-to-one with domain and range , its inverse is the function with domain and range such that:     An equivalent way to define inverse functions is using the inverse function property ,   Inverse function property     is not one-to-one on , but it is on . The inverse is .   The parabola y = x^2 (its left half faded), the dashed line y = x, and the curve y = square root of x, which is the reflection of the right half of the parabola across y = x.       Square root of a square  We have only if . In general:    If then ( constant).    The exponential curve y = a^x through (0,1), the logarithm curve y = log_a(x) through (1,0), and the dashed line y = x between them.         Domain Range              The functions , , are not one-to-one on their natural domains. We restrict their domains to define their inverses (similar to square root).     y = sin(x), drawn solid from (-pi\/2,-1) to (pi\/2,1) and faded outside that interval.    has range     y = cos(x), drawn solid from (0,1) to (pi,-1) and faded outside that interval.    has range     y = tan(x), drawn solid between the dashed vertical asymptotes x = -pi\/2 and x = pi\/2, with faded pieces of the neighbouring branches.    has range       Evaluate the following:     because .     because .     because is in and .      ! This is because is not in .        Solve each equation.          Apply the inverse function of , which is to both sides.             , solve for .     Graphical interpretation:   The circle x^2 + y^2 = 36: its upper half is y = square root of (36 - x^2) and its lower half is y = minus the square root; a vertical line meets the circle at two points.    The curve has two intersection points with each vertical line between and , which corresponds to the two algebraic solutions we found.       Trigonometry review: .   For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-1-2-6",
  "level": "2",
  "url": "sec-1-2-6.html#obj-1-2-6",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating with composites and inverses of common functions  Evaluating expressions and solving equations involving exponential, logarithmic, trigonometric and inverse trigonometric functions   "
},
{
  "id": "def-1-2-6-composition",
  "level": "2",
  "url": "sec-1-2-6.html#def-1-2-6-composition",
  "type": "Definition",
  "number": "2.1",
  "title": "Composition of functions.",
  "body": " Composition of functions   Recall that if are two functions, then is the function defined by:   "
},
{
  "id": "ex-1-2-6-1",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-1",
  "type": "Example",
  "number": "2.2",
  "title": "",
  "body": "  Let and . Evaluate , and .        "
},
{
  "id": "ex-1-2-6-2",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-2",
  "type": "Example",
  "number": "2.3",
  "title": "",
  "body": "  Let .  Given a function or , find the function or such that .           If , then .  If , then .  If , then .  If , then .    "
},
{
  "id": "def-1-2-6-inverse",
  "level": "2",
  "url": "sec-1-2-6.html#def-1-2-6-inverse",
  "type": "Definition",
  "number": "2.4",
  "title": "Inverse function.",
  "body": " Inverse function   If is one-to-one with domain and range , its inverse is the function with domain and range such that:   "
},
{
  "id": "ex-1-2-6-3",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-3",
  "type": "Example",
  "number": "2.5",
  "title": "",
  "body": " is not one-to-one on , but it is on . The inverse is .   The parabola y = x^2 (its left half faded), the dashed line y = x, and the curve y = square root of x, which is the reflection of the right half of the parabola across y = x.    "
},
{
  "id": "warn-1-2-6-sqrt",
  "level": "2",
  "url": "sec-1-2-6.html#warn-1-2-6-sqrt",
  "type": "Warning",
  "number": "2.6",
  "title": "Square root of a square.",
  "body": " Square root of a square  We have only if . In general:  "
},
{
  "id": "ex-1-2-6-4",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-4",
  "type": "Example",
  "number": "2.7",
  "title": "",
  "body": " If then ( constant).    The exponential curve y = a^x through (0,1), the logarithm curve y = log_a(x) through (1,0), and the dashed line y = x between them.         Domain Range           "
},
{
  "id": "ex-1-2-6-5",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-5",
  "type": "Example",
  "number": "2.8",
  "title": "",
  "body": " The functions , , are not one-to-one on their natural domains. We restrict their domains to define their inverses (similar to square root).     y = sin(x), drawn solid from (-pi\/2,-1) to (pi\/2,1) and faded outside that interval.    has range     y = cos(x), drawn solid from (0,1) to (pi,-1) and faded outside that interval.    has range     y = tan(x), drawn solid between the dashed vertical asymptotes x = -pi\/2 and x = pi\/2, with faded pieces of the neighbouring branches.    has range    "
},
{
  "id": "ex-1-2-6-6",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-6",
  "type": "Example",
  "number": "2.9",
  "title": "",
  "body": "  Evaluate the following:     because .     because .     because is in and .      ! This is because is not in .    "
},
{
  "id": "ex-1-2-6-7",
  "level": "2",
  "url": "sec-1-2-6.html#ex-1-2-6-7",
  "type": "Example",
  "number": "2.10",
  "title": "",
  "body": "  Solve each equation.          Apply the inverse function of , which is to both sides.             , solve for .     Graphical interpretation:   The circle x^2 + y^2 = 36: its upper half is y = square root of (36 - x^2) and its lower half is y = minus the square root; a vertical line meets the circle at two points.    The curve has two intersection points with each vertical line between and , which corresponds to the two algebraic solutions we found.    "
},
{
  "id": "ws-1-2-6",
  "level": "1",
  "url": "ws-1-2-6.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 2: Review of Selected Precalculus Topics (§1.2–1.6)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Composite functions: recall that given two functions and , the function (called composed with ) is      Given and , find and simplify the following.                         Let . Complete the table below to find pairs of functions and such that .         i.  ii.  iii.  iv.  v.            i.  ii.  iii.  iv.  v.         Trigonometry:       Suppose that and . Evaluate the following.      We start by using the Pythagorean identity to find . We get To determine which sign is appropriate, we use the fact that (quadrant IV), which implies . Therefore, . Now       We use a double-angle identity to get       We use a double-angle identity to get        Evaluate the following.                        Simplify the following. Your answers should be algebraic expressions of (not involving any trigonometric or inverse trigonometric functions).      By definition of the inverse function, .       We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence       We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence        We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence        We start by using the Pythagorean identity with to find . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence and       We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence         Exponential and Logarithmic Functions:      Evaluate the following.            Recall that by definition of logarithms, is the exponent to which the base must be raised to obtain 32. Therefore .              Solve the following equations.                          Inverse Functions: each function below is one-to-one. Find the inverse function.                                        "
},
{
  "id": "ws-1-2-6-ex-1",
  "level": "2",
  "url": "ws-1-2-6.html#ws-1-2-6-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Composite functions: recall that given two functions and , the function (called composed with ) is      Given and , find and simplify the following.                         Let . Complete the table below to find pairs of functions and such that .         i.  ii.  iii.  iv.  v.            i.  ii.  iii.  iv.  v.     "
},
{
  "id": "ws-1-2-6-ex-2",
  "level": "2",
  "url": "ws-1-2-6.html#ws-1-2-6-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Trigonometry:       Suppose that and . Evaluate the following.      We start by using the Pythagorean identity to find . We get To determine which sign is appropriate, we use the fact that (quadrant IV), which implies . Therefore, . Now       We use a double-angle identity to get       We use a double-angle identity to get        Evaluate the following.                        Simplify the following. Your answers should be algebraic expressions of (not involving any trigonometric or inverse trigonometric functions).      By definition of the inverse function, .       We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence       We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence        We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence        We start by using the Pythagorean identity with to find . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence and       We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence     "
},
{
  "id": "ws-1-2-6-ex-3",
  "level": "2",
  "url": "ws-1-2-6.html#ws-1-2-6-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Exponential and Logarithmic Functions:      Evaluate the following.            Recall that by definition of logarithms, is the exponent to which the base must be raised to obtain 32. Therefore .              Solve the following equations.                      "
},
{
  "id": "ws-1-2-6-ex-4",
  "level": "2",
  "url": "ws-1-2-6.html#ws-1-2-6-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Inverse Functions: each function below is one-to-one. Find the inverse function.                                       "
},
{
  "id": "sec-2-2",
  "level": "1",
  "url": "sec-2-2.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 3: Limit of a Function and Limit Laws (§2.2)",
  "body": "  Lecture Notes :  Lecture Notes      Evaluating limits using Limit Laws or algebra  Applying the Squeeze Theorem to evaluate certain limits       Limit Laws   If and then:    Upshot: limits are compatible with all standard algebraic operations.   How to calculate limits in practice?  For nice functions on their domain, limits can be evaluated by direct substitution:  Nice functions include: rational, exponential, logarithmic, trigonometric, inverse trigonometric and their combinations. (More on this in : .)    What if substitution gives something undefined?  In that case, the limit may or may not exist: more work is needed.      Evaluate .    : substitution gives , which is an indeterminate form , so more work is needed.  Graphical interpretation: has a hole at .    Graph of y = (x+3)\/(x^2-9): a curve below the x-axis, falling to the right, with a hole at x = -3 at height -1\/6.    undefined but .      Why is indeterminate?   Indeterminate means that the limit cannot be determined by the separate limits of its parts. Here are some examples showing why is indeterminate:  All three limits have the form , but evaluate to different numbers. A form can resolve to any number, or even .     Evaluate .      The form indicates that the limit is infinite, so it .   To understand why a limit of the form is infinite, consider the following: As the denominator gets closer to 0, the fraction grows without bounds.  Graphical interpretation: has an asymptote at .    Graph near the vertical asymptote x = 6: to the right of it the curve comes down from very high values towards the x-axis; to the left it plunges to very negative values.       You try!   Evaluate the limit or determine if it does not exist.      : substitution gives : more work needed.  Multiply top and bottom by conjugate of the radical expression:       : substitution gives : more work needed.  So  .         Find using the given information.    .       .     Since the limit exists, it cannot have the form and it must be .  So .       Squeeze \/ Sandwich Theorem     Three curves: y = h(x) on top, y = g(x) at the bottom and an oscillating y = f(x) between them; all three meet at the point (a, L), shown as an open circle.     Suppose that  for , and  .  Then .       When to use the Squeeze Theorem  The Squeeze Theorem is useful for limits involving infinitely oscillating functions, such as or near .      Evaluate .    We have  We have and . The value is the same, so by the Squeeze Theorem:     y = cos(1\/x), oscillating faster and faster between -1 and 1 near x = 0; its limit at 0 does not exist.     y = x^2 cos(1\/x), oscillating between the parabolas y = x^2 above and y = -x^2 below, squeezed to 0 at x = 0.        You try!   Evaluate .    We know that    We have and . The value is the same, so by the Squeeze Theorem:       Suppose that:    What can we say about ?   We have Since the values are the same, by the Squeeze Theorem.   The value is irrelevant.     What can we say about ?   We have The values are different , so the Squeeze Theorem does not apply. There is not enough information to say anything about .   We cannot conclude that DNE! There is just nothing we can say about this limit from the information given.      For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-2-2",
  "level": "2",
  "url": "sec-2-2.html#obj-2-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Evaluating limits using Limit Laws or algebra  Applying the Squeeze Theorem to evaluate certain limits   "
},
{
  "id": "thm-2-2-limit-laws",
  "level": "2",
  "url": "sec-2-2.html#thm-2-2-limit-laws",
  "type": "Theorem",
  "number": "3.1",
  "title": "Limit Laws.",
  "body": " Limit Laws   If and then:   "
},
{
  "id": "ex-2-2-1",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-1",
  "type": "Example",
  "number": "3.2",
  "title": "",
  "body": "  Evaluate .    : substitution gives , which is an indeterminate form , so more work is needed.  Graphical interpretation: has a hole at .    Graph of y = (x+3)\/(x^2-9): a curve below the x-axis, falling to the right, with a hole at x = -3 at height -1\/6.    undefined but .    "
},
{
  "id": "ex-2-2-2",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-2",
  "type": "Example",
  "number": "3.3",
  "title": "",
  "body": "  Evaluate .      The form indicates that the limit is infinite, so it .   To understand why a limit of the form is infinite, consider the following: As the denominator gets closer to 0, the fraction grows without bounds.  Graphical interpretation: has an asymptote at .    Graph near the vertical asymptote x = 6: to the right of it the curve comes down from very high values towards the x-axis; to the left it plunges to very negative values.     "
},
{
  "id": "ex-2-2-3",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-3",
  "type": "Example",
  "number": "3.4",
  "title": "You try!",
  "body": " You try!   Evaluate the limit or determine if it does not exist.      : substitution gives : more work needed.  Multiply top and bottom by conjugate of the radical expression:       : substitution gives : more work needed.  So  .    "
},
{
  "id": "ex-2-2-4",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-4",
  "type": "Example",
  "number": "3.5",
  "title": "",
  "body": "   Find using the given information.    .       .     Since the limit exists, it cannot have the form and it must be .  So .    "
},
{
  "id": "thm-2-2-squeeze",
  "level": "2",
  "url": "sec-2-2.html#thm-2-2-squeeze",
  "type": "Theorem",
  "number": "3.6",
  "title": "Squeeze \/ Sandwich Theorem.",
  "body": " Squeeze \/ Sandwich Theorem     Three curves: y = h(x) on top, y = g(x) at the bottom and an oscillating y = f(x) between them; all three meet at the point (a, L), shown as an open circle.     Suppose that  for , and  .  Then .    "
},
{
  "id": "tip-2-2-squeeze",
  "level": "2",
  "url": "sec-2-2.html#tip-2-2-squeeze",
  "type": "Tip",
  "number": "3.7",
  "title": "When to use the Squeeze Theorem.",
  "body": " When to use the Squeeze Theorem  The Squeeze Theorem is useful for limits involving infinitely oscillating functions, such as or near .  "
},
{
  "id": "ex-2-2-5",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-5",
  "type": "Example",
  "number": "3.8",
  "title": "",
  "body": "  Evaluate .    We have  We have and . The value is the same, so by the Squeeze Theorem:     y = cos(1\/x), oscillating faster and faster between -1 and 1 near x = 0; its limit at 0 does not exist.     y = x^2 cos(1\/x), oscillating between the parabolas y = x^2 above and y = -x^2 below, squeezed to 0 at x = 0.      "
},
{
  "id": "ex-2-2-6",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-6",
  "type": "Example",
  "number": "3.9",
  "title": "You try!",
  "body": " You try!   Evaluate .    We know that    We have and . The value is the same, so by the Squeeze Theorem:   "
},
{
  "id": "ex-2-2-7",
  "level": "2",
  "url": "sec-2-2.html#ex-2-2-7",
  "type": "Example",
  "number": "3.10",
  "title": "",
  "body": "  Suppose that:    What can we say about ?   We have Since the values are the same, by the Squeeze Theorem.   The value is irrelevant.     What can we say about ?   We have The values are different , so the Squeeze Theorem does not apply. There is not enough information to say anything about .   We cannot conclude that DNE! There is just nothing we can say about this limit from the information given.    "
},
{
  "id": "ws-2-2",
  "level": "1",
  "url": "ws-2-2.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 3: Limit of a Function and Limit Laws (§2.2)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following limits. If a limit does not exist, explain why.             .                                      Recall that . Using this, we get                      Direct substitution gives , so we rewrite the expression by rationalizing the numerator and canceling out common factors.        Direct substitution gives , so we rewrite the expression as a simple fraction and cancel the common factors.               [Advanced]         [Advanced]    We use the Squeeze Theorem. For any , we have so Since , we conclude that      [Advanced]    We would like to rationalize the numerator to be able to simplify the in the denominator. To this end, we will want to use the identity with and . Therefore, we will multiply the numerator and denominator by . This gives        The two parts of this problem are independent.       Suppose that is a function such that and for . Find .    We use the Squeeze Theorem. We need to calculate the limit of the smallest and largest functions. We have Since both limits are equal to 1, we can conclude that .       [Advanced] Suppose that is a function such that for any number , we have For which values of can you determine ? For these values of , evaluate .     We have and . The Squeeze Theorem will guarantee that exists when both limits are equal, which means , that is . This equation gives , or . For we will have        The two parts of this problem are independent.      Suppose that . Find .    We use Limit Laws. Let . Then we have Solving for gives .       Suppose that . Find .     Let . We cannot use the quotient limit law for this time because we would obtain , which is undefined. However, we know that the limit exists – it is equal to 7. So the limit cannot have the form as that would indicate that the limit does not exist. Hence, the numerator must be 0, which gives .        Suppose is a function such that and .      Let . Evaluate or explain if it does not exist.    Using Limit Laws, we have       Let . Evaluate or explain if it does not exist.    This limit has the form The form indicates that  .       Let . Evaluate or explain if it does not exist.    Using Limit Laws, we have        [Advanced] Suppose that is a function such that Evaluate the following limits.                         "
},
{
  "id": "ws-2-2-ex-1",
  "level": "2",
  "url": "ws-2-2.html#ws-2-2-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following limits. If a limit does not exist, explain why.             .                                      Recall that . Using this, we get                      Direct substitution gives , so we rewrite the expression by rationalizing the numerator and canceling out common factors.        Direct substitution gives , so we rewrite the expression as a simple fraction and cancel the common factors.               [Advanced]         [Advanced]    We use the Squeeze Theorem. For any , we have so Since , we conclude that      [Advanced]    We would like to rationalize the numerator to be able to simplify the in the denominator. To this end, we will want to use the identity with and . Therefore, we will multiply the numerator and denominator by . This gives    "
},
{
  "id": "ws-2-2-ex-2",
  "level": "2",
  "url": "ws-2-2.html#ws-2-2-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  The two parts of this problem are independent.       Suppose that is a function such that and for . Find .    We use the Squeeze Theorem. We need to calculate the limit of the smallest and largest functions. We have Since both limits are equal to 1, we can conclude that .       [Advanced] Suppose that is a function such that for any number , we have For which values of can you determine ? For these values of , evaluate .     We have and . The Squeeze Theorem will guarantee that exists when both limits are equal, which means , that is . This equation gives , or . For we will have    "
},
{
  "id": "ws-2-2-ex-3",
  "level": "2",
  "url": "ws-2-2.html#ws-2-2-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  The two parts of this problem are independent.      Suppose that . Find .    We use Limit Laws. Let . Then we have Solving for gives .       Suppose that . Find .     Let . We cannot use the quotient limit law for this time because we would obtain , which is undefined. However, we know that the limit exists – it is equal to 7. So the limit cannot have the form as that would indicate that the limit does not exist. Hence, the numerator must be 0, which gives .    "
},
{
  "id": "ws-2-2-ex-4",
  "level": "2",
  "url": "ws-2-2.html#ws-2-2-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Suppose is a function such that and .      Let . Evaluate or explain if it does not exist.    Using Limit Laws, we have       Let . Evaluate or explain if it does not exist.    This limit has the form The form indicates that  .       Let . Evaluate or explain if it does not exist.    Using Limit Laws, we have    "
},
{
  "id": "ws-2-2-ex-5",
  "level": "2",
  "url": "ws-2-2.html#ws-2-2-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  [Advanced] Suppose that is a function such that Evaluate the following limits.                        "
},
{
  "id": "sec-2-4",
  "level": "1",
  "url": "sec-2-4.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 4: One-Sided Limits (§2.4)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating one-sided and two-sided limits involving piecewise functions (including absolute values)  Calculating limits involving trigonometric functions whose argument approaches 0      A. One-sided limits    One-sided limits   Limit from the right:  means that goes to and .  Limit from the left:  means that goes to and .    Graphically:    A function with a jump at x = 1: the left piece rises to an open circle at (1,3); the right piece starts at an open circle at (1,2), dips and rises again.    ,      Relationship between one-sided and two-sided limits    More explicitly, this means that:  If the left and right limits are different, then the two-sided limit does not exist (DNE).  If the left and right limits are equal, then the two-sided limit exists and is equal to both one-sided limits.      Let Find and .     Observe that is a transition point of , meaning that is given by a different formula to the left and right of . So we inspect the one-sided limits:      A number line split at 1 and 3: f(x) = x^2 + 1 for x < 1, 9 - x between 1 and 3, and (3-x)\/(3 - square root of (x+6)) for x > 3.     Since , we conclude that (jump).   Similar process at , which is another transition point of :       Since , we conclude that .      Evaluate .    Recall .     So   The V-shaped graph of y = |x + 1|: the line y = -(x+1) for x < -1 and the line y = x + 1 for x >= -1, meeting at (-1, 0).    Since we have different formulas to the left and right of , we will inspect one-sided limits:  Since , .    Graph of y = (2x+2)\/|x+1|: the horizontal line y = 2 for x > -1 and y = -2 for x < -1, with open circles at (-1, 2) and (-1, -2).    Jump at .      You try!   Evaluate or explain why it does not exist.    Recall that  Since we have a different formula to the left and right of 7, we inspect the one-sided limits.    Right limit: ( so )   Left limit ( so )   Since , .    Graph of y = |x-7|\/(x^2-49): for x > 7 a curve starting at an open circle at height 1\/14 and decreasing slowly; for x < 7 a curve rising to an open circle at height -1\/14.    Jump at .       B. Trigonometric limits  Sine and cosine are nice functions:    The graphs of y = cos(x) and y = sin(x) over two periods, crossing the y-axis at 1 and 0.       What about ? , so indeterminate.   Graph of y = sin(theta)\/theta: a wave that decays on both sides, with its peak at the open circle (0, 1) on the dashed line y = 1.      Limit of as goes to 0          does not say that , but . The statement is false without limits: the function is nowhere equal to 1.  can be applied when is replaced by other expressions approaching 0; for example:  However, note that (not the same in sine and the denominator).     Evaluate .         Evaluate .         You try!   Evaluate the following:                   Evaluate .         For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-2-4",
  "level": "2",
  "url": "sec-2-4.html#obj-2-4",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating one-sided and two-sided limits involving piecewise functions (including absolute values)  Calculating limits involving trigonometric functions whose argument approaches 0   "
},
{
  "id": "def-2-4-one-sided",
  "level": "2",
  "url": "sec-2-4.html#def-2-4-one-sided",
  "type": "Definition",
  "number": "4.1",
  "title": "One-sided limits.",
  "body": " One-sided limits   Limit from the right:  means that goes to and .  Limit from the left:  means that goes to and .   "
},
{
  "id": "ex-2-4-1",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-1",
  "type": "Example",
  "number": "4.2",
  "title": "",
  "body": "  Let Find and .     Observe that is a transition point of , meaning that is given by a different formula to the left and right of . So we inspect the one-sided limits:      A number line split at 1 and 3: f(x) = x^2 + 1 for x < 1, 9 - x between 1 and 3, and (3-x)\/(3 - square root of (x+6)) for x > 3.     Since , we conclude that (jump).   Similar process at , which is another transition point of :       Since , we conclude that .   "
},
{
  "id": "ex-2-4-2",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-2",
  "type": "Example",
  "number": "4.3",
  "title": "",
  "body": "  Evaluate .    Recall .     So   The V-shaped graph of y = |x + 1|: the line y = -(x+1) for x < -1 and the line y = x + 1 for x >= -1, meeting at (-1, 0).    Since we have different formulas to the left and right of , we will inspect one-sided limits:  Since , .    Graph of y = (2x+2)\/|x+1|: the horizontal line y = 2 for x > -1 and y = -2 for x < -1, with open circles at (-1, 2) and (-1, -2).    Jump at .    "
},
{
  "id": "ex-2-4-3",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-3",
  "type": "Example",
  "number": "4.4",
  "title": "You try!",
  "body": " You try!   Evaluate or explain why it does not exist.    Recall that  Since we have a different formula to the left and right of 7, we inspect the one-sided limits.    Right limit: ( so )   Left limit ( so )   Since , .    Graph of y = |x-7|\/(x^2-49): for x > 7 a curve starting at an open circle at height 1\/14 and decreasing slowly; for x < 7 a curve rising to an open circle at height -1\/14.    Jump at .    "
},
{
  "id": "thm-2-4-sin-over-theta",
  "level": "2",
  "url": "sec-2-4.html#thm-2-4-sin-over-theta",
  "type": "Theorem",
  "number": "4.5",
  "title": "Limit of <span class=\"process-math\">\\(\\frac{\\sin(\\theta)}{\\theta}\\)<\/span> as <span class=\"process-math\">\\(\\theta\\)<\/span> goes to 0.",
  "body": " Limit of as goes to 0     "
},
{
  "id": "rem-2-4-sin",
  "level": "2",
  "url": "sec-2-4.html#rem-2-4-sin",
  "type": "Remark",
  "number": "4.6",
  "title": "",
  "body": "  does not say that , but . The statement is false without limits: the function is nowhere equal to 1.  can be applied when is replaced by other expressions approaching 0; for example:  However, note that (not the same in sine and the denominator).  "
},
{
  "id": "ex-2-4-4",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-4",
  "type": "Example",
  "number": "4.7",
  "title": "",
  "body": "  Evaluate .      "
},
{
  "id": "ex-2-4-5",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-5",
  "type": "Example",
  "number": "4.8",
  "title": "",
  "body": "  Evaluate .      "
},
{
  "id": "ex-2-4-6",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-6",
  "type": "Example",
  "number": "4.9",
  "title": "You try!",
  "body": " You try!   Evaluate the following:               "
},
{
  "id": "ex-2-4-7",
  "level": "2",
  "url": "sec-2-4.html#ex-2-4-7",
  "type": "Example",
  "number": "4.10",
  "title": "",
  "body": "  Evaluate .      "
},
{
  "id": "ws-2-4",
  "level": "1",
  "url": "ws-2-4.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 4: One-Sided Limits (§2.4)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following limits. If a limit does not exist, explain why.        When , so and . So        When , so and . So        Since , we can conclude that        When , so and . So        When , so and . So        Since , we can conclude that        When , , so and . It follows that        When , , so and . It follows that        Since , we can conclude that        We start by computing one-sided limits. For the left-sided limit, when , we have , so and . So For the right-sided limit, when , we have , so and . It follows that Since , we conclude that        When , we have , so . Therefore         Let us compute the left limit and the right limit. For the left limit, we have , so . So For the right limit, we have so . Therefore Since , it follows that .      where .    We have and Since , it follows that .      where .   We have and Since , we conclude that .        Consider the function and suppose that the graph of another function is given below.   Graph of g: a parabola-like curve on the left rising to an open circle at (0,3); on the right the curve starts at an open circle at (0,-1) and oscillates upward.        Find and . If one of these does not exist, explain why.    We have and Since , we conclude that .  By inspection of the graph, we see that Since , we conclude that .       Find and . If one of these does not exist, explain why.    We have and Since , we conclude that .  We have and Since , we conclude that .       Find or explain why it does not exist.    We have and Since , we conclude that .       [Advanced] Find the value of the constant for which exists. For this value of , find the value of the limit.    We have and The two-sided limit exists when both one-sided limits are equal. This gives the condition , that is , or . Solving this for gives . Then we have     "
},
{
  "id": "ws-2-4-ex-1",
  "level": "2",
  "url": "ws-2-4.html#ws-2-4-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following limits. If a limit does not exist, explain why.        When , so and . So        When , so and . So        Since , we can conclude that        When , so and . So        When , so and . So        Since , we can conclude that        When , , so and . It follows that        When , , so and . It follows that        Since , we can conclude that        We start by computing one-sided limits. For the left-sided limit, when , we have , so and . So For the right-sided limit, when , we have , so and . It follows that Since , we conclude that        When , we have , so . Therefore         Let us compute the left limit and the right limit. For the left limit, we have , so . So For the right limit, we have so . Therefore Since , it follows that .      where .    We have and Since , it follows that .      where .   We have and Since , we conclude that .    "
},
{
  "id": "ws-2-4-ex-2",
  "level": "2",
  "url": "ws-2-4.html#ws-2-4-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Consider the function and suppose that the graph of another function is given below.   Graph of g: a parabola-like curve on the left rising to an open circle at (0,3); on the right the curve starts at an open circle at (0,-1) and oscillates upward.        Find and . If one of these does not exist, explain why.    We have and Since , we conclude that .  By inspection of the graph, we see that Since , we conclude that .       Find and . If one of these does not exist, explain why.    We have and Since , we conclude that .  We have and Since , we conclude that .       Find or explain why it does not exist.    We have and Since , we conclude that .       [Advanced] Find the value of the constant for which exists. For this value of , find the value of the limit.    We have and The two-sided limit exists when both one-sided limits are equal. This gives the condition , that is , or . Solving this for gives . Then we have    "
},
{
  "id": "sec-2-5",
  "level": "1",
  "url": "sec-2-5.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 5: Continuity (§2.5)",
  "body": "  Lecture Notes :  Lecture Notes      Identifying where functions are continuous  Applying the Intermediate Value Theorem to show that certain equations have solutions     Intuition for continuity:  is continuous if its graph has no holes or breaks.    Continuity   We say that is continuous at if .  This means that:  exists ( is in the domain of ).  exists ( ).  The two are equal: .   We say that is discontinuous (or has a discontinuity ) at if is not continuous at .  We say that is continuous on an interval  if is continuous at every point in .      One-sided continuity   We say that is  left-continuous at if .  right-continuous at if .          In previous lectures, we said that for nice functions, . Continuous is the new word for nice .  The following functions are continuous on their domain: rational, exponential, logarithmic, trigonometric, inverse trigonometric and their combinations.         Let be the function graphed below.   Graph of f on [-3,3]: a short piece from the filled point (-3,2) down to the filled point (-2,1); then a curve from an open circle at (-2,-1) dipping and rising through the filled point (0,2) to a hole at (1,3) and down to the filled point (3,1); a separate filled point at (1,-1).    Determine whether is continuous at and . Justify using limits.    is continuous at because and .  is not continuous at because . We say that has a jump discontinuity .  is not continuous at because . We say that has a removable discontinuity (hole).      Other types of discontinuities:    A curve rising without bound as x approaches c from the left; to the right of c the graph starts at a filled point and rises slowly.    infinite discontinuity at .     A curve that oscillates faster and faster as x approaches c from the left.    essential discontinuity (e.g. infinite oscillation).      Let Find the value of that makes continuous at .    We have:  and .  For to be continuous at , we need , which gives .      Graph of y = sin(3x)\/x: a wave decaying on both sides with its peak at an open circle at (0,3).    removable discontinuity at     The same graph with the hole filled: the point (0,3) is now on the curve.    continuous extension at         Find the values of for which the following function is continuous everywhere.    The -values where may be discontinuous are (the transition points of the piecewise function).  At :      For continuity at , we need (Equation I).  At :     For continuity at , we need (Equation II).  To ensure continuity everywhere, it suffices to solve the system formed by (Equation I) and (Equation II): .  (Equation II) (Equation I) gives .  Plug this into (Equation I): .         Intermediate Value Theorem (IVT)     A continuous curve y = f(x) from (a, f(a)) to (b, f(b)); a horizontal dashed line at height y0, between f(a) and f(b), meets the curve at x0.    If is continuous on and is between and , then there exists in such that .         The IVT guarantees the existence of at least one , but there could be more.    A continuous curve from (a, f(a)) to (b, f(b)) that crosses the dashed level y0 three times.      The theorem does not say how to find ; it just guarantees its existence.  The theorem does not hold for discontinuous functions.    If is discontinuous on , it may skip some intermediate values between and .   A function from (a, f(a)) to (b, f(b)) with a jump in the middle: the level y0 lies in the gap, so the graph never reaches it.        Show that the equation has a solution in .      We know that:  is continuous on .  .  .   So is an intermediate value between and . By the IVT, there exists in such that      On which of the following intervals is the equation guaranteed to have a solution by the Intermediate Value Theorem?        We know that is continuous on .  So for each interval , we need to check if is between and .  a) : and . Since 3 is not between 0 and ( ), no solution is guaranteed in .   b) : and . Since 3 is between and , a solution is guaranteed in .  Therefore, we know there is a solution in .     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-2-5",
  "level": "2",
  "url": "sec-2-5.html#obj-2-5",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Identifying where functions are continuous  Applying the Intermediate Value Theorem to show that certain equations have solutions   "
},
{
  "id": "def-2-5-continuity",
  "level": "2",
  "url": "sec-2-5.html#def-2-5-continuity",
  "type": "Definition",
  "number": "5.1",
  "title": "Continuity.",
  "body": " Continuity   We say that is continuous at if .  This means that:  exists ( is in the domain of ).  exists ( ).  The two are equal: .   We say that is discontinuous (or has a discontinuity ) at if is not continuous at .  We say that is continuous on an interval  if is continuous at every point in .   "
},
{
  "id": "def-2-5-one-sided",
  "level": "2",
  "url": "sec-2-5.html#def-2-5-one-sided",
  "type": "Definition",
  "number": "5.2",
  "title": "One-sided continuity.",
  "body": " One-sided continuity   We say that is  left-continuous at if .  right-continuous at if .    "
},
{
  "id": "rem-2-5-nice",
  "level": "2",
  "url": "sec-2-5.html#rem-2-5-nice",
  "type": "Remark",
  "number": "5.3",
  "title": "",
  "body": "   In previous lectures, we said that for nice functions, . Continuous is the new word for nice .  The following functions are continuous on their domain: rational, exponential, logarithmic, trigonometric, inverse trigonometric and their combinations.   "
},
{
  "id": "ex-2-5-1",
  "level": "2",
  "url": "sec-2-5.html#ex-2-5-1",
  "type": "Example",
  "number": "5.4",
  "title": "",
  "body": "  Let be the function graphed below.   Graph of f on [-3,3]: a short piece from the filled point (-3,2) down to the filled point (-2,1); then a curve from an open circle at (-2,-1) dipping and rising through the filled point (0,2) to a hole at (1,3) and down to the filled point (3,1); a separate filled point at (1,-1).    Determine whether is continuous at and . Justify using limits.    is continuous at because and .  is not continuous at because . We say that has a jump discontinuity .  is not continuous at because . We say that has a removable discontinuity (hole).   "
},
{
  "id": "ex-2-5-2",
  "level": "2",
  "url": "sec-2-5.html#ex-2-5-2",
  "type": "Example",
  "number": "5.5",
  "title": "",
  "body": " Other types of discontinuities:    A curve rising without bound as x approaches c from the left; to the right of c the graph starts at a filled point and rises slowly.    infinite discontinuity at .     A curve that oscillates faster and faster as x approaches c from the left.    essential discontinuity (e.g. infinite oscillation).   "
},
{
  "id": "ex-2-5-3",
  "level": "2",
  "url": "sec-2-5.html#ex-2-5-3",
  "type": "Example",
  "number": "5.6",
  "title": "",
  "body": "  Let Find the value of that makes continuous at .    We have:  and .  For to be continuous at , we need , which gives .      Graph of y = sin(3x)\/x: a wave decaying on both sides with its peak at an open circle at (0,3).    removable discontinuity at     The same graph with the hole filled: the point (0,3) is now on the curve.    continuous extension at     "
},
{
  "id": "ex-2-5-4",
  "level": "2",
  "url": "sec-2-5.html#ex-2-5-4",
  "type": "Example",
  "number": "5.7",
  "title": "",
  "body": "  Find the values of for which the following function is continuous everywhere.    The -values where may be discontinuous are (the transition points of the piecewise function).  At :      For continuity at , we need (Equation I).  At :     For continuity at , we need (Equation II).  To ensure continuity everywhere, it suffices to solve the system formed by (Equation I) and (Equation II): .  (Equation II) (Equation I) gives .  Plug this into (Equation I): .    "
},
{
  "id": "thm-2-5-ivt",
  "level": "2",
  "url": "sec-2-5.html#thm-2-5-ivt",
  "type": "Theorem",
  "number": "5.8",
  "title": "Intermediate Value Theorem (IVT).",
  "body": "  Intermediate Value Theorem (IVT)     A continuous curve y = f(x) from (a, f(a)) to (b, f(b)); a horizontal dashed line at height y0, between f(a) and f(b), meets the curve at x0.    If is continuous on and is between and , then there exists in such that .    "
},
{
  "id": "rem-2-5-ivt",
  "level": "2",
  "url": "sec-2-5.html#rem-2-5-ivt",
  "type": "Remark",
  "number": "5.9",
  "title": "",
  "body": "   The IVT guarantees the existence of at least one , but there could be more.    A continuous curve from (a, f(a)) to (b, f(b)) that crosses the dashed level y0 three times.      The theorem does not say how to find ; it just guarantees its existence.  The theorem does not hold for discontinuous functions.    If is discontinuous on , it may skip some intermediate values between and .   A function from (a, f(a)) to (b, f(b)) with a jump in the middle: the level y0 lies in the gap, so the graph never reaches it.     "
},
{
  "id": "ex-2-5-5",
  "level": "2",
  "url": "sec-2-5.html#ex-2-5-5",
  "type": "Example",
  "number": "5.10",
  "title": "",
  "body": "  Show that the equation has a solution in .      We know that:  is continuous on .  .  .   So is an intermediate value between and . By the IVT, there exists in such that   "
},
{
  "id": "ex-2-5-6",
  "level": "2",
  "url": "sec-2-5.html#ex-2-5-6",
  "type": "Example",
  "number": "5.11",
  "title": "",
  "body": "  On which of the following intervals is the equation guaranteed to have a solution by the Intermediate Value Theorem?        We know that is continuous on .  So for each interval , we need to check if is between and .  a) : and . Since 3 is not between 0 and ( ), no solution is guaranteed in .   b) : and . Since 3 is between and , a solution is guaranteed in .  Therefore, we know there is a solution in .   "
},
{
  "id": "ws-2-5",
  "level": "1",
  "url": "ws-2-5.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 5: Continuity (§2.5)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      For each function, find the values of the constants that make it continuous.         Each piece of being continuous, it suffices to test for continuity at the transition points and . At , we have So the continuity test gives the condition , or . At , we have So the continuity test gives the condition , or . Therefore, for to be continuous, the constants must satisfy the equations To finish, we need to solve this system of two linear equations. Adding 3 times the first equation to the second one gives , so . Then we get .        Each piece of is continuous. This is obvious for the piece for , as it is a linear function. For the piece for , observe that the roots of the denominator are . Therefore, the denominator does not cancel for and the piece is a well-defined rational function (therefore continuous). So it suffices to test for continuity at . We have So the continuity test gives the condition . This gives the values and .      [Advanced]     The pieces for and are both continuous (well-defined common functions). So it suffices to test for continuity at . We have So we get the conditions . This gives the solutions and .        Consider the function .     Find the values of for which does not exist.   Since each piece of is continuous (therefore has a limit at every point of its domain), it suffices to test the transition points. At , we have Since , exists.  At , we have Since , does not exist.  At , we have Since , exists.  In conclusion, does not exist for .      Find the values of where is discontinuous.    Since each piece of is continuous, it suffices to test the transition points. We already know is discontinuous at since it does not have a limit at this point by part (a). At we have and , so is discontinuous at . At , we have and , so is continuous at .  In conclusion, is discontinuous at .        Find where each of the following functions is continuous and classify its discontinuities (if any).       The function is a rational function, so it is continuous on its domain. The values of for which is undefined are those that make the denominator equal to 0: . This factors as , so we get . Hence is continuous on .  To find the type of discontinuity at , we calculate Since exists, we conclude that has a .  Likewise, to find the type of discontinuity at , we calculate The form indicates an .         The function is continuous on its domain, which consists of all numbers except those for which , that is . So is continuous on .  To find the type of discontinuity at , we calculate The form indicates an .  Likewise, to find the type of discontinuity at , we calculate Since exists, we conclude that has a .        The function is continuous except when , that is . So it is continuous on .  At , we have The form indicates an .  At , we'll compute one-sided limits since this is the point where the inside of the absolute value changes sign. The one-sided limits exist but are different so there is a .        The function is continuous on its domain, which consists of all real numbers except . Therefore, is continuous on .  To find the type of discontinuity at , observe that since , we have Since , we deduce from the Squeeze Theorem that . So has a .          Each piece of is continuous, so the only potential -values where might fail to be continuous are the transition points .  At , we have Since , we conclude that is continuous at .  At , we have Since , has a .  In conclusion, is continuous on .        Show that each equation has a solution in the given interval.      in .    We start by writing the equation as . This has the form with and . The function is continuous on . We have Therefore, the value is an intermediate value between and . By the IVT, it follows that the equation has a solution in .      in .   We start by writing the equation as . This has the form with and . The function is continuous on . We have Therefore, the value is an intermediate value between and . By the IVT, it follows that the equation has a solution in .      [Advanced]  in .   We start by writing the equation as . This has the form with and . The function is continuous on . We have Observe that since the range of is and since . Thus, . It follows that the value is an intermediate value between and . By the IVT, it follows that the equation has a solution in .     "
},
{
  "id": "ws-2-5-ex-1",
  "level": "2",
  "url": "ws-2-5.html#ws-2-5-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  For each function, find the values of the constants that make it continuous.         Each piece of being continuous, it suffices to test for continuity at the transition points and . At , we have So the continuity test gives the condition , or . At , we have So the continuity test gives the condition , or . Therefore, for to be continuous, the constants must satisfy the equations To finish, we need to solve this system of two linear equations. Adding 3 times the first equation to the second one gives , so . Then we get .        Each piece of is continuous. This is obvious for the piece for , as it is a linear function. For the piece for , observe that the roots of the denominator are . Therefore, the denominator does not cancel for and the piece is a well-defined rational function (therefore continuous). So it suffices to test for continuity at . We have So the continuity test gives the condition . This gives the values and .      [Advanced]     The pieces for and are both continuous (well-defined common functions). So it suffices to test for continuity at . We have So we get the conditions . This gives the solutions and .    "
},
{
  "id": "ws-2-5-ex-2",
  "level": "2",
  "url": "ws-2-5.html#ws-2-5-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Consider the function .     Find the values of for which does not exist.   Since each piece of is continuous (therefore has a limit at every point of its domain), it suffices to test the transition points. At , we have Since , exists.  At , we have Since , does not exist.  At , we have Since , exists.  In conclusion, does not exist for .      Find the values of where is discontinuous.    Since each piece of is continuous, it suffices to test the transition points. We already know is discontinuous at since it does not have a limit at this point by part (a). At we have and , so is discontinuous at . At , we have and , so is continuous at .  In conclusion, is discontinuous at .    "
},
{
  "id": "ws-2-5-ex-3",
  "level": "2",
  "url": "ws-2-5.html#ws-2-5-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find where each of the following functions is continuous and classify its discontinuities (if any).       The function is a rational function, so it is continuous on its domain. The values of for which is undefined are those that make the denominator equal to 0: . This factors as , so we get . Hence is continuous on .  To find the type of discontinuity at , we calculate Since exists, we conclude that has a .  Likewise, to find the type of discontinuity at , we calculate The form indicates an .         The function is continuous on its domain, which consists of all numbers except those for which , that is . So is continuous on .  To find the type of discontinuity at , we calculate The form indicates an .  Likewise, to find the type of discontinuity at , we calculate Since exists, we conclude that has a .        The function is continuous except when , that is . So it is continuous on .  At , we have The form indicates an .  At , we'll compute one-sided limits since this is the point where the inside of the absolute value changes sign. The one-sided limits exist but are different so there is a .        The function is continuous on its domain, which consists of all real numbers except . Therefore, is continuous on .  To find the type of discontinuity at , observe that since , we have Since , we deduce from the Squeeze Theorem that . So has a .          Each piece of is continuous, so the only potential -values where might fail to be continuous are the transition points .  At , we have Since , we conclude that is continuous at .  At , we have Since , has a .  In conclusion, is continuous on .    "
},
{
  "id": "ws-2-5-ex-4",
  "level": "2",
  "url": "ws-2-5.html#ws-2-5-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Show that each equation has a solution in the given interval.      in .    We start by writing the equation as . This has the form with and . The function is continuous on . We have Therefore, the value is an intermediate value between and . By the IVT, it follows that the equation has a solution in .      in .   We start by writing the equation as . This has the form with and . The function is continuous on . We have Therefore, the value is an intermediate value between and . By the IVT, it follows that the equation has a solution in .      [Advanced]  in .   We start by writing the equation as . This has the form with and . The function is continuous on . We have Observe that since the range of is and since . Thus, . It follows that the value is an intermediate value between and . By the IVT, it follows that the equation has a solution in .    "
},
{
  "id": "sec-2-6",
  "level": "1",
  "url": "sec-2-6.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 6: Limits Involving Infinity (§2.6)",
  "body": "  Lecture Notes :  Lecture Notes      Finding vertical and horizontal asymptotes of functions using limits  Determining whether an infinite limit is positive or negative infinity      Previous lectures:  where and are numbers.  In this lecture:  and can be infinite. A quantity goes to (resp. ) if it gets larger (resp. smaller) than any real number.    Vertical and horizontal asymptotes     is a vertical asymptote (VA) of if is infinite or is infinite.  is a horizontal asymptote (HA) of if or .         Find the asymptotes of the function sketched below. Justify your answer with limits.   Graph of f with dashed horizontal lines y = 1 and y = -2 and dashed vertical lines x = -1 and x = 3: left of x = -1 the curve comes in along y = -2 and rises without bound; between -1 and 3 it falls from very high to very low, crossing the x-axis at 1; right of 3 it starts at a filled point below the axis and rises towards y = 1.     Observe that and . Therefore,   Observe that and . Therefore,     Find all asymptotes of .    VAs: We look for -values such that (which indicates an infinite limits). Start by finding the discontinuities of : Each of these could be either a VA or a hole – test by computing limit at that point.  At : : : more work needed. The limit at is finite, so is a hole, not a VA.   At : indicates an infinite limit, so  One-sided limits around the VA:  HAs: We calculate and .  : indeterminate: divide numerator and denominator by highest power in denominator.    Likewise, :  Graphical interpretation:   Graph of y = (x-5)\/(x^2-3x-10): the dashed vertical asymptote x = -2; to its left the curve comes in along the x-axis and plunges down; to its right it comes down from very high, passes a hole at (5, 1\/7) and approaches the x-axis.       You try!   Find all asymptotes of    VAs: Potential VAs are found by finding where each piece is discontinuous:  We need to check whether the limit at each value is finite or infinite to know if there is a VA there:  finite, is not a VA.  infinite, is a VA.    HAs: Calculate limits at and .  When , we have , so we will use the second formula for : So does not approach a HA when .  When , we have , so we will use the first formula for . Also, we can assume , so we have . So approaches the HA when .  Conclusion: .      Find all asymptotes of .     Recall:    The graph of y = e^x, approaching the x-axis on the left and rising steeply on the right.     VAs: The only discontinuity of is for . Check limit as :   HAs: Calculate limits at and :      Conclusion: the asymptotes of are .      Find the horizontal asymptotes of .    Some algebra first: using .   . ( , so .)  . ( , so .)   So has two horizontal asymptotes: and .       Find all asymptotes of .    VAs:  is discontinuous when . Each of these -values could be either a VA or a hole – we test by computing the limit at each point.  At : So is not a VA.  At : So is a VA.  HAs: Since oscillates indefinitely as , we use the Squeeze Theorem. We have:  Also, and . The two limits are equal, so by the Squeeze Theorem:  Conclusion: the asymptotes of are .       Complement: asymptotes of common functions  1)     The hyperbola y = 1\/x with the vertical asymptote x = 0 and the horizontal asymptote y = 0.    (Any limit of the form is 0.)    2)     The graph of y = ln(x), falling without bound as x approaches 0 from the right (vertical asymptote x = 0) and rising slowly to the right.      3)     The graph of y = e^x, approaching the x-axis (horizontal asymptote y = 0) on the left and rising steeply on the right.       4)     The graph of y = tan(x) with dashed vertical asymptotes at x = -3pi\/2, -pi\/2, pi\/2 and 3pi\/2.    has infinitely many VAs: for any integer .   5)     The graph of y = arctan(x), rising from the dashed horizontal asymptote y = -pi\/2 on the left to y = pi\/2 on the right.    So , are the horizontal asymptotes. No VAs (continuous on ).   6)     The graph of y = cos(x), oscillating forever between the lines y = 1 and y = -1.    DNE, DNE. So no horizontal asymptote. No VAs either (continuous on ).     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-2-6",
  "level": "2",
  "url": "sec-2-6.html#obj-2-6",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Finding vertical and horizontal asymptotes of functions using limits  Determining whether an infinite limit is positive or negative infinity   "
},
{
  "id": "def-2-6-asymptotes",
  "level": "2",
  "url": "sec-2-6.html#def-2-6-asymptotes",
  "type": "Definition",
  "number": "6.1",
  "title": "Vertical and horizontal asymptotes.",
  "body": " Vertical and horizontal asymptotes     is a vertical asymptote (VA) of if is infinite or is infinite.  is a horizontal asymptote (HA) of if or .    "
},
{
  "id": "ex-2-6-1",
  "level": "2",
  "url": "sec-2-6.html#ex-2-6-1",
  "type": "Example",
  "number": "6.2",
  "title": "",
  "body": "  Find the asymptotes of the function sketched below. Justify your answer with limits.   Graph of f with dashed horizontal lines y = 1 and y = -2 and dashed vertical lines x = -1 and x = 3: left of x = -1 the curve comes in along y = -2 and rises without bound; between -1 and 3 it falls from very high to very low, crossing the x-axis at 1; right of 3 it starts at a filled point below the axis and rises towards y = 1.     Observe that and . Therefore,   Observe that and . Therefore,  "
},
{
  "id": "ex-2-6-2",
  "level": "2",
  "url": "sec-2-6.html#ex-2-6-2",
  "type": "Example",
  "number": "6.3",
  "title": "",
  "body": "  Find all asymptotes of .    VAs: We look for -values such that (which indicates an infinite limits). Start by finding the discontinuities of : Each of these could be either a VA or a hole – test by computing limit at that point.  At : : : more work needed. The limit at is finite, so is a hole, not a VA.   At : indicates an infinite limit, so  One-sided limits around the VA:  HAs: We calculate and .  : indeterminate: divide numerator and denominator by highest power in denominator.    Likewise, :  Graphical interpretation:   Graph of y = (x-5)\/(x^2-3x-10): the dashed vertical asymptote x = -2; to its left the curve comes in along the x-axis and plunges down; to its right it comes down from very high, passes a hole at (5, 1\/7) and approaches the x-axis.     "
},
{
  "id": "ex-2-6-3",
  "level": "2",
  "url": "sec-2-6.html#ex-2-6-3",
  "type": "Example",
  "number": "6.4",
  "title": "You try!",
  "body": " You try!   Find all asymptotes of    VAs: Potential VAs are found by finding where each piece is discontinuous:  We need to check whether the limit at each value is finite or infinite to know if there is a VA there:  finite, is not a VA.  infinite, is a VA.    HAs: Calculate limits at and .  When , we have , so we will use the second formula for : So does not approach a HA when .  When , we have , so we will use the first formula for . Also, we can assume , so we have . So approaches the HA when .  Conclusion: .   "
},
{
  "id": "ex-2-6-4",
  "level": "2",
  "url": "sec-2-6.html#ex-2-6-4",
  "type": "Example",
  "number": "6.5",
  "title": "",
  "body": "  Find all asymptotes of .     Recall:    The graph of y = e^x, approaching the x-axis on the left and rising steeply on the right.     VAs: The only discontinuity of is for . Check limit as :   HAs: Calculate limits at and :      Conclusion: the asymptotes of are .   "
},
{
  "id": "ex-2-6-5",
  "level": "2",
  "url": "sec-2-6.html#ex-2-6-5",
  "type": "Example",
  "number": "6.6",
  "title": "",
  "body": "  Find the horizontal asymptotes of .    Some algebra first: using .   . ( , so .)  . ( , so .)   So has two horizontal asymptotes: and .   "
},
{
  "id": "ex-2-6-6",
  "level": "2",
  "url": "sec-2-6.html#ex-2-6-6",
  "type": "Example",
  "number": "6.7",
  "title": "",
  "body": "  Find all asymptotes of .    VAs:  is discontinuous when . Each of these -values could be either a VA or a hole – we test by computing the limit at each point.  At : So is not a VA.  At : So is a VA.  HAs: Since oscillates indefinitely as , we use the Squeeze Theorem. We have:  Also, and . The two limits are equal, so by the Squeeze Theorem:  Conclusion: the asymptotes of are .   "
},
{
  "id": "ws-2-6",
  "level": "1",
  "url": "ws-2-6.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 6: Limits Involving Infinity (§2.6)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following limits. If a limit does not exist, explain why. If a limit is infinite, specify it and determine if it is or .        Substitution gives , so we know that the limit is infinite. To determine if the limit is or , we do a sign analysis, using the fact that , so . We have        We have already determined that the left-sided limit is . Let us also calculate the right-sided limit. When , we have so Since the one-sided limits are not equal, we can conclude that        Substitution gives , so we need more analysis. We have In this simplified form, substitution gives so the one-sided limit is infinite. To determine if the limit is or , we use a sign analysis. As , and . Therefore        Substitution gives , so we know the limit is infinite. To determine if the limit is or , we use a sign analysis. As , we have , so , which means that . Therefore        This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives         This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives         This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of in the denominator, which is . Hence        Observe that when . So        Substitution gives , so both one-sided limits are infinite. We need a sign analysis to determine if the limit is or on each side. Observe that for all since the range of is . It follows that as and , the values of are negative (positive numerator and negative denominator). Hence,        Substitution gives , so both one-sided limits are infinite. We need a sign analysis to determine if the limit is or on each side. When , we have and . Therefore, When , we have but . Therefore, We conclude that .      .   Observe that when . So        This limit has the form , which is indeterminate. We can calculate the limit by rationalizing the numerator. This gives        [Advanced]      Observe that Since , we have and . Additionally, we have So by the Squeeze Theorem, . Therefore      [Advanced]    This is a limit of the form . We can calculate the limit by combining the fractions. For , we have Substituting in this expression would give , so we know that the one-sided limit is infinite. To determine if the limit is or , we investigate the sign of the expression. As , we have and , so      [Advanced]    Observe that as , so . Hence        Find the vertical and horizontal asymptotes of the following functions. Also, determine the limit to the left and right of any vertical asymptote.       To find potential vertical asymptotes, we set the denominator equal to 0. This gives . By factoring, we get , so the two solutions and . These are discontinuities of , but we still need to check whether has an asymptote or a removable discontinuity at these points.  Substituting gives , which has the form . Hence is a vertical asymptote of .  Substituting gives , so we need more analysis. We have Since this limit is finite, has a removable discontinuity at and not an asymptote.   So . The left and right sided limits around the asymptote are found by sign analysis:  To find the horizontal asymptotes, we compute the limits at and . We have So .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is , so . Substituting this value in gives . This has the form , so . To find the one-sided limits around the vertical asymptote, we use sign analysis. As , so . It follows that Likewise, when , we have so and  To find the horizontal asymptotes of , we compute the limits at and . Recall that and . Therefore So .         To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Substituting in gives , which has the form , so is indeed a vertical asymptote of . Subsituting gives , so we need more analysis to determine whether is a vertical asymptote or not. We have so is not a vertical asymptote of . In conclusion . To find the one-sided limits around the vertical asymptote, we use a sign analysis. Note that , so radians is an angle whose terminal side is in quadrant 3. Hence . It follows that  To find the horizontal asymptotes of , we calculate the limits at and . We have so Additionally, . So by the Squeeze Theorem, . In conclusion, .         To find the potential vertical asymptotes, we set the denominator equal to 0. This gives , that is . Substituting in gives , and the form indicates that .The one-sided limits around the vertical asymptote are found by sign analysis:  To find the horizontal asymptotes, we must calculate the limits at and . To do so, let's start with a bit of algebra and factor the highest power from the radical: Note that when and when . It follows that So the horizontal asymptotes of are .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is . Substituting 4 in gives , so we need to do more analysis to determine if is indeed a vertical asymptote. The limit at 4 is Since the limit as is finite, is not a vertical asymptote. So .  To find the horizontal asymptotes, we compute the limits at and . Note that is undefined for , so only the limit at makes sense. We have Therefore, .         First note that To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is . Substituting in gives , so we need to do more analysis to determine if is indeed a vertical asymptote. The left and right limits at are So .  To find the horizontal asymptotes of , we compute the limits at and . We have So .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Substituting this value in gives the form . It follows that . We use sign analysis to find the one-sided limits around the vertical asymptote:  To find the horizontal asymptotes of , we calculate the limits at and . Let's start with some algebra to factor out the from the radical, remembering that : Then, we have when and when , so we calculate So .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is , so . Substituting this value in gives . This has the form , so .  To find the one-sided limits around the vertical asymptote, we use sign analysis. Note that if , then , so . Conversely, if , then . So  To find the horizontal asymptotes of , we compute the limits at and . Recall that and . Therefore So .        The function is continuous on its domain, that is . Therefore, the only potential vertical asymptote is . Since , we have and . So by the Squeeze Theorem, . Hence, .  To find the horizontal asymptotes, we must compute the limits at and . We have So .       [Advanced]    To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Substituting in gives . This has the form , so .  We find the limits around the vertical asymptote by sign analysis. We have  To find the horizontal asymptotes, we must compute the limits at and . Recall that and , so we have Hence, .      [Advanced]     Since the denominator of is positive for any value of , the function is continuous on . Hence, .  To find the horizontal asymptotes, we must compute the limits at and . We have Hence, .      [Advanced]    To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Subsituting in gives the form , so is a vertical asymptote of . Subsituting gives , so we need more analysis. We have So is not a vertical asymptote of . It follows that .   To find the horizontal asymptotes, we must compute the limits at and . We have , so . For , and For , , so dividing reverses the inequalities: Also, . By the Squeeze Theorem, it follows that . So .        Sketch the graph of a function that meets the following conditions:   and   and  is a horizontal asymptote of  In your sketch, indicate all asymptotes with dotted lines labeled by their equations.    A possible graph is:   A possible graph on a grid: dashed asymptotes y = 4, y = -5, x = -3 and x = 2. Left of x = -3 the curve comes in along y = 4 and rises without bound; between -3 and 2 it comes down from very high through (0,1) and rises again without bound at x = 2; right of 2 it comes up from very low towards y = -5.           Sketch the graph of a function that meets the following conditions.  is right-continuous on .  and .  and .  and .  In your sketch, indicate all asymptotes with dotted lines labeled by their equations.    A possible graph is:   A possible graph on a grid: dashed asymptotes y = -4 and x = -2. Left of x = -2 the curve comes down from very high and plunges to minus infinity at x = -2; from the filled point (-2,1) a segment goes down to an open circle at (0,-5); from the filled point (0,3) the curve decreases towards y = -4.      "
},
{
  "id": "ws-2-6-ex-1",
  "level": "2",
  "url": "ws-2-6.html#ws-2-6-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following limits. If a limit does not exist, explain why. If a limit is infinite, specify it and determine if it is or .        Substitution gives , so we know that the limit is infinite. To determine if the limit is or , we do a sign analysis, using the fact that , so . We have        We have already determined that the left-sided limit is . Let us also calculate the right-sided limit. When , we have so Since the one-sided limits are not equal, we can conclude that        Substitution gives , so we need more analysis. We have In this simplified form, substitution gives so the one-sided limit is infinite. To determine if the limit is or , we use a sign analysis. As , and . Therefore        Substitution gives , so we know the limit is infinite. To determine if the limit is or , we use a sign analysis. As , we have , so , which means that . Therefore        This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives         This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives         This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of in the denominator, which is . Hence        Observe that when . So        Substitution gives , so both one-sided limits are infinite. We need a sign analysis to determine if the limit is or on each side. Observe that for all since the range of is . It follows that as and , the values of are negative (positive numerator and negative denominator). Hence,        Substitution gives , so both one-sided limits are infinite. We need a sign analysis to determine if the limit is or on each side. When , we have and . Therefore, When , we have but . Therefore, We conclude that .      .   Observe that when . So        This limit has the form , which is indeterminate. We can calculate the limit by rationalizing the numerator. This gives        [Advanced]      Observe that Since , we have and . Additionally, we have So by the Squeeze Theorem, . Therefore      [Advanced]    This is a limit of the form . We can calculate the limit by combining the fractions. For , we have Substituting in this expression would give , so we know that the one-sided limit is infinite. To determine if the limit is or , we investigate the sign of the expression. As , we have and , so      [Advanced]    Observe that as , so . Hence    "
},
{
  "id": "ws-2-6-ex-2",
  "level": "2",
  "url": "ws-2-6.html#ws-2-6-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Find the vertical and horizontal asymptotes of the following functions. Also, determine the limit to the left and right of any vertical asymptote.       To find potential vertical asymptotes, we set the denominator equal to 0. This gives . By factoring, we get , so the two solutions and . These are discontinuities of , but we still need to check whether has an asymptote or a removable discontinuity at these points.  Substituting gives , which has the form . Hence is a vertical asymptote of .  Substituting gives , so we need more analysis. We have Since this limit is finite, has a removable discontinuity at and not an asymptote.   So . The left and right sided limits around the asymptote are found by sign analysis:  To find the horizontal asymptotes, we compute the limits at and . We have So .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is , so . Substituting this value in gives . This has the form , so . To find the one-sided limits around the vertical asymptote, we use sign analysis. As , so . It follows that Likewise, when , we have so and  To find the horizontal asymptotes of , we compute the limits at and . Recall that and . Therefore So .         To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Substituting in gives , which has the form , so is indeed a vertical asymptote of . Subsituting gives , so we need more analysis to determine whether is a vertical asymptote or not. We have so is not a vertical asymptote of . In conclusion . To find the one-sided limits around the vertical asymptote, we use a sign analysis. Note that , so radians is an angle whose terminal side is in quadrant 3. Hence . It follows that  To find the horizontal asymptotes of , we calculate the limits at and . We have so Additionally, . So by the Squeeze Theorem, . In conclusion, .         To find the potential vertical asymptotes, we set the denominator equal to 0. This gives , that is . Substituting in gives , and the form indicates that .The one-sided limits around the vertical asymptote are found by sign analysis:  To find the horizontal asymptotes, we must calculate the limits at and . To do so, let's start with a bit of algebra and factor the highest power from the radical: Note that when and when . It follows that So the horizontal asymptotes of are .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is . Substituting 4 in gives , so we need to do more analysis to determine if is indeed a vertical asymptote. The limit at 4 is Since the limit as is finite, is not a vertical asymptote. So .  To find the horizontal asymptotes, we compute the limits at and . Note that is undefined for , so only the limit at makes sense. We have Therefore, .         First note that To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is . Substituting in gives , so we need to do more analysis to determine if is indeed a vertical asymptote. The left and right limits at are So .  To find the horizontal asymptotes of , we compute the limits at and . We have So .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Substituting this value in gives the form . It follows that . We use sign analysis to find the one-sided limits around the vertical asymptote:  To find the horizontal asymptotes of , we calculate the limits at and . Let's start with some algebra to factor out the from the radical, remembering that : Then, we have when and when , so we calculate So .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , that is , so . Substituting this value in gives . This has the form , so .  To find the one-sided limits around the vertical asymptote, we use sign analysis. Note that if , then , so . Conversely, if , then . So  To find the horizontal asymptotes of , we compute the limits at and . Recall that and . Therefore So .        The function is continuous on its domain, that is . Therefore, the only potential vertical asymptote is . Since , we have and . So by the Squeeze Theorem, . Hence, .  To find the horizontal asymptotes, we must compute the limits at and . We have So .       [Advanced]    To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Substituting in gives . This has the form , so .  We find the limits around the vertical asymptote by sign analysis. We have  To find the horizontal asymptotes, we must compute the limits at and . Recall that and , so we have Hence, .      [Advanced]     Since the denominator of is positive for any value of , the function is continuous on . Hence, .  To find the horizontal asymptotes, we must compute the limits at and . We have Hence, .      [Advanced]    To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . Subsituting in gives the form , so is a vertical asymptote of . Subsituting gives , so we need more analysis. We have So is not a vertical asymptote of . It follows that .   To find the horizontal asymptotes, we must compute the limits at and . We have , so . For , and For , , so dividing reverses the inequalities: Also, . By the Squeeze Theorem, it follows that . So .    "
},
{
  "id": "ws-2-6-ex-3",
  "level": "2",
  "url": "ws-2-6.html#ws-2-6-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Sketch the graph of a function that meets the following conditions:   and   and  is a horizontal asymptote of  In your sketch, indicate all asymptotes with dotted lines labeled by their equations.    A possible graph is:   A possible graph on a grid: dashed asymptotes y = 4, y = -5, x = -3 and x = 2. Left of x = -3 the curve comes in along y = 4 and rises without bound; between -3 and 2 it comes down from very high through (0,1) and rises again without bound at x = 2; right of 2 it comes up from very low towards y = -5.     "
},
{
  "id": "ws-2-6-ex-4",
  "level": "2",
  "url": "ws-2-6.html#ws-2-6-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "    Sketch the graph of a function that meets the following conditions.  is right-continuous on .  and .  and .  and .  In your sketch, indicate all asymptotes with dotted lines labeled by their equations.    A possible graph is:   A possible graph on a grid: dashed asymptotes y = -4 and x = -2. Left of x = -2 the curve comes down from very high and plunges to minus infinity at x = -2; from the filled point (-2,1) a segment goes down to an open circle at (0,-5); from the filled point (0,3) the curve decreases towards y = -4.     "
},
{
  "id": "sec-3-1-2",
  "level": "1",
  "url": "sec-3-1-2.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 7: Derivatives and Tangent Lines (§3.1–3.2)",
  "body": "  Lecture Notes :  Lecture Notes       Calculating the derivative of a function using its limit definition  Interpreting derivatives and differentiability graphically       Motivation  Calculate the instantaneous rate of change of a function at a point.      The graph of y = f(x) with the point (a, f(a)) marked. Dashed orange secant lines join (a, f(a)) to points of the graph further right, at z = a + h; as z moves towards a they approach the purple tangent line at (a, f(a)).     Slope of secant line: This quantity is the average rate of change on . The closer gets to 0, the closer the average rate of change gets to the instantaneous rate of change.       Derivative at a point   The derivative of at is the number This quantity represents the instantaneous rate of change \/ slope of tangent line to at .  We say that is differentiable at if exists.       Tangent line    The tangent line to at is the line passing through and having slope . It has equation       For , find and an equation of the tangent line to the graph of at .      The tangent line to at :  has slope ,  passes through the point .  An equation of the tangent line is . (Any equivalent form of the equation is accepted.)   The parabola y = x^2 + 3x - 1 and its tangent line y = 5(x-1) + 3, touching at the point (1, 3).        Another way to write the definition of the derivative is     You try!   For , calculate and an equation of the tangent line to the graph of at .    We have and  The tangent line to at :  has slope ,  passes through the point .  An equation of the tangent line is .      Derivative as a function   The function is called the derivative of .       Other notation for derivatives  The derivative of a function can be written with any of the following notation:  The value of the derivative of at can be written as: This is a number representing the slope of at .     Calculate . Use the result to find an equation of the tangent line to at .     For the curve at , the tangent line:  Passes through the point ,  Has slope .   An equation of the tangent line is .       The graph of is given below.   Graph of y = f(x) for x from -1 to about 10.5: it starts at the filled point (-1, 2), rises to a peak at (1, 3), falls through (2, 0) to a low point at (3, -1), rises through (4, 0) to a level spot at (5, 1), keeps rising to a peak at (7, 3), falls through (9, 0) to a low point at (10, -1), then rises again.       Solve: (i) , (ii) and (iii) .     The same graph, with short horizontal purple tangent segments at x = 1, 3, 5, 7 and 10; the rising parts of the curve are shaded green and the falling parts orange.          Order the following three numbers from least to largest: , and .          For , calculate and .      The graph of y = |x|, a V shape with a corner at the origin.    (slope of graph at ).    We have  Because has a different expression to the left and right of , we will calculate the one-sided limits (which are called the one-sided derivatives of ).  Right-hand derivative: .  Left-hand derivative: .  Since left and right derivative at are different, . We say that is not differentiable at .    Besides corners, other behaviors can prevent the existence of a derivative at a point.   Discontinuity:    A graph y = f(x) with a jump at x = a: the curve on the left ends at a filled point, and the curve on the right starts higher up at an open circle.      Differentiable implies continuous   If is differentiable at , then is continuous at .  Equivalently, if is discontinuous at , then DNE.     Vertical tangent:     The graph of y = x^(1\/3), which becomes vertical at the origin, where the dashed purple line x = 0 is its tangent.    If the tangent at is vertical, it has no slope, so DNE. Example: at .     Cusp:     The graph of y = x^(2\/3), with a sharp point (cusp) at the origin where both sides become vertical.    Slope goes to on one side and on the other. Example: at .     Suppose the graph of is given below.   Graph of y = f(x) for x from about -5 to 4: a wave coming down from a peak near x = -4, crossing the x-axis at -3 and reaching a low point at (-2, -1), which is an open circle (a hole); it rises to a corner at (-1, 1), then a straight segment goes up to the filled point (3, 3). Just right of x = 3 a new branch comes up from far below and rises steeply.      Where is discontinuous?   Discontinuous at (hole) and (VA).     Where is not differentiable?   Not differentiable at (discontinuity) and (corner).     Calculate .   (slope at ).      For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-1-2",
  "level": "2",
  "url": "sec-3-1-2.html#obj-3-1-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating the derivative of a function using its limit definition  Interpreting derivatives and differentiability graphically   "
},
{
  "id": "def-3-1-2-derivative",
  "level": "2",
  "url": "sec-3-1-2.html#def-3-1-2-derivative",
  "type": "Definition",
  "number": "7.1",
  "title": "Derivative at a point.",
  "body": " Derivative at a point   The derivative of at is the number This quantity represents the instantaneous rate of change \/ slope of tangent line to at .  We say that is differentiable at if exists.   "
},
{
  "id": "def-3-1-2-tangent",
  "level": "2",
  "url": "sec-3-1-2.html#def-3-1-2-tangent",
  "type": "Definition",
  "number": "7.2",
  "title": "Tangent line.",
  "body": " Tangent line    The tangent line to at is the line passing through and having slope . It has equation   "
},
{
  "id": "ex-3-1-2-1",
  "level": "2",
  "url": "sec-3-1-2.html#ex-3-1-2-1",
  "type": "Example",
  "number": "7.3",
  "title": "",
  "body": "  For , find and an equation of the tangent line to the graph of at .      The tangent line to at :  has slope ,  passes through the point .  An equation of the tangent line is . (Any equivalent form of the equation is accepted.)   The parabola y = x^2 + 3x - 1 and its tangent line y = 5(x-1) + 3, touching at the point (1, 3).     "
},
{
  "id": "rem-3-1-2-other-form",
  "level": "2",
  "url": "sec-3-1-2.html#rem-3-1-2-other-form",
  "type": "Remark",
  "number": "7.4",
  "title": "",
  "body": " Another way to write the definition of the derivative is  "
},
{
  "id": "ex-3-1-2-2",
  "level": "2",
  "url": "sec-3-1-2.html#ex-3-1-2-2",
  "type": "Example",
  "number": "7.5",
  "title": "You try!",
  "body": " You try!   For , calculate and an equation of the tangent line to the graph of at .    We have and  The tangent line to at :  has slope ,  passes through the point .  An equation of the tangent line is .   "
},
{
  "id": "def-3-1-2-derivative-function",
  "level": "2",
  "url": "sec-3-1-2.html#def-3-1-2-derivative-function",
  "type": "Definition",
  "number": "7.6",
  "title": "Derivative as a function.",
  "body": " Derivative as a function   The function is called the derivative of .   "
},
{
  "id": "ex-3-1-2-3",
  "level": "2",
  "url": "sec-3-1-2.html#ex-3-1-2-3",
  "type": "Example",
  "number": "7.7",
  "title": "",
  "body": "  Calculate . Use the result to find an equation of the tangent line to at .     For the curve at , the tangent line:  Passes through the point ,  Has slope .   An equation of the tangent line is .   "
},
{
  "id": "ex-3-1-2-4",
  "level": "2",
  "url": "sec-3-1-2.html#ex-3-1-2-4",
  "type": "Example",
  "number": "7.8",
  "title": "",
  "body": "  The graph of is given below.   Graph of y = f(x) for x from -1 to about 10.5: it starts at the filled point (-1, 2), rises to a peak at (1, 3), falls through (2, 0) to a low point at (3, -1), rises through (4, 0) to a level spot at (5, 1), keeps rising to a peak at (7, 3), falls through (9, 0) to a low point at (10, -1), then rises again.       Solve: (i) , (ii) and (iii) .     The same graph, with short horizontal purple tangent segments at x = 1, 3, 5, 7 and 10; the rising parts of the curve are shaded green and the falling parts orange.          Order the following three numbers from least to largest: , and .       "
},
{
  "id": "ex-3-1-2-5",
  "level": "2",
  "url": "sec-3-1-2.html#ex-3-1-2-5",
  "type": "Example",
  "number": "7.9",
  "title": "",
  "body": "  For , calculate and .      The graph of y = |x|, a V shape with a corner at the origin.    (slope of graph at ).    We have  Because has a different expression to the left and right of , we will calculate the one-sided limits (which are called the one-sided derivatives of ).  Right-hand derivative: .  Left-hand derivative: .  Since left and right derivative at are different, . We say that is not differentiable at .   "
},
{
  "id": "thm-3-1-2-differentiable-continuous",
  "level": "2",
  "url": "sec-3-1-2.html#thm-3-1-2-differentiable-continuous",
  "type": "Theorem",
  "number": "7.10",
  "title": "Differentiable implies continuous.",
  "body": " Differentiable implies continuous   If is differentiable at , then is continuous at .  Equivalently, if is discontinuous at , then DNE.   "
},
{
  "id": "ex-3-1-2-6",
  "level": "2",
  "url": "sec-3-1-2.html#ex-3-1-2-6",
  "type": "Example",
  "number": "7.11",
  "title": "",
  "body": "  Suppose the graph of is given below.   Graph of y = f(x) for x from about -5 to 4: a wave coming down from a peak near x = -4, crossing the x-axis at -3 and reaching a low point at (-2, -1), which is an open circle (a hole); it rises to a corner at (-1, 1), then a straight segment goes up to the filled point (3, 3). Just right of x = 3 a new branch comes up from far below and rises steeply.      Where is discontinuous?   Discontinuous at (hole) and (VA).     Where is not differentiable?   Not differentiable at (discontinuity) and (corner).     Calculate .   (slope at ).    "
},
{
  "id": "ws-3-1-2",
  "level": "1",
  "url": "ws-3-1-2.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 7: Derivatives and Tangent Lines (§3.1–3.2)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      For the functions below, find the value of the derivative and an equation of the tangent line at the point indicated. (You must use the limit definition of the derivative in this problem – you cannot use derivative rules.)      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .        [Advanced]  at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      [Advanced]  at .    We have . To compute , we will make use of the identity . We get So the tangent line passes through and has slope . Therefore, it has equation .        Calculate the derivatives of the following functions. (You must use the limit definition of the derivative in this problem – you cannot use derivative rules.)                              The graph of the function is given below.   Graph of y = f(x) on a grid from x = -7 to 7: a line coming down from the left with slope -1\/2 to a corner at (-3, 0); a parabola up to a peak at (-1, 4); a smooth decrease to a level point at (1, 2); a parabola down to (3, 0); a corner, a line down to (4, -2), another corner, then a line of slope 2 going up, with a filled point at (6, 4) and an open circle at (6, 2) on the line.        Calculate the values of , , , , and .    Recall that is the -value (that is, the height) on the graph of at , while is the slope of the graph of at . With this in mind, we have       is undefined       Find the -values of the points where .    We have at points on the graph where the tangent line is horizontal, which means the graph is flat . This occurs for .      Find the -values of the points where is undefined.   We have undefined when (corner on the graph of ) and (discontinuity on the graph of ).      Which is greater, or ?   The graph of is steeper at than it is at . Hence, .      Sketch the graph of .    Graph of y = f'(x) on the same grid: the constant -1\/2 left of x = -3 (open circle at its end); a line from an open circle at (-3, 4) down to (-1, 0); a dip from 0 to about -1 at x = 0 and back to 0 at x = 1; a line down from (1, 0) to (3, -2), then the constant -2 up to an open circle at (4, -2); then the constant 2 from an open circle at (4, 2) to the right, with an open circle at (6, 2).       "
},
{
  "id": "ws-3-1-2-ex-1",
  "level": "2",
  "url": "ws-3-1-2.html#ws-3-1-2-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  For the functions below, find the value of the derivative and an equation of the tangent line at the point indicated. (You must use the limit definition of the derivative in this problem – you cannot use derivative rules.)      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .        [Advanced]  at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .      [Advanced]  at .    We have . To compute , we will make use of the identity . We get So the tangent line passes through and has slope . Therefore, it has equation .    "
},
{
  "id": "ws-3-1-2-ex-2",
  "level": "2",
  "url": "ws-3-1-2.html#ws-3-1-2-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Calculate the derivatives of the following functions. (You must use the limit definition of the derivative in this problem – you cannot use derivative rules.)                          "
},
{
  "id": "ws-3-1-2-ex-3",
  "level": "2",
  "url": "ws-3-1-2.html#ws-3-1-2-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  The graph of the function is given below.   Graph of y = f(x) on a grid from x = -7 to 7: a line coming down from the left with slope -1\/2 to a corner at (-3, 0); a parabola up to a peak at (-1, 4); a smooth decrease to a level point at (1, 2); a parabola down to (3, 0); a corner, a line down to (4, -2), another corner, then a line of slope 2 going up, with a filled point at (6, 4) and an open circle at (6, 2) on the line.        Calculate the values of , , , , and .    Recall that is the -value (that is, the height) on the graph of at , while is the slope of the graph of at . With this in mind, we have       is undefined       Find the -values of the points where .    We have at points on the graph where the tangent line is horizontal, which means the graph is flat . This occurs for .      Find the -values of the points where is undefined.   We have undefined when (corner on the graph of ) and (discontinuity on the graph of ).      Which is greater, or ?   The graph of is steeper at than it is at . Hence, .      Sketch the graph of .    Graph of y = f'(x) on the same grid: the constant -1\/2 left of x = -3 (open circle at its end); a line from an open circle at (-3, 4) down to (-1, 0); a dip from 0 to about -1 at x = 0 and back to 0 at x = 1; a line down from (1, 0) to (3, -2), then the constant -2 up to an open circle at (4, -2); then the constant 2 from an open circle at (4, 2) to the right, with an open circle at (6, 2).      "
},
{
  "id": "sec-3-3-5",
  "level": "1",
  "url": "sec-3-3-5.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 8: Differentiation Rules (§3.3, 3.5)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating derivatives using the derivatives of power functions, exponential functions, trigonometric functions, and the Sum, Constant Multiple, Product and Quotient Rules  Calculating higher order derivatives        Basic derivatives       Rules to combine   Sum Rule:  Constant Multiple Rule:  Product Rule:  Quotient Rule:     Calculate the following derivatives.     Using the Power Rule:        Using the Exponential Rule:          Exponentials and powers  Do not confuse exponential and power functions.      Use the derivatives of , and the Quotient Rule to show that                Particular case of the Quotient Rule for :      Similarly, we can show that:   Derivatives of and         Calculate the following derivatives.            After pulling out the constant multiple, we will use the Product Rule with , ; , .                If , we have . Then we get       Suppose and .    For , calculate .   First use the Product Rule, then plug into the result.     For , calculate .   Similarly, we first use the Quotient Rule, then plug into the result.        Find the points on the graph of where the tangent line is perpendicular to .    The tangent line is perpendicular to when its slope is (negative reciprocal of the original slope). So we need to solve the equation  Using the Quotient Rule, we have:  So we get  The -values are We have obtained the two points .   On a grid: the graph of y = g(x), a hyperbola with vertical asymptote x = -1 and horizontal asymptote y = 3; the blue line y = 2x - 1; and two parallel lines of slope -1\/2, tangent to the graph at (1, 4) (green) and at (-3, 2) (purple), both perpendicular to the blue line.         We can differentiate functions more than once to calculate higher order derivatives .    As an example, calculate .      Find the derivatives of all orders of .         Find .    Observe that The successive derivatives repeat in cycles of 4.   For the – derivatives, we will have the same cycle:  So .       Complement: proof of rules.    Power Rule      We prove the rule for positive integer values of only. We have and So          Derivatives of sine and cosine       Recall the addition formula: .  Likewise, we have the addition formula: .     Graphical interpretation:    The graphs of y = sin(x) (red) and y = cos(x) (blue) for x from about -7 to 7. Orange tangent arrows: a horizontal one at the top of the cosine graph at x = 0 and a slanted one (slope 1) on the sine graph at the origin.    The slope of the graph of is given by .      Sum Rule           Product Rule            Quotient Rule       Then     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-3-5",
  "level": "2",
  "url": "sec-3-3-5.html#obj-3-3-5",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating derivatives using the derivatives of power functions, exponential functions, trigonometric functions, and the Sum, Constant Multiple, Product and Quotient Rules  Calculating higher order derivatives   "
},
{
  "id": "ex-3-3-5-1",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-1",
  "type": "Example",
  "number": "8.1",
  "title": "",
  "body": "  Calculate the following derivatives.     Using the Power Rule:        Using the Exponential Rule:      "
},
{
  "id": "warn-3-3-5-exp-power",
  "level": "2",
  "url": "sec-3-3-5.html#warn-3-3-5-exp-power",
  "type": "Warning",
  "number": "8.2",
  "title": "Exponentials and powers.",
  "body": " Exponentials and powers  Do not confuse exponential and power functions.   "
},
{
  "id": "ex-3-3-5-2",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-2",
  "type": "Example",
  "number": "8.3",
  "title": "",
  "body": "  Use the derivatives of , and the Quotient Rule to show that             "
},
{
  "id": "rem-3-3-5-reciprocal",
  "level": "2",
  "url": "sec-3-3-5.html#rem-3-3-5-reciprocal",
  "type": "Remark",
  "number": "8.4",
  "title": "",
  "body": " Particular case of the Quotient Rule for :  "
},
{
  "id": "ex-3-3-5-3",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-3",
  "type": "Example",
  "number": "8.5",
  "title": "",
  "body": "  Calculate the following derivatives.            After pulling out the constant multiple, we will use the Product Rule with , ; , .                If , we have . Then we get    "
},
{
  "id": "ex-3-3-5-4",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-4",
  "type": "Example",
  "number": "8.6",
  "title": "",
  "body": "  Suppose and .    For , calculate .   First use the Product Rule, then plug into the result.     For , calculate .   Similarly, we first use the Quotient Rule, then plug into the result.    "
},
{
  "id": "ex-3-3-5-5",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-5",
  "type": "Example",
  "number": "8.7",
  "title": "",
  "body": "  Find the points on the graph of where the tangent line is perpendicular to .    The tangent line is perpendicular to when its slope is (negative reciprocal of the original slope). So we need to solve the equation  Using the Quotient Rule, we have:  So we get  The -values are We have obtained the two points .   On a grid: the graph of y = g(x), a hyperbola with vertical asymptote x = -1 and horizontal asymptote y = 3; the blue line y = 2x - 1; and two parallel lines of slope -1\/2, tangent to the graph at (1, 4) (green) and at (-3, 2) (purple), both perpendicular to the blue line.     "
},
{
  "id": "ex-3-3-5-6",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-6",
  "type": "Example",
  "number": "8.8",
  "title": "",
  "body": "  We can differentiate functions more than once to calculate higher order derivatives .    As an example, calculate .   "
},
{
  "id": "ex-3-3-5-7",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-7",
  "type": "Example",
  "number": "8.9",
  "title": "",
  "body": "  Find the derivatives of all orders of .      "
},
{
  "id": "ex-3-3-5-8",
  "level": "2",
  "url": "sec-3-3-5.html#ex-3-3-5-8",
  "type": "Example",
  "number": "8.10",
  "title": "",
  "body": "  Find .    Observe that The successive derivatives repeat in cycles of 4.   For the – derivatives, we will have the same cycle:  So .   "
},
{
  "id": "thm-3-3-5-power",
  "level": "2",
  "url": "sec-3-3-5.html#thm-3-3-5-power",
  "type": "Theorem",
  "number": "8.11",
  "title": "Power Rule.",
  "body": " Power Rule      We prove the rule for positive integer values of only. We have and So   "
},
{
  "id": "thm-3-3-5-sin-cos",
  "level": "2",
  "url": "sec-3-3-5.html#thm-3-3-5-sin-cos",
  "type": "Theorem",
  "number": "8.12",
  "title": "Derivatives of sine and cosine.",
  "body": " Derivatives of sine and cosine       Recall the addition formula: .  Likewise, we have the addition formula: .   "
},
{
  "id": "thm-3-3-5-sum",
  "level": "2",
  "url": "sec-3-3-5.html#thm-3-3-5-sum",
  "type": "Theorem",
  "number": "8.13",
  "title": "Sum Rule.",
  "body": " Sum Rule        "
},
{
  "id": "thm-3-3-5-product",
  "level": "2",
  "url": "sec-3-3-5.html#thm-3-3-5-product",
  "type": "Theorem",
  "number": "8.14",
  "title": "Product Rule.",
  "body": " Product Rule        "
},
{
  "id": "thm-3-3-5-quotient",
  "level": "2",
  "url": "sec-3-3-5.html#thm-3-3-5-quotient",
  "type": "Theorem",
  "number": "8.15",
  "title": "Quotient Rule.",
  "body": " Quotient Rule       Then   "
},
{
  "id": "ws-3-3-5",
  "level": "1",
  "url": "ws-3-3-5.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 8: Differentiation Rules (§3.3, 3.5)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Calculate the derivatives of the following functions.                Option 1: use the Quotient Rule  Option 2: write as a sum of monomials and use the Power Rule.                                                                                      Find the values of the constants for which the following function is differentiable at .      First, we need to be continuous at as this is necessary for differentiability. So we need This gives , so . Additionally, we need to exist. For this, we will need the left and right limit to be equal. Using derivative rules, we have So we need . Using the equation , we get , so .       Find the points on the graph of , , where the tangent line is horizontal.     The tangent line is horizontal when . Here, we have . So we get the equation which produces or . The equation has no solution, while the other equation gives For this value of , we have , so we have obtained the point .       Find the points on the graph of where the tangent line passes through the origin.    The tangent line to the graph of at passes through and has slope So the equation of the tangent is . The tangent line passes through the origin if this equation is satisfied for , which gives the condition For this value of , we have , so we have obtained the point .       Let for in the interval . Find the -values of the points where the tangent line to the graph of is horizontal.     We have The tangent line is horizontal when , that is . This gives , so we get the solutions in the interval .       Use derivative rules and the limit definition of the derivative to evaluate the following limits.         We have with . So        We have with . So        We have with . So        [Advanced] Find the values of the constant for which the tangent lines to the graph of at and are parallel.     We have . The tangent lines to at and are parallel when , which gives       Find the second derivative of the functions below.                                Let for some constants . Assume that  the graph of passes through ,  the tangent line to the graph of at has equation .  Find .    We know that , so . Using the given tangent line at , we also know that and . so we get the conditions and , so . Hence we have obtained the system Solving this gives the solution .       Suppose that is a differentiable function such that is tangent to the graph of at . Evaluate the following:        .        .                     [Advanced]        "
},
{
  "id": "ws-3-3-5-ex-1",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Calculate the derivatives of the following functions.                Option 1: use the Quotient Rule  Option 2: write as a sum of monomials and use the Power Rule.                                                                                  "
},
{
  "id": "ws-3-3-5-ex-2",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Find the values of the constants for which the following function is differentiable at .      First, we need to be continuous at as this is necessary for differentiability. So we need This gives , so . Additionally, we need to exist. For this, we will need the left and right limit to be equal. Using derivative rules, we have So we need . Using the equation , we get , so .   "
},
{
  "id": "ws-3-3-5-ex-3",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find the points on the graph of , , where the tangent line is horizontal.     The tangent line is horizontal when . Here, we have . So we get the equation which produces or . The equation has no solution, while the other equation gives For this value of , we have , so we have obtained the point .   "
},
{
  "id": "ws-3-3-5-ex-4",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the points on the graph of where the tangent line passes through the origin.    The tangent line to the graph of at passes through and has slope So the equation of the tangent is . The tangent line passes through the origin if this equation is satisfied for , which gives the condition For this value of , we have , so we have obtained the point .   "
},
{
  "id": "ws-3-3-5-ex-5",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Let for in the interval . Find the -values of the points where the tangent line to the graph of is horizontal.     We have The tangent line is horizontal when , that is . This gives , so we get the solutions in the interval .   "
},
{
  "id": "ws-3-3-5-ex-6",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Use derivative rules and the limit definition of the derivative to evaluate the following limits.         We have with . So        We have with . So        We have with . So    "
},
{
  "id": "ws-3-3-5-ex-7",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  [Advanced] Find the values of the constant for which the tangent lines to the graph of at and are parallel.     We have . The tangent lines to at and are parallel when , which gives   "
},
{
  "id": "ws-3-3-5-ex-8",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Find the second derivative of the functions below.                            "
},
{
  "id": "ws-3-3-5-ex-9",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Let for some constants . Assume that  the graph of passes through ,  the tangent line to the graph of at has equation .  Find .    We know that , so . Using the given tangent line at , we also know that and . so we get the conditions and , so . Hence we have obtained the system Solving this gives the solution .   "
},
{
  "id": "ws-3-3-5-ex-10",
  "level": "2",
  "url": "ws-3-3-5.html#ws-3-3-5-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  Suppose that is a differentiable function such that is tangent to the graph of at . Evaluate the following:        .        .                     [Advanced]       "
},
{
  "id": "exam-1-guide",
  "level": "1",
  "url": "exam-1-guide.html",
  "type": "Section",
  "number": "",
  "title": "Midterm Exam 1: Study Guide",
  "body": " Midterm Exam 1: Study Guide  Study Guide      Midterm Exam 1 covers textbook Sections 1.2 1.6, 2.1 2.6 and 3.1 3.2:  :  :  :  :  :  :  :     Important things to know   All the basic rules for manipulating exponential and logarithmic functions. (E.g. , , etc.)   The values of and when and for any integer . You also need to know how to derive other trigonometric values from those values. (E.g. , , etc.)    The standard trigonometric identities. The following ones are particularly important for Math 151.     The range of inverse trigonometric functions. The most common ones are:      Function  Range                 Suppose denotes the position of a particle moving along an axis. The average velocity on the time interval is  The Squeeze Theorem: Suppose that for in an open interval containing , except possibly at . Suppose also that Then .  The Special Trigonometric Limits:  The definition of the continuity of a function at a point: we say that is continuous at if With one-sided limits, this can be written as  The Intermediate Value Theorem: Let be continuous and defined on a closed interval . Let be a number between and . Then there exists a number in such that .   The limit definition of asymptotes:   We say that is a vertical asymptote of if at least one of or is infinite.  We say that is a horizontal asymptote of if or .    The limit definition of the derivative :  The equation of the tangent line to the graph of at a point where exists:    "
},
{
  "id": "exam-1-practice",
  "level": "1",
  "url": "exam-1-practice.html",
  "type": "Exercises",
  "number": "",
  "title": "Midterm Exam 1: Practice Problems",
  "body": " Midterm Exam 1: Practice Problems  Practice Problems     Let . If , then find .    . Observe that when is defined this way,        Find where and .   . Since , the angle terminates in Quadrant IV, so its cosine is positive.      If and is in , find the value of .    If , then . Using the trig identity , we obtain Since is in , is negative, so we should take the negative root. Therefore .      Find given that .      A right triangle with angle t at the left vertex, horizontal adjacent side 3, vertical opposite side 5 and hypotenuse the square root of 34.    Draw a right triangle with an angle whose tangent is . (Use the Pythagorean Theorem to get the length of the missing side.) We will use the double-angle formula for cosine, i.e., . The triangle shows that and . Then observe:      Find .       It's tempting to assume that arccos and cos just cancel each other out, yielding , but arccos has a range of . Specifically, means the angle in the interval whose cosine is . (See definition in : .) Since is not in that interval, we can't use the inverse function property (i.e., cancellation) in this case. Instead, observe that , so The angle in whose cosine is is .    All of the inverse trig functions have specific ranges; you should learn what they are. The definitions in : list the ranges of all inverse trig functions. The ranges for , and are also in the Study Guide .         Fill in the blanks. If a numerical value is used, be sure it is an exact value no decimal approximations are accepted. If a mathematical expression is used, be sure it is as simplified as possible.     .   The input is not in the restricted domain of for the sine function. Hence the inverse property does not apply, so Notice that . Since the period of the sine is , we see that Thus .      .   We know that for all reals. Thus .      .   The input is not in the restricted domain of for the cosine function. Hence the inverse property does not apply, so Notice that . Since the period of the cosine is and cosine is an even function, we see that Thus .      .   .      .   Using properties of the logarithm and inverses, we see      .   Again, the inverse property does not apply here because is not in the range of , which is . Start by observing that Since the period of is , we have So        Find all solutions in the interval to the equation    Recall that . We begin by applying the above trigonometric identity with : We now see that we are looking for angles in where . These angles are Dividing by , we obtain the solutions in as       Simplify the expression . Your answer may include and , but not as part of an exponent (e.g., is okay; is not).    Answer:        Find all solutions to the equation .     Use logarithm properties to write the sum on the right-hand side as which gives This factors into , which yields . We have to throw away the value since this does not belong to the domain of and thus is not a solution of the original equation. Therefore we obtain one solution, .       The position (in meters) of a particle at time (in seconds) is given by . Find the average velocity of the particle over the time interval .    The average velocity over the interval is given by       Evaluate each limit or show that it does not exist.         Substitution of yields 0\/0, so we need to manipulate algebraically to try to get a factor to drop out. Multiply by 1 in the form conjugate over conjugate. Difference of squares. Distribute the minus sign to on top. And factor the polynomial on the bottom. Now factor the top. More factoring on the top. Cancel the factor. Now we have a quotient function that is continuous at , so we're ready to substitute. Substitute . Note that since we substituted on this line, the lim symbol is no longer needed or appropriate. A little arithmetic.  Practice tip: Good work on an exam looks like this! You don't need to write an explanation on each line (we just wrote those to help you study), but the work should look like a sequence of lines, each of which follows logically from the previous one.        We will make use of the special trig limit for any nonzero constant. We have        Substitution of yields the form 0\/0, so we manipulate algebraically before evaluating:         This limit has the form 0\/0 since and . We will use the special trig limit for sin. Multiply by 1 in the form of conjugate over conjugate. Difference of squares in denominator. Use Pythagorean identity in denominator. Introduce the missing pieces for the special trig limits. Reorder factors to make the special trig ratios appear. Use Limit Laws.      .    This is a limit requiring special trig expressions to evaluate, so start by rewriting : We would like to obtain (in the numerator) and (in the denominator). To achieve this, multiply and divide by and in the appropriate terms: Now factor out the unneeded expressions and simplify. Factor out the and in respective numerators: Common factor of in numerator and denominator cancels. Distribute limit.        When , so and . So        When , , so and . It follows that        Suppose that is a function such that Find .    .  Note that and Since these limits are both equal to 3 and lies between them on an interval surrounding , by the Squeeze Theorem, also equals 3.  Note: the value is irrelevant. Indeed, depends solely on the tendency of as  approaches 2 without being equal to 2.       Evaluate each of the following limits.       The form you should recognize here is Such limits must be evaluated by the Squeeze Theorem. (The typical bounded expressions you will see in practice are or , and this is your cue to use the Squeeze Theorem.)  The key to evaluate such limits is to form an inequality using the bounded factor. Specifically here, we recognize that . Therefore: Multiply entire inequality by . Note that the middle expression is the limit to be evaluated. Now, find the limits of the functions on the left and right of the inequality: Since both of those limits are 0, according to the Squeeze Theorem, the limit of the expression in the middle, , also equals .    Note: A very common error that we see in Squeeze Theorem problems is students going on from the inequality above to write: This is incorrect. The Squeeze Theorem doesn't say anything about a limit lying between two other limits. (You can find the theorem in your textbook.) It says that if a function lies between two others, and the limits of the surrounding functions both equal , then so does the limit of the function in the middle.         This may look slightly different from part (a) because we now have a fraction, but by writing the expression in the form we see that we still have the form So we will proceed similarly and use the Squeeze Theorem. We start by forming an inequality using . We use this fact to put the expression in the limit in the middle of an inequality: Add 5 to each part of the inequality, so the middle looks like the denominator of the fraction in the limit. Take the reciprocal of each part of the inequality. Note that taking the reciprocal of expressions in an inequality reverses the direction of the inequality: but . Multiply each expression by , and note that the middle expression is the expression in the limit. Now take the limit of the two surrounding expressions. The limits of both surrounding functions equal 0, so, by the Squeeze Theorem, .        If and , find and .    and .   is a matter of applying Limit Laws: We find by observing that the numerator in the expression has to be zero. Substitution in the denominator gives . If substitution gave us , then the limit of the quotient would be infinite and could not be equal to 7, because it would not exist. Since the limit of the given quotient exists, if the denominator is zero then the numerator must also be zero, which gives .       Consider the functions and whose graphs are sketched below:    Graph of y = f(x) on a grid from x = -3 to 7. f equals 1 for x less than -1 (open circle at (-1, 1)); a line from (-1, 1) down to (1, 0), with open circles at both ends; an open circle at (1, 4) and a filled dot at (1, 2); the line y = 6 - 2x from (1, 4) to (4, -2); then the line y = x - 6 for x greater than 4.     Graph of y = g(x) on a grid from x = -3 to 5: a smooth curve, the parabola (x - 3)^2\/9 - 2 for x up to 3 and the steeper parabola (x - 3)^2 - 2 for x from 3 on, with dots at (0, -1), (3, -2) and (4, -1).     Use the graphs above to find the following limits, or if they do not exist, explain why.       Since is continuous, the composition of with is also continuous. This means that we can evaluate the limit by substitution: .        If , then . Hence .        The limit is of the form . We can evaluate the limit by factoring and canceling:        We need to evaluate the one-sided limits separately since is not continuous at . Since  is continuous, we can write Since both one-sided limits are equal to , the two-sided limit exists and is also equal to . Therefore, .        Use the Intermediate Value Theorem to show that the equation has a solution in the interval .    Recall that the IVT says that if is continuous and is between and , then there exists a number in the interval such that .  The equation given is:  So we are trying to show that there is a number such that . We are not going to find the number ; we just want to use the IVT to show that there is such a number.  First, observe that is continuous on because it is a difference of functions that are continuous on : Exponential and polynomial functions are both continuous everywhere, so their sums and differences are as well.  Second, show that is between and . That means showing that is between and :      Indeed, 0 is between and .  Therefore, according to the IVT, there is a number in the interval such that .  This shows the equation given in the question has a solution.       According to the Intermediate Value Theorem, which of the following intervals are guaranteed to contain a solution of the equation ?        First, observe that the function is continuous on its domain . This is because inverse trigonometric functions and polynomials are continuous, so their sums are as well. So all we need to do to check if the IVT can be applied on each interval is to check that is between and .   For :    .  Since , we see that .   .   Thus, is indeed between and . So the IVT can be applied and this interval is of the given equation.    For :   We already calculated .   .  Since , we see that .    Thus, is indeed between and . So the IVT can be applied and this interval is of the given equation.    For :   We already found .  .   So is not between and . So the IVT cannot be applied and this interval is of the given equation.          Find the values and such that is continuous for all real numbers , where Use limits to justify your answers.     is continuous because it is a linear function. is continuous, so its sum with the constant is still continuous. (the product of a rational function and a linear function) is continuous for . Therefore, in order to make continuous, we only need to ensure continuity at the points where the function changes definition i.e., at and .  Recall that continuity at means that :  At :  First, observe that .  To calculate , we find the left and right limits at . We can see that if , in which case the left and right limits are the same, so . Since also equals 3, setting as indicated makes continuous at .  At :  First, observe that .  To calculate , we find the left and right limits at .  when , and the right-hand limit as only considers values of , so we can replace with and evaluate the limit from there: Replace with , which is valid for . Cancel the common factor of . To make the left and right limits as equal to the same number (5), we solve the equation , which gives . This value of makes . Since , the function is continuous at .  Answer: and .       Find the limit, if it exists. If a limit is or , you must specify it.       Substitution gives , so we need more analysis. We have In this simplified form, substitution gives so the one-sided limit is infinite. To determine if the limit is or , we use a sign analysis. As , and . Therefore        This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives        This limit is a 0\/0 indeterminate form. We can calculate it using the special trig limit. We get         This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives        Substitution gives , so we know the limit is infinite. To determine if the limit is or , we use a sign analysis. As , we have , so , which means that . Therefore        Find equations of the vertical asymptote(s) (if any) of the following functions.       .  Note that is not a vertical asymptote, because the function has a removable, not infinite, discontinuity at : This limit is not infinite, so there is no vertical asymptote at .  Note that the limit as is infinite: This is a nonzero\/zero expression, and therefore infinite.   This problem demonstrates the incorrectness of identifying any zero in the denominator as a vertical asymptote. Finding the values of that make the denominator zero produces a list of values that might be vertical asymptotes; you still must calculate the limits approaching those values to verify that they are actually vertical asymptotes.  Finally, note that an answer of would be marked incorrect. An asymptote is a line, and it is identified by an equation of that line, not merely by a number. If you write , then for all we know you might mean , which is a horizontal, not vertical, line.        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . These are the values of where is discontinuous. To check whether each discontinuity is removable (hole) or infinite (VA), we investigate the corresponding limits.  For , we have This has the form , which indicates an infinite limit. So is indeed a vertical asymptote of .  For , we have the form , so we need more analysis to determine whether is a vertical asymptote or not. We have so is not a vertical asymptote of .  In conclusion is the only vertical asymptote of .         Find the equations of all horizontal and vertical asymptote(s) of each function. Use calculus to justify that the asymptote(s) you found are, in fact, asymptotes.       To find the horizontal asymptotes, evaluate and : Use the Sum Rule to break up the limit. Limit of a constant is the constant. And expand denominator to expose the highest power of . Multiply by 1 in the form shown to eliminate the highest power in the denominator. Apply rule that if .    The calculation to find is almost the same, but with one important difference explained in the note below: Since is positive, but is negative as , we must put a minus sign in front of this factor to make it equal to 1.  To find the vertical asymptotes, observe that the denominator is zero when or . Substitution of into the expression gives and substitution of gives , both of which are nonzero-over-zero expressions. Therefore, and are infinite, so and are vertical asymptotes.  Note that it is not sufficient simply to observe that and make the denominator zero. To show that is a vertical asymptote, it is necessary to show that either the one- or two-sided limits as are infinite.  The horizontal asymptotes are: and , and the vertical asymptotes are and .         To find the horizontal asymptotes, we calculate and : As , is infinite, so we divide out this term. Constant divided by a term approaching is zero. As , . So the horizontal asymptotes are and .  To find the vertical asymptotes, we first find the value of that makes the denominator 0, and then verify that this results in an infinite limit: Substituting into the expression for gives . Since this is a nonzero-over-zero expression, is infinite, so is a vertical asymptote.  The horizontal asymptotes are and , and the vertical asymptote is .         To find the horizontal asymptotes of , we calculate and . We will start with the limit at : This part of the piecewise definition of applies as approaches . Multiplying the factors in the denominator will make a limit at infinity easier to evaluate. And now the limit at : This part of the piecewise definition of applies as approaches . for negative values of . And note that, as , we only have to consider negative values of . Simplify, and multiply by to reduce the power. From the above limits, and are both horizontal asymptotes of .  To find the vertical asymptotes, we look for values where the denominator is zero, and then check that the limit is actually infinite at that value.  In the expression , the denominator is 0 when or , but this expression only applies for , so we can ignore . We need to verify that at least one of the one-sided limits as is infinite. At , the expression simplifies to . This means that both and are infinite. (We only need to show that one of the one-sided limits is infinite to conclude that is a vertical asymptote, but in this case they both are.) Therefore, is a vertical asymptote.  In the expression , the denominator is 0 at , but this expression only applies for , so this expression does not give rise to a vertical asymptote.  The asymptotes are: .   If you're still wondering why and are not vertical asymptotes, the following shows that the limits as approaches those values are not infinite: Since both limits exist, neither is infinite. A vertical asymptote exists only where one (or both) of the one-sided limits is infinite.        Sketch the graph of a function that meets the following conditions:    and    is a horizontal asymptote of  In your sketch, indicate all asymptotes with dotted lines labeled by their equations.    The following is one example solution. There are many other possible solutions. You should check that your solution meets each of the conditions listed in the problem.   Observe in this drawing that is a vertical asymptote even though the point lies on it. All it takes for to be a vertical asymptote is for either (or both) of the one-sided limits to be infinite. In this case, the right limit at is infinite even though the left limit is not.  Also observe that the commonly-believed description of an asymptote as a line that the graph never crosses is not true! This graph intersects its asymptotes five times.   A sketch on a grid from -9 to 9 with dashed asymptotes x = -1, x = 4, y = 3 and y = -1. A filled dot at (-1, 0), from which the graph goes left, rising toward y = 3. Between x = -1 and x = 4 the graph rises from minus infinity next to x = -1, through (0, -3) and (3, 3), to plus infinity next to x = 4. Right of x = 4 it comes down from plus infinity through the filled dot (5, -3), then rises toward y = -1.         For the functions below, find the value of the derivative and an equation of the tangent line at the point indicated. (You must use the limit definition of the derivative in this problem you cannot use derivative rules.)     at .   is defined to be , so we start with that definition.    Before we go on, note that if you were thinking that , then you were thinking of the definition of , not . is a function, and is a value; they are not the same thing.  This is the definition of . Replace with and , everywhere that appears in the original function. That looks like it will be easy to evaluate on its own, so let's pull it out of the big fraction. Convert the difference of fractions to one fraction with a common denominator. Also, simplifies to 1. Observe that . That, plus the fact that , gives the simplification shown here. Cancel the common factor of . Substitute and simplify.  To write the equation of a line, we just need a point and a slope . The slope of the line tangent to at is , so .  To find the point at , we calculate , so the point is .  Point-slope form of a line is , so an equation of the line tangent to at is:  Note: Point-slope form is just as good a way to write the equation of a line as . Point-slope form is usually the easiest way to write the equation of a tangent line, since you probably will have just calculated both the slope and the point of tangency. Unless a question explicitly asks you to do so, there is no need to convert the equation to the form .      at .    When , . Therefore an equation of this tangent line is      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .          The graph of has:  A horizontal asymptote at , but no vertical asymptote  No horizontal asymptotes, but two vertical asymptotes at and  A horizontal asymptote at and two vertical asymptotes at and  A horizontal asymptote at and two vertical asymptotes at  A horizontal asymptote at , but no vertical asymptote     Correct answer: C.  To find the horizontal asymptote(s), calculate the limits as and : The limit as has a similar calculation that also yields .  To find the vertical asymptotes, factor the denominator: , so the denominator is 0 at and . To verify that both and are asymptotes, we verify that the numerator is not zero at these values. At and , the numerator is 3 and 7, respectively. Since indicates an infinite limit, and are both asymptotes.  The horizontal asymptote is , and the vertical asymptotes are and .       Let , and consider the following lines:      Which of the lines listed above is a horizontal asymptote of ?  I only  II only  I and II only  II and III only  I, II and III     Correct answer: C.   The horizontal asymptotes are and . To find the horizontal asymptotes, we find the limit of as and . Note that for very large positive , and for very large negative : Therefore I and II are correct, but neither of these limits is so III is incorrect.  You may find it unusual that a horizontal line could be its own asymptote. But horizontal asymptotes are defined as where is either or . Strange as the answer may seem, it follows directly from the definition of an asymptote.         Suppose . Which one of the following is correct based on the information given?  is a horizontal asymptote of  is a vertical asymptote of  is a vertical asymptote of , and approaches on the left side of that asymptote  is a horizontal asymptote of  There is not enough information to say whether has any asymptotes     Correct answer: D.  The asymptote(s) of a function are and , where and . By definition, the limit given in the problem states that is an asymptote of , which is choice D.  There is no information given that would indicate that A, B, or C is true, so those answers are incorrect. E is incorrect because there is enough information to say that has at least one asymptote.       Which one of the following inequalities can be used with the Squeeze Theorem to show that ?          Correct answer: B.   The key to using the Squeeze Theorem with and is to observe that is always between and . We therefore observe that is between 12 and 14, which gives the inequality in B.  A is incorrect because the inequality runs in the wrong direction: is positive, so must be greater than .  To understand why C, D, and E are incorrect, it is important to understand that the Squeeze Theorem requires that we place the given function between two other functions that approach the same limit. and do not approach a limit at all. The same is true for the functions on the left and right in choice D. E is incorrect because and do not approach the same limit. (Recall that the limit of a constant is the constant; .)       Let be a function such that . (You may assume that and .)  Then equals:      The limit does not exist     Correct answer: A.  The limit is a 0\/0 type limit. We evaluate it as follows: Multiply by conjugate over conjugate.    "
},
{
  "id": "exam-1-pp-1",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-1",
  "type": "Exercise",
  "number": "1",
  "title": "",
  "body": "  Let . If , then find .    . Observe that when is defined this way,   "
},
{
  "id": "exam-1-pp-2",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-2",
  "type": "Exercise",
  "number": "2",
  "title": "",
  "body": "   Find where and .   . Since , the angle terminates in Quadrant IV, so its cosine is positive.      If and is in , find the value of .    If , then . Using the trig identity , we obtain Since is in , is negative, so we should take the negative root. Therefore .      Find given that .      A right triangle with angle t at the left vertex, horizontal adjacent side 3, vertical opposite side 5 and hypotenuse the square root of 34.    Draw a right triangle with an angle whose tangent is . (Use the Pythagorean Theorem to get the length of the missing side.) We will use the double-angle formula for cosine, i.e., . The triangle shows that and . Then observe:      Find .       It's tempting to assume that arccos and cos just cancel each other out, yielding , but arccos has a range of . Specifically, means the angle in the interval whose cosine is . (See definition in : .) Since is not in that interval, we can't use the inverse function property (i.e., cancellation) in this case. Instead, observe that , so The angle in whose cosine is is .    All of the inverse trig functions have specific ranges; you should learn what they are. The definitions in : list the ranges of all inverse trig functions. The ranges for , and are also in the Study Guide .    "
},
{
  "id": "exam-1-pp-3",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-3",
  "type": "Exercise",
  "number": "3",
  "title": "",
  "body": "  Fill in the blanks. If a numerical value is used, be sure it is an exact value no decimal approximations are accepted. If a mathematical expression is used, be sure it is as simplified as possible.     .   The input is not in the restricted domain of for the sine function. Hence the inverse property does not apply, so Notice that . Since the period of the sine is , we see that Thus .      .   We know that for all reals. Thus .      .   The input is not in the restricted domain of for the cosine function. Hence the inverse property does not apply, so Notice that . Since the period of the cosine is and cosine is an even function, we see that Thus .      .   .      .   Using properties of the logarithm and inverses, we see      .   Again, the inverse property does not apply here because is not in the range of , which is . Start by observing that Since the period of is , we have So    "
},
{
  "id": "exam-1-pp-4",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-4",
  "type": "Exercise",
  "number": "4",
  "title": "",
  "body": "  Find all solutions in the interval to the equation    Recall that . We begin by applying the above trigonometric identity with : We now see that we are looking for angles in where . These angles are Dividing by , we obtain the solutions in as   "
},
{
  "id": "exam-1-pp-5",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-5",
  "type": "Exercise",
  "number": "5",
  "title": "",
  "body": "  Simplify the expression . Your answer may include and , but not as part of an exponent (e.g., is okay; is not).    Answer:    "
},
{
  "id": "exam-1-pp-6",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-6",
  "type": "Exercise",
  "number": "6",
  "title": "",
  "body": "  Find all solutions to the equation .     Use logarithm properties to write the sum on the right-hand side as which gives This factors into , which yields . We have to throw away the value since this does not belong to the domain of and thus is not a solution of the original equation. Therefore we obtain one solution, .   "
},
{
  "id": "exam-1-pp-7",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-7",
  "type": "Exercise",
  "number": "7",
  "title": "",
  "body": "  The position (in meters) of a particle at time (in seconds) is given by . Find the average velocity of the particle over the time interval .    The average velocity over the interval is given by   "
},
{
  "id": "exam-1-pp-8",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-8",
  "type": "Exercise",
  "number": "8",
  "title": "",
  "body": "  Evaluate each limit or show that it does not exist.         Substitution of yields 0\/0, so we need to manipulate algebraically to try to get a factor to drop out. Multiply by 1 in the form conjugate over conjugate. Difference of squares. Distribute the minus sign to on top. And factor the polynomial on the bottom. Now factor the top. More factoring on the top. Cancel the factor. Now we have a quotient function that is continuous at , so we're ready to substitute. Substitute . Note that since we substituted on this line, the lim symbol is no longer needed or appropriate. A little arithmetic.  Practice tip: Good work on an exam looks like this! You don't need to write an explanation on each line (we just wrote those to help you study), but the work should look like a sequence of lines, each of which follows logically from the previous one.        We will make use of the special trig limit for any nonzero constant. We have        Substitution of yields the form 0\/0, so we manipulate algebraically before evaluating:         This limit has the form 0\/0 since and . We will use the special trig limit for sin. Multiply by 1 in the form of conjugate over conjugate. Difference of squares in denominator. Use Pythagorean identity in denominator. Introduce the missing pieces for the special trig limits. Reorder factors to make the special trig ratios appear. Use Limit Laws.      .    This is a limit requiring special trig expressions to evaluate, so start by rewriting : We would like to obtain (in the numerator) and (in the denominator). To achieve this, multiply and divide by and in the appropriate terms: Now factor out the unneeded expressions and simplify. Factor out the and in respective numerators: Common factor of in numerator and denominator cancels. Distribute limit.        When , so and . So        When , , so and . It follows that    "
},
{
  "id": "exam-1-pp-9",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-9",
  "type": "Exercise",
  "number": "9",
  "title": "",
  "body": "  Suppose that is a function such that Find .    .  Note that and Since these limits are both equal to 3 and lies between them on an interval surrounding , by the Squeeze Theorem, also equals 3.  Note: the value is irrelevant. Indeed, depends solely on the tendency of as  approaches 2 without being equal to 2.   "
},
{
  "id": "exam-1-pp-10",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-10",
  "type": "Exercise",
  "number": "10",
  "title": "",
  "body": "  Evaluate each of the following limits.       The form you should recognize here is Such limits must be evaluated by the Squeeze Theorem. (The typical bounded expressions you will see in practice are or , and this is your cue to use the Squeeze Theorem.)  The key to evaluate such limits is to form an inequality using the bounded factor. Specifically here, we recognize that . Therefore: Multiply entire inequality by . Note that the middle expression is the limit to be evaluated. Now, find the limits of the functions on the left and right of the inequality: Since both of those limits are 0, according to the Squeeze Theorem, the limit of the expression in the middle, , also equals .    Note: A very common error that we see in Squeeze Theorem problems is students going on from the inequality above to write: This is incorrect. The Squeeze Theorem doesn't say anything about a limit lying between two other limits. (You can find the theorem in your textbook.) It says that if a function lies between two others, and the limits of the surrounding functions both equal , then so does the limit of the function in the middle.         This may look slightly different from part (a) because we now have a fraction, but by writing the expression in the form we see that we still have the form So we will proceed similarly and use the Squeeze Theorem. We start by forming an inequality using . We use this fact to put the expression in the limit in the middle of an inequality: Add 5 to each part of the inequality, so the middle looks like the denominator of the fraction in the limit. Take the reciprocal of each part of the inequality. Note that taking the reciprocal of expressions in an inequality reverses the direction of the inequality: but . Multiply each expression by , and note that the middle expression is the expression in the limit. Now take the limit of the two surrounding expressions. The limits of both surrounding functions equal 0, so, by the Squeeze Theorem, .    "
},
{
  "id": "exam-1-pp-11",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-11",
  "type": "Exercise",
  "number": "11",
  "title": "",
  "body": "  If and , find and .    and .   is a matter of applying Limit Laws: We find by observing that the numerator in the expression has to be zero. Substitution in the denominator gives . If substitution gave us , then the limit of the quotient would be infinite and could not be equal to 7, because it would not exist. Since the limit of the given quotient exists, if the denominator is zero then the numerator must also be zero, which gives .   "
},
{
  "id": "exam-1-pp-12",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-12",
  "type": "Exercise",
  "number": "12",
  "title": "",
  "body": "  Consider the functions and whose graphs are sketched below:    Graph of y = f(x) on a grid from x = -3 to 7. f equals 1 for x less than -1 (open circle at (-1, 1)); a line from (-1, 1) down to (1, 0), with open circles at both ends; an open circle at (1, 4) and a filled dot at (1, 2); the line y = 6 - 2x from (1, 4) to (4, -2); then the line y = x - 6 for x greater than 4.     Graph of y = g(x) on a grid from x = -3 to 5: a smooth curve, the parabola (x - 3)^2\/9 - 2 for x up to 3 and the steeper parabola (x - 3)^2 - 2 for x from 3 on, with dots at (0, -1), (3, -2) and (4, -1).     Use the graphs above to find the following limits, or if they do not exist, explain why.       Since is continuous, the composition of with is also continuous. This means that we can evaluate the limit by substitution: .        If , then . Hence .        The limit is of the form . We can evaluate the limit by factoring and canceling:        We need to evaluate the one-sided limits separately since is not continuous at . Since  is continuous, we can write Since both one-sided limits are equal to , the two-sided limit exists and is also equal to . Therefore, .    "
},
{
  "id": "exam-1-pp-13",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-13",
  "type": "Exercise",
  "number": "13",
  "title": "",
  "body": "  Use the Intermediate Value Theorem to show that the equation has a solution in the interval .    Recall that the IVT says that if is continuous and is between and , then there exists a number in the interval such that .  The equation given is:  So we are trying to show that there is a number such that . We are not going to find the number ; we just want to use the IVT to show that there is such a number.  First, observe that is continuous on because it is a difference of functions that are continuous on : Exponential and polynomial functions are both continuous everywhere, so their sums and differences are as well.  Second, show that is between and . That means showing that is between and :      Indeed, 0 is between and .  Therefore, according to the IVT, there is a number in the interval such that .  This shows the equation given in the question has a solution.   "
},
{
  "id": "exam-1-pp-14",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-14",
  "type": "Exercise",
  "number": "14",
  "title": "",
  "body": "  According to the Intermediate Value Theorem, which of the following intervals are guaranteed to contain a solution of the equation ?        First, observe that the function is continuous on its domain . This is because inverse trigonometric functions and polynomials are continuous, so their sums are as well. So all we need to do to check if the IVT can be applied on each interval is to check that is between and .   For :    .  Since , we see that .   .   Thus, is indeed between and . So the IVT can be applied and this interval is of the given equation.    For :   We already calculated .   .  Since , we see that .    Thus, is indeed between and . So the IVT can be applied and this interval is of the given equation.    For :   We already found .  .   So is not between and . So the IVT cannot be applied and this interval is of the given equation.     "
},
{
  "id": "exam-1-pp-15",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-15",
  "type": "Exercise",
  "number": "15",
  "title": "",
  "body": "  Find the values and such that is continuous for all real numbers , where Use limits to justify your answers.     is continuous because it is a linear function. is continuous, so its sum with the constant is still continuous. (the product of a rational function and a linear function) is continuous for . Therefore, in order to make continuous, we only need to ensure continuity at the points where the function changes definition i.e., at and .  Recall that continuity at means that :  At :  First, observe that .  To calculate , we find the left and right limits at . We can see that if , in which case the left and right limits are the same, so . Since also equals 3, setting as indicated makes continuous at .  At :  First, observe that .  To calculate , we find the left and right limits at .  when , and the right-hand limit as only considers values of , so we can replace with and evaluate the limit from there: Replace with , which is valid for . Cancel the common factor of . To make the left and right limits as equal to the same number (5), we solve the equation , which gives . This value of makes . Since , the function is continuous at .  Answer: and .   "
},
{
  "id": "exam-1-pp-16",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-16",
  "type": "Exercise",
  "number": "16",
  "title": "",
  "body": "  Find the limit, if it exists. If a limit is or , you must specify it.       Substitution gives , so we need more analysis. We have In this simplified form, substitution gives so the one-sided limit is infinite. To determine if the limit is or , we use a sign analysis. As , and . Therefore        This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives        This limit is a 0\/0 indeterminate form. We can calculate it using the special trig limit. We get         This limit has the form . We can calculate the limit by dividing numerator and denominator by the highest power of appearing in the denominator, which is . This gives        Substitution gives , so we know the limit is infinite. To determine if the limit is or , we use a sign analysis. As , we have , so , which means that . Therefore    "
},
{
  "id": "exam-1-pp-17",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-17",
  "type": "Exercise",
  "number": "17",
  "title": "",
  "body": "  Find equations of the vertical asymptote(s) (if any) of the following functions.       .  Note that is not a vertical asymptote, because the function has a removable, not infinite, discontinuity at : This limit is not infinite, so there is no vertical asymptote at .  Note that the limit as is infinite: This is a nonzero\/zero expression, and therefore infinite.   This problem demonstrates the incorrectness of identifying any zero in the denominator as a vertical asymptote. Finding the values of that make the denominator zero produces a list of values that might be vertical asymptotes; you still must calculate the limits approaching those values to verify that they are actually vertical asymptotes.  Finally, note that an answer of would be marked incorrect. An asymptote is a line, and it is identified by an equation of that line, not merely by a number. If you write , then for all we know you might mean , which is a horizontal, not vertical, line.        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , or . These are the values of where is discontinuous. To check whether each discontinuity is removable (hole) or infinite (VA), we investigate the corresponding limits.  For , we have This has the form , which indicates an infinite limit. So is indeed a vertical asymptote of .  For , we have the form , so we need more analysis to determine whether is a vertical asymptote or not. We have so is not a vertical asymptote of .  In conclusion is the only vertical asymptote of .    "
},
{
  "id": "exam-1-pp-18",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-18",
  "type": "Exercise",
  "number": "18",
  "title": "",
  "body": "   Find the equations of all horizontal and vertical asymptote(s) of each function. Use calculus to justify that the asymptote(s) you found are, in fact, asymptotes.       To find the horizontal asymptotes, evaluate and : Use the Sum Rule to break up the limit. Limit of a constant is the constant. And expand denominator to expose the highest power of . Multiply by 1 in the form shown to eliminate the highest power in the denominator. Apply rule that if .    The calculation to find is almost the same, but with one important difference explained in the note below: Since is positive, but is negative as , we must put a minus sign in front of this factor to make it equal to 1.  To find the vertical asymptotes, observe that the denominator is zero when or . Substitution of into the expression gives and substitution of gives , both of which are nonzero-over-zero expressions. Therefore, and are infinite, so and are vertical asymptotes.  Note that it is not sufficient simply to observe that and make the denominator zero. To show that is a vertical asymptote, it is necessary to show that either the one- or two-sided limits as are infinite.  The horizontal asymptotes are: and , and the vertical asymptotes are and .         To find the horizontal asymptotes, we calculate and : As , is infinite, so we divide out this term. Constant divided by a term approaching is zero. As , . So the horizontal asymptotes are and .  To find the vertical asymptotes, we first find the value of that makes the denominator 0, and then verify that this results in an infinite limit: Substituting into the expression for gives . Since this is a nonzero-over-zero expression, is infinite, so is a vertical asymptote.  The horizontal asymptotes are and , and the vertical asymptote is .         To find the horizontal asymptotes of , we calculate and . We will start with the limit at : This part of the piecewise definition of applies as approaches . Multiplying the factors in the denominator will make a limit at infinity easier to evaluate. And now the limit at : This part of the piecewise definition of applies as approaches . for negative values of . And note that, as , we only have to consider negative values of . Simplify, and multiply by to reduce the power. From the above limits, and are both horizontal asymptotes of .  To find the vertical asymptotes, we look for values where the denominator is zero, and then check that the limit is actually infinite at that value.  In the expression , the denominator is 0 when or , but this expression only applies for , so we can ignore . We need to verify that at least one of the one-sided limits as is infinite. At , the expression simplifies to . This means that both and are infinite. (We only need to show that one of the one-sided limits is infinite to conclude that is a vertical asymptote, but in this case they both are.) Therefore, is a vertical asymptote.  In the expression , the denominator is 0 at , but this expression only applies for , so this expression does not give rise to a vertical asymptote.  The asymptotes are: .   If you're still wondering why and are not vertical asymptotes, the following shows that the limits as approaches those values are not infinite: Since both limits exist, neither is infinite. A vertical asymptote exists only where one (or both) of the one-sided limits is infinite.    "
},
{
  "id": "exam-1-pp-19",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-19",
  "type": "Exercise",
  "number": "19",
  "title": "",
  "body": "  Sketch the graph of a function that meets the following conditions:    and    is a horizontal asymptote of  In your sketch, indicate all asymptotes with dotted lines labeled by their equations.    The following is one example solution. There are many other possible solutions. You should check that your solution meets each of the conditions listed in the problem.   Observe in this drawing that is a vertical asymptote even though the point lies on it. All it takes for to be a vertical asymptote is for either (or both) of the one-sided limits to be infinite. In this case, the right limit at is infinite even though the left limit is not.  Also observe that the commonly-believed description of an asymptote as a line that the graph never crosses is not true! This graph intersects its asymptotes five times.   A sketch on a grid from -9 to 9 with dashed asymptotes x = -1, x = 4, y = 3 and y = -1. A filled dot at (-1, 0), from which the graph goes left, rising toward y = 3. Between x = -1 and x = 4 the graph rises from minus infinity next to x = -1, through (0, -3) and (3, 3), to plus infinity next to x = 4. Right of x = 4 it comes down from plus infinity through the filled dot (5, -3), then rises toward y = -1.     "
},
{
  "id": "exam-1-pp-20",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-20",
  "type": "Exercise",
  "number": "20",
  "title": "",
  "body": "  For the functions below, find the value of the derivative and an equation of the tangent line at the point indicated. (You must use the limit definition of the derivative in this problem you cannot use derivative rules.)     at .   is defined to be , so we start with that definition.    Before we go on, note that if you were thinking that , then you were thinking of the definition of , not . is a function, and is a value; they are not the same thing.  This is the definition of . Replace with and , everywhere that appears in the original function. That looks like it will be easy to evaluate on its own, so let's pull it out of the big fraction. Convert the difference of fractions to one fraction with a common denominator. Also, simplifies to 1. Observe that . That, plus the fact that , gives the simplification shown here. Cancel the common factor of . Substitute and simplify.  To write the equation of a line, we just need a point and a slope . The slope of the line tangent to at is , so .  To find the point at , we calculate , so the point is .  Point-slope form of a line is , so an equation of the line tangent to at is:  Note: Point-slope form is just as good a way to write the equation of a line as . Point-slope form is usually the easiest way to write the equation of a tangent line, since you probably will have just calculated both the slope and the point of tangency. Unless a question explicitly asks you to do so, there is no need to convert the equation to the form .      at .    When , . Therefore an equation of this tangent line is      at .   We have and So the tangent line passes through and has slope . Therefore, it has equation .    "
},
{
  "id": "exam-1-pp-21",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-21",
  "type": "Exercise",
  "number": "21",
  "title": "",
  "body": "   The graph of has:  A horizontal asymptote at , but no vertical asymptote  No horizontal asymptotes, but two vertical asymptotes at and  A horizontal asymptote at and two vertical asymptotes at and  A horizontal asymptote at and two vertical asymptotes at  A horizontal asymptote at , but no vertical asymptote     Correct answer: C.  To find the horizontal asymptote(s), calculate the limits as and : The limit as has a similar calculation that also yields .  To find the vertical asymptotes, factor the denominator: , so the denominator is 0 at and . To verify that both and are asymptotes, we verify that the numerator is not zero at these values. At and , the numerator is 3 and 7, respectively. Since indicates an infinite limit, and are both asymptotes.  The horizontal asymptote is , and the vertical asymptotes are and .   "
},
{
  "id": "exam-1-pp-22",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-22",
  "type": "Exercise",
  "number": "22",
  "title": "",
  "body": "  Let , and consider the following lines:      Which of the lines listed above is a horizontal asymptote of ?  I only  II only  I and II only  II and III only  I, II and III     Correct answer: C.   The horizontal asymptotes are and . To find the horizontal asymptotes, we find the limit of as and . Note that for very large positive , and for very large negative : Therefore I and II are correct, but neither of these limits is so III is incorrect.  You may find it unusual that a horizontal line could be its own asymptote. But horizontal asymptotes are defined as where is either or . Strange as the answer may seem, it follows directly from the definition of an asymptote.   "
},
{
  "id": "exam-1-pp-23",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-23",
  "type": "Exercise",
  "number": "23",
  "title": "",
  "body": "    Suppose . Which one of the following is correct based on the information given?  is a horizontal asymptote of  is a vertical asymptote of  is a vertical asymptote of , and approaches on the left side of that asymptote  is a horizontal asymptote of  There is not enough information to say whether has any asymptotes     Correct answer: D.  The asymptote(s) of a function are and , where and . By definition, the limit given in the problem states that is an asymptote of , which is choice D.  There is no information given that would indicate that A, B, or C is true, so those answers are incorrect. E is incorrect because there is enough information to say that has at least one asymptote.   "
},
{
  "id": "exam-1-pp-24",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-24",
  "type": "Exercise",
  "number": "24",
  "title": "",
  "body": "  Which one of the following inequalities can be used with the Squeeze Theorem to show that ?          Correct answer: B.   The key to using the Squeeze Theorem with and is to observe that is always between and . We therefore observe that is between 12 and 14, which gives the inequality in B.  A is incorrect because the inequality runs in the wrong direction: is positive, so must be greater than .  To understand why C, D, and E are incorrect, it is important to understand that the Squeeze Theorem requires that we place the given function between two other functions that approach the same limit. and do not approach a limit at all. The same is true for the functions on the left and right in choice D. E is incorrect because and do not approach the same limit. (Recall that the limit of a constant is the constant; .)   "
},
{
  "id": "exam-1-pp-25",
  "level": "2",
  "url": "exam-1-practice.html#exam-1-pp-25",
  "type": "Exercise",
  "number": "25",
  "title": "",
  "body": "  Let be a function such that . (You may assume that and .)  Then equals:      The limit does not exist     Correct answer: A.  The limit is a 0\/0 type limit. We evaluate it as follows: Multiply by conjugate over conjugate.   "
},
{
  "id": "exam-1-previous",
  "level": "1",
  "url": "exam-1-previous.html",
  "type": "Section",
  "number": "",
  "title": "Midterm Exam 1: Previous Exams",
  "body": " Midterm Exam 1: Previous Exams  Previous Exams      Spring 2026      Each part of this question is independent of the others.    Let . If , then find .     Find where and .   We have Since the terminal point of is in quadrant IV, we know so Therefore, .     Suppose that and . Find .   Put . We have so .     Suppose that and . Find .   Put . The given limit has the form and is not infinite since it is equal to . Since limits of the form are infinite, we must have , so .         Given the graph of the function , find the following quantities. If a quantity does not exist, write DNE.        Graph of f on a grid from -2 to 6: a line from (-2, 1) up to an open circle at (1, 5); a filled dot at (1, 5); segments from an open circle at (1, 2) down to (3, 0) and up to an open circle at (4, 3); a filled dot at (4, 1); a horizontal ray y = 3 from an open circle at (4, 3) to the right.              Complete the definition of continuity below by writing the appropriate expression in each box.  We say that a function is continuous at if the following two quantities are equal:          Consider the function  What choices of and make continuous for all real numbers?  and  and  and  and  None of the above      We test for continuity at the transition points .  We get and , so the correct answer is .        Compute the following limits. If the limit is infinite, write or as your answer as appropriate. If the limit does not exist and is not infinite write DNE as your answer.                   Consider the function    Find equations for the vertical asymptotes of . You must use limits to justify your answer.   The denominators involved in the definition of are 0 when . Let's test each of these. We'll use the following simplified expression for when and :   , which is not infinite.  , which is not infinite.  , which indicates an infinite limit.  So the vertical asymptote is .      Find equations for the horizontal asymptotes of . You must use limits to justify your answer.   We must calculate the limits at positive and negative infinity.  .  .  So the horizontal asymptotes are .        Let . Use this function in parts (a) and (b) below.     Evaluate .  (You must use algebra in this question you may not use differentiation rules.)        Use your answer to part (a) to find an equation of the line tangent to the graph of the function at . (You may give any equivalent form of the equation.)   The tangent line passes through and has slope , so an equation is        Consider the equation . On which of the following intervals does the Intermediate Value Theorem guarantee that the equation has a solution?      None of these     The function is continuous. Notice that and are all negative. However, is positive. So will take the value 0 on the interval . Therefore the answer is .       Let be a continuous function. Which of the following conditions will guarantee that by the Squeeze Theorem?  for all real numbers .  for all real numbers .  for all real numbers .  for all real numbers .  None of the above     Since and , the correct answer is .       Suppose that is a function where and . Which of the following statements must be true about ?  can be equal to either 5 or 7, but not any other number.  can be either 5 or 7, but not any other number.  does not exist.  does not exist.  None of the above statements must be true.     Since , we know that does not exist. The correct answer is .       Find .      None of these     First, we have . Remember that the range of is . It follows that . The answer is .       For which of the following functions does ?      None of these      First, is infinite for all 4 choices since it simplifies to the form . We want the limit to be , so we need as  and  . For , we have since for all . It follows that the correct answer is .        Sketch a graph of , where is a function that meets the following conditions:  is continuous on    and  is a horizontal asymptote of   In your sketch, indicate all asymptotes with dotted lines labeled by their equations.     A hand-drawn sketch on a grid from -7 to 7, with dashed asymptotes x = -1 and x = 3 (labeled VA) and y = 4 and y = -2 (labeled HA). Left of x = -1 the graph comes from y = -2 on the far left and falls to minus infinity at x = -1. Between x = -1 and x = 3 it rises from minus infinity, through about (0, -2) and (1, 0), to plus infinity at x = 3. Right of x = 3 it rises from minus infinity toward y = 4.          Spring 2025      Each part of this question is independent of the others.    Let . If , then find .     Find where and .     Find .     Find where is a function such that and If there is Not Enough Information to find the limit, write NEI.      Consider the equation . On which of the following intervals (if any) does the Intermediate Value Theorem guarantee that the equation has a solution?     None of the Above      If , find .     Find the equation(s) of the vertical asymptote(s) of .     Simplify the following expression. Your answer may include and , but must not contain or .        Consider the graph of the following function . Find each of the following. If one or more of them does not exist, write DNE.          Graph of f on a grid from -2 to 6: a line from (-2, 1) up to an open circle at (1, 5); a filled dot at (1, 5); segments from an open circle at (1, 2) down to (3, 0) and up to an open circle at (4, 3); a filled dot at (4, 1); a horizontal ray y = 3 from an open circle at (4, 3) to the right.             Compute the following limits. If the limit is infinite, write or as appropriate. If the limit does not exist and is not infinite, write DNE as your answer.                                Find the values and such that is continuous for all real numbers , where  Use limits to justify your answers.    Each piece of is continuous, so we only need to test for continuity at the transition points . For continuity at , we will want We have  ,  ,  .  So we get . For continuity at , we will want We have  ,  ,  .  So we get . Solving this for gives so .       Find equations for all horizontal and vertical asymptote(s) of the function Each asymptote that you find must be supported by work based on limits.    Vertical asymptotes:  is discontinuous when , that is . To check whether this discontinuity is removable (hole) or infinite (vertical asymptote), we investigate the limit as : So is a vertical asymptote of .  Horizontal asymptotes: we calculate the limits as and : So are horizontal asymptotes of .       Let . Use this information to answer parts (a) (c).    Use the definition of the derivative to write as a limit. Do not evaluate the limit until part (b).   .     Now evaluate the limit you wrote in part (a) to find .       Use your answer to part (b) to find an equation of the line tangent to at .          Spring 2024      Let . If , then find .     Find where and .     Find .     If for , find . If there is Not Enough Information to find the limit, write NEI.        Find where and .     If , find .     Find the equation(s) of the vertical asymptote(s) of .     Find the following limit: . If it is infinite write or as appropriate, write DNE if it does not exist and is not infinite and write NEI if there is not enough information to find it.        Evaluate .    Substitution gives an indeterminate form . We can determine this limit by rationalizing the denominator.        Find all horizontal and vertical asymptote(s) of the function .     To find the horizontal asymptotes of , we need to calculate the limits of at and .  So , are the horizontal asymptotes of .  To find the vertical asymptotes, observe that the only discontinuity of occurs when the denominator is zero, that is . Substituting into produces the form , which indicates that the one-sided limits at are infinite. Therefore, is a vertical asymptote of .        Find the values and such that is continuous for all real numbers , where  Use limits to justify your answers.    Each piece of being continuous on the interval it is defined on, it suffices to ensure continuity at the transition points , . At , we want We have Equating these gives , or . At we want We have Equating these gives , that is and .         A student calculated , but with some steps missing between line (X) and line (Y).    Add one or more missing steps to show how to get from line (X) to line (Y):       Find by evaluating the expression in line (Y).           Let . Use this information to answer parts (a) and (b).    Use the limit definition of the derivative to evaluate .       Use your answer to part (a) to find an equation of the line tangent to at .        Use the Intermediate Value Theorem (IVT) to show that the equation has a solution in the interval . Do not find the solution. Explain how you used the theorem in a single, concise, English sentence.    Let . Since is a polynomial function, it is continuous on . Furthermore, we have  ,  .  Since is a value between and , the IVT guarantees that there exists an in such that . So is a solution of the equation .       Sketch the graph of a function that meets the following conditions:   and   and  is a horizontal asymptote of   In your sketch, indicate all asymptotes with dotted lines labeled by their equations.     A sketch on a grid from -7 to 7 with dashed asymptotes y = 4, y = -5, x = -3 and x = 2. Left of x = -3 the graph rises from y = 4 to plus infinity. Between x = -3 and x = 2 it comes down from plus infinity, passes through (0, 1) and goes back up to plus infinity. Right of x = 2 it rises from minus infinity toward y = -5.       "
},
{
  "id": "exam-1-sp26-ex-1",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Each part of this question is independent of the others.    Let . If , then find .     Find where and .   We have Since the terminal point of is in quadrant IV, we know so Therefore, .     Suppose that and . Find .   Put . We have so .     Suppose that and . Find .   Put . The given limit has the form and is not infinite since it is equal to . Since limits of the form are infinite, we must have , so .    "
},
{
  "id": "exam-1-sp26-ex-2",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Given the graph of the function , find the following quantities. If a quantity does not exist, write DNE.        Graph of f on a grid from -2 to 6: a line from (-2, 1) up to an open circle at (1, 5); a filled dot at (1, 5); segments from an open circle at (1, 2) down to (3, 0) and up to an open circle at (4, 3); a filled dot at (4, 1); a horizontal ray y = 3 from an open circle at (4, 3) to the right.        "
},
{
  "id": "exam-1-sp26-ex-3",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "    Complete the definition of continuity below by writing the appropriate expression in each box.  We say that a function is continuous at if the following two quantities are equal:          Consider the function  What choices of and make continuous for all real numbers?  and  and  and  and  None of the above      We test for continuity at the transition points .  We get and , so the correct answer is .    "
},
{
  "id": "exam-1-sp26-ex-4",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Compute the following limits. If the limit is infinite, write or as your answer as appropriate. If the limit does not exist and is not infinite write DNE as your answer.               "
},
{
  "id": "exam-1-sp26-ex-5",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Consider the function    Find equations for the vertical asymptotes of . You must use limits to justify your answer.   The denominators involved in the definition of are 0 when . Let's test each of these. We'll use the following simplified expression for when and :   , which is not infinite.  , which is not infinite.  , which indicates an infinite limit.  So the vertical asymptote is .      Find equations for the horizontal asymptotes of . You must use limits to justify your answer.   We must calculate the limits at positive and negative infinity.  .  .  So the horizontal asymptotes are .    "
},
{
  "id": "exam-1-sp26-ex-6",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Let . Use this function in parts (a) and (b) below.     Evaluate .  (You must use algebra in this question you may not use differentiation rules.)        Use your answer to part (a) to find an equation of the line tangent to the graph of the function at . (You may give any equivalent form of the equation.)   The tangent line passes through and has slope , so an equation is    "
},
{
  "id": "exam-1-sp26-ex-7",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Consider the equation . On which of the following intervals does the Intermediate Value Theorem guarantee that the equation has a solution?      None of these     The function is continuous. Notice that and are all negative. However, is positive. So will take the value 0 on the interval . Therefore the answer is .   "
},
{
  "id": "exam-1-sp26-ex-8",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Let be a continuous function. Which of the following conditions will guarantee that by the Squeeze Theorem?  for all real numbers .  for all real numbers .  for all real numbers .  for all real numbers .  None of the above     Since and , the correct answer is .   "
},
{
  "id": "exam-1-sp26-ex-9",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Suppose that is a function where and . Which of the following statements must be true about ?  can be equal to either 5 or 7, but not any other number.  can be either 5 or 7, but not any other number.  does not exist.  does not exist.  None of the above statements must be true.     Since , we know that does not exist. The correct answer is .   "
},
{
  "id": "exam-1-sp26-ex-10",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  Find .      None of these     First, we have . Remember that the range of is . It follows that . The answer is .   "
},
{
  "id": "exam-1-sp26-ex-11",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-11",
  "type": "Worksheet Exercise",
  "number": "11",
  "title": "",
  "body": "  For which of the following functions does ?      None of these      First, is infinite for all 4 choices since it simplifies to the form . We want the limit to be , so we need as  and  . For , we have since for all . It follows that the correct answer is .   "
},
{
  "id": "exam-1-sp26-ex-12",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp26-ex-12",
  "type": "Worksheet Exercise",
  "number": "12",
  "title": "",
  "body": "  Sketch a graph of , where is a function that meets the following conditions:  is continuous on    and  is a horizontal asymptote of   In your sketch, indicate all asymptotes with dotted lines labeled by their equations.     A hand-drawn sketch on a grid from -7 to 7, with dashed asymptotes x = -1 and x = 3 (labeled VA) and y = 4 and y = -2 (labeled HA). Left of x = -1 the graph comes from y = -2 on the far left and falls to minus infinity at x = -1. Between x = -1 and x = 3 it rises from minus infinity, through about (0, -2) and (1, 0), to plus infinity at x = 3. Right of x = 3 it rises from minus infinity toward y = 4.    "
},
{
  "id": "exam-1-sp25-ex-1",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp25-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Each part of this question is independent of the others.    Let . If , then find .     Find where and .     Find .     Find where is a function such that and If there is Not Enough Information to find the limit, write NEI.      Consider the equation . On which of the following intervals (if any) does the Intermediate Value Theorem guarantee that the equation has a solution?     None of the Above      If , find .     Find the equation(s) of the vertical asymptote(s) of .     Simplify the following expression. Your answer may include and , but must not contain or .    "
},
{
  "id": "exam-1-sp25-ex-2",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp25-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Consider the graph of the following function . Find each of the following. If one or more of them does not exist, write DNE.          Graph of f on a grid from -2 to 6: a line from (-2, 1) up to an open circle at (1, 5); a filled dot at (1, 5); segments from an open circle at (1, 2) down to (3, 0) and up to an open circle at (4, 3); a filled dot at (4, 1); a horizontal ray y = 3 from an open circle at (4, 3) to the right.        "
},
{
  "id": "exam-1-sp25-ex-3",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp25-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Compute the following limits. If the limit is infinite, write or as appropriate. If the limit does not exist and is not infinite, write DNE as your answer.                           "
},
{
  "id": "exam-1-sp25-ex-4",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp25-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the values and such that is continuous for all real numbers , where  Use limits to justify your answers.    Each piece of is continuous, so we only need to test for continuity at the transition points . For continuity at , we will want We have  ,  ,  .  So we get . For continuity at , we will want We have  ,  ,  .  So we get . Solving this for gives so .   "
},
{
  "id": "exam-1-sp25-ex-5",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp25-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Find equations for all horizontal and vertical asymptote(s) of the function Each asymptote that you find must be supported by work based on limits.    Vertical asymptotes:  is discontinuous when , that is . To check whether this discontinuity is removable (hole) or infinite (vertical asymptote), we investigate the limit as : So is a vertical asymptote of .  Horizontal asymptotes: we calculate the limits as and : So are horizontal asymptotes of .   "
},
{
  "id": "exam-1-sp25-ex-6",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp25-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Let . Use this information to answer parts (a) (c).    Use the definition of the derivative to write as a limit. Do not evaluate the limit until part (b).   .     Now evaluate the limit you wrote in part (a) to find .       Use your answer to part (b) to find an equation of the line tangent to at .    "
},
{
  "id": "exam-1-sp24-ex-1",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Let . If , then find .     Find where and .     Find .     If for , find . If there is Not Enough Information to find the limit, write NEI.        Find where and .     If , find .     Find the equation(s) of the vertical asymptote(s) of .     Find the following limit: . If it is infinite write or as appropriate, write DNE if it does not exist and is not infinite and write NEI if there is not enough information to find it.    "
},
{
  "id": "exam-1-sp24-ex-2",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Evaluate .    Substitution gives an indeterminate form . We can determine this limit by rationalizing the denominator.   "
},
{
  "id": "exam-1-sp24-ex-3",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find all horizontal and vertical asymptote(s) of the function .     To find the horizontal asymptotes of , we need to calculate the limits of at and .  So , are the horizontal asymptotes of .  To find the vertical asymptotes, observe that the only discontinuity of occurs when the denominator is zero, that is . Substituting into produces the form , which indicates that the one-sided limits at are infinite. Therefore, is a vertical asymptote of .   "
},
{
  "id": "exam-1-sp24-ex-4",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the values and such that is continuous for all real numbers , where  Use limits to justify your answers.    Each piece of being continuous on the interval it is defined on, it suffices to ensure continuity at the transition points , . At , we want We have Equating these gives , or . At we want We have Equating these gives , that is and .   "
},
{
  "id": "exam-1-sp24-ex-5",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  A student calculated , but with some steps missing between line (X) and line (Y).    Add one or more missing steps to show how to get from line (X) to line (Y):       Find by evaluating the expression in line (Y).      "
},
{
  "id": "exam-1-sp24-ex-6",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Let . Use this information to answer parts (a) and (b).    Use the limit definition of the derivative to evaluate .       Use your answer to part (a) to find an equation of the line tangent to at .    "
},
{
  "id": "exam-1-sp24-ex-7",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Use the Intermediate Value Theorem (IVT) to show that the equation has a solution in the interval . Do not find the solution. Explain how you used the theorem in a single, concise, English sentence.    Let . Since is a polynomial function, it is continuous on . Furthermore, we have  ,  .  Since is a value between and , the IVT guarantees that there exists an in such that . So is a solution of the equation .   "
},
{
  "id": "exam-1-sp24-ex-8",
  "level": "2",
  "url": "exam-1-previous.html#exam-1-sp24-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Sketch the graph of a function that meets the following conditions:   and   and  is a horizontal asymptote of   In your sketch, indicate all asymptotes with dotted lines labeled by their equations.     A sketch on a grid from -7 to 7 with dashed asymptotes y = 4, y = -5, x = -3 and x = 2. Left of x = -3 the graph rises from y = 4 to plus infinity. Between x = -3 and x = 2 it comes down from plus infinity, passes through (0, 1) and goes back up to plus infinity. Right of x = 2 it rises from minus infinity toward y = -5.     "
},
{
  "id": "sec-3-4",
  "level": "1",
  "url": "sec-3-4.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 10: Rates of Change (§3.4)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating velocity and acceleration using derivatives  Solving 1-dimensional motion problems using derivatives       A horizontal axis with the origin 0 and an object (a red dot) further right; a brace from 0 to the object is labelled s(t).    Suppose that we track the position of an object moving on an axis.      Displacement and average velocity  The displacement on is .  The average velocity on is This represents the slope of the secant line on the graph of the position function.    The graph of y = s(t) with the points at t1 and t2 marked and joined by a yellow secant line; dashed lines show s(t1) and s(t2) on the vertical axis, with Delta s between them, and Delta t between t1 and t2 on the t-axis.       Instantaneous velocity   The instantaneous velocity is This represents the slope of the tangent line on the graph of the position function.     The graph of y = s(t) with the point (t, s(t)) marked and the purple tangent line there.    On any interval where , the object moves forward .  On any interval where , the object moves backward .  So the sign of the velocity indicates the direction of the movement.   The speed is : it measures how fast the object is moving, regardless of direction.    Acceleration   The rate at which the velocity changes is called the acceleration :  It measures how quickly the object picks up or loses velocity.      The velocity of an object moving on an axis is graphed below.   Graph of v(t) in m\/sec for t from 0 to 9 sec: a line from (0, 0) up to (2, 1), down to (3, 0), zero until t = 4, down to -2 at t = 5, constant -2 until t = 6, up through (7, 0) to 1 at t = 7.5, then constant 1 until the filled point (9, 1).       Find the time intervals on which the object moves forward, moves backward, and stands still.        What is the maximum speed of the object?   The maximum value of is (reached on the time interval ).     Calculate the acceleration at and .    The acceleration is the slope of the velocity. So and .      You try!   Suppose the position of a body moving on an axis is given by for .  Units: measured in ft, in min.    Find the displacement and average velocity on .        Find the velocity and acceleration. What units are they measured in?       Does the body ever change direction?   The body changes direction when changes sign. Note that:     Sketch of y = v(t): an increasing curve crossing the t-axis at t = 4; below the axis (before t = 4) it is marked \"moves backward\", above it (after t = 4) \"moves forward\".    When , we have so the body moves backward. When , we have so the body moves forward.   Hence, the body reverses direction at .       A rocket is launched in the air, propelled by an engine burning. After the engine stops burning, the rocket keeps climbing then starts falling. Finally, a parachute opens to slow the rocket's fall toward the ground.  The graph below shows the velocity of the rocket in m\/sec.   Graph of v(t) in m\/sec for t from 0 to 10 sec: a curve rising from 0 ever more steeply to 400 at t = 3; a straight line down through (5, 0) to -400 at t = 7; a curve rising quickly from -400 and levelling off near -100, ending at an open circle at (10, -100); after t = 10 the velocity is 0 (an open circle at (10, 0) and a line along the t-axis).       When does the engine stop burning? When does the rocket start falling? When does the parachute open? When does the rocket hit the ground?   The engine stops burning at , when the rocket stops picking up speed and starts decelerating (velocity changes from increasing to decreasing).  The rocket starts falling at , when the velocity changes from positive to negative.  The parachute opens at , when the velocity of the rocket stops decreasing.  The rocket hits the ground at , when the velocity jumps to 0.     What is the acceleration of the rocket at ? Give your answer with appropriate units.       Sketch the graph of the acceleration.    Sketch of a(t) in m\/sec^2: a line rising from (0, 0) to an open circle at t = 3; a constant negative value between open circles at t = 3 and t = 7; from an open circle high up at t = 7 a curve decreasing to an open circle at (10, 0); then 0 after t = 10.        You try!   This figure shows the graph of position, velocity and acceleration. Which is which?   Three numbered curves for t from 0 to 5. Curve 2 (orange) starts at 2, peaks at t = 1, falls to a low point at t = 3 and rises to its end at t = 5. Curve 3 (green) starts at 1, crosses zero at t = 1, has a low point at t = 2, crosses zero at t = 3 and keeps rising. Curve 1 (red) starts at -1, dips, crosses zero at t = 2, peaks near t = 3 and slowly decreases.       Position : (2), Velocity : (3), Acceleration : (1).     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-4",
  "level": "2",
  "url": "sec-3-4.html#obj-3-4",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating velocity and acceleration using derivatives  Solving 1-dimensional motion problems using derivatives   "
},
{
  "id": "def-3-4-velocity",
  "level": "2",
  "url": "sec-3-4.html#def-3-4-velocity",
  "type": "Definition",
  "number": "10.1",
  "title": "Instantaneous velocity.",
  "body": " Instantaneous velocity   The instantaneous velocity is This represents the slope of the tangent line on the graph of the position function.   "
},
{
  "id": "def-3-4-acceleration",
  "level": "2",
  "url": "sec-3-4.html#def-3-4-acceleration",
  "type": "Definition",
  "number": "10.2",
  "title": "Acceleration.",
  "body": " Acceleration   The rate at which the velocity changes is called the acceleration :  It measures how quickly the object picks up or loses velocity.   "
},
{
  "id": "ex-3-4-1",
  "level": "2",
  "url": "sec-3-4.html#ex-3-4-1",
  "type": "Example",
  "number": "10.3",
  "title": "",
  "body": "  The velocity of an object moving on an axis is graphed below.   Graph of v(t) in m\/sec for t from 0 to 9 sec: a line from (0, 0) up to (2, 1), down to (3, 0), zero until t = 4, down to -2 at t = 5, constant -2 until t = 6, up through (7, 0) to 1 at t = 7.5, then constant 1 until the filled point (9, 1).       Find the time intervals on which the object moves forward, moves backward, and stands still.        What is the maximum speed of the object?   The maximum value of is (reached on the time interval ).     Calculate the acceleration at and .    The acceleration is the slope of the velocity. So and .    "
},
{
  "id": "ex-3-4-2",
  "level": "2",
  "url": "sec-3-4.html#ex-3-4-2",
  "type": "Example",
  "number": "10.4",
  "title": "You try!",
  "body": " You try!   Suppose the position of a body moving on an axis is given by for .  Units: measured in ft, in min.    Find the displacement and average velocity on .        Find the velocity and acceleration. What units are they measured in?       Does the body ever change direction?   The body changes direction when changes sign. Note that:     Sketch of y = v(t): an increasing curve crossing the t-axis at t = 4; below the axis (before t = 4) it is marked \"moves backward\", above it (after t = 4) \"moves forward\".    When , we have so the body moves backward. When , we have so the body moves forward.   Hence, the body reverses direction at .    "
},
{
  "id": "ex-3-4-3",
  "level": "2",
  "url": "sec-3-4.html#ex-3-4-3",
  "type": "Example",
  "number": "10.5",
  "title": "",
  "body": "  A rocket is launched in the air, propelled by an engine burning. After the engine stops burning, the rocket keeps climbing then starts falling. Finally, a parachute opens to slow the rocket's fall toward the ground.  The graph below shows the velocity of the rocket in m\/sec.   Graph of v(t) in m\/sec for t from 0 to 10 sec: a curve rising from 0 ever more steeply to 400 at t = 3; a straight line down through (5, 0) to -400 at t = 7; a curve rising quickly from -400 and levelling off near -100, ending at an open circle at (10, -100); after t = 10 the velocity is 0 (an open circle at (10, 0) and a line along the t-axis).       When does the engine stop burning? When does the rocket start falling? When does the parachute open? When does the rocket hit the ground?   The engine stops burning at , when the rocket stops picking up speed and starts decelerating (velocity changes from increasing to decreasing).  The rocket starts falling at , when the velocity changes from positive to negative.  The parachute opens at , when the velocity of the rocket stops decreasing.  The rocket hits the ground at , when the velocity jumps to 0.     What is the acceleration of the rocket at ? Give your answer with appropriate units.       Sketch the graph of the acceleration.    Sketch of a(t) in m\/sec^2: a line rising from (0, 0) to an open circle at t = 3; a constant negative value between open circles at t = 3 and t = 7; from an open circle high up at t = 7 a curve decreasing to an open circle at (10, 0); then 0 after t = 10.      "
},
{
  "id": "ex-3-4-4",
  "level": "2",
  "url": "sec-3-4.html#ex-3-4-4",
  "type": "Example",
  "number": "10.6",
  "title": "You try!",
  "body": " You try!   This figure shows the graph of position, velocity and acceleration. Which is which?   Three numbered curves for t from 0 to 5. Curve 2 (orange) starts at 2, peaks at t = 1, falls to a low point at t = 3 and rises to its end at t = 5. Curve 3 (green) starts at 1, crosses zero at t = 1, has a low point at t = 2, crosses zero at t = 3 and keeps rising. Curve 1 (red) starts at -1, dips, crosses zero at t = 2, peaks near t = 3 and slowly decreases.       Position : (2), Velocity : (3), Acceleration : (1).   "
},
{
  "id": "ws-3-4",
  "level": "1",
  "url": "ws-3-4.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 10: Rates of Change (§3.4)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .       The position of a body (in cm) moving along an axis is given by , where the time is measured in sec.     Find the body's displacement and average velocity on the time interval .   The displacement is . The average velocity is .      Find the velocity and acceleration of the body. What units are they measured in?   The velocity is , measured in . The acceleration is , measured in .      When does the body change direction?   The body changes direction when the velocity changes sign. Factoring the velocity, we get . This polynomial changes sign at .        A projectile is thrown at straight up in the air from an altitude of 99 m at a speed of 24 m\/sec. The projectile being subject to gravity only, the laws of physics tell us that the elevation of the projectile has the form , where are unspecified constants.     Find and using the information given.   We know that , so , giving us . Also, , which gives , so .      Suppose that the projectile reaches its maximum elevation seconds after being thrown. Find the value of the constant .   We know that since the velocity is 0 at the instant the projectile reaches its maximum elevation. Therefore, , that is , so .      When will the projectile hit the ground?   The projectile hits the ground when , that is . This gives the solutions . Since the motion of the object is for , the only solution that makes sense is .        The graph below shows the velocity of an object moving along an axis, measured in inches per minute.   Graph of v(t) in inches per minute on a grid, t from 0 to 14 minutes: line segments through (0,0), (2,3), (3,0), (5,1), (7,-1), (8,-1), (9,-4), (12,2), then constant 2.        When is the object moving forward? backward? standing still?   The object moves backward when , which happens on the interval . The object moves forward when , which happens on the intervals . The object is standing still when , which happens at .      When does the object reverse direction?   The object reverses direction when the velocity changes sign, that is at .      When is the acceleration of the object positive? negative?   The acceleration of the object is positive when the velocity is increasing. This happens on the time intervals . The acceleration of the object is negative when the velocity is decreasing. This happens on the time intervals .      What is the average acceleration of the object on the time interval ?        What is maximum speed of the object?   The speed is maximal at when it takes the value .      What the exact acceleration of the object at ?   The acceleration is the slope on the graph of the velocity. At , the slope is .      Sketch the graph of the acceleration of the object.   Recall that the value of the acceleration gives the slope of the graph of the velocity.   Sketch of a(t) on the same grid: horizontal red segments at height 3\/2 on (0,2), -3 on (2,3), 1\/2 on (3,5), -1 on (5,7), 0 on (7,8), -3 on (8,9), 2 on (9,12), and 0 after t = 12.          A solid is attached to a spring hanging off the ceiling. At , the solid is released from the ceiling and starts oscillating up and down. The altitude of the solid, in feet, has equation with the time measured in seconds.     What is the height of the ceiling?   Since the solid is released from the ceiling, the height of the ceiling is .      Find the velocity and acceleration of the solid. What units are they measured in?   Using the Product and Chain Rules, we have measured in . Differentiating one more time, we have measured in .      What is the smallest positive value of for which the solid reverses direction? Find the acceleration of the solid at that time.    Note that on and on . Therefore, the solid falls from to , then bounces back up from to . So the smallest positive value of for which the solid reverses direction is . At that time, the acceleration is .      [Advanced] Calculate the altitude at which the solid reaches an equilibrium, that is calculate .    We use the Squeeze Theorem. We have , so Since , we deduce . Therefore So the solid reaches an equilibrium at an altitude of .        On a given day, the temperature in New Brunswick, NJ was modeled by the function where is the time measured in hours ( corresponds to 12:00am) and is measured in Fahrenheit (F).     What is the temperature at 9am? at 3pm?   We have and      At what rate is the temperature changing at 5am?    We have So        In each of the figures below, the graph of the position, velocity and acceleration of a particle moving on an axis is given. Identify which is which.         Three curves for x from -1 to 3.5: a green curve with a low point near x = -0.3, a high point touching the axis near x = 1.5 and another low point near x = 2.6; a purple curve with a high point near x = 0.4 and a low point near x = 2.1, crossing the axis near -0.3, 1.5 and 2.6; an orange curve shaped like a parabola with its low point near x = 1.3, crossing the axis near 0.4 and 2.1.     The green curve is the position, the purple curve is the velocity, and the orange curve is the acceleration.        Three curves for x from -1.7 to 2.5: a red curve with a low point at x = -1, then rising almost linearly; an orange curve crossing the axis at x = -1, with a high point near x = -0.5 and a low point near x = 1.2, then levelling off; a blue curve falling steeply, with a low point near x = 0 and crossing the axis near x = -0.5 and 1.2, then levelling off just above the axis.     The red curve is the position, the orange curve is the velocity, the blue curve is the acceleration.     "
},
{
  "id": "ws-3-4-ex-1",
  "level": "2",
  "url": "ws-3-4.html#ws-3-4-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "   The position of a body (in cm) moving along an axis is given by , where the time is measured in sec.     Find the body's displacement and average velocity on the time interval .   The displacement is . The average velocity is .      Find the velocity and acceleration of the body. What units are they measured in?   The velocity is , measured in . The acceleration is , measured in .      When does the body change direction?   The body changes direction when the velocity changes sign. Factoring the velocity, we get . This polynomial changes sign at .    "
},
{
  "id": "ws-3-4-ex-2",
  "level": "2",
  "url": "ws-3-4.html#ws-3-4-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  A projectile is thrown at straight up in the air from an altitude of 99 m at a speed of 24 m\/sec. The projectile being subject to gravity only, the laws of physics tell us that the elevation of the projectile has the form , where are unspecified constants.     Find and using the information given.   We know that , so , giving us . Also, , which gives , so .      Suppose that the projectile reaches its maximum elevation seconds after being thrown. Find the value of the constant .   We know that since the velocity is 0 at the instant the projectile reaches its maximum elevation. Therefore, , that is , so .      When will the projectile hit the ground?   The projectile hits the ground when , that is . This gives the solutions . Since the motion of the object is for , the only solution that makes sense is .    "
},
{
  "id": "ws-3-4-ex-3",
  "level": "2",
  "url": "ws-3-4.html#ws-3-4-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  The graph below shows the velocity of an object moving along an axis, measured in inches per minute.   Graph of v(t) in inches per minute on a grid, t from 0 to 14 minutes: line segments through (0,0), (2,3), (3,0), (5,1), (7,-1), (8,-1), (9,-4), (12,2), then constant 2.        When is the object moving forward? backward? standing still?   The object moves backward when , which happens on the interval . The object moves forward when , which happens on the intervals . The object is standing still when , which happens at .      When does the object reverse direction?   The object reverses direction when the velocity changes sign, that is at .      When is the acceleration of the object positive? negative?   The acceleration of the object is positive when the velocity is increasing. This happens on the time intervals . The acceleration of the object is negative when the velocity is decreasing. This happens on the time intervals .      What is the average acceleration of the object on the time interval ?        What is maximum speed of the object?   The speed is maximal at when it takes the value .      What the exact acceleration of the object at ?   The acceleration is the slope on the graph of the velocity. At , the slope is .      Sketch the graph of the acceleration of the object.   Recall that the value of the acceleration gives the slope of the graph of the velocity.   Sketch of a(t) on the same grid: horizontal red segments at height 3\/2 on (0,2), -3 on (2,3), 1\/2 on (3,5), -1 on (5,7), 0 on (7,8), -3 on (8,9), 2 on (9,12), and 0 after t = 12.      "
},
{
  "id": "ws-3-4-ex-4",
  "level": "2",
  "url": "ws-3-4.html#ws-3-4-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  A solid is attached to a spring hanging off the ceiling. At , the solid is released from the ceiling and starts oscillating up and down. The altitude of the solid, in feet, has equation with the time measured in seconds.     What is the height of the ceiling?   Since the solid is released from the ceiling, the height of the ceiling is .      Find the velocity and acceleration of the solid. What units are they measured in?   Using the Product and Chain Rules, we have measured in . Differentiating one more time, we have measured in .      What is the smallest positive value of for which the solid reverses direction? Find the acceleration of the solid at that time.    Note that on and on . Therefore, the solid falls from to , then bounces back up from to . So the smallest positive value of for which the solid reverses direction is . At that time, the acceleration is .      [Advanced] Calculate the altitude at which the solid reaches an equilibrium, that is calculate .    We use the Squeeze Theorem. We have , so Since , we deduce . Therefore So the solid reaches an equilibrium at an altitude of .    "
},
{
  "id": "ws-3-4-ex-5",
  "level": "2",
  "url": "ws-3-4.html#ws-3-4-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  On a given day, the temperature in New Brunswick, NJ was modeled by the function where is the time measured in hours ( corresponds to 12:00am) and is measured in Fahrenheit (F).     What is the temperature at 9am? at 3pm?   We have and      At what rate is the temperature changing at 5am?    We have So    "
},
{
  "id": "ws-3-4-ex-6",
  "level": "2",
  "url": "ws-3-4.html#ws-3-4-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  In each of the figures below, the graph of the position, velocity and acceleration of a particle moving on an axis is given. Identify which is which.         Three curves for x from -1 to 3.5: a green curve with a low point near x = -0.3, a high point touching the axis near x = 1.5 and another low point near x = 2.6; a purple curve with a high point near x = 0.4 and a low point near x = 2.1, crossing the axis near -0.3, 1.5 and 2.6; an orange curve shaped like a parabola with its low point near x = 1.3, crossing the axis near 0.4 and 2.1.     The green curve is the position, the purple curve is the velocity, and the orange curve is the acceleration.        Three curves for x from -1.7 to 2.5: a red curve with a low point at x = -1, then rising almost linearly; an orange curve crossing the axis at x = -1, with a high point near x = -0.5 and a low point near x = 1.2, then levelling off; a blue curve falling steeply, with a low point near x = 0 and crossing the axis near x = -0.5 and 1.2, then levelling off just above the axis.     The red curve is the position, the orange curve is the velocity, the blue curve is the acceleration.    "
},
{
  "id": "sec-3-6-7",
  "level": "1",
  "url": "sec-3-6-7.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 11: Chain Rule and Implicit Differentiation (§3.6–3.7)",
  "body": "   Lecture Notes :  Lecture Notes      Calculating derivatives using the Chain Rule (in combination with other rules)  Solving problems related to tangent lines on curves using implicit differentiation     How do we compute the derivative of a composition?    Intuition  If then (rate of change ).  the rate of change of is the product of the rates of change of , .       Chain Rule    Leibniz notation: if , :      Three points x, g(x) and f(g(x)): a green arrow labelled g goes from x to g(x), a purple arrow labelled f from g(x) to f(g(x)), and a red arrow labelled f composed with g goes directly from x to f(g(x)).         Outside , ; inside , .           Outside , ; inside , .       composite of three functions: use Chain Rule twice.        You try!   Calculate the following derivatives.      Outside , ; inside , .        First Product Rule, then Chain Rule on each part        This time we have 4 layers       Let . Calculate the following derivatives.    a) Outside , inside :  b)  .  c)  .  d)  .   , but .      Find for the curve .      The curve x^3 + y^3 = 9xy on a grid: a loop in the first quadrant through the origin, reaching about x = 4.7 and y = 4.7, and two branches leaving the origin, one towards the upper left and one towards the lower right.    cannot be solved explicitly for in terms of .   we use implicit differentiation . Take derivative on both sides, then solve for .       You try!   For the curve :    Calculate .       Find the points where the tangent line is horizontal.   To find the points where the tangent line is horizontal, we need to solve: (plug in original equation and solve)    We get the points .     Find the points where the tangent line is vertical.    To find the points where the tangent line is vertical, we need to solve: (plug in original equation and solve)   We get the points .   The ellipse x^2 + xy + 4y^2 = 15, tilted slightly; purple dashed horizontal tangents at its top point (-1, 2) and bottom point (1, -2), and green dashed vertical tangents at its leftmost point (-4, 1\/2) and its rightmost point (4, -1\/2).          Find an equation of the tangent line to the curve at the point .    First, find :   At the point , the slope of the tangent line is:  Equation: or .     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-6-7",
  "level": "2",
  "url": "sec-3-6-7.html#obj-3-6-7",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating derivatives using the Chain Rule (in combination with other rules)  Solving problems related to tangent lines on curves using implicit differentiation   "
},
{
  "id": "thm-3-6-7-chain",
  "level": "2",
  "url": "sec-3-6-7.html#thm-3-6-7-chain",
  "type": "Theorem",
  "number": "11.1",
  "title": "Chain Rule.",
  "body": "  Chain Rule    Leibniz notation: if , :   "
},
{
  "id": "ex-3-6-7-1",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-1",
  "type": "Example",
  "number": "11.2",
  "title": "",
  "body": "     Outside , ; inside , .    "
},
{
  "id": "ex-3-6-7-2",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-2",
  "type": "Example",
  "number": "11.3",
  "title": "",
  "body": "     Outside , ; inside , .    "
},
{
  "id": "ex-3-6-7-3",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-3",
  "type": "Example",
  "number": "11.4",
  "title": "",
  "body": "  composite of three functions: use Chain Rule twice.      "
},
{
  "id": "ex-3-6-7-4",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-4",
  "type": "Example",
  "number": "11.5",
  "title": "You try!",
  "body": " You try!   Calculate the following derivatives.      Outside , ; inside , .        First Product Rule, then Chain Rule on each part        This time we have 4 layers    "
},
{
  "id": "ex-3-6-7-5",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-5",
  "type": "Example",
  "number": "11.6",
  "title": "",
  "body": "  Let . Calculate the following derivatives.    a) Outside , inside :  b)  .  c)  .  d)  .   , but .   "
},
{
  "id": "ex-3-6-7-6",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-6",
  "type": "Example",
  "number": "11.7",
  "title": "",
  "body": "  Find for the curve .      The curve x^3 + y^3 = 9xy on a grid: a loop in the first quadrant through the origin, reaching about x = 4.7 and y = 4.7, and two branches leaving the origin, one towards the upper left and one towards the lower right.    cannot be solved explicitly for in terms of .   we use implicit differentiation . Take derivative on both sides, then solve for .     "
},
{
  "id": "ex-3-6-7-7",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-7",
  "type": "Example",
  "number": "11.8",
  "title": "You try!",
  "body": " You try!   For the curve :    Calculate .       Find the points where the tangent line is horizontal.   To find the points where the tangent line is horizontal, we need to solve: (plug in original equation and solve)    We get the points .     Find the points where the tangent line is vertical.    To find the points where the tangent line is vertical, we need to solve: (plug in original equation and solve)   We get the points .   The ellipse x^2 + xy + 4y^2 = 15, tilted slightly; purple dashed horizontal tangents at its top point (-1, 2) and bottom point (1, -2), and green dashed vertical tangents at its leftmost point (-4, 1\/2) and its rightmost point (4, -1\/2).      "
},
{
  "id": "ex-3-6-7-8",
  "level": "2",
  "url": "sec-3-6-7.html#ex-3-6-7-8",
  "type": "Example",
  "number": "11.9",
  "title": "",
  "body": "  Find an equation of the tangent line to the curve at the point .    First, find :   At the point , the slope of the tangent line is:  Equation: or .   "
},
{
  "id": "ws-3-6-7",
  "level": "1",
  "url": "ws-3-6-7.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 11: Chain Rule and Implicit Differentiation (§3.6–3.7)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Calculate the derivatives of the following functions.                                                                                                                   Find the -values of the points on the graph of where the tangent line is horizontal.    We have The tangent line to the graph of is horizontal when . The equation gives since is never zero. The solutions of this quadratic equation are       Let be a continuous function such that Let . Calculate and .    First, since is continuous, this limit has the form . Since the limit is finite, we necessarily have -- otherwise, the form would indicate an infinite limit. Therefore, . It follows that the limit matches the definition of the derivative at : So we have . We now calculate  ,  so .         [Advanced] Suppose that is a differentiable function such that Find an equation of the tangent line to each of the following functions at the given point.       at .   We have and So the tangent line has equation .      at .   We have and So the tangent line has equation .      at .   We have and So the tangent line has equation .      at .   We have and So the tangent line has equation .        Calculate for the following curves.         Differentiating both sides with respect to gives        Differentiating both sides with respect to gives        Differentiating both sides with respect to gives        Differentiating both sides with respect to gives        Find an equation of the tangent line to the curve at the point .     We start by differentiating the equation with respect to : We can now plug in , and solve for to find the slope of the tangent line. So the tangent line has equation .       Find the points on the ellipse of equation where the tangent line is (a) horizontal and (b) vertical.    We use implicit differentiation to find . Differentiating the equation with respect to gives  (a) The tangent line is horizontal when . This gives , so . Substituting this back in the equation of the ellipse gives Using , we get the points .  (b) The tangent line is vertical when is undefined, which happens when the denominator of is equal to 0. This gives , so . Substituting this back in the equation of the ellipse gives Using , we get the points .       Consider the curve of equation . Find the points on the curve, if any, where the tangent line is (a) horizontal, (b) vertical, (c) [Advanced] perpendicular to .    First, let us differentiate the relation with respect to :  (a) The tangent line is horizontal when . Using this in the previous equation, we get , or . Plugging this in the equation of the curve gives , or . This equation has no solution, so there are .  (b) Solving for in the previous equation gives , so the tangent line is vertical when . Plugging this in the equation of the curve gives , or . We get , that is (which gives ) and (which gives ). So the points where the tangent line is vertical are .  (c) The tangent line is perpendicular to when . Plugging this in gives , or . Substituting in the equation of the curve gives For , we get and for , we get . Therefore, the points on the curve where the tangent line is perpendicular to are .         Consider the curve of equation .  Find an equation of the tangent line to the curve at the point .  Find the points on the curve where the tangent line is parallel to the line .     For both parts, we will need to differentiate the equation of the curve with respect to . This gives   (a) To find the slope of the tangent line at , we plug in and in the previous equation and solve for . This gives Then the tangent line to the curve at the point has equation  (b) The tangent line is parallel to when its slope is equal to that of . Writing this equation in the form , we see that the slope we are looking for is . Therefore, we are looking for the points on the curve where . So we will plug in in the above equation. This gives We now plug that back in the original equation of the curve and solve for . We obtain With these values of , we find the corresponding values of using and we get the points       [Advanced] Find all points on the curve where the tangent line is vertical.    We start by finding . Differentiating both sides of the equation with respect to , we get   The tangent line is vertical at the points where has the form . So we set . This gives two possible equations: and . We will plug each of them back into the original equation of the curve and solve for .  For , we get , so , which gives . Notice that plugging in gives the form , so this is not a solution to our problem.  For , we plug in the equation of the curve and get For the same reason as above, we reject the solution . For , we get , so . Observe that for these values of and , the numerator of is , so we have indeed the form .   In conclusion, the points on the curve where the tangent line is vertical are .    "
},
{
  "id": "ws-3-6-7-ex-1",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Calculate the derivatives of the following functions.                                                                                                               "
},
{
  "id": "ws-3-6-7-ex-2",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Find the -values of the points on the graph of where the tangent line is horizontal.    We have The tangent line to the graph of is horizontal when . The equation gives since is never zero. The solutions of this quadratic equation are   "
},
{
  "id": "ws-3-6-7-ex-3",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Let be a continuous function such that Let . Calculate and .    First, since is continuous, this limit has the form . Since the limit is finite, we necessarily have -- otherwise, the form would indicate an infinite limit. Therefore, . It follows that the limit matches the definition of the derivative at : So we have . We now calculate  ,  so .    "
},
{
  "id": "ws-3-6-7-ex-4",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "   [Advanced] Suppose that is a differentiable function such that Find an equation of the tangent line to each of the following functions at the given point.       at .   We have and So the tangent line has equation .      at .   We have and So the tangent line has equation .      at .   We have and So the tangent line has equation .      at .   We have and So the tangent line has equation .    "
},
{
  "id": "ws-3-6-7-ex-5",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Calculate for the following curves.         Differentiating both sides with respect to gives        Differentiating both sides with respect to gives        Differentiating both sides with respect to gives        Differentiating both sides with respect to gives    "
},
{
  "id": "ws-3-6-7-ex-6",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Find an equation of the tangent line to the curve at the point .     We start by differentiating the equation with respect to : We can now plug in , and solve for to find the slope of the tangent line. So the tangent line has equation .   "
},
{
  "id": "ws-3-6-7-ex-7",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Find the points on the ellipse of equation where the tangent line is (a) horizontal and (b) vertical.    We use implicit differentiation to find . Differentiating the equation with respect to gives  (a) The tangent line is horizontal when . This gives , so . Substituting this back in the equation of the ellipse gives Using , we get the points .  (b) The tangent line is vertical when is undefined, which happens when the denominator of is equal to 0. This gives , so . Substituting this back in the equation of the ellipse gives Using , we get the points .   "
},
{
  "id": "ws-3-6-7-ex-8",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Consider the curve of equation . Find the points on the curve, if any, where the tangent line is (a) horizontal, (b) vertical, (c) [Advanced] perpendicular to .    First, let us differentiate the relation with respect to :  (a) The tangent line is horizontal when . Using this in the previous equation, we get , or . Plugging this in the equation of the curve gives , or . This equation has no solution, so there are .  (b) Solving for in the previous equation gives , so the tangent line is vertical when . Plugging this in the equation of the curve gives , or . We get , that is (which gives ) and (which gives ). So the points where the tangent line is vertical are .  (c) The tangent line is perpendicular to when . Plugging this in gives , or . Substituting in the equation of the curve gives For , we get and for , we get . Therefore, the points on the curve where the tangent line is perpendicular to are .   "
},
{
  "id": "ws-3-6-7-ex-9",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "    Consider the curve of equation .  Find an equation of the tangent line to the curve at the point .  Find the points on the curve where the tangent line is parallel to the line .     For both parts, we will need to differentiate the equation of the curve with respect to . This gives   (a) To find the slope of the tangent line at , we plug in and in the previous equation and solve for . This gives Then the tangent line to the curve at the point has equation  (b) The tangent line is parallel to when its slope is equal to that of . Writing this equation in the form , we see that the slope we are looking for is . Therefore, we are looking for the points on the curve where . So we will plug in in the above equation. This gives We now plug that back in the original equation of the curve and solve for . We obtain With these values of , we find the corresponding values of using and we get the points   "
},
{
  "id": "ws-3-6-7-ex-10",
  "level": "2",
  "url": "ws-3-6-7.html#ws-3-6-7-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  [Advanced] Find all points on the curve where the tangent line is vertical.    We start by finding . Differentiating both sides of the equation with respect to , we get   The tangent line is vertical at the points where has the form . So we set . This gives two possible equations: and . We will plug each of them back into the original equation of the curve and solve for .  For , we get , so , which gives . Notice that plugging in gives the form , so this is not a solution to our problem.  For , we plug in the equation of the curve and get For the same reason as above, we reject the solution . For , we get , so . Observe that for these values of and , the numerator of is , so we have indeed the form .   In conclusion, the points on the curve where the tangent line is vertical are .   "
},
{
  "id": "sec-3-8-9",
  "level": "1",
  "url": "sec-3-8-9.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 12: Derivatives of Inverse Functions (§3.8–3.9)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating derivatives involving logarithmic and inverse trigonometric functions  Using logarithmic differentiation to calculate derivatives when both the base and exponent of a power depend on the variable     Suppose that is a one-to-one differentiable function. How can we find the derivative of the inverse function ?     Inverse is not reciprocal   The inverse function is the reverse assignment of , i.e.: .   Reminder: the graph of is the symmetric of the graph of about the line .    The graph of y = f(x) (red) with the point (a, b) and its tangent line of slope f'(a) (dashed orange); the graph of y = f^(-1)(x) (purple), its mirror image in the dashed green line y = x, with the point (b, a) and its tangent line of slope (f^(-1))'(b) (dashed magenta). A dotted blue segment joins (a, b) and (b, a), perpendicular to y = x.    The tangent line to at is the symmetric to the tangent line to at about . The slopes are reciprocal ( switched).       Derivative of an inverse function   So for any point on the graph of :       Suppose is a one-to-one differentiable function such that and . Find an equation of the tangent line to at .    For the graph of at :  point:  slope:   (Switch , reciprocal of slope.) For the graph of at :  Point: .  Slope: .   So the equation is .      Find the derivatives of and for .    Can use the formula, or just implicit differentiation:         So (memorize).    Recall that (change of base formula).  So (memorize).      Find the derivatives of , and .     angle in such that .      A right triangle with angle theta at the left, hypotenuse 1, opposite side x and adjacent side sqrt(1 - x^2).    Use right-triangle to express in terms of .   So (memorize).   angle in such that .      A right triangle with angle theta at the left, adjacent side 1, opposite side x and hypotenuse sqrt(1 + x^2).    Use right-triangle to express in terms of .    So (memorize).  Likewise, we can show that (memorize).        Derivatives to memorize     You try!   Calculate .       Find the -values of all points on the graph of where the tangent line is parallel to .   Slope of is  need to solve .  ( in domain; not in domain of , )  So .        Calculate the derivative of .    This is neither an exponential (base depends on ) nor a power (exponent depends on ). So we cannot use any of the basic rules.  Use logarithmic differentiation :  .        Logarithmic differentiation   To differentiate a function of the form where neither nor are constant:  Take of both sides in  Simplify to a product using properties of logs  Take derivative with respect to on both sides  Solve for and replace      You try!   Calculate the derivative of .    Again, base and exponent both depend on  we use logarithmic differentiation.     Solve for .      For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-8-9",
  "level": "2",
  "url": "sec-3-8-9.html#obj-3-8-9",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating derivatives involving logarithmic and inverse trigonometric functions  Using logarithmic differentiation to calculate derivatives when both the base and exponent of a power depend on the variable   "
},
{
  "id": "warn-3-8-9-inverse",
  "level": "2",
  "url": "sec-3-8-9.html#warn-3-8-9-inverse",
  "type": "Warning",
  "number": "12.1",
  "title": "Inverse is not reciprocal.",
  "body": " Inverse is not reciprocal   The inverse function is the reverse assignment of , i.e.: .  "
},
{
  "id": "thm-3-8-9-inverse",
  "level": "2",
  "url": "sec-3-8-9.html#thm-3-8-9-inverse",
  "type": "Theorem",
  "number": "12.2",
  "title": "Derivative of an inverse function.",
  "body": " Derivative of an inverse function   So for any point on the graph of :   "
},
{
  "id": "ex-3-8-9-1",
  "level": "2",
  "url": "sec-3-8-9.html#ex-3-8-9-1",
  "type": "Example",
  "number": "12.3",
  "title": "",
  "body": "  Suppose is a one-to-one differentiable function such that and . Find an equation of the tangent line to at .    For the graph of at :  point:  slope:   (Switch , reciprocal of slope.) For the graph of at :  Point: .  Slope: .   So the equation is .   "
},
{
  "id": "ex-3-8-9-2",
  "level": "2",
  "url": "sec-3-8-9.html#ex-3-8-9-2",
  "type": "Example",
  "number": "12.4",
  "title": "",
  "body": "  Find the derivatives of and for .    Can use the formula, or just implicit differentiation:         So (memorize).    Recall that (change of base formula).  So (memorize).   "
},
{
  "id": "ex-3-8-9-3",
  "level": "2",
  "url": "sec-3-8-9.html#ex-3-8-9-3",
  "type": "Example",
  "number": "12.5",
  "title": "",
  "body": "  Find the derivatives of , and .     angle in such that .      A right triangle with angle theta at the left, hypotenuse 1, opposite side x and adjacent side sqrt(1 - x^2).    Use right-triangle to express in terms of .   So (memorize).   angle in such that .      A right triangle with angle theta at the left, adjacent side 1, opposite side x and hypotenuse sqrt(1 + x^2).    Use right-triangle to express in terms of .    So (memorize).  Likewise, we can show that (memorize).   "
},
{
  "id": "ex-3-8-9-4",
  "level": "2",
  "url": "sec-3-8-9.html#ex-3-8-9-4",
  "type": "Example",
  "number": "12.6",
  "title": "You try!",
  "body": " You try!   Calculate .       Find the -values of all points on the graph of where the tangent line is parallel to .   Slope of is  need to solve .  ( in domain; not in domain of , )  So .    "
},
{
  "id": "ex-3-8-9-5",
  "level": "2",
  "url": "sec-3-8-9.html#ex-3-8-9-5",
  "type": "Example",
  "number": "12.7",
  "title": "",
  "body": "  Calculate the derivative of .    This is neither an exponential (base depends on ) nor a power (exponent depends on ). So we cannot use any of the basic rules.  Use logarithmic differentiation :  .   "
},
{
  "id": "mth-3-8-9-log-diff",
  "level": "2",
  "url": "sec-3-8-9.html#mth-3-8-9-log-diff",
  "type": "Method",
  "number": "12.8",
  "title": "Logarithmic differentiation.",
  "body": " Logarithmic differentiation   To differentiate a function of the form where neither nor are constant:  Take of both sides in  Simplify to a product using properties of logs  Take derivative with respect to on both sides  Solve for and replace    "
},
{
  "id": "ex-3-8-9-6",
  "level": "2",
  "url": "sec-3-8-9.html#ex-3-8-9-6",
  "type": "Example",
  "number": "12.9",
  "title": "You try!",
  "body": " You try!   Calculate the derivative of .    Again, base and exponent both depend on  we use logarithmic differentiation.     Solve for .    "
},
{
  "id": "ws-3-8-9",
  "level": "1",
  "url": "ws-3-8-9.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 12: Derivatives of Inverse Functions (§3.8–3.9)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Calculate the derivatives of the following functions.                                                                  With we have Differentiating with respect to , we obtain        With we have Differentiating with respect to , we obtain        With we have Differentiating with respect to , we obtain        We use logarithmic differentiation because the base and the exponent both depend on . With , we have                We use logarithmic differentiation to make this derivative calculation less of a pain. With , we have Differentiating both sides with respect to gives        We use logarithmic differentiation because the base and the exponent both depend on . With , we have        Simplify each of the following. Your answer should not contain any trigonometric or inverse trigonometric functions.        We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence         We start by using the identity with . This means that and that is in . To find , we use the Pythagorean identity , which gives Therefore        Let us solve this one with a right triangle. Consider a right triangle with base angle . Then , so we can take the opposite side to be and the adjacent to be 3. By the Pythagorean identity, the hypotenuse is .   A right triangle with angle theta at the left, adjacent side 3, opposite side 2x and hypotenuse sqrt(9 + 4x^2).    We get  Remark: in general, this method only yields the correct answer up to a sign. Here however, there is no sign issue as is an angle in and and have the same sign on this interval, which is also that of .      given that and .    We use the Pythagorean identity , which gives To find the appropriate sign, observe that and , which means that is an angle in quadrant III. Therefore, . So        Suppose that is a one-to-one differentiable function such that and .     Find an equation of the tangent line to the graph of at .   The tangent line to the graph of at passes through and has slope , so it has equation .      Find an equation of the tangent line to the graph of at .   The tangent line to the graph of at passes through and has slope , so it has equation .        Consider the one-to-one function . Find an equation of the tangent line to the graph of at .      We have , so . To find , we will need . We have So Hence the tangent line has equation .       Find the -values of the points on the graph of where the tangent line is parallel to .    We have The tangent line is parallel to when it has slope 1, that is when . This gives Note that of these two solutions, only is in the domain of (because while ). Therefore, the only -value where the tangent line to the graph of has slope 1 is .       Suppose that and are differentiable functions such that     For , evaluate .   We have So      For , evaluate .   We have So      For , evaluate .    We have So      [Advanced] For , evaluate .   We have Taking derivatives with respect to , we get So        Suppose that is a one-to-one differentiable function. The following table of values is given for and .           2 3 6 11  7 2 8 5      Find an equation of the tangent line to the graph of at the point .        Find an equation of the tangent line to the graph of at the point .        Let . Calculate .   The derivative of is So .      Let . Calculate .   The derivative of is So .      Let . Calculate .   The derivative of is So .      Let . Calculate .   The first derivative of is The second derivative of is So        Find the value of the constant such that the tangent line to at passes through the point .    First, let us find the equation of the tangent line to the graph at . We have and , so . Therefore, the equation of the tangent line at is Since we want the tangent line to pass through , we must have . This gives , so .    "
},
{
  "id": "ws-3-8-9-ex-1",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Calculate the derivatives of the following functions.                                                                  With we have Differentiating with respect to , we obtain        With we have Differentiating with respect to , we obtain        With we have Differentiating with respect to , we obtain        We use logarithmic differentiation because the base and the exponent both depend on . With , we have                We use logarithmic differentiation to make this derivative calculation less of a pain. With , we have Differentiating both sides with respect to gives        We use logarithmic differentiation because the base and the exponent both depend on . With , we have    "
},
{
  "id": "ws-3-8-9-ex-2",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Simplify each of the following. Your answer should not contain any trigonometric or inverse trigonometric functions.        We use the Pythagorean identity with . By definition of , we know that and is in . We get To determine which sign is appropriate, recall that is an angle in , so . Hence         We start by using the identity with . This means that and that is in . To find , we use the Pythagorean identity , which gives Therefore        Let us solve this one with a right triangle. Consider a right triangle with base angle . Then , so we can take the opposite side to be and the adjacent to be 3. By the Pythagorean identity, the hypotenuse is .   A right triangle with angle theta at the left, adjacent side 3, opposite side 2x and hypotenuse sqrt(9 + 4x^2).    We get  Remark: in general, this method only yields the correct answer up to a sign. Here however, there is no sign issue as is an angle in and and have the same sign on this interval, which is also that of .      given that and .    We use the Pythagorean identity , which gives To find the appropriate sign, observe that and , which means that is an angle in quadrant III. Therefore, . So    "
},
{
  "id": "ws-3-8-9-ex-3",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Suppose that is a one-to-one differentiable function such that and .     Find an equation of the tangent line to the graph of at .   The tangent line to the graph of at passes through and has slope , so it has equation .      Find an equation of the tangent line to the graph of at .   The tangent line to the graph of at passes through and has slope , so it has equation .    "
},
{
  "id": "ws-3-8-9-ex-4",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Consider the one-to-one function . Find an equation of the tangent line to the graph of at .      We have , so . To find , we will need . We have So Hence the tangent line has equation .   "
},
{
  "id": "ws-3-8-9-ex-5",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Find the -values of the points on the graph of where the tangent line is parallel to .    We have The tangent line is parallel to when it has slope 1, that is when . This gives Note that of these two solutions, only is in the domain of (because while ). Therefore, the only -value where the tangent line to the graph of has slope 1 is .   "
},
{
  "id": "ws-3-8-9-ex-6",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Suppose that and are differentiable functions such that     For , evaluate .   We have So      For , evaluate .   We have So      For , evaluate .    We have So      [Advanced] For , evaluate .   We have Taking derivatives with respect to , we get So    "
},
{
  "id": "ws-3-8-9-ex-7",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Suppose that is a one-to-one differentiable function. The following table of values is given for and .           2 3 6 11  7 2 8 5      Find an equation of the tangent line to the graph of at the point .        Find an equation of the tangent line to the graph of at the point .        Let . Calculate .   The derivative of is So .      Let . Calculate .   The derivative of is So .      Let . Calculate .   The derivative of is So .      Let . Calculate .   The first derivative of is The second derivative of is So    "
},
{
  "id": "ws-3-8-9-ex-8",
  "level": "2",
  "url": "ws-3-8-9.html#ws-3-8-9-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Find the value of the constant such that the tangent line to at passes through the point .    First, let us find the equation of the tangent line to the graph at . We have and , so . Therefore, the equation of the tangent line at is Since we want the tangent line to pass through , we must have . This gives , so .   "
},
{
  "id": "sec-3-10",
  "level": "1",
  "url": "sec-3-10.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 13: Related Rates (§3.10)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating rates of change for related quantities  Solving related rates problems in situations involving 2-dimensional or 3-dimensional geometry       Imagine that you are inflating a spherical balloon.    A sphere (the balloon), with a dashed back half of its equator.    The volume and radius are changing over time: and are both functions of the time .   However, the variables and are not independent: they are related by the equation:  Therefore, the rates of change and are also related.   In a related rates problem , we are given a rate of change and we solve for another one.     In the inflating balloon situation above, assume that at the instant when the radius is 2 in, the volume increases at 4 in \/sec. Find the rate at which the radius changes at that time.    Goal: find .   Equations:   Given information:    Substitute given information in the equations and solve for goal.       In the inflating balloon situation above, suppose that at the instant when the volume is in , the radius decreases at a rate of 2 in\/sec. At what rate is the volume changing at that time?    Goal: find .   Equations:   Given information:     Substitute and solve:  Use first equation to solve for , then use second equation to evaluate .  So        Strategies for related rates problems    Identify goal and given information .  Write down relations between variables .  Differentiate with respect to to get relations between rates of change .  Substitute given information into all relations and solve.        Common pitfalls   Do NOT substitute in the value of any non-constant variable before differentiating  Always include units in final answer       A ladder of length 10 ft is leaning against a wall. The bottom of the ladder slides away from the wall at 2 ft\/sec. How fast is the top of the ladder sliding down the wall when the top is 8 ft from the ground?      A ladder of length 10 leaning against a wall: its top at height y on the wall, its bottom at distance x from the wall on the ground.     Goal: solve for .  Given information:     Equations:   Substitute and solve:          An object is falling straight down, tracked by a radar positioned 150 ft away from the impact point. When the object is 300 ft in the air, it is falling at 10 ft\/sec. How fast is the viewing angle of the radar changing at that time?      A right triangle: the radar R on the ground, 150 away from the point below the object; the object at height h above that point; theta is the angle at the radar between the ground and the line to the object.    Relations:    Now we solve for .    Alternative way to solve:        Water runs out of a conical tank of height 10 ft and radius 5 ft at a rate of 9 ft \/min. How fast is the water level decreasing when there are ft of water left in the tank?       A cone with its tip at the bottom, height 10 and top radius 5, partly filled with water (shaded blue) to the height h, where the water surface has radius r.     We need a relation between the water level and the volume of water .  Similar triangles: .    Half of the cone's cross-section: a right triangle of height 10 and top side 5, with the smaller similar triangle of height h and top side r inside it.     So   We now solve for the goal, here .         The total surface area of a cube is changing at a rate of 12 in \/sec when the volume is 1,000 in . At what rate is the volume changing at that time?      A cube with hidden edges dashed; one bottom edge is marked x.     Surface area:  Volume:      We now solve for .       We can also solve this problem by writing a relation between and eliminating the variable .     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-10",
  "level": "2",
  "url": "sec-3-10.html#obj-3-10",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating rates of change for related quantities  Solving related rates problems in situations involving 2-dimensional or 3-dimensional geometry   "
},
{
  "id": "ex-3-10-1",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-1",
  "type": "Example",
  "number": "13.1",
  "title": "",
  "body": " Imagine that you are inflating a spherical balloon.    A sphere (the balloon), with a dashed back half of its equator.    The volume and radius are changing over time: and are both functions of the time .   However, the variables and are not independent: they are related by the equation:  Therefore, the rates of change and are also related.  "
},
{
  "id": "ex-3-10-2",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-2",
  "type": "Example",
  "number": "13.2",
  "title": "",
  "body": "  In the inflating balloon situation above, assume that at the instant when the radius is 2 in, the volume increases at 4 in \/sec. Find the rate at which the radius changes at that time.    Goal: find .   Equations:   Given information:    Substitute given information in the equations and solve for goal.    "
},
{
  "id": "ex-3-10-3",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-3",
  "type": "Example",
  "number": "13.3",
  "title": "",
  "body": "  In the inflating balloon situation above, suppose that at the instant when the volume is in , the radius decreases at a rate of 2 in\/sec. At what rate is the volume changing at that time?    Goal: find .   Equations:   Given information:     Substitute and solve:  Use first equation to solve for , then use second equation to evaluate .  So   "
},
{
  "id": "mth-3-10-strategies",
  "level": "2",
  "url": "sec-3-10.html#mth-3-10-strategies",
  "type": "Method",
  "number": "13.4",
  "title": "Strategies for related rates problems.",
  "body": "  Strategies for related rates problems    Identify goal and given information .  Write down relations between variables .  Differentiate with respect to to get relations between rates of change .  Substitute given information into all relations and solve.    "
},
{
  "id": "warn-3-10-pitfalls",
  "level": "2",
  "url": "sec-3-10.html#warn-3-10-pitfalls",
  "type": "Warning",
  "number": "13.5",
  "title": "Common pitfalls.",
  "body": " Common pitfalls   Do NOT substitute in the value of any non-constant variable before differentiating  Always include units in final answer   "
},
{
  "id": "ex-3-10-4",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-4",
  "type": "Example",
  "number": "13.6",
  "title": "",
  "body": "  A ladder of length 10 ft is leaning against a wall. The bottom of the ladder slides away from the wall at 2 ft\/sec. How fast is the top of the ladder sliding down the wall when the top is 8 ft from the ground?      A ladder of length 10 leaning against a wall: its top at height y on the wall, its bottom at distance x from the wall on the ground.     Goal: solve for .  Given information:     Equations:   Substitute and solve:     "
},
{
  "id": "ex-3-10-5",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-5",
  "type": "Example",
  "number": "13.7",
  "title": "",
  "body": "   An object is falling straight down, tracked by a radar positioned 150 ft away from the impact point. When the object is 300 ft in the air, it is falling at 10 ft\/sec. How fast is the viewing angle of the radar changing at that time?      A right triangle: the radar R on the ground, 150 away from the point below the object; the object at height h above that point; theta is the angle at the radar between the ground and the line to the object.    Relations:    Now we solve for .    Alternative way to solve:    "
},
{
  "id": "ex-3-10-6",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-6",
  "type": "Example",
  "number": "13.8",
  "title": "",
  "body": "  Water runs out of a conical tank of height 10 ft and radius 5 ft at a rate of 9 ft \/min. How fast is the water level decreasing when there are ft of water left in the tank?       A cone with its tip at the bottom, height 10 and top radius 5, partly filled with water (shaded blue) to the height h, where the water surface has radius r.     We need a relation between the water level and the volume of water .  Similar triangles: .    Half of the cone's cross-section: a right triangle of height 10 and top side 5, with the smaller similar triangle of height h and top side r inside it.     So   We now solve for the goal, here .     "
},
{
  "id": "ex-3-10-7",
  "level": "2",
  "url": "sec-3-10.html#ex-3-10-7",
  "type": "Example",
  "number": "13.9",
  "title": "",
  "body": "  The total surface area of a cube is changing at a rate of 12 in \/sec when the volume is 1,000 in . At what rate is the volume changing at that time?      A cube with hidden edges dashed; one bottom edge is marked x.     Surface area:  Volume:      We now solve for .    "
},
{
  "id": "rem-3-10-eliminate",
  "level": "2",
  "url": "sec-3-10.html#rem-3-10-eliminate",
  "type": "Remark",
  "number": "13.10",
  "title": "",
  "body": " We can also solve this problem by writing a relation between and eliminating the variable .   "
},
{
  "id": "ws-3-10",
  "level": "1",
  "url": "ws-3-10.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 13: Related Rates (§3.10)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .       How fast is the shadow cast on level ground by a pole 50 feet tall lengthening when the angle of elevation of the sun is 45° and is decreasing by radian per hour? (See figure below.)   A vertical pole of height 50 on level ground; a dashed line from the sun through the top of the pole reaches the ground at the tip of the shadow, making the angle alpha with the ground; the shadow has length x.     If we call the length of the shadow and the elevation angle of the sun, we have Differentiating this relation with respect to the time , we get We will now substitute the given information, and , in these equations. This gives us We want to solve for . For this, the second equation is enough, and we get       A rectangular ice block with square base melts at a rate of in \/min. When the side length of the base is 4 in, the height is 6 in and decreases at a rate of 2 in\/min. At what rate is the side length of the base decreasing at that time?     Call the side length of the base of the block and the height of the block. We have . Differentiating this relation with respect to the time gives We can now plug in the known values , , and . This gives        Water leaks out of a large conical tank at the rate of per minute. The tank has a height of 10 feet and a radius of 5 feet. The water is also shaped like a cone, and it has a radius of feet and a height of feet. Please see the figure below. [Hint: The volume of a cone of radius and height is given by .]    A cone with its tip at the bottom, height 10 ft and top radius 5 ft; inside it a smaller shaded cone of water with height h and radius r.       What is the value of ? Your answer should be a number, not a formula.        Use similar triangles to write in terms of .   .      At what rate is the height of the water changing when the height is ft? Use correct units in your answer.    We know that and , so . Differentiating this relation with respect to the time gives We now plug in the known values and and solve for . We get        A ladder of length 20 ft is leaning against a wall (see figure below). The top of the ladder is sliding down the wall at a constant rate of 3 ft\/sec.    A ladder of length L leaning against a wall: its top is at height y on the wall, its bottom at distance x from the wall on the ground; theta 1 is the angle between the ladder and the wall, theta 2 the angle between the ladder and the ground.       Determine if the following quantities are negative, positive or zero.            is .  is .  is .  is .  is .  is .       At the instant when the top of the ladder is 12 ft above the ground, find the rate at which the bottom of the ladder slides away from the wall.   We know that is a constant (the length of the ladder does not change). The relation between the variables and is given by the Pythagorean identity Differentiating this relation with respect to the time gives We now substitute the known values and . This gives We want to solve this for . We start by finding using the first relation and we get Using this in the second relation gives      At the instant when the bottom of the ladder is 10 ft away from the wall, find the rate at which the angle between the ladder and the ground changes.   We want to find and we know , so we'll start by finding a relation between and . We use trigonometry for this: Differentiating this with respect to gives We know the values and . From this, we deduce So        A sphere of radius 5 in fills with water at a rate of . When the water level inside the sphere is 6 in, how fast is it increasing? (Hint: the volume of a spherical cap of height in a sphere of radius is .)    If we call the height of water inside the sphere and the volume of water, we have the relation (the formula given with the radius of the sphere being , a constant). Differentiating the relation with respect to the time , we obtain If we now substitute the information, and , we get We want to solve for . For this, we need only the second equation and we get       A particle travels toward the right on the graph of the implicit function , see the figure below.   The curve 4 cos(x+y) + 5y = 2: a wave that crosses the x-axis repeatedly; the point P is where it first crosses the positive x-axis.   When the particle first crosses the positive -axis (at the point on the figure), its -coordinate increases at 6 units\/sec. At what rate is the -coordinate of the particle changing at that time?    We have the relation . Differentiating this with respect to the time , we get We now need to plug in the information given. When the particle passes through the point , we have and we also know that . This gives us We need to solve these relations for . We will start by solving the first equation for , and we'll then use this to solve for in the second equation. The first equation gives , that is . The first positive solution to this equation is . Plugging this in the second equation gives       A snow ball in the shape of a perfect sphere melts at a rate of 4 cm \/min. How fast is the surface area changing when the radius of the sphere is 7 cm? [Hint: the volume and surface area of a sphere of radius are given by the formulas , .]     We'll start with the relations relating the variables and differentiate them with respect to the time to get equations relating the rates of change. We know the values (negative because the ball is melting, so volume decreases) and , and we want to solve for . Plugging the values in the equations relating the rates gives Using the first equation, we can solve for to get . Using this in the second equation gives       Alice walks at 4 ft\/sec towards a building of height 600 ft. At what rate is the viewing angle between Alice and the top of the building changing when Alice is 200 ft away from the building?     We start by drawing a picture and naming the two relevant variables, which are the distance between Alice and the building and the angle between the ground and the line of sight from Alice to the top of the building.   A right triangle: the building of height 600 on the left, the ground of length x from the building to Alice, and the line of sight from Alice to the top of the building, making the angle theta with the ground.    We can use right triangle trigonometry to get a relation between the variables. One possible option would be to use the relation . (Other correct relations will lead to the same final answer.) Differentiating this relation with respect to the time gives We can now plug in the known values and , which gives To solve this for the unknown rate , we'll need to first find . Using the Pythagorean identity, we have So we get       A 5-foot person is walking toward a 20-foot lamppost at the rate of 6 feet per second. How fast is the length of their shadow (cast by the lamp) changing?     We call the length of the shadow and the distance between the person and the lamppost, see figure below.   Two similar right triangles sharing the tip of the shadow: the person of height 5 at distance l from the tip, the lamppost of height 20 a further distance x away.    Similar triangles give us the relation . Differentiating this relation with respect to gives We can now plug in the information, that is , and solve for . We get       The legs of an isosceles triangle of base 6 cm are increasing at a rate of 14 cm\/h, causing the vertex angle to decrease. When the legs are 4 cm, how fast is the vertex angle decreasing?    Call the length of the legs of the triangle and the vertex angle, see figure below.   An isosceles triangle with base 6, two legs of length l and the vertex angle alpha at the top; a dashed height from the vertex to the base.    Let us consider the right triangle formed by the height, one of the legs and half of the base of the isosceles triangle, see figure below.   Half of the isosceles triangle: a right triangle with hypotenuse l, base 3 and the angle alpha\/2 at the top.     Then we have the relation . Differentiating with respect to the time gives We can now plug in the information, and in these equations to get We solve for . We have Using this in the second equation, we get       [Advanced] An object moves along the graph of a function . At a certain point, the slope of the graph is and the -coordinate of the object is increasing at the rate of 3 units per second. At that point, how fast is the -coordinate of the object changing?    Differentiating the relation with respect to the time gives We are given the information and . Plugging this in the previous equation gives    "
},
{
  "id": "ws-3-10-ex-1",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "   How fast is the shadow cast on level ground by a pole 50 feet tall lengthening when the angle of elevation of the sun is 45° and is decreasing by radian per hour? (See figure below.)   A vertical pole of height 50 on level ground; a dashed line from the sun through the top of the pole reaches the ground at the tip of the shadow, making the angle alpha with the ground; the shadow has length x.     If we call the length of the shadow and the elevation angle of the sun, we have Differentiating this relation with respect to the time , we get We will now substitute the given information, and , in these equations. This gives us We want to solve for . For this, the second equation is enough, and we get   "
},
{
  "id": "ws-3-10-ex-2",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  A rectangular ice block with square base melts at a rate of in \/min. When the side length of the base is 4 in, the height is 6 in and decreases at a rate of 2 in\/min. At what rate is the side length of the base decreasing at that time?     Call the side length of the base of the block and the height of the block. We have . Differentiating this relation with respect to the time gives We can now plug in the known values , , and . This gives   "
},
{
  "id": "ws-3-10-ex-3",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "   Water leaks out of a large conical tank at the rate of per minute. The tank has a height of 10 feet and a radius of 5 feet. The water is also shaped like a cone, and it has a radius of feet and a height of feet. Please see the figure below. [Hint: The volume of a cone of radius and height is given by .]    A cone with its tip at the bottom, height 10 ft and top radius 5 ft; inside it a smaller shaded cone of water with height h and radius r.       What is the value of ? Your answer should be a number, not a formula.        Use similar triangles to write in terms of .   .      At what rate is the height of the water changing when the height is ft? Use correct units in your answer.    We know that and , so . Differentiating this relation with respect to the time gives We now plug in the known values and and solve for . We get    "
},
{
  "id": "ws-3-10-ex-4",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  A ladder of length 20 ft is leaning against a wall (see figure below). The top of the ladder is sliding down the wall at a constant rate of 3 ft\/sec.    A ladder of length L leaning against a wall: its top is at height y on the wall, its bottom at distance x from the wall on the ground; theta 1 is the angle between the ladder and the wall, theta 2 the angle between the ladder and the ground.       Determine if the following quantities are negative, positive or zero.            is .  is .  is .  is .  is .  is .       At the instant when the top of the ladder is 12 ft above the ground, find the rate at which the bottom of the ladder slides away from the wall.   We know that is a constant (the length of the ladder does not change). The relation between the variables and is given by the Pythagorean identity Differentiating this relation with respect to the time gives We now substitute the known values and . This gives We want to solve this for . We start by finding using the first relation and we get Using this in the second relation gives      At the instant when the bottom of the ladder is 10 ft away from the wall, find the rate at which the angle between the ladder and the ground changes.   We want to find and we know , so we'll start by finding a relation between and . We use trigonometry for this: Differentiating this with respect to gives We know the values and . From this, we deduce So    "
},
{
  "id": "ws-3-10-ex-5",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  A sphere of radius 5 in fills with water at a rate of . When the water level inside the sphere is 6 in, how fast is it increasing? (Hint: the volume of a spherical cap of height in a sphere of radius is .)    If we call the height of water inside the sphere and the volume of water, we have the relation (the formula given with the radius of the sphere being , a constant). Differentiating the relation with respect to the time , we obtain If we now substitute the information, and , we get We want to solve for . For this, we need only the second equation and we get   "
},
{
  "id": "ws-3-10-ex-6",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  A particle travels toward the right on the graph of the implicit function , see the figure below.   The curve 4 cos(x+y) + 5y = 2: a wave that crosses the x-axis repeatedly; the point P is where it first crosses the positive x-axis.   When the particle first crosses the positive -axis (at the point on the figure), its -coordinate increases at 6 units\/sec. At what rate is the -coordinate of the particle changing at that time?    We have the relation . Differentiating this with respect to the time , we get We now need to plug in the information given. When the particle passes through the point , we have and we also know that . This gives us We need to solve these relations for . We will start by solving the first equation for , and we'll then use this to solve for in the second equation. The first equation gives , that is . The first positive solution to this equation is . Plugging this in the second equation gives   "
},
{
  "id": "ws-3-10-ex-7",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  A snow ball in the shape of a perfect sphere melts at a rate of 4 cm \/min. How fast is the surface area changing when the radius of the sphere is 7 cm? [Hint: the volume and surface area of a sphere of radius are given by the formulas , .]     We'll start with the relations relating the variables and differentiate them with respect to the time to get equations relating the rates of change. We know the values (negative because the ball is melting, so volume decreases) and , and we want to solve for . Plugging the values in the equations relating the rates gives Using the first equation, we can solve for to get . Using this in the second equation gives   "
},
{
  "id": "ws-3-10-ex-8",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Alice walks at 4 ft\/sec towards a building of height 600 ft. At what rate is the viewing angle between Alice and the top of the building changing when Alice is 200 ft away from the building?     We start by drawing a picture and naming the two relevant variables, which are the distance between Alice and the building and the angle between the ground and the line of sight from Alice to the top of the building.   A right triangle: the building of height 600 on the left, the ground of length x from the building to Alice, and the line of sight from Alice to the top of the building, making the angle theta with the ground.    We can use right triangle trigonometry to get a relation between the variables. One possible option would be to use the relation . (Other correct relations will lead to the same final answer.) Differentiating this relation with respect to the time gives We can now plug in the known values and , which gives To solve this for the unknown rate , we'll need to first find . Using the Pythagorean identity, we have So we get   "
},
{
  "id": "ws-3-10-ex-9",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  A 5-foot person is walking toward a 20-foot lamppost at the rate of 6 feet per second. How fast is the length of their shadow (cast by the lamp) changing?     We call the length of the shadow and the distance between the person and the lamppost, see figure below.   Two similar right triangles sharing the tip of the shadow: the person of height 5 at distance l from the tip, the lamppost of height 20 a further distance x away.    Similar triangles give us the relation . Differentiating this relation with respect to gives We can now plug in the information, that is , and solve for . We get   "
},
{
  "id": "ws-3-10-ex-10",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  The legs of an isosceles triangle of base 6 cm are increasing at a rate of 14 cm\/h, causing the vertex angle to decrease. When the legs are 4 cm, how fast is the vertex angle decreasing?    Call the length of the legs of the triangle and the vertex angle, see figure below.   An isosceles triangle with base 6, two legs of length l and the vertex angle alpha at the top; a dashed height from the vertex to the base.    Let us consider the right triangle formed by the height, one of the legs and half of the base of the isosceles triangle, see figure below.   Half of the isosceles triangle: a right triangle with hypotenuse l, base 3 and the angle alpha\/2 at the top.     Then we have the relation . Differentiating with respect to the time gives We can now plug in the information, and in these equations to get We solve for . We have Using this in the second equation, we get   "
},
{
  "id": "ws-3-10-ex-11",
  "level": "2",
  "url": "ws-3-10.html#ws-3-10-ex-11",
  "type": "Worksheet Exercise",
  "number": "11",
  "title": "",
  "body": "  [Advanced] An object moves along the graph of a function . At a certain point, the slope of the graph is and the -coordinate of the object is increasing at the rate of 3 units per second. At that point, how fast is the -coordinate of the object changing?    Differentiating the relation with respect to the time gives We are given the information and . Plugging this in the previous equation gives   "
},
{
  "id": "sec-3-11",
  "level": "1",
  "url": "sec-3-11.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 14: Linearization and Differentials (§3.11)",
  "body": "  Lecture Notes :  Lecture Notes      Estimating values of a function using its linearization  Estimating change in values of a function using its differential       Key idea  The tangent line to at is very close to the graph of if is close to .    The graph of y = f(x) (red) and its tangent line y = L(x) (purple) at the point (a, f(a)); a little to the right, the exact point (x, f(x)) on the curve sits just above the approximation (x, L(x)) on the tangent line.       Linearization   The linearization of centered at is:  linear function whose graph is the tangent line at .       Standard linear approximation centered at      Find the linearization of at and use it to estimate .      Linear approximation:    (Exact value: .)     You try!   Use linear approximation to estimate the following quantities:      Here , .  Reference point : take since 81 is close to 83 and we know , .  So .       Here , . We can take since it is close to and we know the exact values of and . So          Differential   Given a function , its differential  is:  So depends on both and .      Interpretation  If represents a change in , then    The graph of y = f(x) (red) and its tangent line y = L(x) (purple) at a point; a run dx to the right, the change Delta f along the curve (green) is a little larger than the change df along the tangent line (orange).       Estimating change with differentials      Calculate the differential of each function:                   Use differentials to estimate .    Here , , at and .  So     You try!   A mass attached to a spring oscillates. Its position is given by . Use differentials to estimate the displacement from to .     Here we will use and .      Suppose the side of a cube is measured at 2 cm with an error of cm. Use differentials to estimate the propagated error in the computation of the volume.    Let = side length of cube.  Then    In relative terms:      In the example above, suppose we want an error of at most 10% in the measurement of the volume. What is the maximum percentage error that can be made measuring the side?    This time, we know and we want .  We have   The maximum percentage error that can be made in the measurement of the side is .       Suppose you stand 30 ft from a building and calculate the height of the building by measuring the elevation angle to the top. You measure . How accurate must the measurement be to have an error of at most 1% on the height?      A right triangle with horizontal side 30, vertical side h and the angle theta at the left corner.    Know , want .     So   The maximal error that can be made on the measurement of is .     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-3-11",
  "level": "2",
  "url": "sec-3-11.html#obj-3-11",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Estimating values of a function using its linearization  Estimating change in values of a function using its differential   "
},
{
  "id": "def-3-11-linearization",
  "level": "2",
  "url": "sec-3-11.html#def-3-11-linearization",
  "type": "Definition",
  "number": "14.1",
  "title": "Linearization.",
  "body": " Linearization   The linearization of centered at is:  linear function whose graph is the tangent line at .   "
},
{
  "id": "ex-3-11-1",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-1",
  "type": "Example",
  "number": "14.2",
  "title": "",
  "body": "  Find the linearization of at and use it to estimate .      Linear approximation:    (Exact value: .)   "
},
{
  "id": "ex-3-11-2",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-2",
  "type": "Example",
  "number": "14.3",
  "title": "You try!",
  "body": " You try!   Use linear approximation to estimate the following quantities:      Here , .  Reference point : take since 81 is close to 83 and we know , .  So .       Here , . We can take since it is close to and we know the exact values of and . So     "
},
{
  "id": "def-3-11-differential",
  "level": "2",
  "url": "sec-3-11.html#def-3-11-differential",
  "type": "Definition",
  "number": "14.4",
  "title": "Differential.",
  "body": " Differential   Given a function , its differential  is:  So depends on both and .   "
},
{
  "id": "ex-3-11-3",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-3",
  "type": "Example",
  "number": "14.5",
  "title": "",
  "body": "  Calculate the differential of each function:               "
},
{
  "id": "ex-3-11-4",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-4",
  "type": "Example",
  "number": "14.6",
  "title": "",
  "body": "  Use differentials to estimate .    Here , , at and .  So   "
},
{
  "id": "ex-3-11-5",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-5",
  "type": "Example",
  "number": "14.7",
  "title": "You try!",
  "body": " You try!   A mass attached to a spring oscillates. Its position is given by . Use differentials to estimate the displacement from to .     Here we will use and .   "
},
{
  "id": "ex-3-11-6",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-6",
  "type": "Example",
  "number": "14.8",
  "title": "",
  "body": "  Suppose the side of a cube is measured at 2 cm with an error of cm. Use differentials to estimate the propagated error in the computation of the volume.    Let = side length of cube.  Then    In relative terms:   "
},
{
  "id": "ex-3-11-7",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-7",
  "type": "Example",
  "number": "14.9",
  "title": "",
  "body": "  In the example above, suppose we want an error of at most 10% in the measurement of the volume. What is the maximum percentage error that can be made measuring the side?    This time, we know and we want .  We have   The maximum percentage error that can be made in the measurement of the side is .   "
},
{
  "id": "ex-3-11-8",
  "level": "2",
  "url": "sec-3-11.html#ex-3-11-8",
  "type": "Example",
  "number": "14.10",
  "title": "",
  "body": "  Suppose you stand 30 ft from a building and calculate the height of the building by measuring the elevation angle to the top. You measure . How accurate must the measurement be to have an error of at most 1% on the height?      A right triangle with horizontal side 30, vertical side h and the angle theta at the left corner.    Know , want .     So   The maximal error that can be made on the measurement of is .   "
},
{
  "id": "ws-3-11",
  "level": "1",
  "url": "ws-3-11.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 14: Linearization and Differentials (§3.11)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Use a well-chosen linear approximation to estimate the following quantities.       For at , we have and , so Therefore, .        For at , we have and , so . Therefore, .         For at , we have and , so Therefore, .        For at , we have and So . Therefore        For at , we have and , so Therefore, .        For at , we have and . So         For at , we have and . So        For at , we have and so . So It follows that .        For at , we have and so . So        Suppose that is a function such that and . Use a linear approximation to estimate the following quantities.       The linearization of at is . So      [Advanced]    Put . We have and so . Hence the linearization of at is . So        Suppose is a one-to-one differentiable function and that the tangent line to the graph of at has equation .     Calculate and .   We know that the graph of and its tangent line at have the same -value at . So . We also know that is the slope of the tangent line to the graph of at so .      Use linear approximation to estimate .    The linearization of at is , so      Find the linearization of at .   We know , so and So the linearization of at is        Find the differential of the following functions.       .        .        .        .         We have so        .        The volume of a sphere is computed by measuring its diameter.     Suppose that the diameter of the sphere is measured at 5 cm with a precision of 0.2 cm. What is the percentage error propagated in the computation of the volume?    Call the diameter of the sphere. We have . From this we deduce The relative error propagated is which means that the percentage error is .      [Advanced] Suppose that we want a measurement of the volume with an error of at most 1.5%. What is the maximum percentage error that can be made measuring the diameter?   We want to have , so Therefore, the maximum percentage error that can be made measuring the diameter is .     "
},
{
  "id": "ws-3-11-ex-1",
  "level": "2",
  "url": "ws-3-11.html#ws-3-11-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Use a well-chosen linear approximation to estimate the following quantities.       For at , we have and , so Therefore, .        For at , we have and , so . Therefore, .         For at , we have and , so Therefore, .        For at , we have and So . Therefore        For at , we have and , so Therefore, .        For at , we have and . So         For at , we have and . So        For at , we have and so . So It follows that .        For at , we have and so . So    "
},
{
  "id": "ws-3-11-ex-2",
  "level": "2",
  "url": "ws-3-11.html#ws-3-11-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Suppose that is a function such that and . Use a linear approximation to estimate the following quantities.       The linearization of at is . So      [Advanced]    Put . We have and so . Hence the linearization of at is . So    "
},
{
  "id": "ws-3-11-ex-3",
  "level": "2",
  "url": "ws-3-11.html#ws-3-11-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Suppose is a one-to-one differentiable function and that the tangent line to the graph of at has equation .     Calculate and .   We know that the graph of and its tangent line at have the same -value at . So . We also know that is the slope of the tangent line to the graph of at so .      Use linear approximation to estimate .    The linearization of at is , so      Find the linearization of at .   We know , so and So the linearization of at is    "
},
{
  "id": "ws-3-11-ex-4",
  "level": "2",
  "url": "ws-3-11.html#ws-3-11-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the differential of the following functions.       .        .        .        .         We have so        .    "
},
{
  "id": "ws-3-11-ex-5",
  "level": "2",
  "url": "ws-3-11.html#ws-3-11-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  The volume of a sphere is computed by measuring its diameter.     Suppose that the diameter of the sphere is measured at 5 cm with a precision of 0.2 cm. What is the percentage error propagated in the computation of the volume?    Call the diameter of the sphere. We have . From this we deduce The relative error propagated is which means that the percentage error is .      [Advanced] Suppose that we want a measurement of the volume with an error of at most 1.5%. What is the maximum percentage error that can be made measuring the diameter?   We want to have , so Therefore, the maximum percentage error that can be made measuring the diameter is .    "
},
{
  "id": "exam-2-guide",
  "level": "1",
  "url": "exam-2-guide.html",
  "type": "Section",
  "number": "",
  "title": "Midterm Exam 2: Study Guide",
  "body": " Midterm Exam 2: Study Guide  Study Guide     Midterm Exam 2 covers textbook Sections 3.3 3.10:  :  :  :  :  :    Important things to know    Everything included in the Study Guide for Midterm Exam 1 .  If is the position of an object moving on an axis, then the velocity  and the acceleration  are   The rules for standard derivatives.                       The rules for combining derivatives.    Sum Rule:  Constant Multiple Rule: , ( constant)  Product Rule:  Quotient Rule:  Chain Rule:  Inverse Function Rule:     For related rates problems, you should know the following geometric formulas:   Area of a triangle of height and base :  For a rectangle of dimensions : the area is and the perimeter is .  For a rectangular cuboid of dimensions : the surface area is and the volume is .   For other shapes, any geometric formulas needed would be given.     "
},
{
  "id": "exam-2-practice",
  "level": "1",
  "url": "exam-2-practice.html",
  "type": "Exercises",
  "number": "",
  "title": "Midterm Exam 2: Practice Problems",
  "body": " Midterm Exam 2: Practice Problems  Practice Problems      A graph of is shown below. Use this graph to answer the questions below.   Graph of y = h(x) on a grid from x = 0 to 10: from an open circle at (0, 1) the line y = 1 - x down to (3, -2); a segment up to (4, 3), then down to a filled dot at (6, -1); from an open circle at (6, -2) a horizontal segment to (7, -2); then the parabola y = (x - 8)^2 - 3 through its minimum (8, -3) to an open circle at (9, -2), with a filled dot at (9, -3), and on up to an open circle at (10, 1).       Find the values of in the interval at which is not differentiable.     Answer:  Here's why: , and are corners, and a function is not differentiable at a corner, since the function has different slopes on either side of the corner. E.g., the function shown approaches from the left with a slope of and the right with a slope of , so it has no tangent line at .  is not continuous at and , and a function cannot be differentiable at if it is discontinuous at . (See Theorem 1 in the textbook.)  If you said is not differentiable at , this is incorrect because it is clear from the graph that the tangent line at is horizontal, so and, therefore, exists.  If you said is not differentiable at or , these are incorrect because they are outside the interval ( ) that the question asks about.      Evaluate , , and .    Remember that gives the -value on the graph of at , and gives the slope of the tangent line to the graph of at . With this in mind, we see that        Compute the derivative of the following functions.       Rewrite as . Then Note: If you thought the derivative of is , you're not alone, but is a constant, so its derivative is zero.         We apply the Product Rule along with the Chain Rule to find        Using the Chain Rule, we find        Computing the derivative will require multiple applications of the Chain Rule. We observe        The Product and Chain Rules yield          Recall that the change of base formula says that , so . (Or you can directly use the rule for the derivative of given in the Study Guide .) Using the Chain Rule, we see Note: you will need to use the change of base formula (given above) to see how the derivative simplifies.        The difficulty in this problem is understanding what functions are inside what other functions. It helps to rewrite the nesting of functions in a more explicit form: Now, apply the Chain Rule repeatedly, working layer by layer from the outside toward the inside:         By the Chain Rule, : Quotient Rule. Evaluate derivatives. Derivative of 7 is 0, and derivative of is .        By the Chain Rule, derivative of is , and derivative of is .         This is a composite function, and it's easier to see what is wrapped inside of what if we rewrite as . So this is sine, wrapped inside a cosine, wrapped inside a fifth power. Using the Chain Rule, we start from the outside and work toward the inside: Derivative of is times the derivative of . Derivative of is times the derivative of . Derivative of is . There are several different ways to write the correct answer. The answers in the boxes are two of the most popular ways.        Find where .      Use Product Rule on . Evaluate derivatives using the Chain Rule. Substitute actual values of and . If you don't remember them, you could figure them out from and .       Find an equation of the line tangent to the graph of when .      We begin by finding using the Quotient Rule: The slope of the tangent line is and the point on the line is . Hence the tangent line has equation       Find the -values of all points on the graph of where the tangent line is parallel to the line .    Recall that two lines are parallel when their slopes are equal. Since the slope of the line is and the slope of the tangent line to the graph of at is , we must solve . We start by calculating using the Chain Rule: We now solve the equation : Divide by 2 and bring all terms to the same side. Before we give our conclusion, we need to check if these solutions are in the domain of the function . Remember that the inside of a logarithm must be positive. Notice that  is positive, so is in the domain of ,  is negative, so is not in the domain of .  In conclusion the only -value where the tangent line to the graph of meets the specified condition is .       Consider the curves and . Find constants and so that the same line is tangent to both curves at .     In order for two curves to have the same tangent line at , two things have to be true:  The curves must intersect at  The curves must have the same slope at  The first condition means the functions are equal at : The second condition means the derivatives are equal. Since and , this means: This gives us a system of equations in ( and ) (two equations and two unknowns): To solve the system substitute one equation into the other. In this case, substitute into equation (1), yielding , or . Answer: .       Find constants , , and so that the graph of the parabola passes through the point and has a tangent line with a slope of at the point .    First, observe that . Then, note that there are three separate conditions given in the problem statement, which translate to three equations. These conditions are:  The point is on the parabola, which means when . Therefore, , or, more simply .  The point is on the parabola, which means when . Therefore, , or .  , or , or .   Since , substitute this fact into the second equation, which means the last two equations are:   This leaves two equations and two unknowns. The second of the two equations written above implies , so we substitute this expression for into the first equation, resulting in: Therefore, .  The answer is: , , .       Suppose , , and . You may assume both and are invertible.     Find an equation of the line tangent to at .   The problem statement shows that the graph of has the point and its tangent line slope at that point is . Therefore, an equation (in point-slope form, which is the preferred way to answer such questions) is:      Find an equation of the line tangent to at .    Since has point with a tangent slope of , the Derivative Rule for Inverses shows that has point with a tangent slope of . (Switch the and coordinates, and use the reciprocal of the slope. See Theorem 3 and Fig. 3.36 in the textbook.) Therefore, an equation for the tangent line is:      Find an equation of the tangent line to at .   We need to calculate and . First, observe that Using the Product Rule , so So the graph of has the point and its tangent line at that point has slope . Therefore, an equation of that tangent line is      Find an equation of the line tangent to at .   We determined in part (c) that and . Therefore, has point with tangent slope 36, so has point with tangent slope . Therefore, an equation of the line tangent to at is         Find where .    Use implicit differentiation: Differentiate with respect to . Note that is a product, so differentiating requires the Product Rule. Put everything with a factor of on one side of the equation, everything else on the other. Divide through by . Optionally, you can multiply by to put in simpler form. But either boxed answer is correct.      Find the point(s) on the curve defined by where the line tangent to the curve is horizontal.   The tangent line is horizontal where , which for the derivative found in part (a) occurs where the numerator is 0. So: Then solve for by substitution for in the original equation: Since we know that the horizontal tangents occur where (see above), when , and when . Therefore, the points are:         Find equations of all lines tangent to the graph of that are perpendicular to the line .    Lines that are perpendicular to the line must have slope (since the line has slope ). Since tangent lines have slope given by , we must have . By implicit differentiation, we compute the following expression for : Substituting the condition back into the equation for the curve yields or . This gives and . The corresponding points are then and . The equations for the tangent lines are then and       Calculate the derivative of each function below. Use logarithmic differentiation when appropriate, and give the derivative in terms of only.        When the variable appears in both the base and the exponent of a function, the derivative has to be found by logarithmic differentiation: Differentiate both sides, using Chain Rule on left and Product Rule on right. Note that is more convenient to write than ; in this question, either notation is fine. Evaluate derivatives. Note the use of the Chain Rule in finding the derivative of . Move to the right side of the equation. Replace with its original expression in , since the question requires that the derivative be stated entirely in terms of .        We will again use the technique of logarithmic differentiation. When we apply the natural logarithm to both sides of the equation for we have Next we use implicit differentiation with respect to to obtain a formula for :          The figure below shows the velocity of a particle moving on a horizontal coordinate line for the time interval seconds. In the coordinate line in which the particle moves, the positive direction is to the right . Distance is measured in meters.   Graph titled Velocity as a Function of Time: v against t on a grid with t from 0 to 12 and v from -5 to 3. Line segments join (0, 1), (2, 0), (3, 0), (5, 2), (8, -4), (10, -4) and (12, 0).       When is the particle moving to the right?   Since right is defined as the positive direction (see the problem statement), the particle is moving to the right when the velocity is positive:      When is the particle stationary for more than an instant?    The particle is stationary when its velocity is zero. This occurs on , at and , but the question is when the particle is stationary for more than an instant . and are instants in time, so they are not responsive to the question. The answer is:      When is the particle moving at its greatest speed?   Speed is the absolute value of velocity, so the greatest speed is achieved when , which occurs on:      When is the particle's acceleration negative?   Acceleration is the derivative of velocity. The derivative gives the slope of a function, so acceleration is negative when the slope of the graph shown is negative, which occurs on:  If you're wondering about how we treat the endpoints: Technically, is differentiable at because, when a function's domain is a closed interval , its derivative at an endpoint is equal to its one-sided derivative. As to the points , and , note that is not differentiable at those points (they are corners) so the acceleration (the derivative of velocity) is undefined at those points; this is why they are excluded from the intervals of negative acceleration.      What is the particle's exact acceleration at ?   As noted above, acceleration is the derivative of velocity, so it is the slope of the function shown. Around , the function is a straight line segment with a slope of (choose any two points on the line segment, such as and and use the slope formula). Therefore, the acceleration is .      What is the particle's average acceleration on the interval ?   Acceleration is the rate of change of velocity. The derivative gives the instantaneous rate of change. The average rate of change of a function over an interval is . Since the function shown is , the average rate of change over the interval is Note that acceleration is a synonym for rate of change in velocity . Therefore, average rate of change of means average acceleration.        The function , , gives the position of an object moving along the axis as a function of time (in sec). Assume the motion is horizontal. Use in parts (a)–(d).     Compute and .   The velocity and the acceleration are found to be      When is the object momentarily at rest?   The object is momentarily at rest when . We can factor so the object is at rest when and .      When does the object move to the left? When does the object move to the right?   The object will move to the left when the velocity is negative and will move to the right when the velocity is positive. From the factored expression , we conclude that the object is moving to the right on . The object is moving left on the interval .      When does the object change direction?    From part (c), the object changes from right to left at and then changes from left to right at .        Let be a function so that the line tangent to the graph of at is . Use this information in parts (a)–(c) below.     Find and .   The tangent line to the graph of at passes through the point . So we can find using the -value on the given line , which gives The tangent line to the graph of at has slope . So we can find by finding the slope of the given line . We see      Let . Calculate .   Using the Chain Rule, we have So      Let . Calculate .   Calculating requires the Product Rule and the Chain Rule: Using and , we get        Find the value of if and .    We see that is given by Substituting yields       If and , find when .    We take the derivative with respect to on both sides of the equation , remembering that both and are functions of : Use the Chain Rule to differentiate with respect to . We now substitute in the given values of and to obtain         A closed rectangular box has a height of meters (m). The box is shrinking in such a way that at any given time, its depth is 2 times its height and its width is 5 times its height, as shown. The surface area of the box is decreasing at a constant rate of 3 m per minute. At what rate is the volume of the box changing when the height of the box ( ) is 2 m? (Hint: Start by writing formulas in terms of for the surface area ( ) and volume ( ) of the box.)   A box drawn in perspective: the front face is 5x wide and x high, and the side going back is 2x deep.      Start by writing the formulas for the surface area ( ) and volume ( ) of the box.  The volume of the box is . The surface area of the box is the sum of the areas of all six of its sides: So and .  The question is asking for . From the equation for above, we see that The problem doesn't tell us what is, but it does tell us that (in other words, change in surface area ( ) per change in time ( ) is m per minute negative because the surface area is decreasing). So we need to write in terms of : Now we substitute the equation for into equation (1) from above: The problem asks at what rate the volume is changing when the height of the box is 2 m, so we substitute and into the last equation, yielding: Note that the answer is negative because the volume of the box is decreasing.         A rope is attached to the bottom of a hot-air balloon that is floating above a flat field. If the angle of the rope to the ground remains radians and the rope is pulled in at 3 ft\/sec, how quickly is the elevation of the balloon decreasing when the balloon is 27 ft above the ground?  Be sure you define any variables used, draw an appropriate picture, use calculus to justify your answer, and report your answer in a sentence with appropriate units.    The balloon, the rope, and the elevation of the balloon are sketched below.   A right triangle: the rope is the hypotenuse z from the ground up to a hot-air balloon, the vertical side y is the elevation of the balloon, and the angle between the rope and the ground is pi\/6.    The variables in the picture have the following meanings: denotes the length of the rope that connects the balloon to the ground and is the elevation of the balloon. We are told that We are asked to find  Since the angle of the rope with the ground remains constant, we see that the following equation holds true as time varies: Using implicit differentiation with respect to gives Thus we see We may conclude that the elevation of the balloon is decreasing at a rate of ft\/sec when the balloon is 27 ft above the ground.         Water leaks out of a large conical tank at the rate of 12 per minute. The tank has a height of 10 feet and a radius of 5 feet. The water is also shaped like a cone, and it has a radius of feet and a height of feet. Please see the figure below. [Hint: The volume of a cone of radius and height is given by .]   A cone standing on its vertex, 10 ft high with top radius 5 ft, shaded dark; inside it, a smaller lighter cone of water with height h and radius r.       What is the value of ? Your answer should be a number, not a formula.        Use similar triangles to write in terms of .   .      At what rate is the height of the water changing when the height is 8 ft? Use correct units in your answer.    We know that and , so . Differentiating this relation with respect to the time gives We now plug in the known values and and solve for . We get          A ladder of length 20 ft is leaning against a wall (see figure below). The top of the ladder is sliding down the wall at a constant rate of 3 ft\/sec.   A ladder of length L leaning against a vertical wall: its foot is at distance x from the wall and its top at height y. The angle between the wall and the ladder is theta sub 1, and the angle between the ground and the ladder is theta sub 2.      Determine if the following quantities are negative, positive or zero.           is .  is .  is .  is .  is .  is .       At the instant when the top of the ladder is 12 ft above the ground, find the rate at which the bottom of the ladder slides away from the wall.   We know that is a constant (the length of the ladder does not change). The relation between the variables and is given by the Pythagorean identity Differentiating this relation with respect to the time gives We now substitute the known values and . This gives We want to solve this for . We start by finding using the first relation and we get Using this in the second relation gives      At the instant when the bottom of the ladder is 10 ft away from the wall, find the rate at which the angle between the ladder and the ground changes.   We want to find and we know , so we'll start by finding a relation between and . We use trigonometry for this: Differentiating this with respect to gives We know the values and . From this, we deduce So          A spherical iron ball 10 in. in diameter is coated with a layer of ice of uniform thickness. If the ice melts at a rate of 14 in \/min, how fast is the thickness of the ice decreasing when it is 4 in thick? How fast is the outer surface area of the ice decreasing?  Be sure you define any variables used, draw an appropriate picture, use calculus to justify your answer, and report your answer in a sentence with appropriate units.    The sphere and the ice layer can be depicted as in the sketch below:   Two concentric spheres: the inner iron ball has radius 5 inches, and the ice layer between the inner and the outer sphere has thickness x, marked in blue along a radius.   Let represent the thickness of the ice, let represent the volume of the ice, and let represent the outer surface area of the ice. We are told that and we are tasked with finding and .    Notice that the volume of the ice is given by Thus We see that The thickness of the ice is decreasing at a rate of when the ice is 4 inches thick.  Since the radius of the sphere + ice is , the surface area of the ice is computed by Hence . Notice that The outer surface area of ice is decreasing at a rate of when the ice is 4 inches thick.        If , which of the following statements is (are) true?  exists  is continuous at  is differentiable at    I only  I and II only  I, II, and III  III only  None of the statements are true     Correct answer: A.   Therefore, has a limit as . But since , is not continuous at , and a function cannot be differentiable at a point where it is not continuous. Therefore, I is true but II and III are not.  The last point bears repeating: A function cannot be differentiable at a point unless it is also continuous at that point.       If , which of the following statements is (are) true?  is differentiable at  is continuous at  is differentiable at    I only  I and II only  I and III only  I, II and III  III only     Correct answer: A.  is continuous at since and . Therefore, it is also differentiable at  if the derivatives match at when calculating from both the left and the right. To the left of , is a line with a slope of , so its derivative is . To the right of , , whose derivative is . Substituting gives . So the derivative of at exists, and statement I is true.  has a jump discontinuity at : (Substituting into and yields and , respectively.) Therefore, II is false. Since a function must be continuous at a point in order to be differentiable at that point, III is false as well.  If you thought that III is true, it is probably because you calculated the derivatives from the left and right of and found that they are both . This would make the function differentiable at if it were also continuous at . But the following point is crucial: A function cannot be differentiable at a point unless it is also continuous at that point.       If , which pair of constants and make differentiable at .  ,  ,  ,    I only  I and II only  II only  III only  I, II, and III     Correct answer: C.  In choice I, the function is and to the left and right of , so it has a jump discontinuity. (Substituting yields on the left and on the right.) Since a function must be continuous at a point in order to be differentiable at that point, choice I does not make differentiable at .  In choice II the function is on the left and on the right. Substituting into either equation yields , so is continuous at . Moreover, to the left of , is a line with a slope of so its derivative is 5. To the right of , has the derivative . Substituting yields . Therefore, does have a derivative at with the constants in choice II.   In choice III, the function is the constant on the left of , and on the right. Substituting into either expression yields , so is continuous at . But on the left, is a constant, whose derivative is , and on the right, the derivative is , which equals at . Since the derivatives do not match on the left and right, is not differentiable at with the constants in choice III.        For questions  and are differentiable functions that have the values shown in the table:         0 2 1 5  1 3 2 3  2 5 3 1  3 10 4 0       If , then      2      Correct answer: C.  By the Chain Rule, . Therefore, .       If , then   4    10  Cannot be determined from the information given     Correct answer: C.   By the Chain Rule, Therefore,       If , then           Correct answer: B.  Since is the inverse function of , by the rule for derivatives of inverse functions, . Since , by definition . (This is what it means for functions to be inverses of each other: if , then .) Therefore .  Another way to think about this problem is geometrically. If is on the graph of with tangent slope , then is on the graph of with tangent slope . In this case, the point is on the graph of with tangent slope , so is on the graph of with tangent slope .        If and , find when .          Correct answer: E.  Start with . Then  Therefore , which, at is .         The graph below shows a function . At which of the following points is  not differentiable:   Graph of y = f(x) on a grid from 0 to 6: a line from (0, 0) up to (2, 4) with an open circle at (1, 2) and a filled dot at (1, 3); a line from (2, 4) down to an open circle at (4, 3); then a line from (4, 2) down to (6, 1).          I only  II only  I and II only  I and III only  I, II and III     Correct answer: E.  is not continuous at and , and therefore cannot be differentiable at either of those points. has a corner at , so it has no tangent line there and is not differentiable at that point.  Regarding : observe that the slope of the line from the left is 2, and the slope of the line from the right is (count grid marks to see that these are the slopes). When two different slopes meet at the same point, there can be no derivative at that point.    "
},
{
  "id": "exam-2-pp-1",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-1",
  "type": "Exercise",
  "number": "1",
  "title": "",
  "body": "  A graph of is shown below. Use this graph to answer the questions below.   Graph of y = h(x) on a grid from x = 0 to 10: from an open circle at (0, 1) the line y = 1 - x down to (3, -2); a segment up to (4, 3), then down to a filled dot at (6, -1); from an open circle at (6, -2) a horizontal segment to (7, -2); then the parabola y = (x - 8)^2 - 3 through its minimum (8, -3) to an open circle at (9, -2), with a filled dot at (9, -3), and on up to an open circle at (10, 1).       Find the values of in the interval at which is not differentiable.     Answer:  Here's why: , and are corners, and a function is not differentiable at a corner, since the function has different slopes on either side of the corner. E.g., the function shown approaches from the left with a slope of and the right with a slope of , so it has no tangent line at .  is not continuous at and , and a function cannot be differentiable at if it is discontinuous at . (See Theorem 1 in the textbook.)  If you said is not differentiable at , this is incorrect because it is clear from the graph that the tangent line at is horizontal, so and, therefore, exists.  If you said is not differentiable at or , these are incorrect because they are outside the interval ( ) that the question asks about.      Evaluate , , and .    Remember that gives the -value on the graph of at , and gives the slope of the tangent line to the graph of at . With this in mind, we see that    "
},
{
  "id": "exam-2-pp-2",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-2",
  "type": "Exercise",
  "number": "2",
  "title": "",
  "body": "  Compute the derivative of the following functions.       Rewrite as . Then Note: If you thought the derivative of is , you're not alone, but is a constant, so its derivative is zero.         We apply the Product Rule along with the Chain Rule to find        Using the Chain Rule, we find        Computing the derivative will require multiple applications of the Chain Rule. We observe        The Product and Chain Rules yield          Recall that the change of base formula says that , so . (Or you can directly use the rule for the derivative of given in the Study Guide .) Using the Chain Rule, we see Note: you will need to use the change of base formula (given above) to see how the derivative simplifies.        The difficulty in this problem is understanding what functions are inside what other functions. It helps to rewrite the nesting of functions in a more explicit form: Now, apply the Chain Rule repeatedly, working layer by layer from the outside toward the inside:         By the Chain Rule, : Quotient Rule. Evaluate derivatives. Derivative of 7 is 0, and derivative of is .        By the Chain Rule, derivative of is , and derivative of is .         This is a composite function, and it's easier to see what is wrapped inside of what if we rewrite as . So this is sine, wrapped inside a cosine, wrapped inside a fifth power. Using the Chain Rule, we start from the outside and work toward the inside: Derivative of is times the derivative of . Derivative of is times the derivative of . Derivative of is . There are several different ways to write the correct answer. The answers in the boxes are two of the most popular ways.    "
},
{
  "id": "exam-2-pp-3",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-3",
  "type": "Exercise",
  "number": "3",
  "title": "",
  "body": "  Find where .      Use Product Rule on . Evaluate derivatives using the Chain Rule. Substitute actual values of and . If you don't remember them, you could figure them out from and .   "
},
{
  "id": "exam-2-pp-4",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-4",
  "type": "Exercise",
  "number": "4",
  "title": "",
  "body": "  Find an equation of the line tangent to the graph of when .      We begin by finding using the Quotient Rule: The slope of the tangent line is and the point on the line is . Hence the tangent line has equation   "
},
{
  "id": "exam-2-pp-5",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-5",
  "type": "Exercise",
  "number": "5",
  "title": "",
  "body": "  Find the -values of all points on the graph of where the tangent line is parallel to the line .    Recall that two lines are parallel when their slopes are equal. Since the slope of the line is and the slope of the tangent line to the graph of at is , we must solve . We start by calculating using the Chain Rule: We now solve the equation : Divide by 2 and bring all terms to the same side. Before we give our conclusion, we need to check if these solutions are in the domain of the function . Remember that the inside of a logarithm must be positive. Notice that  is positive, so is in the domain of ,  is negative, so is not in the domain of .  In conclusion the only -value where the tangent line to the graph of meets the specified condition is .   "
},
{
  "id": "exam-2-pp-6",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-6",
  "type": "Exercise",
  "number": "6",
  "title": "",
  "body": "  Consider the curves and . Find constants and so that the same line is tangent to both curves at .     In order for two curves to have the same tangent line at , two things have to be true:  The curves must intersect at  The curves must have the same slope at  The first condition means the functions are equal at : The second condition means the derivatives are equal. Since and , this means: This gives us a system of equations in ( and ) (two equations and two unknowns): To solve the system substitute one equation into the other. In this case, substitute into equation (1), yielding , or . Answer: .   "
},
{
  "id": "exam-2-pp-7",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-7",
  "type": "Exercise",
  "number": "7",
  "title": "",
  "body": "  Find constants , , and so that the graph of the parabola passes through the point and has a tangent line with a slope of at the point .    First, observe that . Then, note that there are three separate conditions given in the problem statement, which translate to three equations. These conditions are:  The point is on the parabola, which means when . Therefore, , or, more simply .  The point is on the parabola, which means when . Therefore, , or .  , or , or .   Since , substitute this fact into the second equation, which means the last two equations are:   This leaves two equations and two unknowns. The second of the two equations written above implies , so we substitute this expression for into the first equation, resulting in: Therefore, .  The answer is: , , .   "
},
{
  "id": "exam-2-pp-8",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-8",
  "type": "Exercise",
  "number": "8",
  "title": "",
  "body": "  Suppose , , and . You may assume both and are invertible.     Find an equation of the line tangent to at .   The problem statement shows that the graph of has the point and its tangent line slope at that point is . Therefore, an equation (in point-slope form, which is the preferred way to answer such questions) is:      Find an equation of the line tangent to at .    Since has point with a tangent slope of , the Derivative Rule for Inverses shows that has point with a tangent slope of . (Switch the and coordinates, and use the reciprocal of the slope. See Theorem 3 and Fig. 3.36 in the textbook.) Therefore, an equation for the tangent line is:      Find an equation of the tangent line to at .   We need to calculate and . First, observe that Using the Product Rule , so So the graph of has the point and its tangent line at that point has slope . Therefore, an equation of that tangent line is      Find an equation of the line tangent to at .   We determined in part (c) that and . Therefore, has point with tangent slope 36, so has point with tangent slope . Therefore, an equation of the line tangent to at is    "
},
{
  "id": "exam-2-pp-9",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-9",
  "type": "Exercise",
  "number": "9",
  "title": "",
  "body": "   Find where .    Use implicit differentiation: Differentiate with respect to . Note that is a product, so differentiating requires the Product Rule. Put everything with a factor of on one side of the equation, everything else on the other. Divide through by . Optionally, you can multiply by to put in simpler form. But either boxed answer is correct.      Find the point(s) on the curve defined by where the line tangent to the curve is horizontal.   The tangent line is horizontal where , which for the derivative found in part (a) occurs where the numerator is 0. So: Then solve for by substitution for in the original equation: Since we know that the horizontal tangents occur where (see above), when , and when . Therefore, the points are:    "
},
{
  "id": "exam-2-pp-10",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-10",
  "type": "Exercise",
  "number": "10",
  "title": "",
  "body": "   Find equations of all lines tangent to the graph of that are perpendicular to the line .    Lines that are perpendicular to the line must have slope (since the line has slope ). Since tangent lines have slope given by , we must have . By implicit differentiation, we compute the following expression for : Substituting the condition back into the equation for the curve yields or . This gives and . The corresponding points are then and . The equations for the tangent lines are then and   "
},
{
  "id": "exam-2-pp-11",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-11",
  "type": "Exercise",
  "number": "11",
  "title": "",
  "body": "  Calculate the derivative of each function below. Use logarithmic differentiation when appropriate, and give the derivative in terms of only.        When the variable appears in both the base and the exponent of a function, the derivative has to be found by logarithmic differentiation: Differentiate both sides, using Chain Rule on left and Product Rule on right. Note that is more convenient to write than ; in this question, either notation is fine. Evaluate derivatives. Note the use of the Chain Rule in finding the derivative of . Move to the right side of the equation. Replace with its original expression in , since the question requires that the derivative be stated entirely in terms of .        We will again use the technique of logarithmic differentiation. When we apply the natural logarithm to both sides of the equation for we have Next we use implicit differentiation with respect to to obtain a formula for :    "
},
{
  "id": "exam-2-pp-12",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-12",
  "type": "Exercise",
  "number": "12",
  "title": "",
  "body": "  The figure below shows the velocity of a particle moving on a horizontal coordinate line for the time interval seconds. In the coordinate line in which the particle moves, the positive direction is to the right . Distance is measured in meters.   Graph titled Velocity as a Function of Time: v against t on a grid with t from 0 to 12 and v from -5 to 3. Line segments join (0, 1), (2, 0), (3, 0), (5, 2), (8, -4), (10, -4) and (12, 0).       When is the particle moving to the right?   Since right is defined as the positive direction (see the problem statement), the particle is moving to the right when the velocity is positive:      When is the particle stationary for more than an instant?    The particle is stationary when its velocity is zero. This occurs on , at and , but the question is when the particle is stationary for more than an instant . and are instants in time, so they are not responsive to the question. The answer is:      When is the particle moving at its greatest speed?   Speed is the absolute value of velocity, so the greatest speed is achieved when , which occurs on:      When is the particle's acceleration negative?   Acceleration is the derivative of velocity. The derivative gives the slope of a function, so acceleration is negative when the slope of the graph shown is negative, which occurs on:  If you're wondering about how we treat the endpoints: Technically, is differentiable at because, when a function's domain is a closed interval , its derivative at an endpoint is equal to its one-sided derivative. As to the points , and , note that is not differentiable at those points (they are corners) so the acceleration (the derivative of velocity) is undefined at those points; this is why they are excluded from the intervals of negative acceleration.      What is the particle's exact acceleration at ?   As noted above, acceleration is the derivative of velocity, so it is the slope of the function shown. Around , the function is a straight line segment with a slope of (choose any two points on the line segment, such as and and use the slope formula). Therefore, the acceleration is .      What is the particle's average acceleration on the interval ?   Acceleration is the rate of change of velocity. The derivative gives the instantaneous rate of change. The average rate of change of a function over an interval is . Since the function shown is , the average rate of change over the interval is Note that acceleration is a synonym for rate of change in velocity . Therefore, average rate of change of means average acceleration.    "
},
{
  "id": "exam-2-pp-13",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-13",
  "type": "Exercise",
  "number": "13",
  "title": "",
  "body": "  The function , , gives the position of an object moving along the axis as a function of time (in sec). Assume the motion is horizontal. Use in parts (a)–(d).     Compute and .   The velocity and the acceleration are found to be      When is the object momentarily at rest?   The object is momentarily at rest when . We can factor so the object is at rest when and .      When does the object move to the left? When does the object move to the right?   The object will move to the left when the velocity is negative and will move to the right when the velocity is positive. From the factored expression , we conclude that the object is moving to the right on . The object is moving left on the interval .      When does the object change direction?    From part (c), the object changes from right to left at and then changes from left to right at .    "
},
{
  "id": "exam-2-pp-14",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-14",
  "type": "Exercise",
  "number": "14",
  "title": "",
  "body": "  Let be a function so that the line tangent to the graph of at is . Use this information in parts (a)–(c) below.     Find and .   The tangent line to the graph of at passes through the point . So we can find using the -value on the given line , which gives The tangent line to the graph of at has slope . So we can find by finding the slope of the given line . We see      Let . Calculate .   Using the Chain Rule, we have So      Let . Calculate .   Calculating requires the Product Rule and the Chain Rule: Using and , we get    "
},
{
  "id": "exam-2-pp-15",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-15",
  "type": "Exercise",
  "number": "15",
  "title": "",
  "body": "  Find the value of if and .    We see that is given by Substituting yields   "
},
{
  "id": "exam-2-pp-16",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-16",
  "type": "Exercise",
  "number": "16",
  "title": "",
  "body": "  If and , find when .    We take the derivative with respect to on both sides of the equation , remembering that both and are functions of : Use the Chain Rule to differentiate with respect to . We now substitute in the given values of and to obtain   "
},
{
  "id": "exam-2-pp-17",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-17",
  "type": "Exercise",
  "number": "17",
  "title": "",
  "body": "   A closed rectangular box has a height of meters (m). The box is shrinking in such a way that at any given time, its depth is 2 times its height and its width is 5 times its height, as shown. The surface area of the box is decreasing at a constant rate of 3 m per minute. At what rate is the volume of the box changing when the height of the box ( ) is 2 m? (Hint: Start by writing formulas in terms of for the surface area ( ) and volume ( ) of the box.)   A box drawn in perspective: the front face is 5x wide and x high, and the side going back is 2x deep.      Start by writing the formulas for the surface area ( ) and volume ( ) of the box.  The volume of the box is . The surface area of the box is the sum of the areas of all six of its sides: So and .  The question is asking for . From the equation for above, we see that The problem doesn't tell us what is, but it does tell us that (in other words, change in surface area ( ) per change in time ( ) is m per minute negative because the surface area is decreasing). So we need to write in terms of : Now we substitute the equation for into equation (1) from above: The problem asks at what rate the volume is changing when the height of the box is 2 m, so we substitute and into the last equation, yielding: Note that the answer is negative because the volume of the box is decreasing.   "
},
{
  "id": "exam-2-pp-18",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-18",
  "type": "Exercise",
  "number": "18",
  "title": "",
  "body": "  A rope is attached to the bottom of a hot-air balloon that is floating above a flat field. If the angle of the rope to the ground remains radians and the rope is pulled in at 3 ft\/sec, how quickly is the elevation of the balloon decreasing when the balloon is 27 ft above the ground?  Be sure you define any variables used, draw an appropriate picture, use calculus to justify your answer, and report your answer in a sentence with appropriate units.    The balloon, the rope, and the elevation of the balloon are sketched below.   A right triangle: the rope is the hypotenuse z from the ground up to a hot-air balloon, the vertical side y is the elevation of the balloon, and the angle between the rope and the ground is pi\/6.    The variables in the picture have the following meanings: denotes the length of the rope that connects the balloon to the ground and is the elevation of the balloon. We are told that We are asked to find  Since the angle of the rope with the ground remains constant, we see that the following equation holds true as time varies: Using implicit differentiation with respect to gives Thus we see We may conclude that the elevation of the balloon is decreasing at a rate of ft\/sec when the balloon is 27 ft above the ground.   "
},
{
  "id": "exam-2-pp-19",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-19",
  "type": "Exercise",
  "number": "19",
  "title": "",
  "body": "  Water leaks out of a large conical tank at the rate of 12 per minute. The tank has a height of 10 feet and a radius of 5 feet. The water is also shaped like a cone, and it has a radius of feet and a height of feet. Please see the figure below. [Hint: The volume of a cone of radius and height is given by .]   A cone standing on its vertex, 10 ft high with top radius 5 ft, shaded dark; inside it, a smaller lighter cone of water with height h and radius r.       What is the value of ? Your answer should be a number, not a formula.        Use similar triangles to write in terms of .   .      At what rate is the height of the water changing when the height is 8 ft? Use correct units in your answer.    We know that and , so . Differentiating this relation with respect to the time gives We now plug in the known values and and solve for . We get    "
},
{
  "id": "exam-2-pp-20",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-20",
  "type": "Exercise",
  "number": "20",
  "title": "",
  "body": "  A ladder of length 20 ft is leaning against a wall (see figure below). The top of the ladder is sliding down the wall at a constant rate of 3 ft\/sec.   A ladder of length L leaning against a vertical wall: its foot is at distance x from the wall and its top at height y. The angle between the wall and the ladder is theta sub 1, and the angle between the ground and the ladder is theta sub 2.      Determine if the following quantities are negative, positive or zero.           is .  is .  is .  is .  is .  is .       At the instant when the top of the ladder is 12 ft above the ground, find the rate at which the bottom of the ladder slides away from the wall.   We know that is a constant (the length of the ladder does not change). The relation between the variables and is given by the Pythagorean identity Differentiating this relation with respect to the time gives We now substitute the known values and . This gives We want to solve this for . We start by finding using the first relation and we get Using this in the second relation gives      At the instant when the bottom of the ladder is 10 ft away from the wall, find the rate at which the angle between the ladder and the ground changes.   We want to find and we know , so we'll start by finding a relation between and . We use trigonometry for this: Differentiating this with respect to gives We know the values and . From this, we deduce So    "
},
{
  "id": "exam-2-pp-21",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-21",
  "type": "Exercise",
  "number": "21",
  "title": "",
  "body": "  A spherical iron ball 10 in. in diameter is coated with a layer of ice of uniform thickness. If the ice melts at a rate of 14 in \/min, how fast is the thickness of the ice decreasing when it is 4 in thick? How fast is the outer surface area of the ice decreasing?  Be sure you define any variables used, draw an appropriate picture, use calculus to justify your answer, and report your answer in a sentence with appropriate units.    The sphere and the ice layer can be depicted as in the sketch below:   Two concentric spheres: the inner iron ball has radius 5 inches, and the ice layer between the inner and the outer sphere has thickness x, marked in blue along a radius.   Let represent the thickness of the ice, let represent the volume of the ice, and let represent the outer surface area of the ice. We are told that and we are tasked with finding and .    Notice that the volume of the ice is given by Thus We see that The thickness of the ice is decreasing at a rate of when the ice is 4 inches thick.  Since the radius of the sphere + ice is , the surface area of the ice is computed by Hence . Notice that The outer surface area of ice is decreasing at a rate of when the ice is 4 inches thick.   "
},
{
  "id": "exam-2-pp-22",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-22",
  "type": "Exercise",
  "number": "22",
  "title": "",
  "body": "  If , which of the following statements is (are) true?  exists  is continuous at  is differentiable at    I only  I and II only  I, II, and III  III only  None of the statements are true     Correct answer: A.   Therefore, has a limit as . But since , is not continuous at , and a function cannot be differentiable at a point where it is not continuous. Therefore, I is true but II and III are not.  The last point bears repeating: A function cannot be differentiable at a point unless it is also continuous at that point.   "
},
{
  "id": "exam-2-pp-23",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-23",
  "type": "Exercise",
  "number": "23",
  "title": "",
  "body": "  If , which of the following statements is (are) true?  is differentiable at  is continuous at  is differentiable at    I only  I and II only  I and III only  I, II and III  III only     Correct answer: A.  is continuous at since and . Therefore, it is also differentiable at  if the derivatives match at when calculating from both the left and the right. To the left of , is a line with a slope of , so its derivative is . To the right of , , whose derivative is . Substituting gives . So the derivative of at exists, and statement I is true.  has a jump discontinuity at : (Substituting into and yields and , respectively.) Therefore, II is false. Since a function must be continuous at a point in order to be differentiable at that point, III is false as well.  If you thought that III is true, it is probably because you calculated the derivatives from the left and right of and found that they are both . This would make the function differentiable at if it were also continuous at . But the following point is crucial: A function cannot be differentiable at a point unless it is also continuous at that point.   "
},
{
  "id": "exam-2-pp-24",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-24",
  "type": "Exercise",
  "number": "24",
  "title": "",
  "body": "  If , which pair of constants and make differentiable at .  ,  ,  ,    I only  I and II only  II only  III only  I, II, and III     Correct answer: C.  In choice I, the function is and to the left and right of , so it has a jump discontinuity. (Substituting yields on the left and on the right.) Since a function must be continuous at a point in order to be differentiable at that point, choice I does not make differentiable at .  In choice II the function is on the left and on the right. Substituting into either equation yields , so is continuous at . Moreover, to the left of , is a line with a slope of so its derivative is 5. To the right of , has the derivative . Substituting yields . Therefore, does have a derivative at with the constants in choice II.   In choice III, the function is the constant on the left of , and on the right. Substituting into either expression yields , so is continuous at . But on the left, is a constant, whose derivative is , and on the right, the derivative is , which equals at . Since the derivatives do not match on the left and right, is not differentiable at with the constants in choice III.   "
},
{
  "id": "exam-2-pp-25",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-25",
  "type": "Exercise",
  "number": "25",
  "title": "",
  "body": "  If , then      2      Correct answer: C.  By the Chain Rule, . Therefore, .   "
},
{
  "id": "exam-2-pp-26",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-26",
  "type": "Exercise",
  "number": "26",
  "title": "",
  "body": "  If , then   4    10  Cannot be determined from the information given     Correct answer: C.   By the Chain Rule, Therefore,   "
},
{
  "id": "exam-2-pp-27",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-27",
  "type": "Exercise",
  "number": "27",
  "title": "",
  "body": "  If , then           Correct answer: B.  Since is the inverse function of , by the rule for derivatives of inverse functions, . Since , by definition . (This is what it means for functions to be inverses of each other: if , then .) Therefore .  Another way to think about this problem is geometrically. If is on the graph of with tangent slope , then is on the graph of with tangent slope . In this case, the point is on the graph of with tangent slope , so is on the graph of with tangent slope .   "
},
{
  "id": "exam-2-pp-28",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-28",
  "type": "Exercise",
  "number": "28",
  "title": "",
  "body": "  If and , find when .          Correct answer: E.  Start with . Then  Therefore , which, at is .   "
},
{
  "id": "exam-2-pp-29",
  "level": "2",
  "url": "exam-2-practice.html#exam-2-pp-29",
  "type": "Exercise",
  "number": "29",
  "title": "",
  "body": "   The graph below shows a function . At which of the following points is  not differentiable:   Graph of y = f(x) on a grid from 0 to 6: a line from (0, 0) up to (2, 4) with an open circle at (1, 2) and a filled dot at (1, 3); a line from (2, 4) down to an open circle at (4, 3); then a line from (4, 2) down to (6, 1).          I only  II only  I and II only  I and III only  I, II and III     Correct answer: E.  is not continuous at and , and therefore cannot be differentiable at either of those points. has a corner at , so it has no tangent line there and is not differentiable at that point.  Regarding : observe that the slope of the line from the left is 2, and the slope of the line from the right is (count grid marks to see that these are the slopes). When two different slopes meet at the same point, there can be no derivative at that point.   "
},
{
  "id": "exam-2-previous",
  "level": "1",
  "url": "exam-2-previous.html",
  "type": "Section",
  "number": "",
  "title": "Midterm Exam 2: Previous Exams",
  "body": " Midterm Exam 2: Previous Exams  Previous Exams      Spring 2026     In parts (a) (d), calculate the derivative. Do not simplify your answers.                       Let . Find an equation of the line tangent to the graph of at . You may give any equivalent form of the equation.    The tangent line to at passes through the point . The slope is So an equation of the tangent line is        Let be the curve defined by the equation .    Find .   We take the derivative on both sides of the equation:     Find the point(s) on the curve where the line tangent to the curve is horizontal.   The tangent line is horizontal where . This gives , so . Plugging this in the equation of the ellipse gives We obtain the points .     Find the point(s) on the curve where the line tangent to the curve is vertical.   The tangent line is vertical when is undefined. This gives , so . Plugging this in the equation of the ellipse gives We obtain the points .         Water is flowing at an unknown rate into a large tank in the shape of a pyramid with a square base. The tank has a height of feet and a base length of feet. The water is also shaped like a pyramid with a height of feet, a base length of feet, and a volume of cubic feet. (See figure below, not to scale.)  [Hint: The volume of a pyramid of base length and height is given by .]   An upside-down pyramid with a square top of side 10 and height 5, partly filled with water: the water forms a smaller upside-down pyramid with top side x and height h.       Use the side view and similar triangles to find a formula for , the volume of the water, entirely in terms of .   Side view: an upside-down triangle with top side 10 and height 5; inside it, a smaller shaded upside-down triangle with top side x and height h.      Similar triangles imply that , so . It follows that     At the moment when , the height of the water is increasing at feet per minute. Find the rate at which the volume is changing at that moment.   Taking the derivative with respect to in the previous relation, we get We have the values and , so we get         A model rocket is shot straight up into the air and falls straight back down to the ground. Its height (in feet) above the ground from the time it is launched to the time it hits the ground is given by the following function: after seconds.    Find a function that gives the velocity of the rocket after seconds.     Find a function that gives the acceleration of the rocket after seconds.     How many seconds does it take for the rocket to hit the ground?  The rocket hits the ground for the value of such that , which gives .    On what time interval is the rocket traveling upward? Give your answer in interval notation.  The rocket is traveling upward when , which gives . In interval notation, this is .         The function shown in the graph below has domain . Use this graph to answer parts (a) (d).  If there is not enough information to answer a question, write NEI.   Graph of f on a grid from x = 0 to 10: a line from an open circle at (0, 3) down to a filled dot at (2, -3); a horizontal segment from an open circle at (2, 4) to (4, 4); then a parabola from (4, 4) down to its lowest point near (7, -3.2) and up to an open circle at (10, 4), with an open circle at (8, -2.4) and a filled dot at (8, 2).      For which values of in the interval is not continuous?  .    For which values of in the interval is not differentiable?     Where is negative? Use interval notation for your answer.     Find the value of .        Let . Find and such that the line is tangent to the graph of at .      None of the above     We want and . This gives , and . Solving this gives , , so the correct choice is .        Let . Find .      None of the above     We use logarithmic differentiation. We have Taking the derivative, we get Hence The correct answer is .       Let be an unknown function, with . Let . Find .  36  8  24  4  None of the above     Using Chain Rule, we have , so . The correct choice is .       Let be a one-to-one function with and . What is ?      It is impossible to tell from the information given.     The Inverse Function Rule says that So the correct choice is .       Consider the function  Which of the following statements is (are) true?  is continuous at .  is differentiable at .  .    II only  II and III only  I only  I and II only  I, II and III      Observe that is continuous at since , and . However, is not differentiable at since if and if . This indicates a corner at (different slope approaching from the left and right). Therefore, the correct answer is .         Spring 2025      For each part, calculate the derivative. Do not simplify your answers.                        Suppose , , and . You may assume that is invertible.    Find an equation of the line tangent to at .     Find an equation of the line tangent to at .     Find an equation of the line tangent to at .   We have and , so Thus the tangent line has equation        Let be the curve defined by the equation .    Find .    We differentiate both sides of the equation with respect to and obtain     Find the point(s) on the curve where the line tangent to the curve is horizontal.    The tangent line is horizontal when , which gives , or . Plugging this back into the equation of the curve gives For we get and for we get . In conclusion, we have found the points        A model rocket is shot straight up into the air and falls straight back down to the ground. Its height (in feet) above the ground from the time it is launched to the time it hits the ground is given by the following function: after seconds.    Find the function that gives the velocity of the rocket and the function that gives the acceleration of the rocket after seconds.  and .    When does the rocket reach its maximum height?     On what time interval is the rocket traveling upward? Give your answer in interval notation.         Let . (Note that is an exponent.) Find . Your final answer should be in terms of only.          Find the constants and so that the function has a tangent line with a slope of at the point .    We need and for the requirement to be satisfied. First, notice that . Then, we calculate So we get the equations From the first equation, we get . Substituting in the second equation gives , so . Then we obtain , so .        The function shown in the graph below has domain . Use this graph to answer the following questions.  If there is not enough information to answer a question, write NEI.   Graph of f on a grid from x = 0 to 10: the parabola y = 4 - (x - 2)^2 from an open circle at (0, 0) up to its vertex (2, 4) and down to (5, -5), with an open circle at (1, 3) and a filled dot at (1, -2); then a line from (5, -5) up to an open circle at (8, 2.5); a filled dot at (8, 5) and a line from it down to an open circle at (10, 1).      For which values of in the interval is not continuous?     For which values of in the interval is not differentiable?     Find the values of in the interval for which .     Where is negative? Use interval notation for your answer.     Find the value of .        A spherical balloon filled with helium is deflating at a rate of cm per hour. Let be the volume of the sphere and let be its radius. [Hint: The volume of a sphere is given by the formula: .]    What is the value of ? Your answer should be a number, not a formula.  .    Find the rate at which the radius of the balloon is changing at the moment when the radius is cm.   Differentiating the relation with respect to the time gives In this relation, we substitute the known quantities and to get          Spring 2024     Suppose , , and . You may assume that is invertible.    Find an equation of the line tangent to at .     Find an equation of the line tangent to at .     Find an equation of the line tangent to at .        For each part, calculate the derivative. Do not simplify your answers.                       Consider the following function: Find the values of and that make the function differentiable at .    and .       Let be the curve defined by the equation .    Find .   Differentiating the equation with respect to on both sides gives Collecting the terms in on one side and moving the others to the other side gives     Find the point(s) on the curve where the line tangent to the curve is horizontal.   The tangent line is horizontal when its slope is 0, that is . This occurs when the numerator of is 0, which gives , or . Plugging this in the equation of the curve gives , which gives . The solutions are (so ) and (so ). So we get the points     Find the point(s) on the curve where the line tangent to the curve is vertical.   The tangent line is vertical when its slope is undefined. This occurs when the denominator of is 0, which gives , or . Plugging this in the equation of the curve gives , which gives . The solutions are (so ) and (so ). So we get the points        The figure below shows the velocity of a particle moving on a horizontal coordinate line for the time interval seconds. In the coordinate line in which the particle moves, the positive direction is to the right .   Velocity as a Function of Time   Velocity as a function of time: a broken-line graph of v in meters per second against t in seconds, from (0, 1) to (3, 0), along the axis to (5, 0), up to (7, 2), down to (10, -4), level to (12, -4), up to (15, 2) and down to (16, 0).    For each question below, give your answers as specific times (e.g., ), time intervals (e.g., ), or combinations of these, as applicable.     When is the particle moving to the left ?     When is the particle moving at its greatest speed?     When is the particle's acceleration negative?     What is the particle's exact acceleration at ?     What is the particle's average acceleration on the interval ?        Let on the domain . Find . (Note that is an exponent.) Your final answer should be in terms of .    We use logarithmic differentiation. The first step is to apply to both sides of the equation and rewrite the right hand side using logarithmic properties. We now differentiate both sides with respect to , using the Chain Rule on the left side and the Product Rule on the right side. We can now solve for .        Let . Apply implicit differentiation to the equation: and use trigonometric methods (such as an identity or a right triangle) to find an expression for entirely in terms of .    Differentiating both sides of the equation with respect to gives , so . Using and the Pythagorean identity , we see that , so . Since the range of is , we know that , so . Therefore, .        Water runs into a large conical tank at the rate of per minute. The tank has a height of 10 feet and a radius of 5 feet. The water is also shaped like a cone, and it has a radius of feet and a height of feet. Please see the figure below. [Hint: The volume of a cone of radius and height is given by .]   A cone with its tip at the bottom, height 10 ft and top radius 5 ft, partly filled with water that forms a smaller cone of height h and radius r.      What is the value of ? Your answer should be a number, not a formula.  .    Use similar triangles to write in terms of .     At what rate is the height of the water changing when the height is ft? Use correct units in your answer.    We know that and , so . Differentiating this relation with respect to the time gives We now plug in the known values and and solve for . We get      "
},
{
  "id": "exam-2-sp26-ex-1",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  In parts (a) (d), calculate the derivative. Do not simplify your answers.                   "
},
{
  "id": "exam-2-sp26-ex-2",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Let . Find an equation of the line tangent to the graph of at . You may give any equivalent form of the equation.    The tangent line to at passes through the point . The slope is So an equation of the tangent line is   "
},
{
  "id": "exam-2-sp26-ex-3",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "   Let be the curve defined by the equation .    Find .   We take the derivative on both sides of the equation:     Find the point(s) on the curve where the line tangent to the curve is horizontal.   The tangent line is horizontal where . This gives , so . Plugging this in the equation of the ellipse gives We obtain the points .     Find the point(s) on the curve where the line tangent to the curve is vertical.   The tangent line is vertical when is undefined. This gives , so . Plugging this in the equation of the ellipse gives We obtain the points .    "
},
{
  "id": "exam-2-sp26-ex-4",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "   Water is flowing at an unknown rate into a large tank in the shape of a pyramid with a square base. The tank has a height of feet and a base length of feet. The water is also shaped like a pyramid with a height of feet, a base length of feet, and a volume of cubic feet. (See figure below, not to scale.)  [Hint: The volume of a pyramid of base length and height is given by .]   An upside-down pyramid with a square top of side 10 and height 5, partly filled with water: the water forms a smaller upside-down pyramid with top side x and height h.       Use the side view and similar triangles to find a formula for , the volume of the water, entirely in terms of .   Side view: an upside-down triangle with top side 10 and height 5; inside it, a smaller shaded upside-down triangle with top side x and height h.      Similar triangles imply that , so . It follows that     At the moment when , the height of the water is increasing at feet per minute. Find the rate at which the volume is changing at that moment.   Taking the derivative with respect to in the previous relation, we get We have the values and , so we get    "
},
{
  "id": "exam-2-sp26-ex-5",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "   A model rocket is shot straight up into the air and falls straight back down to the ground. Its height (in feet) above the ground from the time it is launched to the time it hits the ground is given by the following function: after seconds.    Find a function that gives the velocity of the rocket after seconds.     Find a function that gives the acceleration of the rocket after seconds.     How many seconds does it take for the rocket to hit the ground?  The rocket hits the ground for the value of such that , which gives .    On what time interval is the rocket traveling upward? Give your answer in interval notation.  The rocket is traveling upward when , which gives . In interval notation, this is .   "
},
{
  "id": "exam-2-sp26-ex-6",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  The function shown in the graph below has domain . Use this graph to answer parts (a) (d).  If there is not enough information to answer a question, write NEI.   Graph of f on a grid from x = 0 to 10: a line from an open circle at (0, 3) down to a filled dot at (2, -3); a horizontal segment from an open circle at (2, 4) to (4, 4); then a parabola from (4, 4) down to its lowest point near (7, -3.2) and up to an open circle at (10, 4), with an open circle at (8, -2.4) and a filled dot at (8, 2).      For which values of in the interval is not continuous?  .    For which values of in the interval is not differentiable?     Where is negative? Use interval notation for your answer.     Find the value of .    "
},
{
  "id": "exam-2-sp26-ex-7",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Let . Find and such that the line is tangent to the graph of at .      None of the above     We want and . This gives , and . Solving this gives , , so the correct choice is .   "
},
{
  "id": "exam-2-sp26-ex-8",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Let . Find .      None of the above     We use logarithmic differentiation. We have Taking the derivative, we get Hence The correct answer is .   "
},
{
  "id": "exam-2-sp26-ex-9",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Let be an unknown function, with . Let . Find .  36  8  24  4  None of the above     Using Chain Rule, we have , so . The correct choice is .   "
},
{
  "id": "exam-2-sp26-ex-10",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  Let be a one-to-one function with and . What is ?      It is impossible to tell from the information given.     The Inverse Function Rule says that So the correct choice is .   "
},
{
  "id": "exam-2-sp26-ex-11",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp26-ex-11",
  "type": "Worksheet Exercise",
  "number": "11",
  "title": "",
  "body": "  Consider the function  Which of the following statements is (are) true?  is continuous at .  is differentiable at .  .    II only  II and III only  I only  I and II only  I, II and III      Observe that is continuous at since , and . However, is not differentiable at since if and if . This indicates a corner at (different slope approaching from the left and right). Therefore, the correct answer is .   "
},
{
  "id": "exam-2-sp25-ex-1",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  For each part, calculate the derivative. Do not simplify your answers.                   "
},
{
  "id": "exam-2-sp25-ex-2",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Suppose , , and . You may assume that is invertible.    Find an equation of the line tangent to at .     Find an equation of the line tangent to at .     Find an equation of the line tangent to at .   We have and , so Thus the tangent line has equation    "
},
{
  "id": "exam-2-sp25-ex-3",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Let be the curve defined by the equation .    Find .    We differentiate both sides of the equation with respect to and obtain     Find the point(s) on the curve where the line tangent to the curve is horizontal.    The tangent line is horizontal when , which gives , or . Plugging this back into the equation of the curve gives For we get and for we get . In conclusion, we have found the points    "
},
{
  "id": "exam-2-sp25-ex-4",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  A model rocket is shot straight up into the air and falls straight back down to the ground. Its height (in feet) above the ground from the time it is launched to the time it hits the ground is given by the following function: after seconds.    Find the function that gives the velocity of the rocket and the function that gives the acceleration of the rocket after seconds.  and .    When does the rocket reach its maximum height?     On what time interval is the rocket traveling upward? Give your answer in interval notation.    "
},
{
  "id": "exam-2-sp25-ex-5",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Let . (Note that is an exponent.) Find . Your final answer should be in terms of only.      "
},
{
  "id": "exam-2-sp25-ex-6",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Find the constants and so that the function has a tangent line with a slope of at the point .    We need and for the requirement to be satisfied. First, notice that . Then, we calculate So we get the equations From the first equation, we get . Substituting in the second equation gives , so . Then we obtain , so .   "
},
{
  "id": "exam-2-sp25-ex-7",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  The function shown in the graph below has domain . Use this graph to answer the following questions.  If there is not enough information to answer a question, write NEI.   Graph of f on a grid from x = 0 to 10: the parabola y = 4 - (x - 2)^2 from an open circle at (0, 0) up to its vertex (2, 4) and down to (5, -5), with an open circle at (1, 3) and a filled dot at (1, -2); then a line from (5, -5) up to an open circle at (8, 2.5); a filled dot at (8, 5) and a line from it down to an open circle at (10, 1).      For which values of in the interval is not continuous?     For which values of in the interval is not differentiable?     Find the values of in the interval for which .     Where is negative? Use interval notation for your answer.     Find the value of .    "
},
{
  "id": "exam-2-sp25-ex-8",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp25-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  A spherical balloon filled with helium is deflating at a rate of cm per hour. Let be the volume of the sphere and let be its radius. [Hint: The volume of a sphere is given by the formula: .]    What is the value of ? Your answer should be a number, not a formula.  .    Find the rate at which the radius of the balloon is changing at the moment when the radius is cm.   Differentiating the relation with respect to the time gives In this relation, we substitute the known quantities and to get    "
},
{
  "id": "exam-2-sp24-ex-1",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Suppose , , and . You may assume that is invertible.    Find an equation of the line tangent to at .     Find an equation of the line tangent to at .     Find an equation of the line tangent to at .    "
},
{
  "id": "exam-2-sp24-ex-2",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  For each part, calculate the derivative. Do not simplify your answers.                   "
},
{
  "id": "exam-2-sp24-ex-3",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Consider the following function: Find the values of and that make the function differentiable at .    and .   "
},
{
  "id": "exam-2-sp24-ex-4",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Let be the curve defined by the equation .    Find .   Differentiating the equation with respect to on both sides gives Collecting the terms in on one side and moving the others to the other side gives     Find the point(s) on the curve where the line tangent to the curve is horizontal.   The tangent line is horizontal when its slope is 0, that is . This occurs when the numerator of is 0, which gives , or . Plugging this in the equation of the curve gives , which gives . The solutions are (so ) and (so ). So we get the points     Find the point(s) on the curve where the line tangent to the curve is vertical.   The tangent line is vertical when its slope is undefined. This occurs when the denominator of is 0, which gives , or . Plugging this in the equation of the curve gives , which gives . The solutions are (so ) and (so ). So we get the points    "
},
{
  "id": "exam-2-sp24-ex-5",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  The figure below shows the velocity of a particle moving on a horizontal coordinate line for the time interval seconds. In the coordinate line in which the particle moves, the positive direction is to the right .   Velocity as a Function of Time   Velocity as a function of time: a broken-line graph of v in meters per second against t in seconds, from (0, 1) to (3, 0), along the axis to (5, 0), up to (7, 2), down to (10, -4), level to (12, -4), up to (15, 2) and down to (16, 0).    For each question below, give your answers as specific times (e.g., ), time intervals (e.g., ), or combinations of these, as applicable.     When is the particle moving to the left ?     When is the particle moving at its greatest speed?     When is the particle's acceleration negative?     What is the particle's exact acceleration at ?     What is the particle's average acceleration on the interval ?    "
},
{
  "id": "exam-2-sp24-ex-6",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Let on the domain . Find . (Note that is an exponent.) Your final answer should be in terms of .    We use logarithmic differentiation. The first step is to apply to both sides of the equation and rewrite the right hand side using logarithmic properties. We now differentiate both sides with respect to , using the Chain Rule on the left side and the Product Rule on the right side. We can now solve for .   "
},
{
  "id": "exam-2-sp24-ex-7",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Let . Apply implicit differentiation to the equation: and use trigonometric methods (such as an identity or a right triangle) to find an expression for entirely in terms of .    Differentiating both sides of the equation with respect to gives , so . Using and the Pythagorean identity , we see that , so . Since the range of is , we know that , so . Therefore, .   "
},
{
  "id": "exam-2-sp24-ex-8",
  "level": "2",
  "url": "exam-2-previous.html#exam-2-sp24-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Water runs into a large conical tank at the rate of per minute. The tank has a height of 10 feet and a radius of 5 feet. The water is also shaped like a cone, and it has a radius of feet and a height of feet. Please see the figure below. [Hint: The volume of a cone of radius and height is given by .]   A cone with its tip at the bottom, height 10 ft and top radius 5 ft, partly filled with water that forms a smaller cone of height h and radius r.      What is the value of ? Your answer should be a number, not a formula.  .    Use similar triangles to write in terms of .     At what rate is the height of the water changing when the height is ft? Use correct units in your answer.    We know that and , so . Differentiating this relation with respect to the time gives We now plug in the known values and and solve for . We get    "
},
{
  "id": "sec-4-1",
  "level": "1",
  "url": "sec-4-1.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 16: Extreme Values (§4.1)",
  "body": "  Lecture Notes :  Lecture Notes      Identifying conditions under which a function has absolute extrema on an interval  Finding the absolute extrema of a continuous function on a closed and bounded interval         Local and absolute extrema     The graph of y = f(x) on an interval: from a filled left endpoint (a local max) it dips, rises to a local max, dips a little, rises to the highest peak (the absolute max) and falls to a filled right endpoint.     Local\/relative maximum : a -value such that for near . a peak on the graph.  Absolute\/global maximum on : a -value such that for all in . the highest peak .    We have similar definitions for local\/relative minimum ( valleys on the graph) and absolute\/global minimum on ( lowest valley ).  Extremum or extreme values : maximum or minimum. (plural: extrema, maxima, minima.)       Two questions we will answer in this lecture   When does a function have an absolute max. and min. on an interval?  How to find the absolute extrema?     Answer to question 1:     Extreme Value Theorem (EVT)   If is a continuous function on a closed and bounded interval , then has both an absolute maximum and an absolute minimum on .     For an interval:  bounded means endpoints are numbers (not ).  closed means it contains its endpoints.   So  All three conditions are necessary, otherwise the EVT may fail.      On [a, b]: a line rising from the filled point at a to an open circle at the top, then a jump down to a filled point and a line falling to the filled point at b.    not continuous  no absolute max.     On [a, b): a line falling from the filled point at a to an open circle at b.    not closed  no absolute min.     On [a, infinity): a curve decreasing from the filled point at a toward the x-axis without reaching it.    unbounded  no absolute min.     Answer to question 2:     Interior Extremum Theorem   If has a local extremum at in the interior of its domain (not an endpoint), then       Critical point   We say that is a critical point (CP) if is in the interior of the domain of and or DNE.       Bottom line  Critical points and endpoints are the candidate locations of extrema.     Find all critical points of the function sketched below.   The graph of a function on [-3, 4], from (-3, 1) to (4, 1): a hump with its top at x = -2, a steep descent through x = -1, a low point at (0, -1), a rise to a sharp peak at (2, 3), a level stretch at x = 3 while the curve keeps decreasing, and the end at x = 4.        The same graph, annotated: the graph of a function on [-3, 4], from (-3, 1) to (4, 1): a hump with a horizontal tangent at x = -2 (f' = 0), a vertical tangent at x = -1 (f' DNE), a low point with a horizontal tangent at x = 0 (f' = 0, at y = -1), a rise to a sharp peak at (2, 3) (f' DNE), a horizontal tangent at x = 3 (f' = 0) where the curve keeps decreasing, and the end at x = 4.    The critical points are:  But no extrema occur at .      Note  The Interior Extremum Theorem tells us local extrema occur at critical points, but not every critical point is the location of an extremum.      Find the absolute extrema and where they occur for on .     Critical points:  Candidate locations: .         (least)  (largest)     The graph of f: a hump over x = 0, falling to a cusp at (3, 1) (the absolute min) and rising steeply to the point at x = 5 (the absolute max); the part on [-2, 5] is drawn darker, with dashed lines to the endpoints, labelled -2 and 5, and to x = 3.          Find the absolute extrema and where they occur for on .     Critical points:                 Find the absolute extrema and where they occur for on .      DNE: no such -values.                    A wind turbine extracts energy by slowing the wind. If the wind speed at the rotor is reduced by a factor , the fraction of the wind's power extracted is for . Find the maximal fraction of the wind's power that can be extracted by the turbine.    Critical points:            Absolute max. of on is .   Conclusion: the maximal fraction of the wind's power that can be extracted is .  (This is called the Betz limit.)     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-4-1",
  "level": "2",
  "url": "sec-4-1.html#obj-4-1",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Identifying conditions under which a function has absolute extrema on an interval  Finding the absolute extrema of a continuous function on a closed and bounded interval   "
},
{
  "id": "def-4-1-extrema",
  "level": "2",
  "url": "sec-4-1.html#def-4-1-extrema",
  "type": "Definition",
  "number": "16.1",
  "title": "Local and absolute extrema.",
  "body": " Local and absolute extrema     The graph of y = f(x) on an interval: from a filled left endpoint (a local max) it dips, rises to a local max, dips a little, rises to the highest peak (the absolute max) and falls to a filled right endpoint.     Local\/relative maximum : a -value such that for near . a peak on the graph.  Absolute\/global maximum on : a -value such that for all in . the highest peak .    We have similar definitions for local\/relative minimum ( valleys on the graph) and absolute\/global minimum on ( lowest valley ).  Extremum or extreme values : maximum or minimum. (plural: extrema, maxima, minima.)   "
},
{
  "id": "thm-4-1-evt",
  "level": "2",
  "url": "sec-4-1.html#thm-4-1-evt",
  "type": "Theorem",
  "number": "16.2",
  "title": "Extreme Value Theorem (EVT).",
  "body": "  Extreme Value Theorem (EVT)   If is a continuous function on a closed and bounded interval , then has both an absolute maximum and an absolute minimum on .   "
},
{
  "id": "thm-4-1-interior",
  "level": "2",
  "url": "sec-4-1.html#thm-4-1-interior",
  "type": "Theorem",
  "number": "16.3",
  "title": "Interior Extremum Theorem.",
  "body": " Interior Extremum Theorem   If has a local extremum at in the interior of its domain (not an endpoint), then   "
},
{
  "id": "def-4-1-critical",
  "level": "2",
  "url": "sec-4-1.html#def-4-1-critical",
  "type": "Definition",
  "number": "16.4",
  "title": "Critical point.",
  "body": " Critical point   We say that is a critical point (CP) if is in the interior of the domain of and or DNE.   "
},
{
  "id": "tip-4-1-bottom-line",
  "level": "2",
  "url": "sec-4-1.html#tip-4-1-bottom-line",
  "type": "Tip",
  "number": "16.5",
  "title": "Bottom line.",
  "body": " Bottom line  Critical points and endpoints are the candidate locations of extrema.  "
},
{
  "id": "ex-4-1-1",
  "level": "2",
  "url": "sec-4-1.html#ex-4-1-1",
  "type": "Example",
  "number": "16.6",
  "title": "",
  "body": "  Find all critical points of the function sketched below.   The graph of a function on [-3, 4], from (-3, 1) to (4, 1): a hump with its top at x = -2, a steep descent through x = -1, a low point at (0, -1), a rise to a sharp peak at (2, 3), a level stretch at x = 3 while the curve keeps decreasing, and the end at x = 4.        The same graph, annotated: the graph of a function on [-3, 4], from (-3, 1) to (4, 1): a hump with a horizontal tangent at x = -2 (f' = 0), a vertical tangent at x = -1 (f' DNE), a low point with a horizontal tangent at x = 0 (f' = 0, at y = -1), a rise to a sharp peak at (2, 3) (f' DNE), a horizontal tangent at x = 3 (f' = 0) where the curve keeps decreasing, and the end at x = 4.    The critical points are:  But no extrema occur at .   "
},
{
  "id": "rem-4-1-note",
  "level": "2",
  "url": "sec-4-1.html#rem-4-1-note",
  "type": "Remark",
  "number": "16.7",
  "title": "Note.",
  "body": " Note  The Interior Extremum Theorem tells us local extrema occur at critical points, but not every critical point is the location of an extremum.  "
},
{
  "id": "ex-4-1-2",
  "level": "2",
  "url": "sec-4-1.html#ex-4-1-2",
  "type": "Example",
  "number": "16.8",
  "title": "",
  "body": "  Find the absolute extrema and where they occur for on .     Critical points:  Candidate locations: .         (least)  (largest)     The graph of f: a hump over x = 0, falling to a cusp at (3, 1) (the absolute min) and rising steeply to the point at x = 5 (the absolute max); the part on [-2, 5] is drawn darker, with dashed lines to the endpoints, labelled -2 and 5, and to x = 3.       "
},
{
  "id": "ex-4-1-3",
  "level": "2",
  "url": "sec-4-1.html#ex-4-1-3",
  "type": "Example",
  "number": "16.9",
  "title": "",
  "body": "  Find the absolute extrema and where they occur for on .     Critical points:              "
},
{
  "id": "ex-4-1-4",
  "level": "2",
  "url": "sec-4-1.html#ex-4-1-4",
  "type": "Example",
  "number": "16.10",
  "title": "",
  "body": "  Find the absolute extrema and where they occur for on .      DNE: no such -values.                "
},
{
  "id": "ex-4-1-5",
  "level": "2",
  "url": "sec-4-1.html#ex-4-1-5",
  "type": "Example",
  "number": "16.11",
  "title": "",
  "body": "  A wind turbine extracts energy by slowing the wind. If the wind speed at the rotor is reduced by a factor , the fraction of the wind's power extracted is for . Find the maximal fraction of the wind's power that can be extracted by the turbine.    Critical points:            Absolute max. of on is .   Conclusion: the maximal fraction of the wind's power that can be extracted is .  (This is called the Betz limit.)   "
},
{
  "id": "ws-4-1",
  "level": "1",
  "url": "ws-4-1.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 16: Extreme Values (§4.1)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Find the absolute extrema of the following functions on the given interval.     on .   First, we find the critical points of in . We have .  gives .  undefined: no -values.  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       1 2  14 5    Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .   First, we find the critical points of in . We have   gives , so .  undefined gives .  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       1 5 6  6   We need to determine which of these is the largest and which is the least. First, observe that since . Next, we have . To see this, we can compare the 5th power of these numbers to see that . Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .    First, we find the critical points of in . We have .  gives or . The solutions to these equations in are .  undefined: no -values.  So the critical points in are . Now, we evaluate at the endpoints and the critical points.           1 -1 1   Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .    First, we find the critical points of in . We have .  gives .  undefined: no -values.  So the critical points in are . Now, we evaluate at the endpoints and the critical point.        0 1  145   Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .   First, we find the critical points of in . We have   gives . The only solution in is .  undefined gives , that is . The only solution in is .  We now evaluate at the critical points in and at the endpoints.        Therefore, the absolute maximum of on is and it occurs at . The absolute minimum of on is and it occurs at .      on .   First, we find the critical points of in . We have .  gives , which has no solution.  undefined gives , so .  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       0  1 0 1   Therefore, the absolute maximum of on is (reached at and ) and the absolute minimum is (reached at ).      on .    First, we find the critical points of . The derivative is given by   gives , or , which gives . This equation has two solutions in , namely .  is undefined when , which occurs when in the interval .  We now evaluate at the critical points in and the endpoints of .  ,  ,  ,  ,  .  Hence the absolute maximum of on is and it occurs at and the absolute minimum of on is and it occurs at .      on .   First, we find the critical points of in . We have .  gives , so .  undefined gives no solution in the domain of , which is .  So the critical point in is . Now, we evaluate at the endpoints and the critical point.        1  0   It is clear that the smallest of these values is , which is the absolute minimum of on . To find the largest value, observe that . Since , . Therefore, the absolute maximum of on is .        [Advanced]  on . (Hint: use the approximations and .)    First, we find the critical points of in . We have .  gives , so .  undefined gives , which has no solution.  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       0  0   It is clear that the smallest of these values is , which is the absolute minimum of on . To find the largest value, observe that using the approximation , and . So the absolute maximum of on is .        For each of the following functions: (i) sketch the graph, and (ii) use the graph to find the absolute extrema on the given interval, if any.     on    Graph of y = 7 - x^2 on a grid for x from -3 to 2: a downward parabola with its top at (0, 7), an open circle at (-3, -2) and a filled point at (2, 3).    Based on the graph, we see that the absolute maximum is (reached at ) and there is .      on    Graph of y = arctan(x) on a grid, starting at the filled point (-1, -pi\/4) and increasing to the right, with an arrow.    Based on the graph, we see that there is and the absolute minimum is (reached at ).         Graph on a grid: a segment from the filled point (-3, 1) to the filled point (1, 5), then a horizontal segment at height 2 from an open circle at (1, 2) to an open circle at (5, 2).    Based on the graph, we see that the absolute maximum is (reached at ) and the absolute minimum is (reached at ).         Graph on a grid: a segment from the filled point (-1, 0) down to an open circle at (0, -1), a filled point at (0, 0), and a segment from an open circle at (0, 1) down to the filled point (1, 0).    Based on the graph, we see that this function has .        Consider the function     Show that satisfies the assumptions of the Extreme Value Theorem on the interval .   The interval is closed and bounded, so the only remaining assumption we need to check is that is continuous on this interval. Since each piece of is continuous, it suffices to check for continuity at the transition points .  At we have Since all three are equal, is continuous at .  At we have Since all three are equal, is continuous at .  So is continuous on , and all assumptions of the Extreme Value Theorem are met.      Find the critical points of .   Using differentiation rules, we have To calculate at the transition points, we will need to compare left and right derivatives. At , we have So does not exist. At , we have So . Hence we have We now see that when and is undefined when . So the critical points of are .      Find the absolute extrema of on the interval .   We evaluate at the critical points and the endpoints.  ,  ,  ,  .  So the absolute maximum is and the absolute minimum is .     "
},
{
  "id": "ws-4-1-ex-1",
  "level": "2",
  "url": "ws-4-1.html#ws-4-1-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Find the absolute extrema of the following functions on the given interval.     on .   First, we find the critical points of in . We have .  gives .  undefined: no -values.  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       1 2  14 5    Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .   First, we find the critical points of in . We have   gives , so .  undefined gives .  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       1 5 6  6   We need to determine which of these is the largest and which is the least. First, observe that since . Next, we have . To see this, we can compare the 5th power of these numbers to see that . Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .    First, we find the critical points of in . We have .  gives or . The solutions to these equations in are .  undefined: no -values.  So the critical points in are . Now, we evaluate at the endpoints and the critical points.           1 -1 1   Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .    First, we find the critical points of in . We have .  gives .  undefined: no -values.  So the critical points in are . Now, we evaluate at the endpoints and the critical point.        0 1  145   Therefore, the absolute maximum of on is (reached at ) and the absolute minimum is (reached at ).      on .   First, we find the critical points of in . We have   gives . The only solution in is .  undefined gives , that is . The only solution in is .  We now evaluate at the critical points in and at the endpoints.        Therefore, the absolute maximum of on is and it occurs at . The absolute minimum of on is and it occurs at .      on .   First, we find the critical points of in . We have .  gives , which has no solution.  undefined gives , so .  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       0  1 0 1   Therefore, the absolute maximum of on is (reached at and ) and the absolute minimum is (reached at ).      on .    First, we find the critical points of . The derivative is given by   gives , or , which gives . This equation has two solutions in , namely .  is undefined when , which occurs when in the interval .  We now evaluate at the critical points in and the endpoints of .  ,  ,  ,  ,  .  Hence the absolute maximum of on is and it occurs at and the absolute minimum of on is and it occurs at .      on .   First, we find the critical points of in . We have .  gives , so .  undefined gives no solution in the domain of , which is .  So the critical point in is . Now, we evaluate at the endpoints and the critical point.        1  0   It is clear that the smallest of these values is , which is the absolute minimum of on . To find the largest value, observe that . Since , . Therefore, the absolute maximum of on is .        [Advanced]  on . (Hint: use the approximations and .)    First, we find the critical points of in . We have .  gives , so .  undefined gives , which has no solution.  So the critical point in is . Now, we evaluate at the endpoints and the critical point.       0  0   It is clear that the smallest of these values is , which is the absolute minimum of on . To find the largest value, observe that using the approximation , and . So the absolute maximum of on is .    "
},
{
  "id": "ws-4-1-ex-2",
  "level": "2",
  "url": "ws-4-1.html#ws-4-1-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  For each of the following functions: (i) sketch the graph, and (ii) use the graph to find the absolute extrema on the given interval, if any.     on    Graph of y = 7 - x^2 on a grid for x from -3 to 2: a downward parabola with its top at (0, 7), an open circle at (-3, -2) and a filled point at (2, 3).    Based on the graph, we see that the absolute maximum is (reached at ) and there is .      on    Graph of y = arctan(x) on a grid, starting at the filled point (-1, -pi\/4) and increasing to the right, with an arrow.    Based on the graph, we see that there is and the absolute minimum is (reached at ).         Graph on a grid: a segment from the filled point (-3, 1) to the filled point (1, 5), then a horizontal segment at height 2 from an open circle at (1, 2) to an open circle at (5, 2).    Based on the graph, we see that the absolute maximum is (reached at ) and the absolute minimum is (reached at ).         Graph on a grid: a segment from the filled point (-1, 0) down to an open circle at (0, -1), a filled point at (0, 0), and a segment from an open circle at (0, 1) down to the filled point (1, 0).    Based on the graph, we see that this function has .    "
},
{
  "id": "ws-4-1-ex-3",
  "level": "2",
  "url": "ws-4-1.html#ws-4-1-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Consider the function     Show that satisfies the assumptions of the Extreme Value Theorem on the interval .   The interval is closed and bounded, so the only remaining assumption we need to check is that is continuous on this interval. Since each piece of is continuous, it suffices to check for continuity at the transition points .  At we have Since all three are equal, is continuous at .  At we have Since all three are equal, is continuous at .  So is continuous on , and all assumptions of the Extreme Value Theorem are met.      Find the critical points of .   Using differentiation rules, we have To calculate at the transition points, we will need to compare left and right derivatives. At , we have So does not exist. At , we have So . Hence we have We now see that when and is undefined when . So the critical points of are .      Find the absolute extrema of on the interval .   We evaluate at the critical points and the endpoints.  ,  ,  ,  .  So the absolute maximum is and the absolute minimum is .    "
},
{
  "id": "sec-4-2-3",
  "level": "1",
  "url": "sec-4-2-3.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 17: Mean Value Theorem and First Derivative Test (§4.2–4.3)",
  "body": "   Lecture Notes :  Lecture Notes      Applying the Mean Value Theorem to bound function values given bounds on its derivative  Finding intervals of increase, decrease and local extrema of a function using the First Derivative Test        Mean Value Theorem (MVT)   Assume that is continuous on and differentiable on .    The graph of y = f(x) over [a, b] (red). A dashed blue secant line joins the points at a and b and has slope m = (f(b) - f(a))\/(b - a); at a point c between a and b, the orange tangent line is parallel to it, with slope m = f'(c).    Then there exists a point in such that or       Interpretation  There is a point in where the instantaneous rate of change is equal to the average rate of change on .    Concrete example   If you drive 120 mi in 2 hours, at some point of the trip the instantaneous velocity was equal to the average velocity mi\/h.   Why is this theorem important? General idea:     General idea  Use information about to deduce information about .      Do the functions below satisfy the conditions of the MVT?    on .     The graph of y = |x| on [-1, 2]: a V with its corner at the origin, from the filled point (-1, 1) to the filled point (2, 2).    is continuous on . But is NOT differentiable at (corner).   So .  Note that the MVT fails:     on .     The graph of f on [1, 4]: a filled point at (1, -1), and a line from an open circle at (1, 2) down through (3, 0) to the filled point (4, -1).    is differentiable on ( ). But is NOT continuous on (jump at ).   So .  Note that in this example, the MVT fails:        Suppose that is a differentiable function. Assume that and for all . What is the largest possible value of ?    KEY IDEA: the condition restricts how much can grow between and .  MVT:    From the point (1, -2), a run of 4 to x = 5 and a maximal rise of 3 times 4 = 12 lead to the point (5, 10); the dashed segment joining them has the maximal slope 3.    The largest possible value of is .      You try!    Let be a differentiable function such that and . Find the least and largest possible values of .    MVT on : for some in .  Since we get:       Through the point (3, 7): a purple dashed line of maximal slope 5 coming from (1, -3), and an orange dashed line of minimal slope coming from (1, 11); a run of 2 from x = 1 to x = 3, a maximal rise of 10 and a minimal rise of -4 are marked.     So         First Derivative Test (FDT) for Variations   Suppose is differentiable on .   If on , then is increasing on .   An increasing curve y = f(x), marked f' > 0.      If on , then is decreasing on .   A decreasing curve, marked f' < 0.      If on , then is constant on .   A horizontal line, marked f' = 0.            First Derivative Test for Critical Points   Assume is a critical point of .   If changes from to at , then has a local max. at .   A hump y = f(x) with its top at x = c: f' > 0 to the left of c, f' < 0 to the right.      If changes from to at , then has a local min. at .   A curve y = f(x) decreasing to a sharp point at x = c and increasing after it: f' < 0 to the left of c, f' > 0 to the right.     If does not change sign at , then does not have a local extremum at .    An increasing curve with a horizontal tangent at x = c: f' > 0 on both sides.     A decreasing curve with a vertical tangent at x = c: f' < 0 on both sides.         Why does the FDT work?  Let's show that if on , then is increasing on .  Take in . By the MVT, there is some such that:  So      For , find the intervals where is increasing, decreasing and classify the critical points.     Critical points:    Sign chart on the x-axis with x = -2 and x = 2 marked: the sign of f' is minus, 0, plus, 0, minus; above it, the shape of f is a falling arrow, a rising arrow and a falling arrow.             So     You try!   For , find the intervals where is increasing, decreasing, local max. and min.     Critical points:      Sign chart on the x-axis with x = 0 and x = 4 marked: the sign of f' is minus, DNE, minus, 0, plus; above it, the shape of f is a falling arrow, a falling arrow and a rising arrow.             Conclusion:      Suppose that is continuous on . Below is the graph of the derivative of , .   Graph of y = f'(x) for x from -4 to 6: constant 1 between open circles at (-4, 1) and (-3, 1); from an open circle at (-3, -1) a line rising through (-2, 0) to a sharp peak at (-1, 2); then decreasing to touch 0 at x = 1, rising to 3 at x = 2, crossing 0 at x = 3, down to -2 at x = 4, up to touch 0 at x = 5 and down to an open circle at (6, -1).    Find: the critical points of , the intervals of increase and decrease of , the local max. and min. of .     Critical points of :  Intervals of increase of : ,    Intervals of decrease of : ,   Location of local max. of :   Location of local min. of :         If is increasing on and continuous at , then is increasing on .  If is increasing on and and continuous at , then is increasing on .   (Same holds with decreasing and left endpoints.)    For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-4-2-3",
  "level": "2",
  "url": "sec-4-2-3.html#obj-4-2-3",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Applying the Mean Value Theorem to bound function values given bounds on its derivative  Finding intervals of increase, decrease and local extrema of a function using the First Derivative Test   "
},
{
  "id": "thm-4-2-3-mvt",
  "level": "2",
  "url": "sec-4-2-3.html#thm-4-2-3-mvt",
  "type": "Theorem",
  "number": "17.1",
  "title": "Mean Value Theorem (MVT).",
  "body": " Mean Value Theorem (MVT)   Assume that is continuous on and differentiable on .    The graph of y = f(x) over [a, b] (red). A dashed blue secant line joins the points at a and b and has slope m = (f(b) - f(a))\/(b - a); at a point c between a and b, the orange tangent line is parallel to it, with slope m = f'(c).    Then there exists a point in such that or    "
},
{
  "id": "tip-4-2-3-general-idea",
  "level": "2",
  "url": "sec-4-2-3.html#tip-4-2-3-general-idea",
  "type": "Tip",
  "number": "17.2",
  "title": "General idea.",
  "body": " General idea  Use information about to deduce information about .  "
},
{
  "id": "ex-4-2-3-1",
  "level": "2",
  "url": "sec-4-2-3.html#ex-4-2-3-1",
  "type": "Example",
  "number": "17.3",
  "title": "",
  "body": "  Do the functions below satisfy the conditions of the MVT?    on .     The graph of y = |x| on [-1, 2]: a V with its corner at the origin, from the filled point (-1, 1) to the filled point (2, 2).    is continuous on . But is NOT differentiable at (corner).   So .  Note that the MVT fails:     on .     The graph of f on [1, 4]: a filled point at (1, -1), and a line from an open circle at (1, 2) down through (3, 0) to the filled point (4, -1).    is differentiable on ( ). But is NOT continuous on (jump at ).   So .  Note that in this example, the MVT fails:    "
},
{
  "id": "ex-4-2-3-2",
  "level": "2",
  "url": "sec-4-2-3.html#ex-4-2-3-2",
  "type": "Example",
  "number": "17.4",
  "title": "",
  "body": "  Suppose that is a differentiable function. Assume that and for all . What is the largest possible value of ?    KEY IDEA: the condition restricts how much can grow between and .  MVT:    From the point (1, -2), a run of 4 to x = 5 and a maximal rise of 3 times 4 = 12 lead to the point (5, 10); the dashed segment joining them has the maximal slope 3.    The largest possible value of is .    "
},
{
  "id": "ex-4-2-3-3",
  "level": "2",
  "url": "sec-4-2-3.html#ex-4-2-3-3",
  "type": "Example",
  "number": "17.5",
  "title": "You try!",
  "body": " You try!    Let be a differentiable function such that and . Find the least and largest possible values of .    MVT on : for some in .  Since we get:       Through the point (3, 7): a purple dashed line of maximal slope 5 coming from (1, -3), and an orange dashed line of minimal slope coming from (1, 11); a run of 2 from x = 1 to x = 3, a maximal rise of 10 and a minimal rise of -4 are marked.     So   "
},
{
  "id": "thm-4-2-3-fdt-variations",
  "level": "2",
  "url": "sec-4-2-3.html#thm-4-2-3-fdt-variations",
  "type": "Theorem",
  "number": "17.6",
  "title": "First Derivative Test (FDT) for Variations.",
  "body": "  First Derivative Test (FDT) for Variations   Suppose is differentiable on .   If on , then is increasing on .   An increasing curve y = f(x), marked f' > 0.      If on , then is decreasing on .   A decreasing curve, marked f' < 0.      If on , then is constant on .   A horizontal line, marked f' = 0.      "
},
{
  "id": "thm-4-2-3-fdt-critical",
  "level": "2",
  "url": "sec-4-2-3.html#thm-4-2-3-fdt-critical",
  "type": "Theorem",
  "number": "17.7",
  "title": "First Derivative Test for Critical Points.",
  "body": " First Derivative Test for Critical Points   Assume is a critical point of .   If changes from to at , then has a local max. at .   A hump y = f(x) with its top at x = c: f' > 0 to the left of c, f' < 0 to the right.      If changes from to at , then has a local min. at .   A curve y = f(x) decreasing to a sharp point at x = c and increasing after it: f' < 0 to the left of c, f' > 0 to the right.     If does not change sign at , then does not have a local extremum at .    An increasing curve with a horizontal tangent at x = c: f' > 0 on both sides.     A decreasing curve with a vertical tangent at x = c: f' < 0 on both sides.      "
},
{
  "id": "ex-4-2-3-4",
  "level": "2",
  "url": "sec-4-2-3.html#ex-4-2-3-4",
  "type": "Example",
  "number": "17.8",
  "title": "",
  "body": "  For , find the intervals where is increasing, decreasing and classify the critical points.     Critical points:    Sign chart on the x-axis with x = -2 and x = 2 marked: the sign of f' is minus, 0, plus, 0, minus; above it, the shape of f is a falling arrow, a rising arrow and a falling arrow.             So   "
},
{
  "id": "ex-4-2-3-5",
  "level": "2",
  "url": "sec-4-2-3.html#ex-4-2-3-5",
  "type": "Example",
  "number": "17.9",
  "title": "You try!",
  "body": " You try!   For , find the intervals where is increasing, decreasing, local max. and min.     Critical points:      Sign chart on the x-axis with x = 0 and x = 4 marked: the sign of f' is minus, DNE, minus, 0, plus; above it, the shape of f is a falling arrow, a falling arrow and a rising arrow.             Conclusion:   "
},
{
  "id": "ex-4-2-3-6",
  "level": "2",
  "url": "sec-4-2-3.html#ex-4-2-3-6",
  "type": "Example",
  "number": "17.10",
  "title": "",
  "body": "  Suppose that is continuous on . Below is the graph of the derivative of , .   Graph of y = f'(x) for x from -4 to 6: constant 1 between open circles at (-4, 1) and (-3, 1); from an open circle at (-3, -1) a line rising through (-2, 0) to a sharp peak at (-1, 2); then decreasing to touch 0 at x = 1, rising to 3 at x = 2, crossing 0 at x = 3, down to -2 at x = 4, up to touch 0 at x = 5 and down to an open circle at (6, -1).    Find: the critical points of , the intervals of increase and decrease of , the local max. and min. of .     Critical points of :  Intervals of increase of : ,    Intervals of decrease of : ,   Location of local max. of :   Location of local min. of :     "
},
{
  "id": "rem-4-2-3-endpoints",
  "level": "2",
  "url": "sec-4-2-3.html#rem-4-2-3-endpoints",
  "type": "Remark",
  "number": "17.11",
  "title": "",
  "body": "  If is increasing on and continuous at , then is increasing on .  If is increasing on and and continuous at , then is increasing on .   (Same holds with decreasing and left endpoints.)  "
},
{
  "id": "ws-4-2-3",
  "level": "1",
  "url": "ws-4-2-3.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 17: Mean Value Theorem and First Derivative Test (§4.2–4.3)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Suppose and . Fill in the blanks below. Your answer to the last blank must be a real number.   If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .    If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .       Find the values of the constants for which the function satisfies the assumptions of the Mean Value Theorem on the interval .    We need to be continuous on and differentiable on . Since each piece of is a differentiable function, the only place where these assumptions might fail is at the transition point . For continuity, we will want which gives the condition . For differentiability, we will need the left and right derivatives at to be equal. We have So this gives , and we therefore obtain .       Find the values of the constants for which the following function satisfies the assumptions of the Mean Value Theorem on the interval .    To satisfy the assumptions of the MVT, must be continuous on and differentiable on . Each piece of is differentiable (therefore also continuous) so we only need to check for continuity and differentiability at . For continuity, we will want This gives , so .  For differentiability at , we start by computing the derivative of each piece of : For to be differentiable at 0, we need , which gives . Therefore, .       Let     Find the value of the constant for which is continuous for all real numbers.   Each piece of is continuous on its given domain, so it suffices to ensure continuity at the transition point . For this, we need . This gives      Find the values of the constants for which satisfies the conditions of the Mean Value Theorem on the interval .   To satisfy the assumptions of the MVT, we will need to be continuous on and differentiable on . We already know from (a) that continuity requires .   For differentiability, observe that each piece is differentiable on its given domain. So we just need to ensure differentiability at . We have  ,   So we need .        Suppose that is continuous on , differentiable on . We also assume that and that .     Find the largest possible value of , or explain why there is no such value.   Using the MVT on , we can find in such that Solving this inequality for gives . So the largest possible value of is .      Find the least possible value of , or explain why there is no such value.   . Indeed, the given condition for does not limit the rate at which can decrease. Put it another way, the inequality we have obtained in the previous part does not give a lower bound for .        Suppose that is continuous on , that and that for in . Find the largest possible value of and the least possible value of .    To find the largest possible value of , we use the MVT on . There exists a point in such that This gives , which is . By assumption, we have , so and . So the largest possible value of is .  Similarly, we use the MVT on to find the least possible value of . There exists a point in such that This gives , which is . By assumption, we have , so and . So the least possible value of is .       Suppose that is continuous on , that and that for in . Find the least possible value of and the largest possible value of .    To find the least possible value of , we use the MVT on . There exists a point in such that This gives , which is . By assumption, we have , so and . So the least possible value of is .   Similarly, we use the MVT on to find the largest possible value of . There exists a point in such that This gives , which is . By assumption, we have , so and . So the largest possible value of is .       For the following functions, find the intervals of increase and decrease, and also find and classify the critical points.       Using the Product Rule, we have The critical points of are (where is 0) and (where is undefined). We now test the sign of between each critical point.    On , is .  On , is .  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  ( changes from to ).         Note that the domain of is . We have The critical point of is (where is 0 in the domain of ). Note that there are no values where is undefined in the domain of . We now test the sign of on either side of the critical point.  On , is negative.  On , is positive.    So  ( is ),  ( is ),  ,  ( changes from to ).         We have So the critical points of are . We now test the sign of between the critical points.  On , is .  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  .       .   We have So the critical points of are . We now test the sign of in between the critical points.  On , is .  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  ( changes from to ).       on    We have Solving gives , which gives the solutions on the interval . We now test the sign of between each critical point.  On , is positive since .  On , is negative since .  On , is positive since .  So  ( is ),  ( is ),  ( changes from to ),  ( changes from to ).         We have The critical point of is (where is undefined). We now test the sign of on either side of the critical point.  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  .          Suppose that is continuous on and that .     Find the critical points of .   We have when . We have undefined when . Therefore, the critical points of are .      Find the intervals where is increasing and the intervals where is decreasing.   We test for the sign of between the critical points.  On :  On :  On :  On :  On :  So , and .      Find the location of the local extrema of .   Based on our previous analysis, we can conclude that has a and a .        For the function , the graph of the derivative of , , is sketched below.   Graph of y = f'(x) on a grid: a line of slope 1 crossing the x-axis at x = -7, with an open circle at (-4, 3), reaching (-2, 5), then a parabola y = (x-1)^2 - 4 with zeros at x = -1 and x = 3.       Find the critical points of .   Using the graph, we see that when and is undefined when . Therefore, the critical points of are .      Find the intervals where is increasing and the intervals where is decreasing.   Using the graph, we see that on and . So is increasing on and . Likewise, on and . So is decreasing on and .      Find the location of the local extrema of .    has a local maximum at ( changes from to ) and local minima at ( changes from to ).     "
},
{
  "id": "ws-4-2-3-ex-1",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Suppose and . Fill in the blanks below. Your answer to the last blank must be a real number.   If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .    If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .   "
},
{
  "id": "ws-4-2-3-ex-2",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Find the values of the constants for which the function satisfies the assumptions of the Mean Value Theorem on the interval .    We need to be continuous on and differentiable on . Since each piece of is a differentiable function, the only place where these assumptions might fail is at the transition point . For continuity, we will want which gives the condition . For differentiability, we will need the left and right derivatives at to be equal. We have So this gives , and we therefore obtain .   "
},
{
  "id": "ws-4-2-3-ex-3",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find the values of the constants for which the following function satisfies the assumptions of the Mean Value Theorem on the interval .    To satisfy the assumptions of the MVT, must be continuous on and differentiable on . Each piece of is differentiable (therefore also continuous) so we only need to check for continuity and differentiability at . For continuity, we will want This gives , so .  For differentiability at , we start by computing the derivative of each piece of : For to be differentiable at 0, we need , which gives . Therefore, .   "
},
{
  "id": "ws-4-2-3-ex-4",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Let     Find the value of the constant for which is continuous for all real numbers.   Each piece of is continuous on its given domain, so it suffices to ensure continuity at the transition point . For this, we need . This gives      Find the values of the constants for which satisfies the conditions of the Mean Value Theorem on the interval .   To satisfy the assumptions of the MVT, we will need to be continuous on and differentiable on . We already know from (a) that continuity requires .   For differentiability, observe that each piece is differentiable on its given domain. So we just need to ensure differentiability at . We have  ,   So we need .    "
},
{
  "id": "ws-4-2-3-ex-5",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Suppose that is continuous on , differentiable on . We also assume that and that .     Find the largest possible value of , or explain why there is no such value.   Using the MVT on , we can find in such that Solving this inequality for gives . So the largest possible value of is .      Find the least possible value of , or explain why there is no such value.   . Indeed, the given condition for does not limit the rate at which can decrease. Put it another way, the inequality we have obtained in the previous part does not give a lower bound for .    "
},
{
  "id": "ws-4-2-3-ex-6",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Suppose that is continuous on , that and that for in . Find the largest possible value of and the least possible value of .    To find the largest possible value of , we use the MVT on . There exists a point in such that This gives , which is . By assumption, we have , so and . So the largest possible value of is .  Similarly, we use the MVT on to find the least possible value of . There exists a point in such that This gives , which is . By assumption, we have , so and . So the least possible value of is .   "
},
{
  "id": "ws-4-2-3-ex-7",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Suppose that is continuous on , that and that for in . Find the least possible value of and the largest possible value of .    To find the least possible value of , we use the MVT on . There exists a point in such that This gives , which is . By assumption, we have , so and . So the least possible value of is .   Similarly, we use the MVT on to find the largest possible value of . There exists a point in such that This gives , which is . By assumption, we have , so and . So the largest possible value of is .   "
},
{
  "id": "ws-4-2-3-ex-8",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  For the following functions, find the intervals of increase and decrease, and also find and classify the critical points.       Using the Product Rule, we have The critical points of are (where is 0) and (where is undefined). We now test the sign of between each critical point.    On , is .  On , is .  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  ( changes from to ).         Note that the domain of is . We have The critical point of is (where is 0 in the domain of ). Note that there are no values where is undefined in the domain of . We now test the sign of on either side of the critical point.  On , is negative.  On , is positive.    So  ( is ),  ( is ),  ,  ( changes from to ).         We have So the critical points of are . We now test the sign of between the critical points.  On , is .  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  .       .   We have So the critical points of are . We now test the sign of in between the critical points.  On , is .  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  ( changes from to ).       on    We have Solving gives , which gives the solutions on the interval . We now test the sign of between each critical point.  On , is positive since .  On , is negative since .  On , is positive since .  So  ( is ),  ( is ),  ( changes from to ),  ( changes from to ).         We have The critical point of is (where is undefined). We now test the sign of on either side of the critical point.  On , is .  On , is .  So  ( is ),  ( is ),  ( changes from to ),  .      "
},
{
  "id": "ws-4-2-3-ex-9",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Suppose that is continuous on and that .     Find the critical points of .   We have when . We have undefined when . Therefore, the critical points of are .      Find the intervals where is increasing and the intervals where is decreasing.   We test for the sign of between the critical points.  On :  On :  On :  On :  On :  So , and .      Find the location of the local extrema of .   Based on our previous analysis, we can conclude that has a and a .    "
},
{
  "id": "ws-4-2-3-ex-10",
  "level": "2",
  "url": "ws-4-2-3.html#ws-4-2-3-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  For the function , the graph of the derivative of , , is sketched below.   Graph of y = f'(x) on a grid: a line of slope 1 crossing the x-axis at x = -7, with an open circle at (-4, 3), reaching (-2, 5), then a parabola y = (x-1)^2 - 4 with zeros at x = -1 and x = 3.       Find the critical points of .   Using the graph, we see that when and is undefined when . Therefore, the critical points of are .      Find the intervals where is increasing and the intervals where is decreasing.   Using the graph, we see that on and . So is increasing on and . Likewise, on and . So is decreasing on and .      Find the location of the local extrema of .    has a local maximum at ( changes from to ) and local minima at ( changes from to ).    "
},
{
  "id": "sec-4-4",
  "level": "1",
  "url": "sec-4-4.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 18: Concavity and Curve Sketching (§4.4)",
  "body": "  Lecture Notes :  Lecture Notes      Finding intervals of concavity and inflection points of functions  Classifying critical points of a function using the Second Derivative Test  Sketching curves of functions using information from their first and second derivatives        Concave up, concave down      A parabola-like curve y = f(x) opening upward.    is CONCAVE UP  is increasing   Graph above tangent lines  Bends up     A curve y = f(x) bending downward: rising steeply, flattening at the top and falling slowly.    is CONCAVE DOWN  is decreasing   Graph below tangent lines  Bends down        Inflection point   An inflection point is a point on the graph where:  has a tangent line  the concavity changes (i.e. changes sign)     An increasing curve, concave down on the left and concave up on the right, with the inflection point marked where the concavity changes.     A curve that is concave up (a valley) on the left and concave down (a hump) on the right, with the inflection point marked where the concavity changes.             Second Derivative Test (SDT)   We can use the second derivative to classify critical points where .   If , has a local min. at .   A curve opening upward with its lowest point (c, f(c)) marked.      If , has a local max. at .   A curve opening downward with its highest point (c, f(c)) marked.     If : SDT inconclusive, use FDT.       When  does not mean there is no local extremum at .     Suppose that the derivatives of are  Find the intervals where is increasing, decreasing, concave up, concave down and the -coordinates of any extrema and inflection points of .  (Can assume and have the same domain.)    Sign charts for and :    Sign chart of f' with x = 2 and x = 10 marked: plus, 0, minus, DNE, plus; the shape of f above it rises, falls, then rises.     Sign chart of f'' with x = 2, 10 and 12 marked: minus, 0, minus, DNE, minus, 0, plus; above it, f is concave down on the first three intervals and concave up on the last.              Find and classify the critical points of .      SDT:   Sketch of y = x e^(2x): a curve with a low point at x = -1\/2, just left of the y-axis, rising steeply to the right.     So .       Basic shapes of graphs   A 3 by 3 table. Columns: f' > 0 (f increasing) and f' < 0 (f decreasing); rows: f'' > 0 (f concave up) and f'' < 0 (f concave down). Increasing and concave up: a curve rising more and more steeply. Decreasing and concave up: a curve falling and levelling off. Increasing and concave down: a curve rising and levelling off. Decreasing and concave down: a curve falling more and more steeply.       To sketch the graph of a function , combine these shapes according to the intervals where and are positive\/negative.    Sketch the graph of .    End behavior: and .        Sign of f' on a number line with x = 0 and x = 4 marked: minus, 0, plus, 0, minus.     Sign of f'' on a number line with x = 2 marked: plus, 0, minus.     Shape:    Interval  Shape dec. cc. up inc. cc up inc. cc. down dec. cc. down     Graph of y = f(x) on a grid for x from -7 to 7: coming down from the top left to a local min at (0, -1), rising through an inflection point at (2, 5\/3) to a local max at (4, 13\/3), then falling steeply.         Sketch the graph of a function with the following features. Label extrema, inflection points and asymptotes.  , , .  , .  , .  Sign chart for and :             Interval  Shape inc cc down dec cc down dec cc up inc cc up inc cc down    Graph on a grid with the vertical asymptote x = -1 and the horizontal asymptote y = 2: rising from the bottom left to a local max at (-3, 4), falling to minus infinity at x = -1; coming down from plus infinity just right of x = -1 to a local min at (2, -2), rising through an inflection point at (4, 1) and levelling off toward y = 2.         Suppose is continuous on . Below is the graph of the derivative of , .   Graph of y = f'(x) for x from -1 to 10, with a dashed vertical asymptote at x = 3: rising from near 0 to a peak at x = 1, crossing zero at x = 2 and plunging to minus infinity at x = 3; coming up from minus infinity on the right of x = 3, crossing zero at x = 4, a hump with its top at x = 5, touching zero at x = 7, a hump with its top at x = 8, crossing zero at x = 9 and falling.    Find the following: critical points of , intervals of increase and decrease of , location of local extrema, intervals where is concave up\/down, location of inflection points.      Critical points of :  increasing: ,   decreasing: ,   Local max. at   Local min. at   concave up on , ,   concave down on , ,    Inflection points at       For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-4-4",
  "level": "2",
  "url": "sec-4-4.html#obj-4-4",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Finding intervals of concavity and inflection points of functions  Classifying critical points of a function using the Second Derivative Test  Sketching curves of functions using information from their first and second derivatives   "
},
{
  "id": "def-4-4-concavity",
  "level": "2",
  "url": "sec-4-4.html#def-4-4-concavity",
  "type": "Definition",
  "number": "18.1",
  "title": "Concave up, concave down.",
  "body": " Concave up, concave down      A parabola-like curve y = f(x) opening upward.    is CONCAVE UP  is increasing   Graph above tangent lines  Bends up     A curve y = f(x) bending downward: rising steeply, flattening at the top and falling slowly.    is CONCAVE DOWN  is decreasing   Graph below tangent lines  Bends down     "
},
{
  "id": "def-4-4-inflection",
  "level": "2",
  "url": "sec-4-4.html#def-4-4-inflection",
  "type": "Definition",
  "number": "18.2",
  "title": "Inflection point.",
  "body": " Inflection point   An inflection point is a point on the graph where:  has a tangent line  the concavity changes (i.e. changes sign)     An increasing curve, concave down on the left and concave up on the right, with the inflection point marked where the concavity changes.     A curve that is concave up (a valley) on the left and concave down (a hump) on the right, with the inflection point marked where the concavity changes.      "
},
{
  "id": "thm-4-4-sdt",
  "level": "2",
  "url": "sec-4-4.html#thm-4-4-sdt",
  "type": "Theorem",
  "number": "18.3",
  "title": "Second Derivative Test (SDT).",
  "body": "  Second Derivative Test (SDT)   We can use the second derivative to classify critical points where .   If , has a local min. at .   A curve opening upward with its lowest point (c, f(c)) marked.      If , has a local max. at .   A curve opening downward with its highest point (c, f(c)) marked.     If : SDT inconclusive, use FDT.   "
},
{
  "id": "warn-4-4-sdt-zero",
  "level": "2",
  "url": "sec-4-4.html#warn-4-4-sdt-zero",
  "type": "Warning",
  "number": "18.4",
  "title": "When <span class=\"process-math\">\\(f''(c)=0\\)<\/span>.",
  "body": " When  does not mean there is no local extremum at .  "
},
{
  "id": "ex-4-4-1",
  "level": "2",
  "url": "sec-4-4.html#ex-4-4-1",
  "type": "Example",
  "number": "18.5",
  "title": "",
  "body": "  Suppose that the derivatives of are  Find the intervals where is increasing, decreasing, concave up, concave down and the -coordinates of any extrema and inflection points of .  (Can assume and have the same domain.)    Sign charts for and :    Sign chart of f' with x = 2 and x = 10 marked: plus, 0, minus, DNE, plus; the shape of f above it rises, falls, then rises.     Sign chart of f'' with x = 2, 10 and 12 marked: minus, 0, minus, DNE, minus, 0, plus; above it, f is concave down on the first three intervals and concave up on the last.           "
},
{
  "id": "ex-4-4-2",
  "level": "2",
  "url": "sec-4-4.html#ex-4-4-2",
  "type": "Example",
  "number": "18.6",
  "title": "",
  "body": "  Find and classify the critical points of .      SDT:   Sketch of y = x e^(2x): a curve with a low point at x = -1\/2, just left of the y-axis, rising steeply to the right.     So .   "
},
{
  "id": "ex-4-4-3",
  "level": "2",
  "url": "sec-4-4.html#ex-4-4-3",
  "type": "Example",
  "number": "18.7",
  "title": "",
  "body": "  Sketch the graph of .    End behavior: and .        Sign of f' on a number line with x = 0 and x = 4 marked: minus, 0, plus, 0, minus.     Sign of f'' on a number line with x = 2 marked: plus, 0, minus.     Shape:    Interval  Shape dec. cc. up inc. cc up inc. cc. down dec. cc. down     Graph of y = f(x) on a grid for x from -7 to 7: coming down from the top left to a local min at (0, -1), rising through an inflection point at (2, 5\/3) to a local max at (4, 13\/3), then falling steeply.     "
},
{
  "id": "ex-4-4-4",
  "level": "2",
  "url": "sec-4-4.html#ex-4-4-4",
  "type": "Example",
  "number": "18.8",
  "title": "",
  "body": "  Sketch the graph of a function with the following features. Label extrema, inflection points and asymptotes.  , , .  , .  , .  Sign chart for and :             Interval  Shape inc cc down dec cc down dec cc up inc cc up inc cc down    Graph on a grid with the vertical asymptote x = -1 and the horizontal asymptote y = 2: rising from the bottom left to a local max at (-3, 4), falling to minus infinity at x = -1; coming down from plus infinity just right of x = -1 to a local min at (2, -2), rising through an inflection point at (4, 1) and levelling off toward y = 2.     "
},
{
  "id": "ex-4-4-5",
  "level": "2",
  "url": "sec-4-4.html#ex-4-4-5",
  "type": "Example",
  "number": "18.9",
  "title": "",
  "body": "  Suppose is continuous on . Below is the graph of the derivative of , .   Graph of y = f'(x) for x from -1 to 10, with a dashed vertical asymptote at x = 3: rising from near 0 to a peak at x = 1, crossing zero at x = 2 and plunging to minus infinity at x = 3; coming up from minus infinity on the right of x = 3, crossing zero at x = 4, a hump with its top at x = 5, touching zero at x = 7, a hump with its top at x = 8, crossing zero at x = 9 and falling.    Find the following: critical points of , intervals of increase and decrease of , location of local extrema, intervals where is concave up\/down, location of inflection points.      Critical points of :  increasing: ,   decreasing: ,   Local max. at   Local min. at   concave up on , ,   concave down on , ,    Inflection points at     "
},
{
  "id": "ws-4-4",
  "level": "1",
  "url": "ws-4-4.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 18: Concavity and Curve Sketching (§4.4)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Find the open intervals where the functions below are increasing, decreasing, concave up, concave down and find the -coordinates of the local maxima, local minima and inflection points.        We need to calculate the first two derivatives of and chart their sign.             Therefore   is increasing on ,  is decreasing on ,  is concave up on ,  is concave down on ,  has a local maximum at and no local minimum,  has inflection points at .         We need to calculate the first two derivatives of and chart their sign.             We can conclude that   is increasing on ,  is decreasing on ,  is concave up on ,  is concave down on ,  has a local maximum at and a local minimum at ,  has inflection points at .         Suppose that is a continuous function on such that  and are critical points of ,  for in .      Is the location of a local maximum, local minimum, neither, or is there not enough information to say?   We have . So the Second Derivative Test tells us that has a at .      Is the location of a local maximum, local minimum, neither, or is there not enough information to say?   We have . So the Second Derivative Test tells us that has a at .      Find the open intervals in where is concave up, concave down and the -coordinates of the inflection points of .        So is concave up on , concave down on and has an inflection point at .        Sketch the graphs of the following functions. Your graph should clearly show any asymptotes, local extrema and inflection points of the functions.        Horizontal asymptotes: none since .  Vertical asymptotes: .  Info from first derivative:       So is increasing on , decreasing on , , has a local maximum at and no local minimum.  Info from second derivative:       So is concave up on , concave down on , and has an inflection point at .    Graph of y = 8\/x - x^2 with the vertical asymptote x = 0: on the left, a curve rising to a local max at x = -4^(1\/3) and falling to minus infinity at x = 0; on the right, a curve coming down from plus infinity, through an inflection point at x = 2 on the x-axis, and on down.       on    Horizontal asymptotes: none since we are graphing on a bounded interval.  Vertical asymptotes: , (since has infinite discontinuities at ).  Info from first derivative:       So is increasing on , decreasing on has a local maximum at and has a local minimum at .  Info from second derivative:       So is concave up on , concave down on and has an inflection point at .    Graph of y = tan(2x) - 8x between the vertical asymptotes x = -pi\/4 and x = pi\/4: rising from minus infinity to a local max at x = -pi\/6, falling through the inflection point at the origin to a local min at x = pi\/6, then rising to plus infinity.          Horizontal asymptotes: none since .  Vertical asymptotes: none since for all , so is continuous on .  Info from first derivative:       So is increasing on , decreasing on , has no local maximum and has a local minimum at .  Info from second derivative:        So is concave up on , concave down on and has inflection points at .    Graph of y = ln(x^2 + 4): a symmetric curve with a local min at x = 0 and inflection points at x = -2 and x = 2, rising slowly on both sides.          Horizontal asymptotes: none since and .  Vertical asymptotes: none since is continuous on .  Info from first derivative:       So is increasing on , decreasing on , has a local maximum at and a local minimum at .  Info from second derivative:       So is concave up on , concave down on and has an inflection point at .    Graph of y = (1\/2) x^(2\/3) (x + 5) on a grid: rising from minus infinity to a local max at x = -2, falling to a cusp (local min) at the origin, then rising through an inflection point at x = 1.         Suppose that is continuous on , and that     Find the critical points of .    when .  is undefined when .  Therefore, the critical points of are .      Find the intervals where is increasing and the intervals where is decreasing.   on , , and on . Therefore, is increasing on and decreasing on .      Find the location of the local extrema of .   Based on our previous answer, has a local maximum at and a local minimum at .      Find the intervals where is concave up and the intervals where is concave down.   on and on . So is concave up on and concave down on .      Find the -coordinates of the inflection points of .   The only place where changes concavity is .        Sketch the graph of a function with the following features. Label all asymptotes, local extrema and inflection points.  and .  and .  , , .  The first two derivatives of have the following sign chart.         Label all asymptotes, local extrema and inflection points.     A graph with the vertical asymptote x = -1 and the horizontal asymptote y = -2: rising from minus infinity to a local max at (-3, 2) and falling to minus infinity at x = -1; then from plus infinity down to a local min at (2, -5), up through an inflection point at (4, -3), approaching y = -2.         Sketch the graph of a function with the following features. Label all asymptotes, local extrema and inflection points.  The domain of is and the lines and are asymptotes of .  and .  , , and .  The signs of and are given by the following charts.            A graph with vertical asymptotes x = -3 and x = 1 and the horizontal asymptote y = 1: from plus infinity on the left down to a local min at (-4, -2) and up to plus infinity at x = -3; from plus infinity down through an inflection point at (-1, 2) to minus infinity at x = 1; then up from minus infinity to a local max at (3, 4), down through an inflection point at (5, 2), approaching y = 1.        Suppose that is a continuous function. The graph of the derivative of , , is sketched below.   Graph of y = f'(x) on a grid: on the left a curve that stays below the x-axis, with its highest point -2 at x = -3, plunging to minus infinity as x approaches -2; to the right of x = -2 a curve coming down from plus infinity, crossing zero at x = -1, with a low point -1 at x = 0, crossing zero again at x = 2, rising to about 1.7 at x = 4, then decreasing through zero at x = 5 and on down.       Find the critical points of .    when .  is undefined when .  Therefore, the critical points of are .      Find the open intervals where is increasing and the intervals where is decreasing.   is positive on and , so is increasing on . on and , so is decreasing on .      Find the location of the local extrema of .   has local maxima at ( changes from positive to negative) and local minima at ( changes from negative to positive).      Find the open intervals where is concave up and the intervals where is concave down.   is concave up when is increasing, which happens on . is concave down when is decreasing, which happens on .      Find the -coordinates of the inflection points of .   has inflection points at .     "
},
{
  "id": "ws-4-4-ex-1",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Find the open intervals where the functions below are increasing, decreasing, concave up, concave down and find the -coordinates of the local maxima, local minima and inflection points.        We need to calculate the first two derivatives of and chart their sign.             Therefore   is increasing on ,  is decreasing on ,  is concave up on ,  is concave down on ,  has a local maximum at and no local minimum,  has inflection points at .         We need to calculate the first two derivatives of and chart their sign.             We can conclude that   is increasing on ,  is decreasing on ,  is concave up on ,  is concave down on ,  has a local maximum at and a local minimum at ,  has inflection points at .     "
},
{
  "id": "ws-4-4-ex-2",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Suppose that is a continuous function on such that  and are critical points of ,  for in .      Is the location of a local maximum, local minimum, neither, or is there not enough information to say?   We have . So the Second Derivative Test tells us that has a at .      Is the location of a local maximum, local minimum, neither, or is there not enough information to say?   We have . So the Second Derivative Test tells us that has a at .      Find the open intervals in where is concave up, concave down and the -coordinates of the inflection points of .        So is concave up on , concave down on and has an inflection point at .    "
},
{
  "id": "ws-4-4-ex-3",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Sketch the graphs of the following functions. Your graph should clearly show any asymptotes, local extrema and inflection points of the functions.        Horizontal asymptotes: none since .  Vertical asymptotes: .  Info from first derivative:       So is increasing on , decreasing on , , has a local maximum at and no local minimum.  Info from second derivative:       So is concave up on , concave down on , and has an inflection point at .    Graph of y = 8\/x - x^2 with the vertical asymptote x = 0: on the left, a curve rising to a local max at x = -4^(1\/3) and falling to minus infinity at x = 0; on the right, a curve coming down from plus infinity, through an inflection point at x = 2 on the x-axis, and on down.       on    Horizontal asymptotes: none since we are graphing on a bounded interval.  Vertical asymptotes: , (since has infinite discontinuities at ).  Info from first derivative:       So is increasing on , decreasing on has a local maximum at and has a local minimum at .  Info from second derivative:       So is concave up on , concave down on and has an inflection point at .    Graph of y = tan(2x) - 8x between the vertical asymptotes x = -pi\/4 and x = pi\/4: rising from minus infinity to a local max at x = -pi\/6, falling through the inflection point at the origin to a local min at x = pi\/6, then rising to plus infinity.          Horizontal asymptotes: none since .  Vertical asymptotes: none since for all , so is continuous on .  Info from first derivative:       So is increasing on , decreasing on , has no local maximum and has a local minimum at .  Info from second derivative:        So is concave up on , concave down on and has inflection points at .    Graph of y = ln(x^2 + 4): a symmetric curve with a local min at x = 0 and inflection points at x = -2 and x = 2, rising slowly on both sides.          Horizontal asymptotes: none since and .  Vertical asymptotes: none since is continuous on .  Info from first derivative:       So is increasing on , decreasing on , has a local maximum at and a local minimum at .  Info from second derivative:       So is concave up on , concave down on and has an inflection point at .    Graph of y = (1\/2) x^(2\/3) (x + 5) on a grid: rising from minus infinity to a local max at x = -2, falling to a cusp (local min) at the origin, then rising through an inflection point at x = 1.     "
},
{
  "id": "ws-4-4-ex-4",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Suppose that is continuous on , and that     Find the critical points of .    when .  is undefined when .  Therefore, the critical points of are .      Find the intervals where is increasing and the intervals where is decreasing.   on , , and on . Therefore, is increasing on and decreasing on .      Find the location of the local extrema of .   Based on our previous answer, has a local maximum at and a local minimum at .      Find the intervals where is concave up and the intervals where is concave down.   on and on . So is concave up on and concave down on .      Find the -coordinates of the inflection points of .   The only place where changes concavity is .    "
},
{
  "id": "ws-4-4-ex-5",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Sketch the graph of a function with the following features. Label all asymptotes, local extrema and inflection points.  and .  and .  , , .  The first two derivatives of have the following sign chart.         Label all asymptotes, local extrema and inflection points.     A graph with the vertical asymptote x = -1 and the horizontal asymptote y = -2: rising from minus infinity to a local max at (-3, 2) and falling to minus infinity at x = -1; then from plus infinity down to a local min at (2, -5), up through an inflection point at (4, -3), approaching y = -2.    "
},
{
  "id": "ws-4-4-ex-6",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "   Sketch the graph of a function with the following features. Label all asymptotes, local extrema and inflection points.  The domain of is and the lines and are asymptotes of .  and .  , , and .  The signs of and are given by the following charts.            A graph with vertical asymptotes x = -3 and x = 1 and the horizontal asymptote y = 1: from plus infinity on the left down to a local min at (-4, -2) and up to plus infinity at x = -3; from plus infinity down through an inflection point at (-1, 2) to minus infinity at x = 1; then up from minus infinity to a local max at (3, 4), down through an inflection point at (5, 2), approaching y = 1.    "
},
{
  "id": "ws-4-4-ex-7",
  "level": "2",
  "url": "ws-4-4.html#ws-4-4-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Suppose that is a continuous function. The graph of the derivative of , , is sketched below.   Graph of y = f'(x) on a grid: on the left a curve that stays below the x-axis, with its highest point -2 at x = -3, plunging to minus infinity as x approaches -2; to the right of x = -2 a curve coming down from plus infinity, crossing zero at x = -1, with a low point -1 at x = 0, crossing zero again at x = 2, rising to about 1.7 at x = 4, then decreasing through zero at x = 5 and on down.       Find the critical points of .    when .  is undefined when .  Therefore, the critical points of are .      Find the open intervals where is increasing and the intervals where is decreasing.   is positive on and , so is increasing on . on and , so is decreasing on .      Find the location of the local extrema of .   has local maxima at ( changes from positive to negative) and local minima at ( changes from negative to positive).      Find the open intervals where is concave up and the intervals where is concave down.   is concave up when is increasing, which happens on . is concave down when is decreasing, which happens on .      Find the -coordinates of the inflection points of .   has inflection points at .    "
},
{
  "id": "sec-4-5",
  "level": "1",
  "url": "sec-4-5.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 19: L’Hôpital’s Rule (§4.5)",
  "body": "  Lecture Notes :  Lecture Notes       Calculating limits of indeterminate forms 0\/0, infinity\/infinity and 0*infinity  Calculating limits of indeterminate powers        Indeterminate form   Indeterminate form : limit form that cannot be determined solely by the separate limits of its parts.      is NOT indeterminate because every limit of this form is 0.  is indeterminate because not all limits of this form give the same result.  all three limits are yet they all have different values.      Common indeterminate forms    When a limit is indeterminate, more work is needed to determine its value.       L'Hôpital's Rule (L'H)   If substitution in gives or , then provided the new limit exists or is infinite.  This works also if or for one-sided limits.       Not the Quotient Rule  This is NOT the Quotient Rule: we are taking the derivative of and separately.  Quotient Rule: .     Evaluate .    substitution gives : can use L'H.      Evaluate .         You try!   Evaluate .        You try!   Find all asymptotes of .    HAs: calculate limits at and .  .  so .   VAs: first find discontinuities: Each of these could be either a hole or a VA – calculate limit to find out.   so limit is infinite and .  so is a hole.        Evaluate .      : rewrite as a fraction and use L'H.      Evaluate .     indeterminate power: apply to both sides.    this is , not the original limit.      You try!   Evaluate .      indeterminate power: apply to both sides.    this is , not the original limit.          L'Hôpital's Rule does not work for every limit  Some examples:    L'H gives a repeating cycle and never yields a determinate form.  But we can calculate this limit with algebra.     L'H would yield: DNE so L'H does not apply.   Instead, we can calculate this limit with the Squeeze Theorem.  Since , we have and  So .     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-4-5",
  "level": "2",
  "url": "sec-4-5.html#obj-4-5",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating limits of indeterminate forms 0\/0, infinity\/infinity and 0*infinity  Calculating limits of indeterminate powers   "
},
{
  "id": "def-4-5-indeterminate",
  "level": "2",
  "url": "sec-4-5.html#def-4-5-indeterminate",
  "type": "Definition",
  "number": "19.1",
  "title": "Indeterminate form.",
  "body": " Indeterminate form   Indeterminate form : limit form that cannot be determined solely by the separate limits of its parts.   "
},
{
  "id": "thm-4-5-lhopital",
  "level": "2",
  "url": "sec-4-5.html#thm-4-5-lhopital",
  "type": "Theorem",
  "number": "19.2",
  "title": "L’Hôpital’s Rule (L’H).",
  "body": "  L'Hôpital's Rule (L'H)   If substitution in gives or , then provided the new limit exists or is infinite.  This works also if or for one-sided limits.   "
},
{
  "id": "warn-4-5-quotient",
  "level": "2",
  "url": "sec-4-5.html#warn-4-5-quotient",
  "type": "Warning",
  "number": "19.3",
  "title": "Not the Quotient Rule.",
  "body": " Not the Quotient Rule  This is NOT the Quotient Rule: we are taking the derivative of and separately.  Quotient Rule: .  "
},
{
  "id": "ex-4-5-1",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-1",
  "type": "Example",
  "number": "19.4",
  "title": "",
  "body": "  Evaluate .    substitution gives : can use L'H.   "
},
{
  "id": "ex-4-5-2",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-2",
  "type": "Example",
  "number": "19.5",
  "title": "",
  "body": "  Evaluate .      "
},
{
  "id": "ex-4-5-3",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-3",
  "type": "Example",
  "number": "19.6",
  "title": "You try!",
  "body": " You try!   Evaluate .      "
},
{
  "id": "ex-4-5-4",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-4",
  "type": "Example",
  "number": "19.7",
  "title": "You try!",
  "body": " You try!   Find all asymptotes of .    HAs: calculate limits at and .  .  so .   VAs: first find discontinuities: Each of these could be either a hole or a VA – calculate limit to find out.   so limit is infinite and .  so is a hole.    "
},
{
  "id": "ex-4-5-5",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-5",
  "type": "Example",
  "number": "19.8",
  "title": "",
  "body": "  Evaluate .      : rewrite as a fraction and use L'H.   "
},
{
  "id": "ex-4-5-6",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-6",
  "type": "Example",
  "number": "19.9",
  "title": "",
  "body": "  Evaluate .     indeterminate power: apply to both sides.    this is , not the original limit.    "
},
{
  "id": "ex-4-5-7",
  "level": "2",
  "url": "sec-4-5.html#ex-4-5-7",
  "type": "Example",
  "number": "19.10",
  "title": "You try!",
  "body": " You try!   Evaluate .      indeterminate power: apply to both sides.    this is , not the original limit.     "
},
{
  "id": "warn-4-5-not-every-limit",
  "level": "2",
  "url": "sec-4-5.html#warn-4-5-not-every-limit",
  "type": "Warning",
  "number": "19.11",
  "title": "L’Hôpital’s Rule does not work for every limit.",
  "body": " L'Hôpital's Rule does not work for every limit  Some examples:    L'H gives a repeating cycle and never yields a determinate form.  But we can calculate this limit with algebra.     L'H would yield: DNE so L'H does not apply.   Instead, we can calculate this limit with the Squeeze Theorem.  Since , we have and  So .   "
},
{
  "id": "ws-4-5",
  "level": "1",
  "url": "ws-4-5.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 19: L’Hôpital’s Rule (§4.5)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following limits. Note: L'Hôpital's Rule is not possible\/necessary for every limit.       We can compute this limit using L'Hôpital's Rule with the indeterminate form . This gives        We can compute this limit using L'Hôpital's Rule twice with the indeterminate form . This gives         This limit is an indeterminate form . We can resolve the indeterminate form using L'Hôpital's Rule, remembering that for a positive constant , we have We obtain        We can compute this limit using L'Hôpital's Rule twice with the indeterminate form . This gives        This limit is an indeterminate form . It can be evaluated by combining the logarithms and evaluating the limit of the inside. This gives        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .        This limit is a indeterminate form, which we can evaluate using L'Hôpital's Rule. We obtain         This limit is an indeterminate form . However, we cannot use L'Hôpital's Rule here. This is because L'Hôpital's Rule only applies if the resulting limit exists or is infinite, but here, the resulting limit does not exist. The Squeeze Theorem will work for this limit. Since for all , we have for any (dividing by reverses the inequalities). Furthermore, we have Since the two limits are equal, we conclude that        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the exponent is not equal to , it is approaching 0. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .        This limit is an indeterminate form . We can resolve the indeterminate form by rewriting the expression as a fraction of the form and applying L'Hôpital's Rule 3 times. This gives         This limit is an indeterminate form . We can resolve the indeterminate form by rewriting the expression as a fraction of the form and applying L'Hôpital's Rule. This gives        This limit is an indeterminate form , but using L'Hôpital's Rule would result in an infinite loop and would not help evaluate the limit. Instead, we use algebra to cancel out the highest powers of . We have        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule twice. This gives Now we calculate the limit of the exponent using L'Hôpital's Rule and we obtain This is the of the original limit , so we now solve for and we get .         This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the exponent is not equal to 0, it is approaching 0. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .         This limit is a indeterminate form that requires using L'Hôpital's Rule twice.        This limit is a indeterminate form. We first write the expression as a fraction, then use L'Hôpital's Rule twice.        Method 1: Using algebra. Method 2: Using L'Hôpital's Rule.        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the limit and applying L'Hôpital's Rule. This gives: This is the of the original limit, so we now solve for and we get .        This limit is an indeterminate form . We can rewrite the expression as a fraction and use L'Hôpital's Rule.        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the limit and applying L'Hôpital's Rule. This gives. This is the of the original limit, so we now solve for and we get .        Find all asymptotes of the following functions.       To find potential vertical asymptotes, we set the denominator equal to 0. This gives , so and or . These are -values where is discontinuous, and we now need to check whether has an asymptote or a hole at these -values.  Substituting gives which has the form . Therefore, is an asymptote of .  Substituting gives , so we need more analysis. We have Therefore, does not have a vertical asymptote at – it has a removable discontinuity (hole) there.    To find the horizontal asymptotes, we compute the limits of at and . We have In conclusion, the only vertical asymptote of is and the only horizontal asymptote of is .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , so and or . These are -values where is discontinuous, and we now need to check whether has an asymptote or a hole at these -values.  Substituting gives which has the form . Therefore, is an asymptote of .  Substituting gives , so we need more analysis. We have Since we have obtained the form , so is an asymptote of .    To find the horizontal asymptotes of , we compute the limits of at and . To this end, we will use the Squeeze Theorem since is a fraction with a bounded numerator and a denominator going to . We have so for , , where (for the denominator is negative and both inequalities are reversed). Furthermore, , so .  In conclusion, the vertical asymptotes of are and the horizontal asymptote is .         To find potential vertical asymptotes, we set the denominator equal to 0. This gives , which has no solution since for any . Hence, has no vertical asymptote. To find the horizontal asymptotes, we compute the limits of at and . We have  Hence, the horizontal asymptotes of are .     "
},
{
  "id": "ws-4-5-ex-1",
  "level": "2",
  "url": "ws-4-5.html#ws-4-5-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following limits. Note: L'Hôpital's Rule is not possible\/necessary for every limit.       We can compute this limit using L'Hôpital's Rule with the indeterminate form . This gives        We can compute this limit using L'Hôpital's Rule twice with the indeterminate form . This gives         This limit is an indeterminate form . We can resolve the indeterminate form using L'Hôpital's Rule, remembering that for a positive constant , we have We obtain        We can compute this limit using L'Hôpital's Rule twice with the indeterminate form . This gives        This limit is an indeterminate form . It can be evaluated by combining the logarithms and evaluating the limit of the inside. This gives        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .        This limit is a indeterminate form, which we can evaluate using L'Hôpital's Rule. We obtain         This limit is an indeterminate form . However, we cannot use L'Hôpital's Rule here. This is because L'Hôpital's Rule only applies if the resulting limit exists or is infinite, but here, the resulting limit does not exist. The Squeeze Theorem will work for this limit. Since for all , we have for any (dividing by reverses the inequalities). Furthermore, we have Since the two limits are equal, we conclude that        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the exponent is not equal to , it is approaching 0. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .        This limit is an indeterminate form . We can resolve the indeterminate form by rewriting the expression as a fraction of the form and applying L'Hôpital's Rule 3 times. This gives         This limit is an indeterminate form . We can resolve the indeterminate form by rewriting the expression as a fraction of the form and applying L'Hôpital's Rule. This gives        This limit is an indeterminate form , but using L'Hôpital's Rule would result in an infinite loop and would not help evaluate the limit. Instead, we use algebra to cancel out the highest powers of . We have        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule twice. This gives Now we calculate the limit of the exponent using L'Hôpital's Rule and we obtain This is the of the original limit , so we now solve for and we get .         This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the exponent is not equal to 0, it is approaching 0. We can resolve the indeterminate form by taking the of the original limit and applying L'Hôpital's Rule. This gives This is the of the original limit , so we now solve for and we get .         This limit is a indeterminate form that requires using L'Hôpital's Rule twice.        This limit is a indeterminate form. We first write the expression as a fraction, then use L'Hôpital's Rule twice.        Method 1: Using algebra. Method 2: Using L'Hôpital's Rule.        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the limit and applying L'Hôpital's Rule. This gives: This is the of the original limit, so we now solve for and we get .        This limit is an indeterminate form . We can rewrite the expression as a fraction and use L'Hôpital's Rule.        This limit is an indeterminate power . Warning: limits of the form need not be equal to 1! This is because the base is not equal to 1, it is approaching 1. We can resolve the indeterminate form by taking the of the limit and applying L'Hôpital's Rule. This gives. This is the of the original limit, so we now solve for and we get .    "
},
{
  "id": "ws-4-5-ex-2",
  "level": "2",
  "url": "ws-4-5.html#ws-4-5-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Find all asymptotes of the following functions.       To find potential vertical asymptotes, we set the denominator equal to 0. This gives , so and or . These are -values where is discontinuous, and we now need to check whether has an asymptote or a hole at these -values.  Substituting gives which has the form . Therefore, is an asymptote of .  Substituting gives , so we need more analysis. We have Therefore, does not have a vertical asymptote at – it has a removable discontinuity (hole) there.    To find the horizontal asymptotes, we compute the limits of at and . We have In conclusion, the only vertical asymptote of is and the only horizontal asymptote of is .        To find potential vertical asymptotes, we set the denominator equal to 0. This gives , so and or . These are -values where is discontinuous, and we now need to check whether has an asymptote or a hole at these -values.  Substituting gives which has the form . Therefore, is an asymptote of .  Substituting gives , so we need more analysis. We have Since we have obtained the form , so is an asymptote of .    To find the horizontal asymptotes of , we compute the limits of at and . To this end, we will use the Squeeze Theorem since is a fraction with a bounded numerator and a denominator going to . We have so for , , where (for the denominator is negative and both inequalities are reversed). Furthermore, , so .  In conclusion, the vertical asymptotes of are and the horizontal asymptote is .         To find potential vertical asymptotes, we set the denominator equal to 0. This gives , which has no solution since for any . Hence, has no vertical asymptote. To find the horizontal asymptotes, we compute the limits of at and . We have  Hence, the horizontal asymptotes of are .    "
},
{
  "id": "sec-4-6",
  "level": "1",
  "url": "sec-4-6.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 20: Optimization (§4.6)",
  "body": "  Lecture Notes :  Lecture Notes      Solving constrained optimization problems on closed and bounded intervals  Solving constrained optimization problems on intervals that are either not closed or unbounded     Goal : solve applied problems involving finding min. and max. of functions on an interval .    closed and bounded : can use techniques from : .  not closed or not bounded : use following theorem.     Unique Critical Point Theorem   If is the only critical point of on and has a local min.\/max. at , then is the absolute min.\/max. of on .       An irrigation channel with a rectangular cross-section of width and height is to be dug. To allow enough water to flow, the cross-sectional area must be 8 m . The length of contact of water in a cross-section causes friction and is called the wetted perimeter.  Find the dimensions and that minimize the wetted perimeter.      A channel drawn as an open box filled with water (blue): its front cross-section has width w and height h; the bottom and the two sides of the cross-section (red) form the wetted perimeter.    Objective function : wetted perimeter  Constraint : area is 8 m     Use constraint equation to write objective as a function of 1 variable only: So  Feasible interval : lengths cannot be negative.  Find the absolute min. of on :   CPs:   Check is the location of a local min.:  Since is the only CP of on , it must be the location of the absolute min.  Conclusion : the minimal wetted perimeter is for        Tips to solve optimization problems    Identify objective function (quantity to optimize) and constraint equation (known value relating variables).  Write objective as a function of one variable using constraint.  Find feasible interval taking physical limitations into account.  Find absolute max. or min. of objective function in interval.       A storage tank is built in the shape of a cylinder with open top. The tank must hold a volume of ft . The material used for the bottom of the tank costs $6 per ft , and the material used for the side of the tank costs $15 per ft . Find the dimensions of the cheapest tank.      A cylinder with radius r (orange, on the top circle) and height h (blue); the back half of the bottom circle is dashed.    Objective function : cost of the tank.   Constraint : volume is .  Objective in terms of only:    Feasible interval : lengths cannot be negative. So the interval for is .  Now we find the location of the abs. min. of on .  Critical points :   Now check there is an absolute min. at .  Since is the only CP in , it is the location of the absolute min. on .   Conclusion : cheapest tank has dimensions:   Sketch of C(r) for r > 0: coming down from infinity near r = 0 to a minimum at r = 5 and rising again.             A cylindrical log with a rectangular beam (red) carved out of it along its length.     Cross-sectional view: a circle with the beam's rectangle inscribed in it; the width w (green) along the bottom and the depth d (blue) along the right side.     A rectangular wooden beam is carved out of a cylindrical log of radius 3 ft. The structural strength of the beam (i.e. how much weight it can bear) is given by , where and are the width and depth of the beam in ft.   Find the dimensions of the beam with maximal structural strength.     Objective : .   A right triangle with hypotenuse 6 (purple), horizontal side w (green) and vertical side d (blue).     Constraint : diameter is 6, so .  Objective in terms of only:  Feasible interval : and so, .   We find the absolute max. of in .  CPs:   To check is maximized at , we evaluate at endpoints and CPs:          So the strength is maximal when         A rectangular box has total surface area 216 in and its length is 4 times its width. Find the dimensions of such a box with largest volume.      A rectangular box with hidden edges dashed: height H (green), length L (orange) and width W (blue).    Objective : volume .   Constraints :  Objective in terms of only:  So  Feasible interval :   Find the absolute max. of on .  Now justify is the location of the absolute max. of on .  Since is the only CP in , absolute max. at .  So volume is maximal for         A 2 ft wall stands 16 ft away from an infinitely tall building. Find the length of the shortest straight beam that will reach the building from the ground outside the wall.      The ground, a wall of height 2 and, 16 further on, a tall building; a straight beam L (red, labelled laser beam) goes from the ground, a distance x before the wall, over the top of the wall to the building, reaching it at height h.    Objective : length of beam. For easier differentiation, we will optimize the square of the length.   Constraint : similar triangles .  So objective is   Feasible interval: .  We find the min. of on .  Critical points:   Check that is the location of the abs. min. of on :  So local min. at .   Since is the only CP in , abs. min. at .   So the shortest beam is obtained when ft. It has length     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-4-6",
  "level": "2",
  "url": "sec-4-6.html#obj-4-6",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Solving constrained optimization problems on closed and bounded intervals  Solving constrained optimization problems on intervals that are either not closed or unbounded   "
},
{
  "id": "thm-4-6-unique-cp",
  "level": "2",
  "url": "sec-4-6.html#thm-4-6-unique-cp",
  "type": "Theorem",
  "number": "20.1",
  "title": "Unique Critical Point Theorem.",
  "body": " Unique Critical Point Theorem   If is the only critical point of on and has a local min.\/max. at , then is the absolute min.\/max. of on .   "
},
{
  "id": "ex-4-6-1",
  "level": "2",
  "url": "sec-4-6.html#ex-4-6-1",
  "type": "Example",
  "number": "20.2",
  "title": "",
  "body": "   An irrigation channel with a rectangular cross-section of width and height is to be dug. To allow enough water to flow, the cross-sectional area must be 8 m . The length of contact of water in a cross-section causes friction and is called the wetted perimeter.  Find the dimensions and that minimize the wetted perimeter.      A channel drawn as an open box filled with water (blue): its front cross-section has width w and height h; the bottom and the two sides of the cross-section (red) form the wetted perimeter.    Objective function : wetted perimeter  Constraint : area is 8 m     Use constraint equation to write objective as a function of 1 variable only: So  Feasible interval : lengths cannot be negative.  Find the absolute min. of on :   CPs:   Check is the location of a local min.:  Since is the only CP of on , it must be the location of the absolute min.  Conclusion : the minimal wetted perimeter is for   "
},
{
  "id": "mth-4-6-tips",
  "level": "2",
  "url": "sec-4-6.html#mth-4-6-tips",
  "type": "Method",
  "number": "20.3",
  "title": "Tips to solve optimization problems.",
  "body": " Tips to solve optimization problems    Identify objective function (quantity to optimize) and constraint equation (known value relating variables).  Write objective as a function of one variable using constraint.  Find feasible interval taking physical limitations into account.  Find absolute max. or min. of objective function in interval.    "
},
{
  "id": "ex-4-6-2",
  "level": "2",
  "url": "sec-4-6.html#ex-4-6-2",
  "type": "Example",
  "number": "20.4",
  "title": "",
  "body": "  A storage tank is built in the shape of a cylinder with open top. The tank must hold a volume of ft . The material used for the bottom of the tank costs $6 per ft , and the material used for the side of the tank costs $15 per ft . Find the dimensions of the cheapest tank.      A cylinder with radius r (orange, on the top circle) and height h (blue); the back half of the bottom circle is dashed.    Objective function : cost of the tank.   Constraint : volume is .  Objective in terms of only:    Feasible interval : lengths cannot be negative. So the interval for is .  Now we find the location of the abs. min. of on .  Critical points :   Now check there is an absolute min. at .  Since is the only CP in , it is the location of the absolute min. on .   Conclusion : cheapest tank has dimensions:   Sketch of C(r) for r > 0: coming down from infinity near r = 0 to a minimum at r = 5 and rising again.      "
},
{
  "id": "ex-4-6-3",
  "level": "2",
  "url": "sec-4-6.html#ex-4-6-3",
  "type": "Example",
  "number": "20.5",
  "title": "",
  "body": "     A cylindrical log with a rectangular beam (red) carved out of it along its length.     Cross-sectional view: a circle with the beam's rectangle inscribed in it; the width w (green) along the bottom and the depth d (blue) along the right side.     A rectangular wooden beam is carved out of a cylindrical log of radius 3 ft. The structural strength of the beam (i.e. how much weight it can bear) is given by , where and are the width and depth of the beam in ft.   Find the dimensions of the beam with maximal structural strength.     Objective : .   A right triangle with hypotenuse 6 (purple), horizontal side w (green) and vertical side d (blue).     Constraint : diameter is 6, so .  Objective in terms of only:  Feasible interval : and so, .   We find the absolute max. of in .  CPs:   To check is maximized at , we evaluate at endpoints and CPs:          So the strength is maximal when    "
},
{
  "id": "ex-4-6-4",
  "level": "2",
  "url": "sec-4-6.html#ex-4-6-4",
  "type": "Example",
  "number": "20.6",
  "title": "",
  "body": "  A rectangular box has total surface area 216 in and its length is 4 times its width. Find the dimensions of such a box with largest volume.      A rectangular box with hidden edges dashed: height H (green), length L (orange) and width W (blue).    Objective : volume .   Constraints :  Objective in terms of only:  So  Feasible interval :   Find the absolute max. of on .  Now justify is the location of the absolute max. of on .  Since is the only CP in , absolute max. at .  So volume is maximal for   "
},
{
  "id": "ex-4-6-5",
  "level": "2",
  "url": "sec-4-6.html#ex-4-6-5",
  "type": "Example",
  "number": "20.7",
  "title": "",
  "body": "    A 2 ft wall stands 16 ft away from an infinitely tall building. Find the length of the shortest straight beam that will reach the building from the ground outside the wall.      The ground, a wall of height 2 and, 16 further on, a tall building; a straight beam L (red, labelled laser beam) goes from the ground, a distance x before the wall, over the top of the wall to the building, reaching it at height h.    Objective : length of beam. For easier differentiation, we will optimize the square of the length.   Constraint : similar triangles .  So objective is   Feasible interval: .  We find the min. of on .  Critical points:   Check that is the location of the abs. min. of on :  So local min. at .   Since is the only CP in , abs. min. at .   So the shortest beam is obtained when ft. It has length   "
},
{
  "id": "ws-4-6",
  "level": "1",
  "url": "ws-4-6.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 20: Optimization (§4.6)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Farmer Brown wants to enclose rectangular pens for the animals on her farm. The three parts of this problem are independent.     Suppose that Farmer Brown wants to enclose a single pen alongside a river with 300 ft of fencing. The side of the pen alongside the river needs no fencing. What dimensions (length and width) would produce the pen with largest surface area?   Call the width and the height of the pen, see figure below.   A rectangular pen along a river: the river side has no fence; the fence (red) has two sides of length w and one side of length h.    The objective function is the area of the pen . To express this function in terms of a single variable, we use the constraint given by the fact that the amount of fencing is 300. This gives the equation , so . Therefore, the objective function in terms of the variable is .  To find the feasible interval, observe that lengths cannot be negative, so we need and . This last inequality gives , so . Therefore, the interval is .   We now use calculus to find the absolute maximum of on . First, we find the critical points. We have . The equation gives the solution , which is the only critical point. To find the absolute maximum, we now evaluate at the critical point and the endpoints.     Hence, the area of the pen is maximal when its width is and its height is .      Suppose that Farmer Brown has 360 ft of fencing to enclose 2 adjacent pens. Both pens have the same height, but the second one is twice as wide as the first. What is the largest total area that can be enclosed?   Call the height of the pens and the width of the smaller one, see figure below.   Two adjacent rectangular pens of height h: the first of width w, the second of width 2w; the total width is 3w.    The objective function is the total area of both pens . To express this function in terms of a single variable, we use the constraint given by the fact that the amount of fencing is 360. This gives the equation , so . Therefore, the objective function in terms of the variable is .  To find the feasible interval, observe that lengths cannot be negative, so we need and . This last inequality gives , so . Therefore, the interval is .   We now use calculus to find the absolute maximum of on . First, we find the critical points. We have . The equation gives the solution , which is the only critical point. To find the absolute maximum, we now evaluate at the critical point and the endpoints.     Therefore, the maximal total area that can be enclosed is .      Suppose that Farmer Brown wants to enclose a total of 2,400 ft in two adjacent pens having the same dimensions. What is the minimal amount of fencing needed?   Call the height and the width of the pens, see figure below.   Two adjacent rectangular pens of the same size, each of width w and height h; the total width is 2w.    The objective function is the amount of fencing used (or perimeter of the figure), . To express this function in terms of a single variable, we use the constraint given by the fact that the total area is 2,400 ft . This gives , so . Therefore, the objective function in terms of the variable is .  To find the feasible interval, observe that lengths cannot be negative, so we need and . This last inequality gives , so . Therefore, the interval is .   We now use calculus to find the absolute minimum of on . First, we find the critical points. We have . The equation gives , so . The only critical point in the feasible interval is .  To determine if gives a local maximum or minimum of , we use the SDT. We have . Since on , is concave up on , and therefore gives a local minimum of . Hence, the minimal amount of fencing needed is .        A rectangular box has total surface area 216 in , and the length of its base is 4 times its width. Find the dimensions of such a box with largest volume.    Call the width of the box and its height, see figure below.   A rectangular box with hidden edges dashed: height h, base length 4w and base width w.    The objective function is the volume of the box . The constraint equation is given by the surface area being 216, which gives , or . Solving this for gives , or . Therefore, the objective function in terms of the variable is .  To find the feasible interval, we observe that lengths cannot be negative, so we need and . This last inequality gives , which gives . So the interval is .  We now use calculus to find the absolute maximum of on the interval . We have . The equation gives , so . The only critical point in is .   Let us use the SDT to determine whether has a maximum or a minimum at . We have . Since on the interval , is concave down in , and therefore reaches its absolute maximum at . Hence, the box with largest volume has width , height and length .       A closed cylindrical box has total surface area ft . Find the dimensions of the box (height and radius) that give the maximum possible volume.     The objective function is the volume . This is subject to the constraint that the total surface area is , so . This gives . So the volume expressed in terms of only is To find the interval of interest, observe that lengths cannot be negative, so we need and . This last condition gives and . So the interval of interest is .  We now find the critical points in the interval. We have , so when . To check that this does give the maximum, we can use the SDT and observe that , which is negative on . Hence, is concave down on . So the volume is maximal when and .       A closed cylindrical box has volume ft . Find the dimensions of the box (height and radius) that give the minimal possible surface area.     Call the radius of the cylinder and its height. The objective function is the surface area of the box . The volume being gives the constraint , so . Therefore, we can write the surface area in terms of the variable only as The interval of interest is . We now find the absolute minimum of on that interval. We have The equation gives , so is the only critical point of . We can test whether has a local maximum or minimum at using the Second Derivative Test. We have Hence, is concave up on , so there is a local minimum at . Since is the only critical point of , it must be the location of the absolute minimum of . In conclusion, the box with the minimal possible surface area has radius and height .       A rectangular box is created by cutting equal size squares from the corners of a 10 in by 20 in cardboard rectangle and folding the sides. What size should the cut squares be for the resulting box to have the largest possible volume?    Call the side length of the squares cut from the corners of the rectangle. The resulting box has height , length and width , see figure below.    The cardboard rectangle with a square of side x cut from each corner (dashed); the remaining middle part is 20 - 2x long and 10 - 2x wide.      The folded open box: height x, length 20 - 2x and width 10 - 2x.      The objective function is the volume of the box . To find the interval of interest, observe that all lengths must be positive, so we need , and . This gives the interval . We now use calculus to find the absolute maximum of on .  First, we find the critical points of . We have . Using the quadratic formula, the solutions of are . The only critical point in the interval of interest is . We now evaluate at the critical point and the endpoint.  .  is some positive value.  .  Therefore, the volume is maximal when the square cut off from the corners has base .       A rectangle has base on the -axis and its two other vertices on the graph of . Find the dimensions of such a rectangle with largest possible area.    Call the vertex of the rectangle on the graph in the first quadrant, see figure below.   The bell-shaped graph of y = 1\/(25 + x^2) and a rectangle with its base on the x-axis, symmetric about the y-axis, whose upper corners lie on the graph; the upper right corner is (x, y).   The rectangle has base and height . The objective function is the area . The constraint is given by the fact that is a point on the graph, which gives the equation . Therefore, the objective function in terms of the variable only is .  To find the feasible interval, observe that can be any point on the graph in the first quadrant, so we have . This gives the interval .   We now use calculus to find the absolute maximum of on the interval . First, we find the critical points. We have The equation gives the solutions , and there are no values of for which is undefined. Therefore, the only critical point in is . We can use the FDT to classify the critical point. When , we have , so is increasing on . When , we have , so is decreasing on . Therefore, we can conclude that the absolute maximum of occurs when . For this value of , the rectangle has width and height .        A circular cone is created by cutting a circular sector from a disk of radius 9 in and sealing the resulting open wedge together. What is the largest possible volume of such a cone?    Call and the height and radius of the resulting cone, see figure below.    A disk of radius 9 (dashed) from which a sector is cut; the remaining arc (red) and the two radii (blue) are marked.      The resulting cone: slant height 9, height h and base radius r.      The objective function is the volume of the cone . The constraint is given by the fact that the slant height of the cone is 9 – the radius of the original disk. Therefore, , which gives . Hence, the volume in terms of the variable only is .  To find the feasible interval, observe that the height can take any value between 0 (which occurs when we don't cut anything from the disk and get a flat cone) and 9 (which occurs when we cut off the entire disk and get just a line segment as cone). Therefore, the interval is .  We now use calculus to find the absolute maximum of on . First, we find the critical points. We have So when , which gives the solutions . The only solution in the feasible interval is . We now evaluate at the endpoints and the critical points.     Hence, the largest possible value of the volume of such a cone is .       The parts of this problem are independent.     Find the point on the line that is closest to the origin.   We find the absolute minimum of the square of the distance between the origin and a point on the line. The objective function is therefore , subject to the constraint . The constraint gives , so the objective function in terms of only is . The feasible interval is as the point can be anywhere on the line.  We now use calculus to find the absolute minimum of on . We have . Therefore, the only critical point of is . Since , is concave up on , and thus reaches its absolute minimum at . For this value of , we have . Hence, the point on the line closest to the origin is .      Find the point on the graph of that is closest to the point .   We find the absolute minimum of the square of the distance between the point and a point on the curve. The objective function is therefore , subject to the constraint . Using the constraint, the objective function in terms of only is . The feasible interval is as the point can be anywhere on the graph of .  We now use calculus to find the absolute minimum of on . We have . Therefore, the only critical point of is . Since , is concave up on , and thus reaches its absolute minimum at . For this value of , we have . Hence, the point on the curve closest to is .     "
},
{
  "id": "ws-4-6-ex-1",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Farmer Brown wants to enclose rectangular pens for the animals on her farm. The three parts of this problem are independent.     Suppose that Farmer Brown wants to enclose a single pen alongside a river with 300 ft of fencing. The side of the pen alongside the river needs no fencing. What dimensions (length and width) would produce the pen with largest surface area?   Call the width and the height of the pen, see figure below.   A rectangular pen along a river: the river side has no fence; the fence (red) has two sides of length w and one side of length h.    The objective function is the area of the pen . To express this function in terms of a single variable, we use the constraint given by the fact that the amount of fencing is 300. This gives the equation , so . Therefore, the objective function in terms of the variable is .  To find the feasible interval, observe that lengths cannot be negative, so we need and . This last inequality gives , so . Therefore, the interval is .   We now use calculus to find the absolute maximum of on . First, we find the critical points. We have . The equation gives the solution , which is the only critical point. To find the absolute maximum, we now evaluate at the critical point and the endpoints.     Hence, the area of the pen is maximal when its width is and its height is .      Suppose that Farmer Brown has 360 ft of fencing to enclose 2 adjacent pens. Both pens have the same height, but the second one is twice as wide as the first. What is the largest total area that can be enclosed?   Call the height of the pens and the width of the smaller one, see figure below.   Two adjacent rectangular pens of height h: the first of width w, the second of width 2w; the total width is 3w.    The objective function is the total area of both pens . To express this function in terms of a single variable, we use the constraint given by the fact that the amount of fencing is 360. This gives the equation , so . Therefore, the objective function in terms of the variable is .  To find the feasible interval, observe that lengths cannot be negative, so we need and . This last inequality gives , so . Therefore, the interval is .   We now use calculus to find the absolute maximum of on . First, we find the critical points. We have . The equation gives the solution , which is the only critical point. To find the absolute maximum, we now evaluate at the critical point and the endpoints.     Therefore, the maximal total area that can be enclosed is .      Suppose that Farmer Brown wants to enclose a total of 2,400 ft in two adjacent pens having the same dimensions. What is the minimal amount of fencing needed?   Call the height and the width of the pens, see figure below.   Two adjacent rectangular pens of the same size, each of width w and height h; the total width is 2w.    The objective function is the amount of fencing used (or perimeter of the figure), . To express this function in terms of a single variable, we use the constraint given by the fact that the total area is 2,400 ft . This gives , so . Therefore, the objective function in terms of the variable is .  To find the feasible interval, observe that lengths cannot be negative, so we need and . This last inequality gives , so . Therefore, the interval is .   We now use calculus to find the absolute minimum of on . First, we find the critical points. We have . The equation gives , so . The only critical point in the feasible interval is .  To determine if gives a local maximum or minimum of , we use the SDT. We have . Since on , is concave up on , and therefore gives a local minimum of . Hence, the minimal amount of fencing needed is .    "
},
{
  "id": "ws-4-6-ex-2",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  A rectangular box has total surface area 216 in , and the length of its base is 4 times its width. Find the dimensions of such a box with largest volume.    Call the width of the box and its height, see figure below.   A rectangular box with hidden edges dashed: height h, base length 4w and base width w.    The objective function is the volume of the box . The constraint equation is given by the surface area being 216, which gives , or . Solving this for gives , or . Therefore, the objective function in terms of the variable is .  To find the feasible interval, we observe that lengths cannot be negative, so we need and . This last inequality gives , which gives . So the interval is .  We now use calculus to find the absolute maximum of on the interval . We have . The equation gives , so . The only critical point in is .   Let us use the SDT to determine whether has a maximum or a minimum at . We have . Since on the interval , is concave down in , and therefore reaches its absolute maximum at . Hence, the box with largest volume has width , height and length .   "
},
{
  "id": "ws-4-6-ex-3",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  A closed cylindrical box has total surface area ft . Find the dimensions of the box (height and radius) that give the maximum possible volume.     The objective function is the volume . This is subject to the constraint that the total surface area is , so . This gives . So the volume expressed in terms of only is To find the interval of interest, observe that lengths cannot be negative, so we need and . This last condition gives and . So the interval of interest is .  We now find the critical points in the interval. We have , so when . To check that this does give the maximum, we can use the SDT and observe that , which is negative on . Hence, is concave down on . So the volume is maximal when and .   "
},
{
  "id": "ws-4-6-ex-4",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  A closed cylindrical box has volume ft . Find the dimensions of the box (height and radius) that give the minimal possible surface area.     Call the radius of the cylinder and its height. The objective function is the surface area of the box . The volume being gives the constraint , so . Therefore, we can write the surface area in terms of the variable only as The interval of interest is . We now find the absolute minimum of on that interval. We have The equation gives , so is the only critical point of . We can test whether has a local maximum or minimum at using the Second Derivative Test. We have Hence, is concave up on , so there is a local minimum at . Since is the only critical point of , it must be the location of the absolute minimum of . In conclusion, the box with the minimal possible surface area has radius and height .   "
},
{
  "id": "ws-4-6-ex-5",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  A rectangular box is created by cutting equal size squares from the corners of a 10 in by 20 in cardboard rectangle and folding the sides. What size should the cut squares be for the resulting box to have the largest possible volume?    Call the side length of the squares cut from the corners of the rectangle. The resulting box has height , length and width , see figure below.    The cardboard rectangle with a square of side x cut from each corner (dashed); the remaining middle part is 20 - 2x long and 10 - 2x wide.      The folded open box: height x, length 20 - 2x and width 10 - 2x.      The objective function is the volume of the box . To find the interval of interest, observe that all lengths must be positive, so we need , and . This gives the interval . We now use calculus to find the absolute maximum of on .  First, we find the critical points of . We have . Using the quadratic formula, the solutions of are . The only critical point in the interval of interest is . We now evaluate at the critical point and the endpoint.  .  is some positive value.  .  Therefore, the volume is maximal when the square cut off from the corners has base .   "
},
{
  "id": "ws-4-6-ex-6",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  A rectangle has base on the -axis and its two other vertices on the graph of . Find the dimensions of such a rectangle with largest possible area.    Call the vertex of the rectangle on the graph in the first quadrant, see figure below.   The bell-shaped graph of y = 1\/(25 + x^2) and a rectangle with its base on the x-axis, symmetric about the y-axis, whose upper corners lie on the graph; the upper right corner is (x, y).   The rectangle has base and height . The objective function is the area . The constraint is given by the fact that is a point on the graph, which gives the equation . Therefore, the objective function in terms of the variable only is .  To find the feasible interval, observe that can be any point on the graph in the first quadrant, so we have . This gives the interval .   We now use calculus to find the absolute maximum of on the interval . First, we find the critical points. We have The equation gives the solutions , and there are no values of for which is undefined. Therefore, the only critical point in is . We can use the FDT to classify the critical point. When , we have , so is increasing on . When , we have , so is decreasing on . Therefore, we can conclude that the absolute maximum of occurs when . For this value of , the rectangle has width and height .   "
},
{
  "id": "ws-4-6-ex-7",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "   A circular cone is created by cutting a circular sector from a disk of radius 9 in and sealing the resulting open wedge together. What is the largest possible volume of such a cone?    Call and the height and radius of the resulting cone, see figure below.    A disk of radius 9 (dashed) from which a sector is cut; the remaining arc (red) and the two radii (blue) are marked.      The resulting cone: slant height 9, height h and base radius r.      The objective function is the volume of the cone . The constraint is given by the fact that the slant height of the cone is 9 – the radius of the original disk. Therefore, , which gives . Hence, the volume in terms of the variable only is .  To find the feasible interval, observe that the height can take any value between 0 (which occurs when we don't cut anything from the disk and get a flat cone) and 9 (which occurs when we cut off the entire disk and get just a line segment as cone). Therefore, the interval is .  We now use calculus to find the absolute maximum of on . First, we find the critical points. We have So when , which gives the solutions . The only solution in the feasible interval is . We now evaluate at the endpoints and the critical points.     Hence, the largest possible value of the volume of such a cone is .   "
},
{
  "id": "ws-4-6-ex-8",
  "level": "2",
  "url": "ws-4-6.html#ws-4-6-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  The parts of this problem are independent.     Find the point on the line that is closest to the origin.   We find the absolute minimum of the square of the distance between the origin and a point on the line. The objective function is therefore , subject to the constraint . The constraint gives , so the objective function in terms of only is . The feasible interval is as the point can be anywhere on the line.  We now use calculus to find the absolute minimum of on . We have . Therefore, the only critical point of is . Since , is concave up on , and thus reaches its absolute minimum at . For this value of , we have . Hence, the point on the line closest to the origin is .      Find the point on the graph of that is closest to the point .   We find the absolute minimum of the square of the distance between the point and a point on the curve. The objective function is therefore , subject to the constraint . Using the constraint, the objective function in terms of only is . The feasible interval is as the point can be anywhere on the graph of .  We now use calculus to find the absolute minimum of on . We have . Therefore, the only critical point of is . Since , is concave up on , and thus reaches its absolute minimum at . For this value of , we have . Hence, the point on the curve closest to is .    "
},
{
  "id": "sec-4-8",
  "level": "1",
  "url": "sec-4-8.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 21: Antiderivatives (§4.8)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating antiderivatives by reversing the rules of differentiation  Solving Initial Value Problems, including application to 1-dimensional motion       Antiderivative   A function is an antiderivative of on an interval if for in .     Suppose . The following are antiderivatives of :       Suppose that and are both antiderivatives of on . Then there is a constant such that for all in .    So is constant on (MVT)      A family of six parallel U-shaped curves, the same graph shifted up and down: from top to bottom F + 3, F + 1, F + 1\/2, F (in red), F - 1\/2 and F - 1 (in orange).    Consequence: if is an antiderivative of on , then the general form of all antiderivatives of on is        Indefinite integral   Notation:  = family of all antiderivatives of , the (indefinite) integral of with respect to .  Terminology:  is the integral sign ; is called the integrand .     We saw above that       Basic rules for antiderivatives   For each derivative rule, there is a corresponding antiderivative rule.       Linearity rules for antiderivatives      Evaluate .         Evaluate .     because Divide by 2: Since is a constant, it can move in the derivative:   So        For a constant     You try!   Evaluate the following antiderivatives.          !            !                Find all functions such that and .      Three parallel curves, antiderivatives of the same function: an orange one on top, a red one in the middle passing through the purple point (x0, y0), and an orange one below.    KEY IDEA: among all the antiderivatives of , there can be only one passing through a given point .   This type of question is called an Initial Value Problem (IVP).   General antiderivative:   Find using initial condition : So the solution is      The acceleration of a particle moving on an axis is . We know that and . Find the position .      Since , find by solving the IVP:  To find , we use the initial condition , which gives So .     Since , find by solving:  To find , we use the initial condition , which gives So .       For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-4-8",
  "level": "2",
  "url": "sec-4-8.html#obj-4-8",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating antiderivatives by reversing the rules of differentiation  Solving Initial Value Problems, including application to 1-dimensional motion   "
},
{
  "id": "def-4-8-antiderivative",
  "level": "2",
  "url": "sec-4-8.html#def-4-8-antiderivative",
  "type": "Definition",
  "number": "21.1",
  "title": "Antiderivative.",
  "body": " Antiderivative   A function is an antiderivative of on an interval if for in .   "
},
{
  "id": "ex-4-8-1",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-1",
  "type": "Example",
  "number": "21.2",
  "title": "",
  "body": " Suppose . The following are antiderivatives of :  "
},
{
  "id": "thm-4-8-constant",
  "level": "2",
  "url": "sec-4-8.html#thm-4-8-constant",
  "type": "Theorem",
  "number": "21.3",
  "title": "",
  "body": "  Suppose that and are both antiderivatives of on . Then there is a constant such that for all in .    So is constant on (MVT)   "
},
{
  "id": "def-4-8-indefinite-integral",
  "level": "2",
  "url": "sec-4-8.html#def-4-8-indefinite-integral",
  "type": "Definition",
  "number": "21.4",
  "title": "Indefinite integral.",
  "body": " Indefinite integral   Notation:  = family of all antiderivatives of , the (indefinite) integral of with respect to .  Terminology:  is the integral sign ; is called the integrand .   "
},
{
  "id": "ex-4-8-3",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-3",
  "type": "Example",
  "number": "21.5",
  "title": "",
  "body": " We saw above that  "
},
{
  "id": "ex-4-8-4",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-4",
  "type": "Example",
  "number": "21.6",
  "title": "",
  "body": "  Evaluate .      "
},
{
  "id": "ex-4-8-5",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-5",
  "type": "Example",
  "number": "21.7",
  "title": "",
  "body": "  Evaluate .     because Divide by 2: Since is a constant, it can move in the derivative:   So   "
},
{
  "id": "ex-4-8-6",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-6",
  "type": "Example",
  "number": "21.8",
  "title": "You try!",
  "body": " You try!   Evaluate the following antiderivatives.          !            !             "
},
{
  "id": "ex-4-8-7",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-7",
  "type": "Example",
  "number": "21.9",
  "title": "",
  "body": "  Find all functions such that and .      Three parallel curves, antiderivatives of the same function: an orange one on top, a red one in the middle passing through the purple point (x0, y0), and an orange one below.    KEY IDEA: among all the antiderivatives of , there can be only one passing through a given point .   This type of question is called an Initial Value Problem (IVP).   General antiderivative:   Find using initial condition : So the solution is   "
},
{
  "id": "ex-4-8-8",
  "level": "2",
  "url": "sec-4-8.html#ex-4-8-8",
  "type": "Example",
  "number": "21.10",
  "title": "",
  "body": "  The acceleration of a particle moving on an axis is . We know that and . Find the position .      Since , find by solving the IVP:  To find , we use the initial condition , which gives So .     Since , find by solving:  To find , we use the initial condition , which gives So .     "
},
{
  "id": "ws-4-8",
  "level": "1",
  "url": "ws-4-8.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 21: Antiderivatives (§4.8)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following antiderivatives.       .        .               .        .        .        We fully distribute the integrand, then use the Power Rule. This gives        Warning: an antiderivative of is not  , because is a constant. The correct way to integrate with respect to is . With this in mind, we have                             .                      Solve the following initial value problems.     and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      , and .    We first solve the initial value problem , to find . The general form of is To find the value of the constant , we use the initial condition . This gives Therefore, . We can now find by solving the initial value problem , . We have To find the value of the constant , we use the initial condition . This gives Therefore .        A particle moving along an axis has acceleration . Find the position of the particle if and .     First, we find the velocity. To find the value of , we use the initial condition . This gives , so and . For the position, we get To find the value of , we use the initial condition . This gives , so . Hence, .    "
},
{
  "id": "ws-4-8-ex-1",
  "level": "2",
  "url": "ws-4-8.html#ws-4-8-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following antiderivatives.       .        .               .        .        .        We fully distribute the integrand, then use the Power Rule. This gives        Warning: an antiderivative of is not  , because is a constant. The correct way to integrate with respect to is . With this in mind, we have                             .                  "
},
{
  "id": "ws-4-8-ex-2",
  "level": "2",
  "url": "ws-4-8.html#ws-4-8-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Solve the following initial value problems.     and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      and .   First, we find the general form of by integrating . Next, we find the value of the constant by using the initial condition . This gives Therefore, the solution of the initial value problem is .      , and .    We first solve the initial value problem , to find . The general form of is To find the value of the constant , we use the initial condition . This gives Therefore, . We can now find by solving the initial value problem , . We have To find the value of the constant , we use the initial condition . This gives Therefore .    "
},
{
  "id": "ws-4-8-ex-3",
  "level": "2",
  "url": "ws-4-8.html#ws-4-8-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  A particle moving along an axis has acceleration . Find the position of the particle if and .     First, we find the velocity. To find the value of , we use the initial condition . This gives , so and . For the position, we get To find the value of , we use the initial condition . This gives , so . Hence, .   "
},
{
  "id": "sec-5-1-2",
  "level": "1",
  "url": "sec-5-1-2.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 22: Area Approximations and Sigma Notation (§5.1–5.2)",
  "body": "  Lecture Notes :  Lecture Notes       Using Riemann sums with rectangles of equal width to approximate the area under the graph of a function  Writing, evaluating and manipulating sums using sigma notation      Goal of the next few lectures: study areas bounded by curves.  Today: approximation of areas using Riemann sums (sums of areas of rectangles).     Estimate the area between and -axis for using a right Riemann sum with 4 rectangles of equal width.   The region under the red curve y = 2 - x squared, between x = 0 and x = 1, shaded green; the curve starts at height 2 on the y-axis and keeps falling past x = 1.         Four purple rectangles of width 1\/4 under the curve y = 2 - x squared on [0, 1]; the top right corner of each rectangle sits on the curve, at x = 1\/4, 1\/2, 3\/4 and 1.    Rectangle width: .   Right sum: height is the value at right endpoint of base.          Because the rectangles are below the graph, this would also be called a lower sum .     Same area as ; estimate with an upper Riemann sum with 3 rectangles of equal width.      Three purple rectangles of width 1\/3 on [0, 1], reaching above the curve y = 2 - x squared; the top left corner of each rectangle sits on the curve, at x = 0, 1\/3 and 2\/3.    Rectangles width: .   Upper sum: height of each rectangle is the max. on the base, occurs at left endpoint.       You try!    Estimate the area between and the -axis on using a lower Riemann sum with 4 rectangles of equal width.   The region under the red increasing curve y = 3 - 2\/x between x = 1 and x = 3, shaded green; the curve crosses the x-axis a little left of x = 1 and keeps rising slowly past x = 4.          Four purple rectangles of width 1\/2 on [1, 3], below the curve y = 3 - 2\/x; the top left corner of each rectangle sits on the curve, at x = 1, 3\/2, 2 and 5\/2.    Rectangles width: .   Lower sum: function is increasing so we'll use left endpoints.          Sigma notation    means sum (Greek letter sigma); : general term ; : index .      Evaluate the following sums.                               Write the following sums in sigma notation.        Other equivalent answers: , .  We can write the same sum in many different ways in sigma notation by shifting the index.                 Riemann sum in sigma notation    A wavy red curve y = f(x) between x = a and x = b, with six purple rectangles of equal width Delta x on [a, b]; the top of each rectangle meets the curve at a point (c_k, f(c_k)).          Write the right endpoint Riemann sum of on with rectangles in sigma notation.      The red parabola y = x squared on [0, 2], ending at the point (2, 4); one purple rectangle under it has its right edge at k Delta x and height f(k Delta x).    Width of rectangles: .   Bases:   The interval [0, 2] cut into N bases of width Delta x, with endpoints 0, Delta x, 2 Delta x, 3 Delta x, ..., (k-1) Delta x, k Delta x, ..., N Delta x = 2; the bases are numbered 1, 2, 3, ..., k, ... above the line.            Properties of sums         Closed forms for some special sums   (no need to memorize)     Find a closed form (i.e. without or ) for the Riemann sum from . Then find the exact area between and the -axis on .       The region A under the red parabola y = x squared between x = 0 and x = 2, shaded green; the curve ends at the point (2, 4).    KEY IDEA: as we increase the number of rectangles, the approximation gets closer to the exact area.        For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-5-1-2",
  "level": "2",
  "url": "sec-5-1-2.html#obj-5-1-2",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Using Riemann sums with rectangles of equal width to approximate the area under the graph of a function  Writing, evaluating and manipulating sums using sigma notation   "
},
{
  "id": "ex-5-1-2-1",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-1",
  "type": "Example",
  "number": "22.1",
  "title": "",
  "body": "   Estimate the area between and -axis for using a right Riemann sum with 4 rectangles of equal width.   The region under the red curve y = 2 - x squared, between x = 0 and x = 1, shaded green; the curve starts at height 2 on the y-axis and keeps falling past x = 1.         Four purple rectangles of width 1\/4 under the curve y = 2 - x squared on [0, 1]; the top right corner of each rectangle sits on the curve, at x = 1\/4, 1\/2, 3\/4 and 1.    Rectangle width: .   Right sum: height is the value at right endpoint of base.      "
},
{
  "id": "rem-5-1-2-lower-sum",
  "level": "2",
  "url": "sec-5-1-2.html#rem-5-1-2-lower-sum",
  "type": "Remark",
  "number": "22.2",
  "title": "",
  "body": " Because the rectangles are below the graph, this would also be called a lower sum .  "
},
{
  "id": "ex-5-1-2-2",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-2",
  "type": "Example",
  "number": "22.3",
  "title": "",
  "body": "  Same area as ; estimate with an upper Riemann sum with 3 rectangles of equal width.      Three purple rectangles of width 1\/3 on [0, 1], reaching above the curve y = 2 - x squared; the top left corner of each rectangle sits on the curve, at x = 0, 1\/3 and 2\/3.    Rectangles width: .   Upper sum: height of each rectangle is the max. on the base, occurs at left endpoint.     "
},
{
  "id": "ex-5-1-2-3",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-3",
  "type": "Example",
  "number": "22.4",
  "title": "You try!",
  "body": " You try!    Estimate the area between and the -axis on using a lower Riemann sum with 4 rectangles of equal width.   The region under the red increasing curve y = 3 - 2\/x between x = 1 and x = 3, shaded green; the curve crosses the x-axis a little left of x = 1 and keeps rising slowly past x = 4.          Four purple rectangles of width 1\/2 on [1, 3], below the curve y = 3 - 2\/x; the top left corner of each rectangle sits on the curve, at x = 1, 3\/2, 2 and 5\/2.    Rectangles width: .   Lower sum: function is increasing so we'll use left endpoints.      "
},
{
  "id": "def-5-1-2-sigma",
  "level": "2",
  "url": "sec-5-1-2.html#def-5-1-2-sigma",
  "type": "Definition",
  "number": "22.5",
  "title": "Sigma notation.",
  "body": " Sigma notation    means sum (Greek letter sigma); : general term ; : index .   "
},
{
  "id": "ex-5-1-2-4",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-4",
  "type": "Example",
  "number": "22.6",
  "title": "",
  "body": "  Evaluate the following sums.                            "
},
{
  "id": "ex-5-1-2-5",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-5",
  "type": "Example",
  "number": "22.7",
  "title": "",
  "body": "  Write the following sums in sigma notation.        Other equivalent answers: , .  We can write the same sum in many different ways in sigma notation by shifting the index.             "
},
{
  "id": "ex-5-1-2-6",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-6",
  "type": "Example",
  "number": "22.8",
  "title": "",
  "body": "  Write the right endpoint Riemann sum of on with rectangles in sigma notation.      The red parabola y = x squared on [0, 2], ending at the point (2, 4); one purple rectangle under it has its right edge at k Delta x and height f(k Delta x).    Width of rectangles: .   Bases:   The interval [0, 2] cut into N bases of width Delta x, with endpoints 0, Delta x, 2 Delta x, 3 Delta x, ..., (k-1) Delta x, k Delta x, ..., N Delta x = 2; the bases are numbered 1, 2, 3, ..., k, ... above the line.        "
},
{
  "id": "ex-5-1-2-7",
  "level": "2",
  "url": "sec-5-1-2.html#ex-5-1-2-7",
  "type": "Example",
  "number": "22.9",
  "title": "",
  "body": "  Find a closed form (i.e. without or ) for the Riemann sum from . Then find the exact area between and the -axis on .       The region A under the red parabola y = x squared between x = 0 and x = 2, shaded green; the curve ends at the point (2, 4).    KEY IDEA: as we increase the number of rectangles, the approximation gets closer to the exact area.      "
},
{
  "id": "ws-5-1-2",
  "level": "1",
  "url": "ws-5-1-2.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 22: Area Approximations and Sigma Notation (§5.1–5.2)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .       Approximate the net area between the graph of and the -axis on using 4 rectangles of equal width and (i) left endpoints, (ii) right endpoints.   Partitioning the interval into 4 subintervals of equal length will give us subintervals of length . Therefore, we get the 4 subintervals , , and .  (i) Picking the value at the left endpoint for the height of the rectangles gives the sum  (ii) Picking the value at the right endpoint for the height of the rectangles gives the sum      Approximate the net area between the graph of and the -axis on using 3 rectangles of equal width and (i) left endpoints, (ii) right endpoints.    Partitioning the interval into 3 subintervals of equal length will give us subintervals of length . Therefore, we get the 3 subintervals , and .  (i) Picking the value at the left endpoint for the height of the rectangles gives the sum  (ii) Picking the value at the right endpoint for the height of the rectangles gives the sum      Approximate the net area between the graph of and the -axis on using a midpoint sum with 4 rectangles of equal width.   Partitioning the interval into 4 subintervals of equal width gives subintervals of length 1. The subintervals are and . The midpoints of each of these are and . Therefore, we obtain the sum        Suppose that the function has the following values. Approximate the net area between the graph of and the -axis on the interval using a midpoint sum with 4 rectangles of equal width.    Dividing the interval into 4 subintervals of equal width gives the intervals , , and . We will pick the height using the value at the midpoint of each interval, that is , , and . We get the approximation       Evaluate the following sums.                            Consider the sum .  Write the sum in sigma notation with the index starting at the value 1.  Write the sum in sigma notation with the index starting at the value 0.  Write the sum in sigma notation with the index starting at the value 3.           Use the common sum formulas to evaluate the following sums.                  "
},
{
  "id": "ws-5-1-2-ex-1",
  "level": "2",
  "url": "ws-5-1-2.html#ws-5-1-2-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "   Approximate the net area between the graph of and the -axis on using 4 rectangles of equal width and (i) left endpoints, (ii) right endpoints.   Partitioning the interval into 4 subintervals of equal length will give us subintervals of length . Therefore, we get the 4 subintervals , , and .  (i) Picking the value at the left endpoint for the height of the rectangles gives the sum  (ii) Picking the value at the right endpoint for the height of the rectangles gives the sum      Approximate the net area between the graph of and the -axis on using 3 rectangles of equal width and (i) left endpoints, (ii) right endpoints.    Partitioning the interval into 3 subintervals of equal length will give us subintervals of length . Therefore, we get the 3 subintervals , and .  (i) Picking the value at the left endpoint for the height of the rectangles gives the sum  (ii) Picking the value at the right endpoint for the height of the rectangles gives the sum      Approximate the net area between the graph of and the -axis on using a midpoint sum with 4 rectangles of equal width.   Partitioning the interval into 4 subintervals of equal width gives subintervals of length 1. The subintervals are and . The midpoints of each of these are and . Therefore, we obtain the sum    "
},
{
  "id": "ws-5-1-2-ex-2",
  "level": "2",
  "url": "ws-5-1-2.html#ws-5-1-2-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Suppose that the function has the following values. Approximate the net area between the graph of and the -axis on the interval using a midpoint sum with 4 rectangles of equal width.    Dividing the interval into 4 subintervals of equal width gives the intervals , , and . We will pick the height using the value at the midpoint of each interval, that is , , and . We get the approximation   "
},
{
  "id": "ws-5-1-2-ex-3",
  "level": "2",
  "url": "ws-5-1-2.html#ws-5-1-2-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Evaluate the following sums.                        "
},
{
  "id": "ws-5-1-2-ex-4",
  "level": "2",
  "url": "ws-5-1-2.html#ws-5-1-2-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Consider the sum .  Write the sum in sigma notation with the index starting at the value 1.  Write the sum in sigma notation with the index starting at the value 0.  Write the sum in sigma notation with the index starting at the value 3.       "
},
{
  "id": "ws-5-1-2-ex-5",
  "level": "2",
  "url": "ws-5-1-2.html#ws-5-1-2-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Use the common sum formulas to evaluate the following sums.                 "
},
{
  "id": "exam-3-guide",
  "level": "1",
  "url": "exam-3-guide.html",
  "type": "Section",
  "number": "",
  "title": "Midterm Exam 3: Study Guide",
  "body": " Midterm Exam 3: Study Guide  Study Guide     Midterm Exam 3 covers textbook Sections 3.11 4.8:  :  :  :  :  :  :  :    Important things to know    Everything included in the Study Guides for Midterm Exam 1 and Midterm Exam 2 .  If is differentiable at , the linearization of at is Using the linearization at , we can make the linear approximation  if is close to .  The differential of a function is defined as .  The Extreme Value Theorem: suppose that is continuous on the closed and bounded interval . Then has both an absolute maximum value and an absolute minimum value on .  A point in the interior of the domain of is called a critical point of if or does not exist.  Fermat's Theorem: if has a local extremum at in the interior of its domain, then is a critical point of .  The Mean Value Theorem: if is continuous on and differentiable on , then there exists a point in such that   Using the first and second derivatives to get information about the graph of a function:     Sign of Shape of  Positive Increasing  Negative Decreasing      Sign of Shape of  Positive Concave up  Negative Concave down     First Derivative Test to classify a critical point :     Sign change of at Classification of  Positive to Negative Local Maximum  Negative to Positive Local Minimum  No Change No local extremum     Second Derivative Test to classify a critical point where :      Sign of Classification of  Negative Local Maximum  Positive Local Minimum  0 Test inconclusive    L'Hôpital's Rule : suppose that has the form or . Then we have provided exists or is infinite.   The formulas for basic antiderivatives:    ,    ,              "
},
{
  "id": "exam-3-practice",
  "level": "1",
  "url": "exam-3-practice.html",
  "type": "Exercises",
  "number": "",
  "title": "Midterm Exam 3: Practice Problems",
  "body": " Midterm Exam 3: Practice Problems  Practice Problems     Suppose that is a differentiable function such that and .     Find the linearization of at .   .      Use your answer to part (a) to estimate .        Let . Find the linearization of at . Then use it to estimate .   To find the linearization at , we need to calculate and . We have So . We then get the estimate        Use linear approximation to estimate the following quantities.       For at , we have and , so Therefore, .        For at , we have and So . Therefore        For at , we have and so . So It follows that        For at , we have and so . So Then        The radius of a sphere is measured at 6 in. If the radius increases to 6.5 in, use differentials to estimate how much the surface area of the sphere has changed. [Hint: the surface area of a sphere is given by .]    The differential of the surface area is given by In this problem, we are given and . So       Find the absolute extreme values and where they occur for the following functions on the given intervals.     on   First, we find the critical points of in . We have To find the critical points, we must find the -values where or is undefined.  gives .  undefined: no -values.  So the only critical point in is . Now, we evaluate at the endpoints of the interval (that is ) and the critical point . (Note: we do not evaluate at the critical point because it is not in the given interval.)       1 2  14 5   Answer:      on   First, we find the critical points of in . We have To find the critical points, we must find the -values where or is undefined.  gives , so .  undefined gives , so .  Therefore, has two critical points in the interval : and . Now, we evaluate at the endpoints of the interval and the critical points in the interval .        1 3 6 8  0   Answer:      on   First, we find the critical points of in . We have   gives and . The solutions to these equations in are .  undefined: no -values.  So the critical points in are . Now, we evaluate at the endpoints and the critical points.          1 1   Answer:      on   First, we find the critical points of . A critical point of is a point in the interior of the domain of where either or does not exist.  Every absolute value function can be written as a piecewise function. Since for and for , we can rewrite as: (At , , so it doesn't matter which of the two definitions we use for ; we just have to choose one.)  Next, we find the derivative of : Note that we don't include in this definition because is not differentiable at . If we substitute into the top case of we get and into the bottom case we get , so we see that the function has different slopes depending on whether we approach from the left or right, which means the derivative at that point does not exist. This means is a critical point of .  Next, we solve for . Using the top definition of we see that , so . But only applies for , so we discard the negative solution. Using the bottom definition gives us , or , which has no solutions.  and are both in the interior of the interval , so the critical points are and .  Now, we evaluate at the endpoints and critical points of the interval: Of the four values we computed, the highest value is and the lowest value is .  Answer:  You might wonder, Without a calculator, how would I recognize that is not the highest or lowest value? How would I even know whether it's positive or negative? Certain numbers like tend to come up frequently in math problems. Therefore, , which is positive and is smaller than . This rules out as being either the highest or lowest value.  Rest assured that we would not ask you to remember some obscure value like , but it is worth taking some time to remember certain common values like (as well as , , and ), since they tend to come up frequently in math problems.      on   The first derivative is Notice that if . The derivative does not exist at , but these are the endpoints of the interval. Therefore is the only critical point of that is in the interior of the interval . We next test the endpoints and the interior critical point to see what the absolute extrema are.   Therefore, For the absolute minimum value for , we need to compare and . Look at the difference: since is close to while is larger than (see previous problem). This shows that and so we conclude         Suppose and . Fill in the blanks below. Your answer to the last blank must be a real number.   If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .    If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .       Suppose is a differentiable function with , and . Determine the maximum possible value of , and the maximum possible value of .      First, let's note the most common error students probably make solving this problem: Because the question includes the word maximum, many students will reflexively think this is an optimization question that requires finding critical points, substituting critical points and endpoints, applying the first or Second Derivative Test, etc. It requires none of these things. This is a question about the MVT.   The MVT tells us that If we multiply both sides of the equation by we get the more useful form of the MVT, which is: Therefore, was given in the problem. So if the left side of the equation equals  , it must be less than or equal to  . Move constants to the right side of the inequality and simplify.  is another way of saying the maximum possible value of is .  To find the maximum possible value of , we form a similar inequality, this time using and : was given in the problem. So if the left side of the equation equals  , it must be greater than or equal to  . Move to one side of the inequality, everything else to the other side. The last line tells us that or, equivalently, that . In other words, the maximum possible value of is .  Another way to view this problem is graphically. The inequality is telling us that the slope of the function is always between and . We know the point is on the graph of , and whatever the function does on its way to and , its -value has to stay between the dotted lines; otherwise, its slope (derivative) would exceed the bounds given:   A grid with x from -3 to 4 and y from -8 to 15. Through the point (1, 5) pass two dashed lines: one with slope 4, from (-2, -7) to (3, 13), and one with slope -3, from (-2, 14) to (3, -1).         Let be a differentiable function. Furthermore, suppose Use this information in parts (a) and (b).     What can we say about the value of ?   Since is differentiable, we know that (1) exists for all real numbers and (2) since differentiability implies continuity, is also continuous for all reals. Hence we know that is continuous on and differentiable on the interval . So the Mean Value Theorem (MVT) tells us there is at least one number in with Since is true for all , we know that . This gives      What can we say about the value of ?   Again, we may apply the MVT since is continuous on and differentiable on . So there is at least one number in with Since , we know that         For each function given below, find: the critical points of , the open intervals where is increasing\/decreasing, the open intervals where is concave up\/concave down, and the location of the local maxima, local minima and inflection points.       First, note that is continuous on its domain . At , has an infinite discontinuity (as indicated by the form ). With this in mind, let's calculate the first two derivatives of and chart their signs.                    We can conclude that   has a ,  is ,  is ,  is ,  is ,  has a and ,  has an .   A few remarks about these answers:  is NOT a critical point because it is not in the domain of . Remember that a critical point has to be in the interior of the domain of the function .  We did not combine the two intervals into a single interval because is not continuous at . So while it is true that is decreasing on the separate intervals , it is not decreasing on due to the infinite discontinuity at .  Even though the concavity changes at , is NOT an inflection point because the function is not defined at that point. Remember that an inflection point must be a point where the function has a tangent line .         First, observe that is continuous on . Next, we need to calculate the first two derivatives of and chart their sign.                   Therefore   has ,  is ,  is ,  is ,  is ,  has a and ,  has an .   Note: for the concave down intervals, you may wonder why we did not combine the two intervals and into one open interval . This is because is not continuous on the interval . Indeed, from the formula we see that has an infinite discontinuity at . So while is decreasing on each of the intervals and , it is not decreasing on . This means that is concave down on the separate intervals and , but not on .        We need to calculate the first two derivatives of and chart their sign.                    We can conclude that   has ,  is ,  is ,  is ,  is ,  has a and a ,  has .   Note: you might observe that this time, we combined the two intervals and into one interval . This is because is continuous at and increasing on and , so it is increasing on . Therefore, is concave up on .      on the interval    First, we calculate Note that in the interval , when and when .  We now find the sign charts for and .                 From this, we conclude that   has a ,  is ,  is ,  is ,  is ,  has ,  has .   Note: in this example, it is correct to combine the two adjacent intervals of increase and into the single interval because is continuous at .             Consider the function and its derivatives below: Find the following information about the graph of :  vertical asymptote(s) of  horizontal asymptote(s) of  open interval(s) where is increasing  open interval(s) where is decreasing  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up  open interval(s) where is concave down  -coordinate(s) of inflection point(s) of  Write your answers using interval notation if appropriate. For each part, write NONE as your answer if appropriate.    Observe that at and , and does not exist at . However, is undefined at , so cannot be a critical point of . Therefore, the only critical points are and .  The sign charts for and are as follows:            This chart shows that is increasing on and and decreasing on and . (It is not correct to say is increasing on because is not in the domain of the function.)  The chart also shows that is concave up on and concave down on . (If you're wondering why we are including and despite the way the sign chart is written, observe that and .)  Since and are the only critical points, these are the only possible locations of local minima or maxima. Based on the sign chart above, the First Derivative Test shows that is the location of a local minimum and is the location of a local maximum. (Alternatively, the Second Derivative Test also shows the minimum and maximum, since and .)   While concavity changes from up to down across , this is not an inflection point. An inflection point is defined as a point where has a tangent line and concavity changes. Since is undefined at , it cannot have a tangent line there, so cannot be an inflection point.  are both infinite, so has no horizontal asymptotes.  are both infinite, so has a vertical asymptote at .  Therefore, the solutions are:        vertical asymptote(s) of  horizontal asymptote(s) of NONE  open interval(s) where is increasing ,  open interval(s) where is decreasing ,  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up  open interval(s) where is concave down  -coordinate(s) of inflection point(s) of NONE         Consider the function and its derivatives below: Find the following information about the graph of :  vertical asymptote(s) of  horizontal asymptote(s) of  open interval(s) where is increasing  open interval(s) where is decreasing  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up  open interval(s) where is concave down  -coordinate(s) of inflection point(s) of  Write your answers using interval notation if appropriate. For each part, write NONE as your answer if appropriate.    First, let us find the asymptotes of . Observe that is the only discontinuity of . Since has the form , we know that is a vertical asymptote. For the horizontal asymptotes, observe that So is the only horizontal asymptote of .  To find the intervals of increase\/decrease and the location of the local extrema, we make a sign chart for . Observe that when , that is and is undefined when , which gives . (Note that is not a critical point of since it is not in the domain of . But we still need to use it as a cut point in our sign chart for .)           So is increasing on and decreasing on , and . (Note that we cannot combine the adjacent intervals and into a single interval because is not continuous at .) There is a local maximum at and a local minimum at .  To find the intervals of concavity and the location of the inflection points, we make a sign chart for . Note that when , which gives , and is undefined when .             So is concave up on , and , and concave down on and . The inflection points are located at and .  Therefore, the solutions are:        vertical asymptote(s) of  horizontal asymptote(s) of  open interval(s) where is increasing  open interval(s) where is decreasing , ,  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up , ,  open interval(s) where is concave down ,  -coordinate(s) of inflection point(s) of         Suppose that is continuous on . The graph of the derivative of , , is sketched below.   Graph of y = f'(x) on a grid from x = -6 to 8 and y = -6 to 5: a line falling from the upper left, through (-5, 0), to (-2, -5); then a smooth curve rising to (0, -3), falling to about (4, -5), and rising through (7, 0) up to the right.    Find each of the following: the critical points of , the open intervals where is increasing, decreasing, concave up, and concave down, and the location of the local maxima, local minima and inflection points of .  Warning: again, this graph shows the DERIVATIVE of , , not  .      Critical points of : . These are the -values where , and there are no -values where is undefined.  Note: if you were thinking that are critical points of , then you probably forgot that the graph you are looking at is the graph of the derivative of , not the graph of itself. The values are critical points of . But they are not critical points of since , and .   Open intervals where is increasing: . These are the intervals where is positive.  Open interval where is decreasing: . This is the interval where is negative.  Open intervals where is concave up: . These are the intervals where is increasing.  Open intervals where is concave down: . These are the intervals where is decreasing.  Location of local maximum of : . This is where changes sign from positive to negative.  Location of local minimum of : . This is where changes sign from negative to positive.  Location of inflection points of : . This is where changes from increasing to decreasing or from decreasing to increasing.        Let be a twice differentiable function with domain , and suppose that     Suppose that is a critical point of . Determine whether there is a local maximum, local minimum, or neither, at .   We can use the Second Derivative Test to classify a critical point. We have Since , we conclude that there is a at .      Suppose that is a critical point of . Determine whether there is a local maximum, local minimum, or neither, at .   We again use the Second Derivative Test. We have Since , we conclude that there is a at .      Find the open interval(s) where is concave up and where is concave down, and the -coordinates of any inflection points.   Factoring the given expression for gives In the interval , at (when ) and at and (when ). Since is continuous on , it can only change sign at these points. Therefore, we consider the intervals between these points, and make a sign chart for using its factors:             A function is concave up where its second derivative is positive, concave down where its second derivative is negative, and has an inflection point at any point where it has a tangent line and changes concavity. (Since is twice differentiable, it has a derivative, and therefore a tangent line, everywhere.) Therefore:         Sketch the graph of a function with the following properties:   , , , and  is decreasing on , and , and increasing on  is decreasing on and , and increasing on  There is a vertical tangent line at   Label all asymptotes, local max.\/min., and inflection points.    A solution is shown below. There are other possible solutions. A few things to note:  The statement means that is a horizontal asymptote of . You may have heard in a previous class that an asymptote is a line that you get near but never cross. We can't emphasize enough: that is not the definition of an asymptote . Asymptotes are defined by limits, and only by limits. As to some supposed rule about not being able to cross an asymptote, there is no such rule .  If is decreasing on an interval, then the derivative of (which is called ) must be negative on that interval. And if is negative on an interval, then is concave down on that interval. In other words, is decreasing is another way of saying that is negative so is concave down. And vice versa for is increasing .    A sketch on a grid from -7 to 7 with the dashed horizontal asymptote y = 1. From the left the graph comes up from just below y = 1, falls, concave down, to an inflection point at (-4, 0), continues down, concave up, to a local minimum at (-2, -3), rises to an inflection point at (0, 0) where the tangent is vertical, rises to a local maximum at (2, 3), then falls to the right.             Sketch the graph of a function with the following properties.  The domain of is all reals  , and  , , , and   The derivatives of have the following signs                 A possible solution is shown below.   A hand-drawn sketch of y = f(x) on a grid from -7 to 7, with a dashed vertical asymptote x = -3 labeled VA and a dot at (-3, 0). From the upper left the graph falls, concave up, to an inflection point at (-5, 1), then falls to minus infinity next to x = -3. Right of x = -3 it rises from minus infinity to a local maximum at (-1, 2), falls through an inflection point at (2, -2) to a local minimum at (4, -5), and rises to the upper right.        Compute the limit. If a limit does not exist, state why this is the case. If you use L'Hôpital's Rule, be sure to indicate where it is being applied and the indeterminate form that allows its use. Remember to use proper limit notation.       Substituting gives So this is a indeterminate form, which we may be able to evaluate with L'Hôpital's Rule (indicated as LH ): Product, Power, and Constant Rules for derivatives. Don't forget that you should know the derivative of by memory. Substitution still yields 0\/0, so we apply L'Hôpital's Rule again. Quotient and Constant Rules on top; Product and Constant Rules on bottom. Simplify. Note that we no longer have a 0\/0 form.        This is a limit, which can be evaluated using L'Hôpital's Rule by using the natural log function to bring down the exponent as a factor: Composite limit rule: limit of a log equals the log of a limit. Use the rule to bring down as a factor. Rewrite as a quotient, so applicability of L'Hôpital's Rule becomes visible. Note that substitution now yields , which is . Apply L'Hôpital's Rule. The derivative on the top was obtained with the Chain Rule. Note: if you are wondering why limits of the form are not always equal to 1, remember that the base (in this case ) is not equal to 1, but it is approaching 1 as approaches 0.        This limit is an indeterminate form since has a vertical asymptote at . We can calculate the limit by rewriting and using L'Hôpital's Rule.         This limit is an indeterminate form . Suppose the limit is equal to . Then Use composite limit rule to move limit outside of the log. Use to bring down the exponent as a factor.        This is a limit, so we can apply L'Hôpital's Rule: At this point we do not get so we stop using L'Hôpital's Rule.        This limit is an indeterminate form . We can resolve the indeterminate form by rewriting the expression as a fraction of the form and applying L'Hôpital's Rule 3 times. This gives        This is a limit, which can be evaluated using L'Hôpital's Rule by using the natural log function to bring down the exponent as a factor: Composite limit rule: limit of a log equals the log of a limit. Use the rule to bring down as a factor. Rewrite as a quotient, so applicability of L'Hôpital's Rule becomes visible. Note that this limit is . Apply L'Hôpital's Rule. The derivative on the top was obtained with the Chain Rule. Divide numerator and denominator by .        Call the limit. It has the form , so this is an indeterminate power. We can calculate the limit by taking its natural log to bring down the exponent. We have found that . Raising to both sides gives         The graph of the function is sketched below. The tangent line to the graph of at is shown in dashed style. You may also assume that is continuous on .   Graph of y = f(x) on a grid from x = -1 to 6 and y = -2 to 5: a parabola opening down, through (0, 0), with its vertex near (1.5, 3.4), through (3, 0). The dashed tangent line at the point (2, 3) has slope -3\/2.    Use the information given to evaluate the following limits. If a limit does not exist, explain why.       Observe that , so the limit has the form Therefore we can use L'Hôpital's Rule to write The problem tells us that is continuous, so . We can read from the graph: it is the slope of the tangent line at . We find . So Using the Limit Laws, it follows that        Note that this time, the limit has the form So we cannot use L'Hôpital's Rule here. Instead, recall that the form indicates infinite one-sided limits. Using a sign analysis, we see that We conclude that .        Since is a continuous function, we have So we can evaluate this limit with the Limit Laws to obtain Note: we cannot use L'Hôpital's Rule here since the limit does not have the form or .         This time, the limit does have the form , so we'll use L'Hôpital's Rule to find         A rectangular storage container is to be constructed to have a volume of 18 . The length of its base must be twice the width, as pictured below. Material for the top and base costs and material for the sides costs .   A box drawn in perspective: the front face is 2x wide and h high, and the side going back is x deep.       Write an equation for the cost of the box in terms of and .   The top and base are each rectangles of area . The left and right sides are rectangles of area , and the front and back are each rectangles of area . Therefore, the cost of the top and base is , the cost of the left and right is , and the cost of the front and back is . Therefore, the total cost of the box is:      Express your function in part (a) in terms of only.   The constraint in this problem is that the volume equals 18. The volume of the box, in terms of the given dimensions, is , so . We solve for in terms of , giving . In the solution to part (a), we substitute for , giving:      What is the feasible domain of ?   is not even in the natural domain of , since it results in division by 0. We cannot let be a negative number since there is no such thing as a box with a negative side length. But we can let be any positive number, because can be made equal to 18 for any value of as long as we choose appropriately the box might be very short and wide, or very tall and skinny. Therefore, the feasible domain is or .      Find the dimensions (length, width, and height) of the container with minimal cost. You must include correct units as part of your answer.   We first find the derivative of the objective function , and use it to find the critical point(s) of : Factoring out the common factor of 12 will make the rest of this problem a bit easier. Note that is undefined at , but we have already determined that is not in the domain of , so it is not a critical point. We now solve for :   12 is never 0, so we only need this factor to be equal to 0. We verify that is, in fact, a minimum by checking values of the derivative to the left and right of the critical point. We choose and for convenience: We see that is negative to the left of and positive to the right, so by the First Derivative Test is a local minimum of . Since there are no other critical points of and the domain does not include its endpoints, there is no other place the minimum could occur, so is the location of the minimum value of .   is the width of the box. Its length is , which is 3. And the height of the box is . Therefore the dimensions of the box are .         Farmer Green has 600 feet of fencing to build a rectangular pen, which will be divided into 3 identical and adjacent pens. Farmer Green decides that the barn will form one side of the pen, and so, will not require fencing. Three exterior and two interior fences partition the pen into three congruent, smaller rectangular pens as depicted in the figure below:   A barn along the top; below it, a rectangle of width y divided by two interior fences into three equal pens. The four fences perpendicular to the barn each have length x.   What dimensions for the (outer) rectangular pen maximize the enclosed area?    The area of the outer rectangle is . Notice that the amount of fencing at Farmer Green's disposal is 600 feet. Hence the constraint we must honor is that We can use the constraint to write in terms of as follows: So . Since and are lengths, we must have and . This gives Hence the domain is (equivalently, we can obtain this from imposing that as it is an area). Our objective function and its domain are  and the domain is given by .  This problem is asking for the absolute maximum of a continuous function ( ) on a closed and bounded interval ( ). So we have a §4.1 optimization problem here! We will find any interior critical points and test them along with the endpoints in the area function to find the absolute maximum area.  The only critical points for will be solutions to in . (Why? is a polynomial, and as such, will be defined for all in the domain of .) We see  The only interior critical point is .  We will test the function at the endpoints and at the critical point. We see that the area of the pen is at the maximum when feet and feet.  The area of the enclosed pen is at a maximum when .        Farmer Green needs yet more pens for her animals. She has another very large barn that she wishes to build four identical and adjacent rectangular pens against. She will use the side of the barn to enclose one side of the pens, and so, will not need to use fencing along the barn wall. Each of these pens will have an area of 100 ft , with the four pens enclosing a total area of 400 ft . A sketch of her plan is seen below:   A barn along the top; below it, a row of four equal pens of total width y, separated by five fences of length x perpendicular to the barn.   Find the minimum amount of fencing to build the four pens in the manner indicated.    This time our objective function will measure the amount of fencing used to produce 4 pens of 100 ft . The sum of the areas must give a total area of 400 ft . We see that the constraint is given by The amount of fencing can be written first in terms of and : We next use the constraint to solve for in terms of : The domain of is .  Notice that the objective function is continuous on its domain, but the domain is not a closed and bounded interval. So there is no guarantee of any absolute extrema. We will have to examine how the function behaves (increasing, decreasing, etc.) to come to any conclusions.  We begin by finding the derivative :  Notice is defined in the domain of , so the only critical points will be the solutions to in . We see that (Remember to discard the solution outside of the domain of !) The only critical point is .  We next find the intervals where is increasing or decreasing on its domain. The sign chart for is given below: Hence is increasing on and is decreasing on .  The sign chart above tells us using the First Derivative Test that has a local minimum at , which actually must be an absolute minimum because it is the only critical point in the interval. Hence the minimum amount of fencing is          A small island is 5 miles from the nearest point on the straight shoreline of a large lake. If a woman on the island can row a boat 4 miles per hour and can walk 5 miles per hour, where should the boat be landed in order to arrive at a town 12 miles down the shore from in the least time?   An island 5 miles from the point P on a straight shore, and a town 12 miles along the shore from P. A dashed path goes from the island straight to a landing point on the shore, then along the shore to the town.     Let be the distance (in miles) down the shore from the point where the boat is landed.   The same picture with distances: the landing point is x miles from P, and the walk along the shore to the town is 12 - x miles.   The time (in hours) it takes the woman to travel from the island to the town if she rows to a spot miles down shore from the point is given by Notice that the domain for is . So we wish to find the -value that gives the absolute minimum time for the continuous function on . This problem uses a §4.1 approach since we are finding the absolute minimum of a continuous function on a closed and bounded interval. Thus we will test the endpoints and any interior critical points to find the absolute minimum time.  Now the first derivative is given by Since is defined for all in the domain of , the only critical points will be obtained by finding solutions to . So gives Squaring both sides of the last equation yields (Notice that we care about solutions in , but we should also recognize that is an extraneous solution since it doesn't satisfy .) Hence we see that there is one critical point in the open interval . Next we must test this critical point and the endpoints in . We see from the table that will yield the least amount of time. Hence the boat should be landed down the shore from .         A rectangle has base on the -axis and its two other vertices on the graph of . Find the dimensions of such a rectangle with largest possible area.    Call the vertex of the rectangle on the graph in the first quadrant, see figure below.   The bell-shaped graph of y = 1\/(25 + x^2), symmetric about the y-axis, with a rectangle under it: its base lies on the x-axis and its two top corners are on the curve, the right one labeled (x, y).   The rectangle has base and height . The objective function is the area . The constraint is given by the fact that is a point on the graph, which gives the equation . Therefore, the objective function in terms of the variable only is .  To find the feasible interval, observe that can be any point on the graph in the first quadrant, so we have . This gives the interval .   We now use calculus to find the absolute maximum of on the interval . First, we find the critical points. We have The equation gives the solutions , and there are no values of for which is undefined. Therefore, the only critical point in is . We can use the FDT to classify the critical point. When , we have , so is increasing on . When , we have , so is decreasing on . Therefore, we can conclude that the absolute maximum of occurs when . For this value of , the rectangle has width and height .       Find all functions with derivative .    This question is the same as: Find the indefinite integral of : If you like, you can write the first term as , or , but it's not necessary.  Here are a few things to note about this problem:  The is necessary. Any indefinite integral has a constant of integration ( ) in its answer. Moreover, the question asks for all functions with the given derivative; if you had given the answer without , you would have found only one function with the given derivative.  Note that is a constant, and an antiderivative of (for any constant ) is . Hence, the antiderivative of is .        Evaluate the following antiderivatives.       Simplification not required.        Note: while the integral is linear, it is not compatible with products, so we cannot break up this integral as The reason for this is that the derivative of is not , but by the Product Rule.        .        .        We fully distribute the integrand, then use the Power Rule. This gives        Warning: an antiderivative of is not  , because is a constant. The correct way to integrate with respect to is . With this in mind, we have               Simplification not required.        .               An object's acceleration is given by for . Find the position function of the object, if and the initial velocity is .     First, acceleration is the derivative of velocity, so velocity is an antiderivative of acceleration: For any constant , . Since it follows that So , and .  Next, velocity is the derivative of position, so position is an antiderivative of velocity: Since , it follows that Therefore .       Solve the initial value problem:    A general solution to the differential equation is The initial condition gives Hence and the solution to the IVP is        Let be continuous on the interval and differentiable on the interval , with . Which of the following numbers could not be the value of ?   1  4  7  9     Correct answer: E.  By the Mean Value Theorem, there exists a number in the interval such that . If we multiply through by the denominator, this statement becomes But since . Except for 9, all of the values listed are less than or equal to 8.        For a function , the following shows the graph of (i.e., the graph of 's first derivative.) Use this graph to answer questions and :   Graph of y = f'(x): the horizontal segment y = 2 from (0, 2) to (4, 2), then a segment down through (5, 0) to (6, -2).        Which of the following must be true about :   has a local minimum at  has a local maximum at  has an inflection point at  None of the above statements are true     Correct answer: C.  so is a critical point of . to the left of and to the right of , so by the First Derivative Test is a local maximum.   is the slope function for . Since is a line with a negative slope on the interval , does not change signs at , so cannot be an inflection point. Since we don't know any actual values of there is no way to tell if , and therefore we cannot say that  must be true.       Which of the following is true about :  is not differentiable at  is decreasing on the entire interval  is constant on the interval   None of the above statements are true     Correct answer: D.   The graph shows that . Since has a derivative at , it is differentiable at . (If you said is not differentiable at because of the visible corner in the graph of , you may have meant that is not differentiable at .)  for part of the interval , so cannot be decreasing on that interval.  on the interval , so is increasing on that interval. (In particular, the fact that for the entire interval means that must be a line with a slope of on that entire interval.)  But since is increasing on the interval and , it follows that .         For a function , the following shows the graph of (i.e., the graph of 's first derivative.) Use this graph to answer questions and :   Graph of y = g'(x) on a grid from x = -1 to 6 and y = -3 to 3: a segment rising from (0, -2.7) to (1, 0), then the curve 0.3 (x - 4)^2 (x - 1), which rises to a local maximum near x = 2, comes back down to touch 0 at x = 4, and rises again up to x = 5.        has a local minimum at      does not have a local minimum at any of the above points     Correct answer: A.   and are both 0, so has critical points at and . Therefore, only and could be local extrema. changes sign from negative to positive at , so by the First Derivative Test is the location of a local minimum. does not change sign at , so is not the location of a local minimum or a local maximum.  If you chose , that point is a local minimum for the graph of , not .       has an inflection point at      and     Correct answer: E.  A differentiable function has an inflection point where changes sign. is increasing ( ) on the interval and , and is decreasing ( ) on the interval . Therefore, changes sign at and , so those are the inflection points of .        If and , which one of the following is true:  has no critical points  has no inflection points  has no local minimum  has exactly one inflection point  None of the above are true     Correct answer: B.  Observe that and . Since and cannot be negative, is always positive and never changes sign. Therefore, there is no inflection point.  so is a critical point. , which is positive since . Therefore, by the Second Derivative Test, is the location of a local minimum.    "
},
{
  "id": "exam-3-pp-1",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-1",
  "type": "Exercise",
  "number": "1",
  "title": "",
  "body": "  Suppose that is a differentiable function such that and .     Find the linearization of at .   .      Use your answer to part (a) to estimate .        Let . Find the linearization of at . Then use it to estimate .   To find the linearization at , we need to calculate and . We have So . We then get the estimate    "
},
{
  "id": "exam-3-pp-2",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-2",
  "type": "Exercise",
  "number": "2",
  "title": "",
  "body": "  Use linear approximation to estimate the following quantities.       For at , we have and , so Therefore, .        For at , we have and So . Therefore        For at , we have and so . So It follows that        For at , we have and so . So Then    "
},
{
  "id": "exam-3-pp-3",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-3",
  "type": "Exercise",
  "number": "3",
  "title": "",
  "body": "  The radius of a sphere is measured at 6 in. If the radius increases to 6.5 in, use differentials to estimate how much the surface area of the sphere has changed. [Hint: the surface area of a sphere is given by .]    The differential of the surface area is given by In this problem, we are given and . So   "
},
{
  "id": "exam-3-pp-4",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-4",
  "type": "Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the absolute extreme values and where they occur for the following functions on the given intervals.     on   First, we find the critical points of in . We have To find the critical points, we must find the -values where or is undefined.  gives .  undefined: no -values.  So the only critical point in is . Now, we evaluate at the endpoints of the interval (that is ) and the critical point . (Note: we do not evaluate at the critical point because it is not in the given interval.)       1 2  14 5   Answer:      on   First, we find the critical points of in . We have To find the critical points, we must find the -values where or is undefined.  gives , so .  undefined gives , so .  Therefore, has two critical points in the interval : and . Now, we evaluate at the endpoints of the interval and the critical points in the interval .        1 3 6 8  0   Answer:      on   First, we find the critical points of in . We have   gives and . The solutions to these equations in are .  undefined: no -values.  So the critical points in are . Now, we evaluate at the endpoints and the critical points.          1 1   Answer:      on   First, we find the critical points of . A critical point of is a point in the interior of the domain of where either or does not exist.  Every absolute value function can be written as a piecewise function. Since for and for , we can rewrite as: (At , , so it doesn't matter which of the two definitions we use for ; we just have to choose one.)  Next, we find the derivative of : Note that we don't include in this definition because is not differentiable at . If we substitute into the top case of we get and into the bottom case we get , so we see that the function has different slopes depending on whether we approach from the left or right, which means the derivative at that point does not exist. This means is a critical point of .  Next, we solve for . Using the top definition of we see that , so . But only applies for , so we discard the negative solution. Using the bottom definition gives us , or , which has no solutions.  and are both in the interior of the interval , so the critical points are and .  Now, we evaluate at the endpoints and critical points of the interval: Of the four values we computed, the highest value is and the lowest value is .  Answer:  You might wonder, Without a calculator, how would I recognize that is not the highest or lowest value? How would I even know whether it's positive or negative? Certain numbers like tend to come up frequently in math problems. Therefore, , which is positive and is smaller than . This rules out as being either the highest or lowest value.  Rest assured that we would not ask you to remember some obscure value like , but it is worth taking some time to remember certain common values like (as well as , , and ), since they tend to come up frequently in math problems.      on   The first derivative is Notice that if . The derivative does not exist at , but these are the endpoints of the interval. Therefore is the only critical point of that is in the interior of the interval . We next test the endpoints and the interior critical point to see what the absolute extrema are.   Therefore, For the absolute minimum value for , we need to compare and . Look at the difference: since is close to while is larger than (see previous problem). This shows that and so we conclude    "
},
{
  "id": "exam-3-pp-5",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-5",
  "type": "Exercise",
  "number": "5",
  "title": "",
  "body": "  Suppose and . Fill in the blanks below. Your answer to the last blank must be a real number.   If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .    If is on the interval and on the interval , then the Mean Value Theorem guarantees the existence of a number in the interval such that the slope of the tangent line to the graph of at is equal to .   "
},
{
  "id": "exam-3-pp-6",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-6",
  "type": "Exercise",
  "number": "6",
  "title": "",
  "body": "  Suppose is a differentiable function with , and . Determine the maximum possible value of , and the maximum possible value of .      First, let's note the most common error students probably make solving this problem: Because the question includes the word maximum, many students will reflexively think this is an optimization question that requires finding critical points, substituting critical points and endpoints, applying the first or Second Derivative Test, etc. It requires none of these things. This is a question about the MVT.   The MVT tells us that If we multiply both sides of the equation by we get the more useful form of the MVT, which is: Therefore, was given in the problem. So if the left side of the equation equals  , it must be less than or equal to  . Move constants to the right side of the inequality and simplify.  is another way of saying the maximum possible value of is .  To find the maximum possible value of , we form a similar inequality, this time using and : was given in the problem. So if the left side of the equation equals  , it must be greater than or equal to  . Move to one side of the inequality, everything else to the other side. The last line tells us that or, equivalently, that . In other words, the maximum possible value of is .  Another way to view this problem is graphically. The inequality is telling us that the slope of the function is always between and . We know the point is on the graph of , and whatever the function does on its way to and , its -value has to stay between the dotted lines; otherwise, its slope (derivative) would exceed the bounds given:   A grid with x from -3 to 4 and y from -8 to 15. Through the point (1, 5) pass two dashed lines: one with slope 4, from (-2, -7) to (3, 13), and one with slope -3, from (-2, 14) to (3, -1).     "
},
{
  "id": "exam-3-pp-7",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-7",
  "type": "Exercise",
  "number": "7",
  "title": "",
  "body": "  Let be a differentiable function. Furthermore, suppose Use this information in parts (a) and (b).     What can we say about the value of ?   Since is differentiable, we know that (1) exists for all real numbers and (2) since differentiability implies continuity, is also continuous for all reals. Hence we know that is continuous on and differentiable on the interval . So the Mean Value Theorem (MVT) tells us there is at least one number in with Since is true for all , we know that . This gives      What can we say about the value of ?   Again, we may apply the MVT since is continuous on and differentiable on . So there is at least one number in with Since , we know that    "
},
{
  "id": "exam-3-pp-8",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-8",
  "type": "Exercise",
  "number": "8",
  "title": "",
  "body": "  For each function given below, find: the critical points of , the open intervals where is increasing\/decreasing, the open intervals where is concave up\/concave down, and the location of the local maxima, local minima and inflection points.       First, note that is continuous on its domain . At , has an infinite discontinuity (as indicated by the form ). With this in mind, let's calculate the first two derivatives of and chart their signs.                    We can conclude that   has a ,  is ,  is ,  is ,  is ,  has a and ,  has an .   A few remarks about these answers:  is NOT a critical point because it is not in the domain of . Remember that a critical point has to be in the interior of the domain of the function .  We did not combine the two intervals into a single interval because is not continuous at . So while it is true that is decreasing on the separate intervals , it is not decreasing on due to the infinite discontinuity at .  Even though the concavity changes at , is NOT an inflection point because the function is not defined at that point. Remember that an inflection point must be a point where the function has a tangent line .         First, observe that is continuous on . Next, we need to calculate the first two derivatives of and chart their sign.                   Therefore   has ,  is ,  is ,  is ,  is ,  has a and ,  has an .   Note: for the concave down intervals, you may wonder why we did not combine the two intervals and into one open interval . This is because is not continuous on the interval . Indeed, from the formula we see that has an infinite discontinuity at . So while is decreasing on each of the intervals and , it is not decreasing on . This means that is concave down on the separate intervals and , but not on .        We need to calculate the first two derivatives of and chart their sign.                    We can conclude that   has ,  is ,  is ,  is ,  is ,  has a and a ,  has .   Note: you might observe that this time, we combined the two intervals and into one interval . This is because is continuous at and increasing on and , so it is increasing on . Therefore, is concave up on .      on the interval    First, we calculate Note that in the interval , when and when .  We now find the sign charts for and .                 From this, we conclude that   has a ,  is ,  is ,  is ,  is ,  has ,  has .   Note: in this example, it is correct to combine the two adjacent intervals of increase and into the single interval because is continuous at .    "
},
{
  "id": "exam-3-pp-9",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-9",
  "type": "Exercise",
  "number": "9",
  "title": "",
  "body": "  Consider the function and its derivatives below: Find the following information about the graph of :  vertical asymptote(s) of  horizontal asymptote(s) of  open interval(s) where is increasing  open interval(s) where is decreasing  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up  open interval(s) where is concave down  -coordinate(s) of inflection point(s) of  Write your answers using interval notation if appropriate. For each part, write NONE as your answer if appropriate.    Observe that at and , and does not exist at . However, is undefined at , so cannot be a critical point of . Therefore, the only critical points are and .  The sign charts for and are as follows:            This chart shows that is increasing on and and decreasing on and . (It is not correct to say is increasing on because is not in the domain of the function.)  The chart also shows that is concave up on and concave down on . (If you're wondering why we are including and despite the way the sign chart is written, observe that and .)  Since and are the only critical points, these are the only possible locations of local minima or maxima. Based on the sign chart above, the First Derivative Test shows that is the location of a local minimum and is the location of a local maximum. (Alternatively, the Second Derivative Test also shows the minimum and maximum, since and .)   While concavity changes from up to down across , this is not an inflection point. An inflection point is defined as a point where has a tangent line and concavity changes. Since is undefined at , it cannot have a tangent line there, so cannot be an inflection point.  are both infinite, so has no horizontal asymptotes.  are both infinite, so has a vertical asymptote at .  Therefore, the solutions are:        vertical asymptote(s) of  horizontal asymptote(s) of NONE  open interval(s) where is increasing ,  open interval(s) where is decreasing ,  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up  open interval(s) where is concave down  -coordinate(s) of inflection point(s) of NONE    "
},
{
  "id": "exam-3-pp-10",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-10",
  "type": "Exercise",
  "number": "10",
  "title": "",
  "body": "  Consider the function and its derivatives below: Find the following information about the graph of :  vertical asymptote(s) of  horizontal asymptote(s) of  open interval(s) where is increasing  open interval(s) where is decreasing  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up  open interval(s) where is concave down  -coordinate(s) of inflection point(s) of  Write your answers using interval notation if appropriate. For each part, write NONE as your answer if appropriate.    First, let us find the asymptotes of . Observe that is the only discontinuity of . Since has the form , we know that is a vertical asymptote. For the horizontal asymptotes, observe that So is the only horizontal asymptote of .  To find the intervals of increase\/decrease and the location of the local extrema, we make a sign chart for . Observe that when , that is and is undefined when , which gives . (Note that is not a critical point of since it is not in the domain of . But we still need to use it as a cut point in our sign chart for .)           So is increasing on and decreasing on , and . (Note that we cannot combine the adjacent intervals and into a single interval because is not continuous at .) There is a local maximum at and a local minimum at .  To find the intervals of concavity and the location of the inflection points, we make a sign chart for . Note that when , which gives , and is undefined when .             So is concave up on , and , and concave down on and . The inflection points are located at and .  Therefore, the solutions are:        vertical asymptote(s) of  horizontal asymptote(s) of  open interval(s) where is increasing  open interval(s) where is decreasing , ,  -coordinate(s) of local minima of  -coordinate(s) of local maxima of  open interval(s) where is concave up , ,  open interval(s) where is concave down ,  -coordinate(s) of inflection point(s) of    "
},
{
  "id": "exam-3-pp-11",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-11",
  "type": "Exercise",
  "number": "11",
  "title": "",
  "body": "  Suppose that is continuous on . The graph of the derivative of , , is sketched below.   Graph of y = f'(x) on a grid from x = -6 to 8 and y = -6 to 5: a line falling from the upper left, through (-5, 0), to (-2, -5); then a smooth curve rising to (0, -3), falling to about (4, -5), and rising through (7, 0) up to the right.    Find each of the following: the critical points of , the open intervals where is increasing, decreasing, concave up, and concave down, and the location of the local maxima, local minima and inflection points of .  Warning: again, this graph shows the DERIVATIVE of , , not  .      Critical points of : . These are the -values where , and there are no -values where is undefined.  Note: if you were thinking that are critical points of , then you probably forgot that the graph you are looking at is the graph of the derivative of , not the graph of itself. The values are critical points of . But they are not critical points of since , and .   Open intervals where is increasing: . These are the intervals where is positive.  Open interval where is decreasing: . This is the interval where is negative.  Open intervals where is concave up: . These are the intervals where is increasing.  Open intervals where is concave down: . These are the intervals where is decreasing.  Location of local maximum of : . This is where changes sign from positive to negative.  Location of local minimum of : . This is where changes sign from negative to positive.  Location of inflection points of : . This is where changes from increasing to decreasing or from decreasing to increasing.    "
},
{
  "id": "exam-3-pp-12",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-12",
  "type": "Exercise",
  "number": "12",
  "title": "",
  "body": "  Let be a twice differentiable function with domain , and suppose that     Suppose that is a critical point of . Determine whether there is a local maximum, local minimum, or neither, at .   We can use the Second Derivative Test to classify a critical point. We have Since , we conclude that there is a at .      Suppose that is a critical point of . Determine whether there is a local maximum, local minimum, or neither, at .   We again use the Second Derivative Test. We have Since , we conclude that there is a at .      Find the open interval(s) where is concave up and where is concave down, and the -coordinates of any inflection points.   Factoring the given expression for gives In the interval , at (when ) and at and (when ). Since is continuous on , it can only change sign at these points. Therefore, we consider the intervals between these points, and make a sign chart for using its factors:             A function is concave up where its second derivative is positive, concave down where its second derivative is negative, and has an inflection point at any point where it has a tangent line and changes concavity. (Since is twice differentiable, it has a derivative, and therefore a tangent line, everywhere.) Therefore:    "
},
{
  "id": "exam-3-pp-13",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-13",
  "type": "Exercise",
  "number": "13",
  "title": "",
  "body": "  Sketch the graph of a function with the following properties:   , , , and  is decreasing on , and , and increasing on  is decreasing on and , and increasing on  There is a vertical tangent line at   Label all asymptotes, local max.\/min., and inflection points.    A solution is shown below. There are other possible solutions. A few things to note:  The statement means that is a horizontal asymptote of . You may have heard in a previous class that an asymptote is a line that you get near but never cross. We can't emphasize enough: that is not the definition of an asymptote . Asymptotes are defined by limits, and only by limits. As to some supposed rule about not being able to cross an asymptote, there is no such rule .  If is decreasing on an interval, then the derivative of (which is called ) must be negative on that interval. And if is negative on an interval, then is concave down on that interval. In other words, is decreasing is another way of saying that is negative so is concave down. And vice versa for is increasing .    A sketch on a grid from -7 to 7 with the dashed horizontal asymptote y = 1. From the left the graph comes up from just below y = 1, falls, concave down, to an inflection point at (-4, 0), continues down, concave up, to a local minimum at (-2, -3), rises to an inflection point at (0, 0) where the tangent is vertical, rises to a local maximum at (2, 3), then falls to the right.     "
},
{
  "id": "exam-3-pp-14",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-14",
  "type": "Exercise",
  "number": "14",
  "title": "",
  "body": "  Sketch the graph of a function with the following properties.  The domain of is all reals  , and  , , , and   The derivatives of have the following signs                 A possible solution is shown below.   A hand-drawn sketch of y = f(x) on a grid from -7 to 7, with a dashed vertical asymptote x = -3 labeled VA and a dot at (-3, 0). From the upper left the graph falls, concave up, to an inflection point at (-5, 1), then falls to minus infinity next to x = -3. Right of x = -3 it rises from minus infinity to a local maximum at (-1, 2), falls through an inflection point at (2, -2) to a local minimum at (4, -5), and rises to the upper right.    "
},
{
  "id": "exam-3-pp-15",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-15",
  "type": "Exercise",
  "number": "15",
  "title": "",
  "body": "  Compute the limit. If a limit does not exist, state why this is the case. If you use L'Hôpital's Rule, be sure to indicate where it is being applied and the indeterminate form that allows its use. Remember to use proper limit notation.       Substituting gives So this is a indeterminate form, which we may be able to evaluate with L'Hôpital's Rule (indicated as LH ): Product, Power, and Constant Rules for derivatives. Don't forget that you should know the derivative of by memory. Substitution still yields 0\/0, so we apply L'Hôpital's Rule again. Quotient and Constant Rules on top; Product and Constant Rules on bottom. Simplify. Note that we no longer have a 0\/0 form.        This is a limit, which can be evaluated using L'Hôpital's Rule by using the natural log function to bring down the exponent as a factor: Composite limit rule: limit of a log equals the log of a limit. Use the rule to bring down as a factor. Rewrite as a quotient, so applicability of L'Hôpital's Rule becomes visible. Note that substitution now yields , which is . Apply L'Hôpital's Rule. The derivative on the top was obtained with the Chain Rule. Note: if you are wondering why limits of the form are not always equal to 1, remember that the base (in this case ) is not equal to 1, but it is approaching 1 as approaches 0.        This limit is an indeterminate form since has a vertical asymptote at . We can calculate the limit by rewriting and using L'Hôpital's Rule.         This limit is an indeterminate form . Suppose the limit is equal to . Then Use composite limit rule to move limit outside of the log. Use to bring down the exponent as a factor.        This is a limit, so we can apply L'Hôpital's Rule: At this point we do not get so we stop using L'Hôpital's Rule.        This limit is an indeterminate form . We can resolve the indeterminate form by rewriting the expression as a fraction of the form and applying L'Hôpital's Rule 3 times. This gives        This is a limit, which can be evaluated using L'Hôpital's Rule by using the natural log function to bring down the exponent as a factor: Composite limit rule: limit of a log equals the log of a limit. Use the rule to bring down as a factor. Rewrite as a quotient, so applicability of L'Hôpital's Rule becomes visible. Note that this limit is . Apply L'Hôpital's Rule. The derivative on the top was obtained with the Chain Rule. Divide numerator and denominator by .        Call the limit. It has the form , so this is an indeterminate power. We can calculate the limit by taking its natural log to bring down the exponent. We have found that . Raising to both sides gives    "
},
{
  "id": "exam-3-pp-16",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-16",
  "type": "Exercise",
  "number": "16",
  "title": "",
  "body": "  The graph of the function is sketched below. The tangent line to the graph of at is shown in dashed style. You may also assume that is continuous on .   Graph of y = f(x) on a grid from x = -1 to 6 and y = -2 to 5: a parabola opening down, through (0, 0), with its vertex near (1.5, 3.4), through (3, 0). The dashed tangent line at the point (2, 3) has slope -3\/2.    Use the information given to evaluate the following limits. If a limit does not exist, explain why.       Observe that , so the limit has the form Therefore we can use L'Hôpital's Rule to write The problem tells us that is continuous, so . We can read from the graph: it is the slope of the tangent line at . We find . So Using the Limit Laws, it follows that        Note that this time, the limit has the form So we cannot use L'Hôpital's Rule here. Instead, recall that the form indicates infinite one-sided limits. Using a sign analysis, we see that We conclude that .        Since is a continuous function, we have So we can evaluate this limit with the Limit Laws to obtain Note: we cannot use L'Hôpital's Rule here since the limit does not have the form or .         This time, the limit does have the form , so we'll use L'Hôpital's Rule to find    "
},
{
  "id": "exam-3-pp-17",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-17",
  "type": "Exercise",
  "number": "17",
  "title": "",
  "body": "  A rectangular storage container is to be constructed to have a volume of 18 . The length of its base must be twice the width, as pictured below. Material for the top and base costs and material for the sides costs .   A box drawn in perspective: the front face is 2x wide and h high, and the side going back is x deep.       Write an equation for the cost of the box in terms of and .   The top and base are each rectangles of area . The left and right sides are rectangles of area , and the front and back are each rectangles of area . Therefore, the cost of the top and base is , the cost of the left and right is , and the cost of the front and back is . Therefore, the total cost of the box is:      Express your function in part (a) in terms of only.   The constraint in this problem is that the volume equals 18. The volume of the box, in terms of the given dimensions, is , so . We solve for in terms of , giving . In the solution to part (a), we substitute for , giving:      What is the feasible domain of ?   is not even in the natural domain of , since it results in division by 0. We cannot let be a negative number since there is no such thing as a box with a negative side length. But we can let be any positive number, because can be made equal to 18 for any value of as long as we choose appropriately the box might be very short and wide, or very tall and skinny. Therefore, the feasible domain is or .      Find the dimensions (length, width, and height) of the container with minimal cost. You must include correct units as part of your answer.   We first find the derivative of the objective function , and use it to find the critical point(s) of : Factoring out the common factor of 12 will make the rest of this problem a bit easier. Note that is undefined at , but we have already determined that is not in the domain of , so it is not a critical point. We now solve for :   12 is never 0, so we only need this factor to be equal to 0. We verify that is, in fact, a minimum by checking values of the derivative to the left and right of the critical point. We choose and for convenience: We see that is negative to the left of and positive to the right, so by the First Derivative Test is a local minimum of . Since there are no other critical points of and the domain does not include its endpoints, there is no other place the minimum could occur, so is the location of the minimum value of .   is the width of the box. Its length is , which is 3. And the height of the box is . Therefore the dimensions of the box are .    "
},
{
  "id": "exam-3-pp-18",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-18",
  "type": "Exercise",
  "number": "18",
  "title": "",
  "body": "  Farmer Green has 600 feet of fencing to build a rectangular pen, which will be divided into 3 identical and adjacent pens. Farmer Green decides that the barn will form one side of the pen, and so, will not require fencing. Three exterior and two interior fences partition the pen into three congruent, smaller rectangular pens as depicted in the figure below:   A barn along the top; below it, a rectangle of width y divided by two interior fences into three equal pens. The four fences perpendicular to the barn each have length x.   What dimensions for the (outer) rectangular pen maximize the enclosed area?    The area of the outer rectangle is . Notice that the amount of fencing at Farmer Green's disposal is 600 feet. Hence the constraint we must honor is that We can use the constraint to write in terms of as follows: So . Since and are lengths, we must have and . This gives Hence the domain is (equivalently, we can obtain this from imposing that as it is an area). Our objective function and its domain are  and the domain is given by .  This problem is asking for the absolute maximum of a continuous function ( ) on a closed and bounded interval ( ). So we have a §4.1 optimization problem here! We will find any interior critical points and test them along with the endpoints in the area function to find the absolute maximum area.  The only critical points for will be solutions to in . (Why? is a polynomial, and as such, will be defined for all in the domain of .) We see  The only interior critical point is .  We will test the function at the endpoints and at the critical point. We see that the area of the pen is at the maximum when feet and feet.  The area of the enclosed pen is at a maximum when .   "
},
{
  "id": "exam-3-pp-19",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-19",
  "type": "Exercise",
  "number": "19",
  "title": "",
  "body": "  Farmer Green needs yet more pens for her animals. She has another very large barn that she wishes to build four identical and adjacent rectangular pens against. She will use the side of the barn to enclose one side of the pens, and so, will not need to use fencing along the barn wall. Each of these pens will have an area of 100 ft , with the four pens enclosing a total area of 400 ft . A sketch of her plan is seen below:   A barn along the top; below it, a row of four equal pens of total width y, separated by five fences of length x perpendicular to the barn.   Find the minimum amount of fencing to build the four pens in the manner indicated.    This time our objective function will measure the amount of fencing used to produce 4 pens of 100 ft . The sum of the areas must give a total area of 400 ft . We see that the constraint is given by The amount of fencing can be written first in terms of and : We next use the constraint to solve for in terms of : The domain of is .  Notice that the objective function is continuous on its domain, but the domain is not a closed and bounded interval. So there is no guarantee of any absolute extrema. We will have to examine how the function behaves (increasing, decreasing, etc.) to come to any conclusions.  We begin by finding the derivative :  Notice is defined in the domain of , so the only critical points will be the solutions to in . We see that (Remember to discard the solution outside of the domain of !) The only critical point is .  We next find the intervals where is increasing or decreasing on its domain. The sign chart for is given below: Hence is increasing on and is decreasing on .  The sign chart above tells us using the First Derivative Test that has a local minimum at , which actually must be an absolute minimum because it is the only critical point in the interval. Hence the minimum amount of fencing is   "
},
{
  "id": "exam-3-pp-20",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-20",
  "type": "Exercise",
  "number": "20",
  "title": "",
  "body": "  A small island is 5 miles from the nearest point on the straight shoreline of a large lake. If a woman on the island can row a boat 4 miles per hour and can walk 5 miles per hour, where should the boat be landed in order to arrive at a town 12 miles down the shore from in the least time?   An island 5 miles from the point P on a straight shore, and a town 12 miles along the shore from P. A dashed path goes from the island straight to a landing point on the shore, then along the shore to the town.     Let be the distance (in miles) down the shore from the point where the boat is landed.   The same picture with distances: the landing point is x miles from P, and the walk along the shore to the town is 12 - x miles.   The time (in hours) it takes the woman to travel from the island to the town if she rows to a spot miles down shore from the point is given by Notice that the domain for is . So we wish to find the -value that gives the absolute minimum time for the continuous function on . This problem uses a §4.1 approach since we are finding the absolute minimum of a continuous function on a closed and bounded interval. Thus we will test the endpoints and any interior critical points to find the absolute minimum time.  Now the first derivative is given by Since is defined for all in the domain of , the only critical points will be obtained by finding solutions to . So gives Squaring both sides of the last equation yields (Notice that we care about solutions in , but we should also recognize that is an extraneous solution since it doesn't satisfy .) Hence we see that there is one critical point in the open interval . Next we must test this critical point and the endpoints in . We see from the table that will yield the least amount of time. Hence the boat should be landed down the shore from .   "
},
{
  "id": "exam-3-pp-21",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-21",
  "type": "Exercise",
  "number": "21",
  "title": "",
  "body": "  A rectangle has base on the -axis and its two other vertices on the graph of . Find the dimensions of such a rectangle with largest possible area.    Call the vertex of the rectangle on the graph in the first quadrant, see figure below.   The bell-shaped graph of y = 1\/(25 + x^2), symmetric about the y-axis, with a rectangle under it: its base lies on the x-axis and its two top corners are on the curve, the right one labeled (x, y).   The rectangle has base and height . The objective function is the area . The constraint is given by the fact that is a point on the graph, which gives the equation . Therefore, the objective function in terms of the variable only is .  To find the feasible interval, observe that can be any point on the graph in the first quadrant, so we have . This gives the interval .   We now use calculus to find the absolute maximum of on the interval . First, we find the critical points. We have The equation gives the solutions , and there are no values of for which is undefined. Therefore, the only critical point in is . We can use the FDT to classify the critical point. When , we have , so is increasing on . When , we have , so is decreasing on . Therefore, we can conclude that the absolute maximum of occurs when . For this value of , the rectangle has width and height .   "
},
{
  "id": "exam-3-pp-22",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-22",
  "type": "Exercise",
  "number": "22",
  "title": "",
  "body": "  Find all functions with derivative .    This question is the same as: Find the indefinite integral of : If you like, you can write the first term as , or , but it's not necessary.  Here are a few things to note about this problem:  The is necessary. Any indefinite integral has a constant of integration ( ) in its answer. Moreover, the question asks for all functions with the given derivative; if you had given the answer without , you would have found only one function with the given derivative.  Note that is a constant, and an antiderivative of (for any constant ) is . Hence, the antiderivative of is .    "
},
{
  "id": "exam-3-pp-23",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-23",
  "type": "Exercise",
  "number": "23",
  "title": "",
  "body": "  Evaluate the following antiderivatives.       Simplification not required.        Note: while the integral is linear, it is not compatible with products, so we cannot break up this integral as The reason for this is that the derivative of is not , but by the Product Rule.        .        .        We fully distribute the integrand, then use the Power Rule. This gives        Warning: an antiderivative of is not  , because is a constant. The correct way to integrate with respect to is . With this in mind, we have               Simplification not required.        .           "
},
{
  "id": "exam-3-pp-24",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-24",
  "type": "Exercise",
  "number": "24",
  "title": "",
  "body": "  An object's acceleration is given by for . Find the position function of the object, if and the initial velocity is .     First, acceleration is the derivative of velocity, so velocity is an antiderivative of acceleration: For any constant , . Since it follows that So , and .  Next, velocity is the derivative of position, so position is an antiderivative of velocity: Since , it follows that Therefore .   "
},
{
  "id": "exam-3-pp-25",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-25",
  "type": "Exercise",
  "number": "25",
  "title": "",
  "body": "  Solve the initial value problem:    A general solution to the differential equation is The initial condition gives Hence and the solution to the IVP is   "
},
{
  "id": "exam-3-pp-26",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-26",
  "type": "Exercise",
  "number": "26",
  "title": "",
  "body": "  Let be continuous on the interval and differentiable on the interval , with . Which of the following numbers could not be the value of ?   1  4  7  9     Correct answer: E.  By the Mean Value Theorem, there exists a number in the interval such that . If we multiply through by the denominator, this statement becomes But since . Except for 9, all of the values listed are less than or equal to 8.   "
},
{
  "id": "exam-3-pp-27",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-27",
  "type": "Exercise",
  "number": "27",
  "title": "",
  "body": "  Which of the following must be true about :   has a local minimum at  has a local maximum at  has an inflection point at  None of the above statements are true     Correct answer: C.  so is a critical point of . to the left of and to the right of , so by the First Derivative Test is a local maximum.   is the slope function for . Since is a line with a negative slope on the interval , does not change signs at , so cannot be an inflection point. Since we don't know any actual values of there is no way to tell if , and therefore we cannot say that  must be true.   "
},
{
  "id": "exam-3-pp-28",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-28",
  "type": "Exercise",
  "number": "28",
  "title": "",
  "body": "  Which of the following is true about :  is not differentiable at  is decreasing on the entire interval  is constant on the interval   None of the above statements are true     Correct answer: D.   The graph shows that . Since has a derivative at , it is differentiable at . (If you said is not differentiable at because of the visible corner in the graph of , you may have meant that is not differentiable at .)  for part of the interval , so cannot be decreasing on that interval.  on the interval , so is increasing on that interval. (In particular, the fact that for the entire interval means that must be a line with a slope of on that entire interval.)  But since is increasing on the interval and , it follows that .   "
},
{
  "id": "exam-3-pp-29",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-29",
  "type": "Exercise",
  "number": "29",
  "title": "",
  "body": "  has a local minimum at      does not have a local minimum at any of the above points     Correct answer: A.   and are both 0, so has critical points at and . Therefore, only and could be local extrema. changes sign from negative to positive at , so by the First Derivative Test is the location of a local minimum. does not change sign at , so is not the location of a local minimum or a local maximum.  If you chose , that point is a local minimum for the graph of , not .   "
},
{
  "id": "exam-3-pp-30",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-30",
  "type": "Exercise",
  "number": "30",
  "title": "",
  "body": "  has an inflection point at      and     Correct answer: E.  A differentiable function has an inflection point where changes sign. is increasing ( ) on the interval and , and is decreasing ( ) on the interval . Therefore, changes sign at and , so those are the inflection points of .   "
},
{
  "id": "exam-3-pp-31",
  "level": "2",
  "url": "exam-3-practice.html#exam-3-pp-31",
  "type": "Exercise",
  "number": "31",
  "title": "",
  "body": "  If and , which one of the following is true:  has no critical points  has no inflection points  has no local minimum  has exactly one inflection point  None of the above are true     Correct answer: B.  Observe that and . Since and cannot be negative, is always positive and never changes sign. Therefore, there is no inflection point.  so is a critical point. , which is positive since . Therefore, by the Second Derivative Test, is the location of a local minimum.   "
},
{
  "id": "exam-3-previous",
  "level": "1",
  "url": "exam-3-previous.html",
  "type": "Section",
  "number": "",
  "title": "Midterm Exam 3: Previous Exams",
  "body": " Midterm Exam 3: Previous Exams  Previous Exams      Spring 2026     Let . Use this function in parts (a) and (b) below.    Find the critical points of .   We have . The solution to is and we have undefined when . So the critical points are .      Find the absolute extrema and where they occur for on the interval .   We evaluate at the critical points in , which are , and the endpoints .      The absolute maximum is and it occurs at . The absolute minimum is and it occurs at .         Calculate the following limits. Clearly indicate any use of L'Hôpital's Rule.                   Farmer Cyan has 600 feet of fencing to build a rectangular pen, which will be divided into 2 identical and adjacent pens. Farmer Cyan decides that the barn will form one side of the pen, and so, will not require fencing. Three exterior and one interior fence partition the pen into two congruent, smaller rectangular pens as depicted in the figure below:   A shaded rectangle labeled Barn at the top; below it a rectangle of length y, split into two pens by a vertical fence; the three vertical fences are each labeled x.      Write a formula for the area of the penned area in terms of only. (By penned area, we mean the large rectangle, with length and width .)   We have . From the constraint that 600 feet of fencing are used, we know that , so . It follows that     Use calculus to find the values of and that produce the maximum penned area. You must explicitly show that you have found a maximum.   First, we find the interval of interest. Because lengths cannot be negative, we must have and , so . Hence the interval is .  We now find the maximum of on . We have , so when . Furthermore, , so is concave down. Hence, has a local maximum at . Since is the only critical point of , it is also the location of the absolute maximum.  Conclusion: the maximum penned area is for and .           Sketch the graph of a function with the following properties:  is differentiable on and is an asymptote of  , and .   The first and second derivatives of have the following sign chart:               Label the asymptote, and all local extrema and inflection points.     A hand-drawn sketch on a grid from -7 to 7 with the vertical asymptote x = 4 dashed and labeled VA. The graph rises from the lower left to a local maximum at (-5, 3), falls through an inflection point at (-2, 1) to a local minimum at (1, -3), then rises to plus infinity next to x = 4. Right of x = 4 it rises from minus infinity, concave down.          Suppose that an unknown function is continuous on and has its first and second derivatives given as follows:  Find all of the following. If an answer has multiple open intervals, separate them with commas. If the function doesn't have one of these items, write NONE. If there is not enough information to find an answer, write NEI.  Open interval(s) where is increasing  Open interval(s) where is decreasing  -coordinate(s) of local maximum value(s)  -coordinate(s) of local minimum value(s)  Open interval(s) where is concave up  Open interval(s) where is concave down  -coordinate(s) of inflection points      Open interval(s) where is increasing:  Open interval(s) where is decreasing:  -coordinate(s) of local maximum value(s):  -coordinate(s) of local minimum value(s):  Open interval(s) where is concave up:  Open interval(s) where is concave down:  -coordinate(s) of inflection points:        The parts of this question are independent.    Evaluate the indefinite integral:     Evaluate the indefinite integral:   First we use algebra to re-write as a sum of powers of , then Power Rule to integrate.     An object's velocity is given by . Find the position of the object if .   We have To find , we use , which gives , so . Hence        Let be a function continuous on the interval and differentiable on the interval . This function also has the properties that and . Determine which of the following sentences is true for all satisfying the above conditions.  There must be a number in the interval such that .  There must be a number in the interval such that .  There must be a number in the interval such that .  There must be a number in the interval such that .  None of the above.     The Mean Value Theorem says that there exists a number in such that       Suppose is a differentiable function with and . What is the minimum possible value of ?  18  9  8  17  None of the above     From the MVT, we know that so , and .       Let . Use the linearization of at to estimate  .  3.6  10.7  13  2.6  None of the above     We have , so . It follows that the linearization of at is Hence using linear approximation we get        During a chemical reaction, a crystal in the shape of a cube begins to grow. After 6 seconds, the side length of the cube increases from 2 mm to 2.2 mm. Use differentials to estimate how much the volume has changed over this time period.  2.4 mm  1.6 mm  2.6 mm  1.2 mm  None of the above     The volume is given by , where is the side length of the cube. The differential of the volume is We will use this with and , which gives         Spring 2025     Let . Use this function in parts (a) (b) below.    Find the linearization of at .   We have and , so . It follows that     Use the linearization in part a) to estimate  . Write your final answer as a simplified fraction.          Evaluate the following indefinite integrals.                 The parts of this question are independent.      Let . On which of the following intervals does satisfy the hypotheses of the Mean Value Theorem? (There is only one correct answer.)      None of the above     Observe that  is continuous everywhere.  , so is differentiable everywhere except at .  To apply the MVT on the interval , must be continuous on and differentiable on . So cannot be in the interior of the interval (but it can be an endpoint). The only interval that will work is .     Suppose is a differentiable function with , and . What is the maximum possible value of ?   The MVT on the interval tells us that there exists a such that Using the given information, this tells us that So the maximum possible value of is .        An object's acceleration is given by . Find the velocity and the position of the object if and .    We have Since , we get so . Hence .  Now Since , we have Hence .       Let . Find the absolute extrema and where they occur for on the interval . Your answers must be exact , but you might find the approximations and useful to determine the correct answers.    First, we find the critical points in . We have . So (Note that there are no values of for which is undefined.) Next we evaluate at the endpoints and the critical point.     Note that and since . It follows that  The absolute maximum is and it occurs at .  The absolute minimum is and it occurs at .          A function and its first and second derivatives are given as follows:  Find all of the following or write NONE as appropriate. If an answer has multiple open intervals, separate them with commas. If there is not enough information to find an answer, write NEI.  Open interval(s) where is increasing  Open interval(s) where is decreasing  -coordinate(s) of local maximum value(s)  -coordinate(s) of local minimum value(s)  Open interval(s) where is concave up  Open interval(s) where is concave down  -coordinate(s) of inflection point(s)  Equation(s) of vertical asymptote(s)  Equation(s) of horizontal asymptote(s)      Open interval(s) where is increasing:  Open interval(s) where is decreasing:  -coordinate(s) of local maximum value(s):  -coordinate(s) of local minimum value(s):  Open interval(s) where is concave up:  Open interval(s) where is concave down:  -coordinate(s) of inflection points:  Equations of vertical asymptotes:  Equations of horizontal asymptotes:         Sketch the graph of a function with the following properties:  is continuous on and is an asymptote of   , , and   The first and second derivatives of have the following sign chart:               Label the asymptote, and all local extrema and inflection points.     A hand-drawn sketch on a grid from -7 to 7 with the horizontal asymptote y = 2 dashed and labeled HA. The graph comes down from the top left to a local minimum at (-3, -2), rises through an inflection point at (-1, 1) to a local maximum at (2, 5), falls through an inflection point at (4, 3) and approaches y = 2 from above on the right.         Calculate the following limits. If you use L'Hôpital's Rule, indicate where and say which indeterminate form allows its use.            Call the original limit. We have Since , we have .         Farmer Brown wants to enclose two adjacent pens with the minimal amount of fencing possible. There are two constraints on the pens:  The two pens have the same length , but the second one is twice as wide as the first one. (The width of the first pen is denoted by , see the figure below.)  The total area enclosed by the two pens is m .    A rectangle of height l split by a vertical line into a pen of width w on the left and a pen of width 2w on the right.      Write a formula for , the amount of fencing used in terms of only.    The total amount of fencing used is . Using the constraint given by the area, we have So     Find the values of and that produce the minimum amount of fencing. You must use calculus to justify that you have found a minimum.   First, note that the feasible domain of is . We start by finding the critical points of in this interval. We have To check that has a minimum at , we can use the Second Derivative Test: So has a local minimum at . Since is the only critical point in the open interval , we know that is actually the location of the absolute minimum of . Hence the amount of fencing is minimal when and so .          Spring 2024     The parts of this question are independent.    Find the indefinite integral .     An object's acceleration is given by for . Find the velocity and the position of the object for , if and .  and .       The parts of this question are independent.     Let be a function continuous on the interval and differentiable on the interval . This function also has the property that . Use the Mean Value Theorem to determine which of the following sentences is true.  The graph of  must have an -intercept on the interval .   must have a critical point on the interval .   must have both an -intercept and a critical point on the interval .  It is possible that has neither an -intercept nor a critical point on the interval .    The MVT tells us that there exists in such that So must have a critical point in the interval .     Suppose is a differentiable function with , and . What is the maximum possible value of ?        Let . Find the absolute extrema and where they occur for on the interval .    First, we find the critical points in . We have Therefore, when and is never undefined. So the only critical point is . Next, we evaluate at the critical point and the endpoints , . We get     Hence,  , and  .        Let . You may use that . Find the open interval(s) where is increasing and where is decreasing, and the -coordinate(s) of any local extrema.    Observe that We can now construct a sign chart for .           So  is increasing on  is decreasing on  has a local maximum at  has a local minimum at        Let be a twice differentiable function, and suppose its second derivative is given by Part (a) and (b) below relate to the function .    The point is a critical point of . Is the location of a local maximum, local minimum, neither, or is it impossible to tell from the information given?   Since , the Second Derivative Test tells us that has a at .     Find the open interval(s) on where is concave up and where is concave down, and the -coordinate(s) of inflection point(s).   The sign chart for is           So  is concave up on  is concave down on  has inflection points at         Sketch the graph of a function with the following properties:  The domain of is and is an asymptote of  , , , and   The first and second derivatives of have the following sign chart:                Label the asymptote, and all local extrema and inflection points.     A sketch on a grid from -7 to 7 with the dashed vertical asymptote x = -2. Left of it the graph comes down to a local minimum at (-4, 3) and rises to plus infinity next to x = -2. Right of it the graph rises from minus infinity to a local maximum at (0, 4), falls through an inflection point at (1, 1) to a local minimum at (3, -2), and rises again.         Calculate the following limits:                    A company wants to construct a rectangular, six-sided cardboard box with as large of a volume as possible. There are two constraints on this box:  The length of its base must be three times the width. (The width of the box will be denoted by and the height denoted by . See the figure below.)  The box can only use 72 ft of cardboard. (In other words, the surface area of the box is limited to 72 ft .)    A box drawn in perspective, with base length 3x, width x and height h.      Write the height of the box in terms of .   The surface area is , so and .     Write a function that expresses the volume of the box in terms of .   The volume is given by     Find the width of the box that gives the maximum possible volume. You must explicitly show that you have found a maximum. Do not simplify your answer.    First, we find the feasible interval. The lengths cannot be negative, so we need and . The second inequality gives , so we get the interval . Now we find the critical points of in this interval. We have So when , that is . To check that this is indeed the location of the absolute maximum of the function, we can use the second derivative. We have Therefore, is concave down on and has a local maximum at . Since this is the only critical point of in , we can conclude that this is the location of the absolute maximum of .      "
},
{
  "id": "exam-3-sp26-ex-1",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Let . Use this function in parts (a) and (b) below.    Find the critical points of .   We have . The solution to is and we have undefined when . So the critical points are .      Find the absolute extrema and where they occur for on the interval .   We evaluate at the critical points in , which are , and the endpoints .      The absolute maximum is and it occurs at . The absolute minimum is and it occurs at .    "
},
{
  "id": "exam-3-sp26-ex-2",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Calculate the following limits. Clearly indicate any use of L'Hôpital's Rule.               "
},
{
  "id": "exam-3-sp26-ex-3",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Farmer Cyan has 600 feet of fencing to build a rectangular pen, which will be divided into 2 identical and adjacent pens. Farmer Cyan decides that the barn will form one side of the pen, and so, will not require fencing. Three exterior and one interior fence partition the pen into two congruent, smaller rectangular pens as depicted in the figure below:   A shaded rectangle labeled Barn at the top; below it a rectangle of length y, split into two pens by a vertical fence; the three vertical fences are each labeled x.      Write a formula for the area of the penned area in terms of only. (By penned area, we mean the large rectangle, with length and width .)   We have . From the constraint that 600 feet of fencing are used, we know that , so . It follows that     Use calculus to find the values of and that produce the maximum penned area. You must explicitly show that you have found a maximum.   First, we find the interval of interest. Because lengths cannot be negative, we must have and , so . Hence the interval is .  We now find the maximum of on . We have , so when . Furthermore, , so is concave down. Hence, has a local maximum at . Since is the only critical point of , it is also the location of the absolute maximum.  Conclusion: the maximum penned area is for and .    "
},
{
  "id": "exam-3-sp26-ex-4",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Sketch the graph of a function with the following properties:  is differentiable on and is an asymptote of  , and .   The first and second derivatives of have the following sign chart:               Label the asymptote, and all local extrema and inflection points.     A hand-drawn sketch on a grid from -7 to 7 with the vertical asymptote x = 4 dashed and labeled VA. The graph rises from the lower left to a local maximum at (-5, 3), falls through an inflection point at (-2, 1) to a local minimum at (1, -3), then rises to plus infinity next to x = 4. Right of x = 4 it rises from minus infinity, concave down.    "
},
{
  "id": "exam-3-sp26-ex-5",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Suppose that an unknown function is continuous on and has its first and second derivatives given as follows:  Find all of the following. If an answer has multiple open intervals, separate them with commas. If the function doesn't have one of these items, write NONE. If there is not enough information to find an answer, write NEI.  Open interval(s) where is increasing  Open interval(s) where is decreasing  -coordinate(s) of local maximum value(s)  -coordinate(s) of local minimum value(s)  Open interval(s) where is concave up  Open interval(s) where is concave down  -coordinate(s) of inflection points      Open interval(s) where is increasing:  Open interval(s) where is decreasing:  -coordinate(s) of local maximum value(s):  -coordinate(s) of local minimum value(s):  Open interval(s) where is concave up:  Open interval(s) where is concave down:  -coordinate(s) of inflection points:    "
},
{
  "id": "exam-3-sp26-ex-6",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  The parts of this question are independent.    Evaluate the indefinite integral:     Evaluate the indefinite integral:   First we use algebra to re-write as a sum of powers of , then Power Rule to integrate.     An object's velocity is given by . Find the position of the object if .   We have To find , we use , which gives , so . Hence    "
},
{
  "id": "exam-3-sp26-ex-7",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Let be a function continuous on the interval and differentiable on the interval . This function also has the properties that and . Determine which of the following sentences is true for all satisfying the above conditions.  There must be a number in the interval such that .  There must be a number in the interval such that .  There must be a number in the interval such that .  There must be a number in the interval such that .  None of the above.     The Mean Value Theorem says that there exists a number in such that   "
},
{
  "id": "exam-3-sp26-ex-8",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Suppose is a differentiable function with and . What is the minimum possible value of ?  18  9  8  17  None of the above     From the MVT, we know that so , and .   "
},
{
  "id": "exam-3-sp26-ex-9",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Let . Use the linearization of at to estimate  .  3.6  10.7  13  2.6  None of the above     We have , so . It follows that the linearization of at is Hence using linear approximation we get   "
},
{
  "id": "exam-3-sp26-ex-10",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp26-ex-10",
  "type": "Worksheet Exercise",
  "number": "10",
  "title": "",
  "body": "  During a chemical reaction, a crystal in the shape of a cube begins to grow. After 6 seconds, the side length of the cube increases from 2 mm to 2.2 mm. Use differentials to estimate how much the volume has changed over this time period.  2.4 mm  1.6 mm  2.6 mm  1.2 mm  None of the above     The volume is given by , where is the side length of the cube. The differential of the volume is We will use this with and , which gives   "
},
{
  "id": "exam-3-sp25-ex-1",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Let . Use this function in parts (a) (b) below.    Find the linearization of at .   We have and , so . It follows that     Use the linearization in part a) to estimate  . Write your final answer as a simplified fraction.      "
},
{
  "id": "exam-3-sp25-ex-2",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Evaluate the following indefinite integrals.             "
},
{
  "id": "exam-3-sp25-ex-3",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  The parts of this question are independent.      Let . On which of the following intervals does satisfy the hypotheses of the Mean Value Theorem? (There is only one correct answer.)      None of the above     Observe that  is continuous everywhere.  , so is differentiable everywhere except at .  To apply the MVT on the interval , must be continuous on and differentiable on . So cannot be in the interior of the interval (but it can be an endpoint). The only interval that will work is .     Suppose is a differentiable function with , and . What is the maximum possible value of ?   The MVT on the interval tells us that there exists a such that Using the given information, this tells us that So the maximum possible value of is .    "
},
{
  "id": "exam-3-sp25-ex-4",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  An object's acceleration is given by . Find the velocity and the position of the object if and .    We have Since , we get so . Hence .  Now Since , we have Hence .   "
},
{
  "id": "exam-3-sp25-ex-5",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Let . Find the absolute extrema and where they occur for on the interval . Your answers must be exact , but you might find the approximations and useful to determine the correct answers.    First, we find the critical points in . We have . So (Note that there are no values of for which is undefined.) Next we evaluate at the endpoints and the critical point.     Note that and since . It follows that  The absolute maximum is and it occurs at .  The absolute minimum is and it occurs at .    "
},
{
  "id": "exam-3-sp25-ex-6",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  A function and its first and second derivatives are given as follows:  Find all of the following or write NONE as appropriate. If an answer has multiple open intervals, separate them with commas. If there is not enough information to find an answer, write NEI.  Open interval(s) where is increasing  Open interval(s) where is decreasing  -coordinate(s) of local maximum value(s)  -coordinate(s) of local minimum value(s)  Open interval(s) where is concave up  Open interval(s) where is concave down  -coordinate(s) of inflection point(s)  Equation(s) of vertical asymptote(s)  Equation(s) of horizontal asymptote(s)      Open interval(s) where is increasing:  Open interval(s) where is decreasing:  -coordinate(s) of local maximum value(s):  -coordinate(s) of local minimum value(s):  Open interval(s) where is concave up:  Open interval(s) where is concave down:  -coordinate(s) of inflection points:  Equations of vertical asymptotes:  Equations of horizontal asymptotes:    "
},
{
  "id": "exam-3-sp25-ex-7",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Sketch the graph of a function with the following properties:  is continuous on and is an asymptote of   , , and   The first and second derivatives of have the following sign chart:               Label the asymptote, and all local extrema and inflection points.     A hand-drawn sketch on a grid from -7 to 7 with the horizontal asymptote y = 2 dashed and labeled HA. The graph comes down from the top left to a local minimum at (-3, -2), rises through an inflection point at (-1, 1) to a local maximum at (2, 5), falls through an inflection point at (4, 3) and approaches y = 2 from above on the right.    "
},
{
  "id": "exam-3-sp25-ex-8",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "  Calculate the following limits. If you use L'Hôpital's Rule, indicate where and say which indeterminate form allows its use.            Call the original limit. We have Since , we have .    "
},
{
  "id": "exam-3-sp25-ex-9",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp25-ex-9",
  "type": "Worksheet Exercise",
  "number": "9",
  "title": "",
  "body": "  Farmer Brown wants to enclose two adjacent pens with the minimal amount of fencing possible. There are two constraints on the pens:  The two pens have the same length , but the second one is twice as wide as the first one. (The width of the first pen is denoted by , see the figure below.)  The total area enclosed by the two pens is m .    A rectangle of height l split by a vertical line into a pen of width w on the left and a pen of width 2w on the right.      Write a formula for , the amount of fencing used in terms of only.    The total amount of fencing used is . Using the constraint given by the area, we have So     Find the values of and that produce the minimum amount of fencing. You must use calculus to justify that you have found a minimum.   First, note that the feasible domain of is . We start by finding the critical points of in this interval. We have To check that has a minimum at , we can use the Second Derivative Test: So has a local minimum at . Since is the only critical point in the open interval , we know that is actually the location of the absolute minimum of . Hence the amount of fencing is minimal when and so .    "
},
{
  "id": "exam-3-sp24-ex-1",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  The parts of this question are independent.    Find the indefinite integral .     An object's acceleration is given by for . Find the velocity and the position of the object for , if and .  and .   "
},
{
  "id": "exam-3-sp24-ex-2",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  The parts of this question are independent.     Let be a function continuous on the interval and differentiable on the interval . This function also has the property that . Use the Mean Value Theorem to determine which of the following sentences is true.  The graph of  must have an -intercept on the interval .   must have a critical point on the interval .   must have both an -intercept and a critical point on the interval .  It is possible that has neither an -intercept nor a critical point on the interval .    The MVT tells us that there exists in such that So must have a critical point in the interval .     Suppose is a differentiable function with , and . What is the maximum possible value of ?    "
},
{
  "id": "exam-3-sp24-ex-3",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Let . Find the absolute extrema and where they occur for on the interval .    First, we find the critical points in . We have Therefore, when and is never undefined. So the only critical point is . Next, we evaluate at the critical point and the endpoints , . We get     Hence,  , and  .    "
},
{
  "id": "exam-3-sp24-ex-4",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Let . You may use that . Find the open interval(s) where is increasing and where is decreasing, and the -coordinate(s) of any local extrema.    Observe that We can now construct a sign chart for .           So  is increasing on  is decreasing on  has a local maximum at  has a local minimum at    "
},
{
  "id": "exam-3-sp24-ex-5",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Let be a twice differentiable function, and suppose its second derivative is given by Part (a) and (b) below relate to the function .    The point is a critical point of . Is the location of a local maximum, local minimum, neither, or is it impossible to tell from the information given?   Since , the Second Derivative Test tells us that has a at .     Find the open interval(s) on where is concave up and where is concave down, and the -coordinate(s) of inflection point(s).   The sign chart for is           So  is concave up on  is concave down on  has inflection points at     "
},
{
  "id": "exam-3-sp24-ex-6",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Sketch the graph of a function with the following properties:  The domain of is and is an asymptote of  , , , and   The first and second derivatives of have the following sign chart:                Label the asymptote, and all local extrema and inflection points.     A sketch on a grid from -7 to 7 with the dashed vertical asymptote x = -2. Left of it the graph comes down to a local minimum at (-4, 3) and rises to plus infinity next to x = -2. Right of it the graph rises from minus infinity to a local maximum at (0, 4), falls through an inflection point at (1, 1) to a local minimum at (3, -2), and rises again.     "
},
{
  "id": "exam-3-sp24-ex-7",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-7",
  "type": "Worksheet Exercise",
  "number": "7",
  "title": "",
  "body": "  Calculate the following limits:               "
},
{
  "id": "exam-3-sp24-ex-8",
  "level": "2",
  "url": "exam-3-previous.html#exam-3-sp24-ex-8",
  "type": "Worksheet Exercise",
  "number": "8",
  "title": "",
  "body": "   A company wants to construct a rectangular, six-sided cardboard box with as large of a volume as possible. There are two constraints on this box:  The length of its base must be three times the width. (The width of the box will be denoted by and the height denoted by . See the figure below.)  The box can only use 72 ft of cardboard. (In other words, the surface area of the box is limited to 72 ft .)    A box drawn in perspective, with base length 3x, width x and height h.      Write the height of the box in terms of .   The surface area is , so and .     Write a function that expresses the volume of the box in terms of .   The volume is given by     Find the width of the box that gives the maximum possible volume. You must explicitly show that you have found a maximum. Do not simplify your answer.    First, we find the feasible interval. The lengths cannot be negative, so we need and . The second inequality gives , so we get the interval . Now we find the critical points of in this interval. We have So when , that is . To check that this is indeed the location of the absolute maximum of the function, we can use the second derivative. We have Therefore, is concave down on and has a local maximum at . Since this is the only critical point of in , we can conclude that this is the location of the absolute maximum of .    "
},
{
  "id": "sec-5-3",
  "level": "1",
  "url": "sec-5-3.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 24: The Definite Integral (§5.3)",
  "body": "  Lecture Notes :  Lecture Notes      Expressing the definite integral as a limit of right-endpoint Riemann sums with rectangles of equal width  Calculating definite integrals using their geometric interpretation        Recall: Riemann sum  Riemann sum with rectangles:    A red curve y = f(x) from a to b that rises, falls below the x-axis and rises again, with eight rectangles of width Delta x: green ones above the axis, orange ones below; one purple rectangle has height f(c_k).       approximates the net area between and the -axis.  Net area: (area above -axis) (area below -axis).     Definite integral   The definite integral of on is    The same red curve y = f(x) from a to b: the region between the curve and the x-axis is green above the axis and orange below; a thin purple strip of width dx has height f(x).        Often, we use right sums: . Then:   When exists, we say is integrable on , in which case is the exact value of the net area between and the -axis on .    Functions that are continuous except possibly at finitely many jumps are integrable.      The region A under the red parabola y = x squared between x = 0 and x = 2, shaded green; the curve ends at the point (2, 4).     In : , for on , we found And   So , square units.     Evaluate .     The horizontal red line y = 2 and the green rectangle between it and the x-axis, from x = -1 to x = 3.            Integral of a constant  In general, if is a constant, then     Evaluate .      A quarter circle of radius 3 in the first quadrant, the red curve y = sqrt(9 - x squared) from (0, 3) to (3, 0), with the quarter disk under it shaded green.    So is a semi-circle of radius 3 centered at .        Evaluate .      The red line y = 5 - 2x, falling from (1, 3) to (3, -1): the triangle between the line and the x-axis from x = 1 to 2.5 is green (above the axis), the small triangle from 2.5 to 3 is orange (below).             Properties of integrals   i) .   A red curve y = f(x) above the x-axis, with a green vertical segment from the x-axis up to the curve at x = a, labelled: area of a line segment is 0.     ii) Reverse bounds:  iii) Additivity \/ subdivision    A red curve y = f(x) above the x-axis; the region under it is green from a to b and purple from b to c.      iv) Linearity:    You try!     The graph of y = f(x), made of line segments on [0, 8]: from the filled point (0, 1) up to (1, 2), down through (2, 0) to (3, -2), level to the filled point (4, -2); then from the open point (4, 3) down to (6, 0) and on to the filled point (8, -1).    The graph of the function is given here. Evaluate:         The same graph with the regions between it and the x-axis coloured: green on [0, 1], pink on [1, 2], orange on [2, 3], blue on [3, 4], yellow on [4, 6] and purple on [6, 8].                     You try!   Evaluate .     Linearity:    The V-shaped red graph y = |x + 1| with its corner at (-1, 0), from the point (-4, 3) to the point (4, 5).    (triangles)     The red upper semicircle y = sqrt(16 - x squared) of radius 4, from (-4, 0) to (4, 0).      So       Calculate .    Observe:  is odd since  is centered at 0.   So the region is symmetric about the origin.    The graph of an odd function y = f(x) on [-a, a]: a green region above the axis near -a and a matching green region below the axis near a; two small orange regions near the origin, one below the axis on the left and one above on the right.    So           Odd and even functions  In general, if is odd, then  What about even functions?    The graph of an even function y = f(x) on [-a, a], symmetric about the y-axis: two humps above the axis and two small dips below it near -a and a; the region on the left of the y-axis is pink, the region on the right is blue.    If is even, then:     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-5-3",
  "level": "2",
  "url": "sec-5-3.html#obj-5-3",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Expressing the definite integral as a limit of right-endpoint Riemann sums with rectangles of equal width  Calculating definite integrals using their geometric interpretation   "
},
{
  "id": "def-5-3-definite-integral",
  "level": "2",
  "url": "sec-5-3.html#def-5-3-definite-integral",
  "type": "Definition",
  "number": "24.1",
  "title": "Definite integral.",
  "body": " Definite integral   The definite integral of on is    The same red curve y = f(x) from a to b: the region between the curve and the x-axis is green above the axis and orange below; a thin purple strip of width dx has height f(x).       "
},
{
  "id": "rem-5-3-integrable",
  "level": "2",
  "url": "sec-5-3.html#rem-5-3-integrable",
  "type": "Remark",
  "number": "24.2",
  "title": "",
  "body": " Functions that are continuous except possibly at finitely many jumps are integrable.  "
},
{
  "id": "ex-5-3-1",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-1",
  "type": "Example",
  "number": "24.3",
  "title": "",
  "body": "   The region A under the red parabola y = x squared between x = 0 and x = 2, shaded green; the curve ends at the point (2, 4).     In : , for on , we found And   So , square units.  "
},
{
  "id": "ex-5-3-2",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-2",
  "type": "Example",
  "number": "24.4",
  "title": "",
  "body": "  Evaluate .     The horizontal red line y = 2 and the green rectangle between it and the x-axis, from x = -1 to x = 3.      "
},
{
  "id": "ex-5-3-3",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-3",
  "type": "Example",
  "number": "24.5",
  "title": "",
  "body": "  Evaluate .      A quarter circle of radius 3 in the first quadrant, the red curve y = sqrt(9 - x squared) from (0, 3) to (3, 0), with the quarter disk under it shaded green.    So is a semi-circle of radius 3 centered at .     "
},
{
  "id": "ex-5-3-4",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-4",
  "type": "Example",
  "number": "24.6",
  "title": "",
  "body": "  Evaluate .      The red line y = 5 - 2x, falling from (1, 3) to (3, -1): the triangle between the line and the x-axis from x = 1 to 2.5 is green (above the axis), the small triangle from 2.5 to 3 is orange (below).       "
},
{
  "id": "ex-5-3-5",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-5",
  "type": "Example",
  "number": "24.7",
  "title": "You try!",
  "body": " You try!     The graph of y = f(x), made of line segments on [0, 8]: from the filled point (0, 1) up to (1, 2), down through (2, 0) to (3, -2), level to the filled point (4, -2); then from the open point (4, 3) down to (6, 0) and on to the filled point (8, -1).    The graph of the function is given here. Evaluate:         The same graph with the regions between it and the x-axis coloured: green on [0, 1], pink on [1, 2], orange on [2, 3], blue on [3, 4], yellow on [4, 6] and purple on [6, 8].                   "
},
{
  "id": "ex-5-3-6",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-6",
  "type": "Example",
  "number": "24.8",
  "title": "You try!",
  "body": " You try!   Evaluate .     Linearity:    The V-shaped red graph y = |x + 1| with its corner at (-1, 0), from the point (-4, 3) to the point (4, 5).    (triangles)     The red upper semicircle y = sqrt(16 - x squared) of radius 4, from (-4, 0) to (4, 0).      So   "
},
{
  "id": "ex-5-3-7",
  "level": "2",
  "url": "sec-5-3.html#ex-5-3-7",
  "type": "Example",
  "number": "24.9",
  "title": "",
  "body": "  Calculate .    Observe:  is odd since  is centered at 0.   So the region is symmetric about the origin.    The graph of an odd function y = f(x) on [-a, a]: a green region above the axis near -a and a matching green region below the axis near a; two small orange regions near the origin, one below the axis on the left and one above on the right.    So    "
},
{
  "id": "ws-5-3",
  "level": "1",
  "url": "ws-5-3.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 24: The Definite Integral (§5.3)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .        Let . We are going to calculate using two methods.     Geometric method.    Sketch the graph of .    A grid from -6 to 6 on both axes, with the straight line y = 4 - 2x drawn through it: it crosses the y-axis at 4 and the x-axis at 2.        Use your graph and a geometric formula to calculate .   is the area of a triangle with base 2 and height 4, so .       With Riemann sums.     Calculate , the right-endpoint Riemann sum of on with rectangles. Your answer should not contain the or symbols. Hint: you will need to use the reference sum     We have and      Using your formula for , calculate .           Write each limit below as the integral of a function on an interval .       First option: take and so that and . Then we have Other option: take and , which gives                      .        We can take and , so and . Then        We can write the sum in the form of a Riemann sum by factoring out an from the denominator, which gives        Suppose that and are functions such that Evaluate the following integrals.                                    First, observe that The integral gives the area of a triangle of base 2 and height 4 located below the -axis, therefore . We know that and . Hence        First, we have We know that . The graph of is a semi circle of radius 5 centered at . Thus, is the area of a quarter disk of radius 5, that is . We obtain        Let be the function whose graph is sketched below. You can assume that each piece of the graph of is either a straight line or a circle arc.   A grid from -1 to 14 horizontally and -4 to 4 vertically, with the graph of f: a line from the filled point (0, 4) down to (3, -2), then a quarter circle rising from (3, -2) to (5, 0), then a line up to the filled point (7, 1); a second piece starts at the open point (7, -3), stays horizontal until (9, -3), then rises in a line to the filled point (14, 2).    Calculate the following integrals.       .        .                      Suppose that is an even function such that and . Calculate the following integrals:       Since is even, we have        Using the additivity property of the integral, we have        We have        Observe that is an odd function since Since the interval is centered at 0, we deduce that .     "
},
{
  "id": "ws-5-3-ex-1",
  "level": "2",
  "url": "ws-5-3.html#ws-5-3-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Let . We are going to calculate using two methods.     Geometric method.    Sketch the graph of .    A grid from -6 to 6 on both axes, with the straight line y = 4 - 2x drawn through it: it crosses the y-axis at 4 and the x-axis at 2.        Use your graph and a geometric formula to calculate .   is the area of a triangle with base 2 and height 4, so .       With Riemann sums.     Calculate , the right-endpoint Riemann sum of on with rectangles. Your answer should not contain the or symbols. Hint: you will need to use the reference sum     We have and      Using your formula for , calculate .       "
},
{
  "id": "ws-5-3-ex-2",
  "level": "2",
  "url": "ws-5-3.html#ws-5-3-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Write each limit below as the integral of a function on an interval .       First option: take and so that and . Then we have Other option: take and , which gives                      .        We can take and , so and . Then        We can write the sum in the form of a Riemann sum by factoring out an from the denominator, which gives    "
},
{
  "id": "ws-5-3-ex-3",
  "level": "2",
  "url": "ws-5-3.html#ws-5-3-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Suppose that and are functions such that Evaluate the following integrals.                                    First, observe that The integral gives the area of a triangle of base 2 and height 4 located below the -axis, therefore . We know that and . Hence        First, we have We know that . The graph of is a semi circle of radius 5 centered at . Thus, is the area of a quarter disk of radius 5, that is . We obtain    "
},
{
  "id": "ws-5-3-ex-4",
  "level": "2",
  "url": "ws-5-3.html#ws-5-3-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Let be the function whose graph is sketched below. You can assume that each piece of the graph of is either a straight line or a circle arc.   A grid from -1 to 14 horizontally and -4 to 4 vertically, with the graph of f: a line from the filled point (0, 4) down to (3, -2), then a quarter circle rising from (3, -2) to (5, 0), then a line up to the filled point (7, 1); a second piece starts at the open point (7, -3), stays horizontal until (9, -3), then rises in a line to the filled point (14, 2).    Calculate the following integrals.       .        .                  "
},
{
  "id": "ws-5-3-ex-5",
  "level": "2",
  "url": "ws-5-3.html#ws-5-3-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  Suppose that is an even function such that and . Calculate the following integrals:       Since is even, we have        Using the additivity property of the integral, we have        We have        Observe that is an odd function since Since the interval is centered at 0, we deduce that .    "
},
{
  "id": "sec-5-4",
  "level": "1",
  "url": "sec-5-4.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 25: Fundamental Theorem of Calculus (§5.4)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating definite integrals using antiderivatives  Differentiating area functions          Fundamental Theorem of Calculus (FTC; Part II in textbook)   Suppose is continuous on and is an antiderivative of on . Then:    So FTC II tells us how we can compute definite integrals using an antiderivative of the integrand.      Indefinite and definite integrals  Do not get confused between indefinite \/ definite integrals.      The region under the red parabola y = x squared between x = 0 and x = 2, shaded green; the curve ends at the point (2, 4).    In the previous lecture, we used limits of Riemann sums to show that We can also calculate this with FTC:        Note  You can use any antiderivative for FTC and get the same result.  For example:     Evaluate .        You try!   Evaluate the following integrals.                          The velocity of a particle moving along an axis is m\/sec. Find the displacement from to .          Water starts filling a tank at at a rate of  at the time . How much water is in the tank after 13 minutes?    Let = volume of water in the tank. We know , so is an antiderivative of .          Area function   If is continuous on , the area function is    A red curve y = f(t) from the point at t = a to the point at t = b; the region under it from a to a point x between a and b is shaded green and labelled A(x).    The input of is the right boundary of the region. The output is the net area.         Fundamental Theorem of Calculus (Part I in textbook)      So is an antiderivative of .   Why does the FTC work?    A red curve y = f(t) starting at t = a; a thin purple strip under the curve between t = x and t = x + h.     if is small.   So    Calculate the following derivatives.                   When FTC applies  FTC applies only with the specific form In other cases, use in combination with other properties.     Calculate the following derivatives.      Variable is not the upper bound so FTC does not apply yet.         Upper bound is not just but an inside function : use Chain Rule. Let , .        Upper bound is not just but an inside function : use Chain Rule.             For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-5-4",
  "level": "2",
  "url": "sec-5-4.html#obj-5-4",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating definite integrals using antiderivatives  Differentiating area functions   "
},
{
  "id": "thm-5-4-ftc2",
  "level": "2",
  "url": "sec-5-4.html#thm-5-4-ftc2",
  "type": "Theorem",
  "number": "25.1",
  "title": "Fundamental Theorem of Calculus (FTC; Part II in textbook).",
  "body": "  Fundamental Theorem of Calculus (FTC; Part II in textbook)   Suppose is continuous on and is an antiderivative of on . Then:   "
},
{
  "id": "warn-5-4-indefinite-definite",
  "level": "2",
  "url": "sec-5-4.html#warn-5-4-indefinite-definite",
  "type": "Warning",
  "number": "25.2",
  "title": "Indefinite and definite integrals.",
  "body": " Indefinite and definite integrals  Do not get confused between indefinite \/ definite integrals.  "
},
{
  "id": "ex-5-4-1",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-1",
  "type": "Example",
  "number": "25.3",
  "title": "",
  "body": "   The region under the red parabola y = x squared between x = 0 and x = 2, shaded green; the curve ends at the point (2, 4).    In the previous lecture, we used limits of Riemann sums to show that We can also calculate this with FTC:    "
},
{
  "id": "rem-5-4-note",
  "level": "2",
  "url": "sec-5-4.html#rem-5-4-note",
  "type": "Remark",
  "number": "25.4",
  "title": "Note.",
  "body": " Note  You can use any antiderivative for FTC and get the same result.  For example:  "
},
{
  "id": "ex-5-4-2",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-2",
  "type": "Example",
  "number": "25.5",
  "title": "",
  "body": "  Evaluate .      "
},
{
  "id": "ex-5-4-3",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-3",
  "type": "Example",
  "number": "25.6",
  "title": "You try!",
  "body": " You try!   Evaluate the following integrals.                      "
},
{
  "id": "ex-5-4-4",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-4",
  "type": "Example",
  "number": "25.7",
  "title": "",
  "body": "   The velocity of a particle moving along an axis is m\/sec. Find the displacement from to .       "
},
{
  "id": "ex-5-4-5",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-5",
  "type": "Example",
  "number": "25.8",
  "title": "",
  "body": "  Water starts filling a tank at at a rate of  at the time . How much water is in the tank after 13 minutes?    Let = volume of water in the tank. We know , so is an antiderivative of .      "
},
{
  "id": "def-5-4-area-function",
  "level": "2",
  "url": "sec-5-4.html#def-5-4-area-function",
  "type": "Definition",
  "number": "25.9",
  "title": "Area function.",
  "body": " Area function   If is continuous on , the area function is    A red curve y = f(t) from the point at t = a to the point at t = b; the region under it from a to a point x between a and b is shaded green and labelled A(x).    The input of is the right boundary of the region. The output is the net area.    "
},
{
  "id": "thm-5-4-ftc1",
  "level": "2",
  "url": "sec-5-4.html#thm-5-4-ftc1",
  "type": "Theorem",
  "number": "25.10",
  "title": "Fundamental Theorem of Calculus (Part I in textbook).",
  "body": " Fundamental Theorem of Calculus (Part I in textbook)     "
},
{
  "id": "ex-5-4-6",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-6",
  "type": "Example",
  "number": "25.11",
  "title": "",
  "body": "  Calculate the following derivatives.               "
},
{
  "id": "warn-5-4-ftc-form",
  "level": "2",
  "url": "sec-5-4.html#warn-5-4-ftc-form",
  "type": "Warning",
  "number": "25.12",
  "title": "When FTC applies.",
  "body": " When FTC applies  FTC applies only with the specific form In other cases, use in combination with other properties.  "
},
{
  "id": "ex-5-4-7",
  "level": "2",
  "url": "sec-5-4.html#ex-5-4-7",
  "type": "Example",
  "number": "25.13",
  "title": "",
  "body": "  Calculate the following derivatives.      Variable is not the upper bound so FTC does not apply yet.         Upper bound is not just but an inside function : use Chain Rule. Let , .        Upper bound is not just but an inside function : use Chain Rule.           "
},
{
  "id": "ws-5-4",
  "level": "1",
  "url": "ws-5-4.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 25: Fundamental Theorem of Calculus (§5.4)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following definite integrals.                                                                                            The velocity of a particle moving on an axis, measured in m\/sec, is given by Find the displacement of the particle from to .    The displacement is given by       Find the average values of the following functions on the given interval.      on        on        on          Evaluate the following derivatives.              .         .                      .        For the function sketched below, let .   A grid from -7 to 7 horizontally and -5 to 5 vertically, with the graph of f made of line segments: level at -4 from the left edge to t = -6, rising to (-3, 2), level at 2 until t = -1, falling to (3, -2), then rising steeply off the top of the grid near (6.75, 5.5).        Evaluate the following.                    Find an equation of the tangent line to the graph of at .    We have and , so an equation of the tangent line to the graph of at is .      Find the critical points of .   We have . Observe that is never undefined, and the solutions of are .      Find the intervals on which is increasing and the intervals on which is decreasing.   is increasing on . is decreasing on .      Find the -values at which has a local maximum or a local minimum.   The location of the local maxima of is . The location of the local minima of are .      Find the intervals on which is concave up and the intervals on which is concave down.   is concave up when is increasing, which happens on . is concave down when is decreasing, which happens on .      Find the -values at which has an inflection point.   The inflection points of are located where the concavity changes, which is at .        Let .     Find an equation of the tangent line to the graph of at .    We have and So an equation of the tangent line to the graph of at is .      Find the critical points of .   The derivative of is so the critical points of are .       Find the intervals on which is increasing and the intervals on which is decreasing.   Let us test for the sign of in between the critical points.  On , the sign of is .  On the sign of is .  On , the sign of is .  Hence, is increasing on and decreasing on .      Find the -values at which has a local maximum or a local minimum.   Based on our findings in the previous question, we can deduce that does not have a local maximum and has a local minimum at .      Find the intervals on which is concave up and the intervals on which is concave down.    We'll need a sign chart for to determine this. We have Let us analyze the sign of . The points where is zero or undefined are .  On , the sign of is .  On , the sign of is .  On , the sign of is .  Hence, is concave up on and concave down on .      Find the -values at which has an inflection point.   Based on our previous answer, we can deduce that has inflection points at .     "
},
{
  "id": "ws-5-4-ex-1",
  "level": "2",
  "url": "ws-5-4.html#ws-5-4-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following definite integrals.                                                                                        "
},
{
  "id": "ws-5-4-ex-2",
  "level": "2",
  "url": "ws-5-4.html#ws-5-4-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  The velocity of a particle moving on an axis, measured in m\/sec, is given by Find the displacement of the particle from to .    The displacement is given by   "
},
{
  "id": "ws-5-4-ex-3",
  "level": "2",
  "url": "ws-5-4.html#ws-5-4-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Find the average values of the following functions on the given interval.      on        on        on      "
},
{
  "id": "ws-5-4-ex-4",
  "level": "2",
  "url": "ws-5-4.html#ws-5-4-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Evaluate the following derivatives.              .         .                      .    "
},
{
  "id": "ws-5-4-ex-5",
  "level": "2",
  "url": "ws-5-4.html#ws-5-4-ex-5",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "",
  "body": "  For the function sketched below, let .   A grid from -7 to 7 horizontally and -5 to 5 vertically, with the graph of f made of line segments: level at -4 from the left edge to t = -6, rising to (-3, 2), level at 2 until t = -1, falling to (3, -2), then rising steeply off the top of the grid near (6.75, 5.5).        Evaluate the following.                    Find an equation of the tangent line to the graph of at .    We have and , so an equation of the tangent line to the graph of at is .      Find the critical points of .   We have . Observe that is never undefined, and the solutions of are .      Find the intervals on which is increasing and the intervals on which is decreasing.   is increasing on . is decreasing on .      Find the -values at which has a local maximum or a local minimum.   The location of the local maxima of is . The location of the local minima of are .      Find the intervals on which is concave up and the intervals on which is concave down.   is concave up when is increasing, which happens on . is concave down when is decreasing, which happens on .      Find the -values at which has an inflection point.   The inflection points of are located where the concavity changes, which is at .    "
},
{
  "id": "ws-5-4-ex-6",
  "level": "2",
  "url": "ws-5-4.html#ws-5-4-ex-6",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "",
  "body": "  Let .     Find an equation of the tangent line to the graph of at .    We have and So an equation of the tangent line to the graph of at is .      Find the critical points of .   The derivative of is so the critical points of are .       Find the intervals on which is increasing and the intervals on which is decreasing.   Let us test for the sign of in between the critical points.  On , the sign of is .  On the sign of is .  On , the sign of is .  Hence, is increasing on and decreasing on .      Find the -values at which has a local maximum or a local minimum.   Based on our findings in the previous question, we can deduce that does not have a local maximum and has a local minimum at .      Find the intervals on which is concave up and the intervals on which is concave down.    We'll need a sign chart for to determine this. We have Let us analyze the sign of . The points where is zero or undefined are .  On , the sign of is .  On , the sign of is .  On , the sign of is .  Hence, is concave up on and concave down on .      Find the -values at which has an inflection point.   Based on our previous answer, we can deduce that has inflection points at .    "
},
{
  "id": "sec-5-5-6",
  "level": "1",
  "url": "sec-5-5-6.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 26: Substitution Method (§5.5–5.6)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating antiderivatives and definite integrals using the substitution method  Identifying when to use substitution and which substitution to choose       Evaluate .    IDEA: recognize result of Chain Rule.  We guess  .  Check:   How to do it without guessing? Choose inside function: ; differential: .        Substitution method for antiderivatives  Let and let be an antiderivative of . Then:        Choosing  Look for an inside function whose derivative appears as a factor (up to constant multiple).     Evaluate .    ,       You try!   Evaluate the following integrals:      ,         ,          Find antiderivatives of and .      ,  So    ,  So         Evaluate .    ,          Reference antiderivatives  In general,        Bounds in terms of  When using substitution in a definite integral, bounds must be written in terms of .     Evaluate .    , ; ; .         Evaluate .    ,   Need to express in terms of : .     You try!   Evaluate the following integrals:      ,          , ; ;       For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-5-5-6",
  "level": "2",
  "url": "sec-5-5-6.html#obj-5-5-6",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating antiderivatives and definite integrals using the substitution method  Identifying when to use substitution and which substitution to choose   "
},
{
  "id": "ex-5-5-6-1",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-1",
  "type": "Example",
  "number": "26.1",
  "title": "",
  "body": "  Evaluate .    IDEA: recognize result of Chain Rule.  We guess  .  Check:   How to do it without guessing? Choose inside function: ; differential: .   "
},
{
  "id": "tip-5-5-6-choose-u",
  "level": "2",
  "url": "sec-5-5-6.html#tip-5-5-6-choose-u",
  "type": "Tip",
  "number": "26.2",
  "title": "Choosing <span class=\"process-math\">\\(u\\)<\/span>.",
  "body": " Choosing  Look for an inside function whose derivative appears as a factor (up to constant multiple).  "
},
{
  "id": "ex-5-5-6-2",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-2",
  "type": "Example",
  "number": "26.3",
  "title": "",
  "body": "  Evaluate .    ,     "
},
{
  "id": "ex-5-5-6-3",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-3",
  "type": "Example",
  "number": "26.4",
  "title": "You try!",
  "body": " You try!   Evaluate the following integrals:      ,         ,      "
},
{
  "id": "ex-5-5-6-4",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-4",
  "type": "Example",
  "number": "26.5",
  "title": "",
  "body": "   Find antiderivatives of and .      ,  So    ,  So     "
},
{
  "id": "ex-5-5-6-5",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-5",
  "type": "Example",
  "number": "26.6",
  "title": "",
  "body": "  Evaluate .    ,     "
},
{
  "id": "warn-5-5-6-bounds",
  "level": "2",
  "url": "sec-5-5-6.html#warn-5-5-6-bounds",
  "type": "Warning",
  "number": "26.7",
  "title": "Bounds in terms of <span class=\"process-math\">\\(u\\)<\/span>.",
  "body": " Bounds in terms of  When using substitution in a definite integral, bounds must be written in terms of .  "
},
{
  "id": "ex-5-5-6-6",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-6",
  "type": "Example",
  "number": "26.8",
  "title": "",
  "body": "  Evaluate .    , ; ; .     "
},
{
  "id": "ex-5-5-6-7",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-7",
  "type": "Example",
  "number": "26.9",
  "title": "",
  "body": "  Evaluate .    ,   Need to express in terms of : .   "
},
{
  "id": "ex-5-5-6-8",
  "level": "2",
  "url": "sec-5-5-6.html#ex-5-5-6-8",
  "type": "Example",
  "number": "26.10",
  "title": "You try!",
  "body": " You try!   Evaluate the following integrals:      ,          , ; ;     "
},
{
  "id": "ws-5-5-6",
  "level": "1",
  "url": "ws-5-5-6.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 26: Substitution Method (§5.5–5.6)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      Evaluate the following integrals.       We substitute , so . We obtain        Solution 1. We substitute , so , which gives . Therefore,  Solution 2. We substituted , so . This gives , so        We use the substitution , so . Then we have , so we get        We use the substitution , . Therefore, , and we obtain        Solution 1. We use the substitution . So , that is . The extraneous factor in the numerator can be expressed in terms of using . Finally, the bounds become So the integral becomes  Solution 2. We use the substitution . So . The extraneous factor in the numerator can be expressed in terms of using . Finally, the bounds become So the integral becomes        We use the substitution . This gives So We get        We use the substitution , so that . This gives        We again use the substitution , . But this time, we have an extraneous factor since . We can express this extraneous factor in terms of as . Therefore        We use the substitution , so that . The bounds change as follows The integral becomes        We can first factor out a from the denominator, which gives We can then use the substitution , which gives . This gives , and the integral becomes        Recall the reference antiderivative We can use this antiderivative after factoring out a from the square root and letting . This gives        Solution 1. This time, the numerator is (up to a constant factor) the derivative of the inside of the square root. Therefore, we can compute this integral with the substitution , . Thus we have , and the bounds change to We obtain  Solution 2. We can be more ambitious with the substitution and let . The bounds change to Differentiating gives , which is the entire integrand up to a negative sign. So the integral becomes         This integral will make use of the reference antiderivative To get to this form, we factor out a from the denominator to obtain We can then use the substitution , which gives , so . The bounds change to We obtain        We use the substitution , so that . Therefore, and we obtain        We can write , which allows us to use the substitution , . The bounds of the integral change as follows: Therefore we get To evaluate this last integral, we can substitute , so that . The in the numerator can be expressed in terms of as . We get        We use the substitution , so . This gives         We use the substitution , so that . The bounds become We obtain        We use the substitution , so and the integral becomes        We can start by splitting up the integral into a sum of two integrals: The first integral can be computed using the substitution , which gives . The extraneous factor in the numerator can be replaced by , which gives For the second integral, we can factor out a 9 from the denominator and use the substitution , which gives . We obtain Putting the pieces together gives        We substitute , so . The bounds change as follows: Then we get         We use the substitution , so . Then we get        We can split up the integral into a sum of two integrals: The second integral is the integral of an odd function on an interval symmetric about the origin since Therefore, For the other integral, we can use an arc tangent to get Therefore        A particle is moving along an axis with acceleration , initial velocity and initial position . Find the position of the particle.    First, we find the velocity of the particle. The velocity is an antiderivative of the acceleration, so To find the constant , we use the initial velocity , which gives , so . Hence, the velocity is . We can now find the position by taking an antiderivative of the velocity. This gives To find the constant , we use the initial position , which gives , so . Hence we have obtained .       Suppose that is an even function such that Evaluate the definite integrals below.       Since is even, by symmetry we have        Let us start by calculating . By additivity of the integral, we have Since is even, we have So we get Now using the linearity of the integral, we obtain         Since is even, the function is odd, as shown below: Since the interval of integration is centered at 0, we deduce        We can evaluate this integral using the substitution , which gives , or . The bounds become Therefore        Find the average value of the following functions on the given interval.     on   The average value is given by      on   The average value is given by We can calculate the integral using the substitution . This will give , or . The bounds will become Finally, the extraneous factor in the integrand can be expressed in terms of as . We obtain     "
},
{
  "id": "ws-5-5-6-ex-1",
  "level": "2",
  "url": "ws-5-5-6.html#ws-5-5-6-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  Evaluate the following integrals.       We substitute , so . We obtain        Solution 1. We substitute , so , which gives . Therefore,  Solution 2. We substituted , so . This gives , so        We use the substitution , so . Then we have , so we get        We use the substitution , . Therefore, , and we obtain        Solution 1. We use the substitution . So , that is . The extraneous factor in the numerator can be expressed in terms of using . Finally, the bounds become So the integral becomes  Solution 2. We use the substitution . So . The extraneous factor in the numerator can be expressed in terms of using . Finally, the bounds become So the integral becomes        We use the substitution . This gives So We get        We use the substitution , so that . This gives        We again use the substitution , . But this time, we have an extraneous factor since . We can express this extraneous factor in terms of as . Therefore        We use the substitution , so that . The bounds change as follows The integral becomes        We can first factor out a from the denominator, which gives We can then use the substitution , which gives . This gives , and the integral becomes        Recall the reference antiderivative We can use this antiderivative after factoring out a from the square root and letting . This gives        Solution 1. This time, the numerator is (up to a constant factor) the derivative of the inside of the square root. Therefore, we can compute this integral with the substitution , . Thus we have , and the bounds change to We obtain  Solution 2. We can be more ambitious with the substitution and let . The bounds change to Differentiating gives , which is the entire integrand up to a negative sign. So the integral becomes         This integral will make use of the reference antiderivative To get to this form, we factor out a from the denominator to obtain We can then use the substitution , which gives , so . The bounds change to We obtain        We use the substitution , so that . Therefore, and we obtain        We can write , which allows us to use the substitution , . The bounds of the integral change as follows: Therefore we get To evaluate this last integral, we can substitute , so that . The in the numerator can be expressed in terms of as . We get        We use the substitution , so . This gives         We use the substitution , so that . The bounds become We obtain        We use the substitution , so and the integral becomes        We can start by splitting up the integral into a sum of two integrals: The first integral can be computed using the substitution , which gives . The extraneous factor in the numerator can be replaced by , which gives For the second integral, we can factor out a 9 from the denominator and use the substitution , which gives . We obtain Putting the pieces together gives        We substitute , so . The bounds change as follows: Then we get         We use the substitution , so . Then we get        We can split up the integral into a sum of two integrals: The second integral is the integral of an odd function on an interval symmetric about the origin since Therefore, For the other integral, we can use an arc tangent to get Therefore    "
},
{
  "id": "ws-5-5-6-ex-2",
  "level": "2",
  "url": "ws-5-5-6.html#ws-5-5-6-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  A particle is moving along an axis with acceleration , initial velocity and initial position . Find the position of the particle.    First, we find the velocity of the particle. The velocity is an antiderivative of the acceleration, so To find the constant , we use the initial velocity , which gives , so . Hence, the velocity is . We can now find the position by taking an antiderivative of the velocity. This gives To find the constant , we use the initial position , which gives , so . Hence we have obtained .   "
},
{
  "id": "ws-5-5-6-ex-3",
  "level": "2",
  "url": "ws-5-5-6.html#ws-5-5-6-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "  Suppose that is an even function such that Evaluate the definite integrals below.       Since is even, by symmetry we have        Let us start by calculating . By additivity of the integral, we have Since is even, we have So we get Now using the linearity of the integral, we obtain         Since is even, the function is odd, as shown below: Since the interval of integration is centered at 0, we deduce        We can evaluate this integral using the substitution , which gives , or . The bounds become Therefore    "
},
{
  "id": "ws-5-5-6-ex-4",
  "level": "2",
  "url": "ws-5-5-6.html#ws-5-5-6-ex-4",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "",
  "body": "  Find the average value of the following functions on the given interval.     on   The average value is given by      on   The average value is given by We can calculate the integral using the substitution . This will give , or . The bounds will become Finally, the extraneous factor in the integrand can be expressed in terms of as . We obtain    "
},
{
  "id": "sec-5-6",
  "level": "1",
  "url": "sec-5-6.html",
  "type": "Section",
  "number": "",
  "title": "Lecture Notes 27: Area Between Curves (§5.6)",
  "body": "  Lecture Notes :  Lecture Notes      Calculating area between curves using integration with respect to x  Calculating area between curves using integration with respect to y     Recall: meaning of integrals:   A wavy red curve y = f(x) above the x-axis, with dashed lines at x = a and x = b; a thin purple vertical strip at x, of width dx and height f(x), is labelled: vertical strip at x.         Computing areas using vertical strips \/ -integrals    A green region between a red top curve y = f(x) and an orange bottom curve y = g(x), from x = a to x = b; a purple vertical strip at x has length l(x) = y_top(x) - y_bot(x) = f(x) - g(x), with the heights y_top(x) and y_bot(x) marked on the y-axis.    where = length of the vertical strip at in the region.      If the top or bottom curve changes, we need to use sums of integrals.   A region above the orange curve y = g(x) from x = a to x = b; its top is the red curve y = f_1(x) from a to c and the magenta curve y = f_2(x) from c to b. The part from a to c is green (A_1), the part from c to b is blue (A_2).          Find the area of the region bounded by and .   The red parabola y = x squared - 1 and the orange line y = x + 1; the region between them, from their intersection on the x-axis at x = -1 to the one at x = 2, is shaded green.         The same region with a purple vertical strip at x, from the point (x, x squared - 1) on the parabola up to the point (x, x + 1) on the line; its length is l(x). The intersections are at x = -1 and x = 2.    Intersection points: Length of vertical strip at :   So       Set up an integral that gives the area bounded by , and the -axis.   The red curve y = sqrt(x) and the orange line y = x - 2; the region under the curve, above the x-axis and to the left of the line is shaded green.          The same region: the part from x = 0 to 2, between the curve and the x-axis, is pink, with a strip from (x, 0) to (x, sqrt(x)); the part from x = 2 to 4, between the curve and the line, is blue, with a strip from (x, x - 2) to (x, sqrt(x)); the curve and the line meet at (4, 2).    The length of the vertical strip at is:   So     You try!    Set up an integral that gives the area bounded by , and .   The red curve y = e^x, the orange line y = 1 - 2x and the purple line y = 3; the region below y = 3 and above both the line and the curve is shaded green, with its bottom corner at (0, 1).        The same region: the part from x = -1 to 0 is pink, with a strip from (x, 1 - 2x) up to (x, 3); the part from x = 0 to ln(3) is blue, with a strip from (x, e^x) up to (x, 3). The corners are (-1, 3), (ln(3), 3) and (0, 1).     So         Computing areas using horizontal strips \/ -integrals    A green region between an orange left curve x = g(y) and a red right curve x = f(y), from y = c to y = d; a purple horizontal strip at height y, of thickness dy, has length l(y) = x_right(y) - x_left(y) = f(y) - g(y), with x_left(y) and x_right(y) marked on the x-axis.    where = length of the horizontal strip at in the region.      Set up a -integral for the region from .     Write the bounding curves in the form :   The region from the previous example with a purple horizontal strip at height y, from the point ((1 - y)\/2, y) on the line x = (1 - y)\/2 to the point (ln(y), y) on the curve x = ln(y); its length is l(y). The bottom corner is (0, 1) and the top is y = 3.     Then So      You try!     The red sideways parabola x = y squared - 1, opening to the right, and the purple line y = -x\/2 + 1; they meet at (0, 1) and (8, -3), and the region between them is shaded green.    Calculate the area of the region bounded by and using:     a -integral.   : horizontal strips .    The same region with a dark green horizontal strip of thickness dy at a height y between -3 and 1, from the parabola on the left to the line on the right; its length is l(y) = x_right(y) - x_left = (2 - 2y) - (y squared - 1). The line is also written x = 2 - 2y.    The horizontal strip at has length Upper bound of integral = largest -value in region = 1. Lower bound of integral = least -value in region = .   So     a -integral.     : vertical strips . We need to express the parabola as functions of :    The same region cut by the y-axis: the part from x = -1 to 0, between the upper and lower branches of the parabola, is blue with a strip; the part from x = 0 to 8, between the line and the lower branch, is yellow with a strip. The branches are labelled y = sqrt(x + 1) and y = -sqrt(x + 1), and the points (-1, 0), (0, 1), (8, -3) are marked.    The region is not vertically simple: the top curve changes at .   If , top curve is .  If , the top curve is .  So       You try!    Set up the area bounded by , and the -axis using integration with respect to .   The red curve y = 3\/(x + 1), decreasing, and the orange line y = x\/2 through the origin; they meet at (2, 1), and the region between them to the right of the y-axis is shaded green.       Write curves in form :  Right-bounding curve changes at , so we need 2 -integrals.    The same region cut by the dashed line y = 1: the part above, between the y-axis and the curve x = 3\/y - 1, is pink, with a horizontal strip from (0, y) to (3\/y - 1, y); the part below, between the y-axis and the line, is blue, with a strip from (0, y) to (2y, y). The points (0, 3) and (0, 0) are marked, and the line is labelled x = 2y.     So     For practice problems on this topic, head to the Worksheet .  "
},
{
  "id": "obj-5-6",
  "level": "2",
  "url": "sec-5-6.html#obj-5-6",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Calculating area between curves using integration with respect to x  Calculating area between curves using integration with respect to y   "
},
{
  "id": "rem-5-6-sums",
  "level": "2",
  "url": "sec-5-6.html#rem-5-6-sums",
  "type": "Remark",
  "number": "27.1",
  "title": "",
  "body": " If the top or bottom curve changes, we need to use sums of integrals.   A region above the orange curve y = g(x) from x = a to x = b; its top is the red curve y = f_1(x) from a to c and the magenta curve y = f_2(x) from c to b. The part from a to c is green (A_1), the part from c to b is blue (A_2).     "
},
{
  "id": "ex-5-6-1",
  "level": "2",
  "url": "sec-5-6.html#ex-5-6-1",
  "type": "Example",
  "number": "27.2",
  "title": "",
  "body": "   Find the area of the region bounded by and .   The red parabola y = x squared - 1 and the orange line y = x + 1; the region between them, from their intersection on the x-axis at x = -1 to the one at x = 2, is shaded green.         The same region with a purple vertical strip at x, from the point (x, x squared - 1) on the parabola up to the point (x, x + 1) on the line; its length is l(x). The intersections are at x = -1 and x = 2.    Intersection points: Length of vertical strip at :   So   "
},
{
  "id": "ex-5-6-2",
  "level": "2",
  "url": "sec-5-6.html#ex-5-6-2",
  "type": "Example",
  "number": "27.3",
  "title": "",
  "body": "   Set up an integral that gives the area bounded by , and the -axis.   The red curve y = sqrt(x) and the orange line y = x - 2; the region under the curve, above the x-axis and to the left of the line is shaded green.          The same region: the part from x = 0 to 2, between the curve and the x-axis, is pink, with a strip from (x, 0) to (x, sqrt(x)); the part from x = 2 to 4, between the curve and the line, is blue, with a strip from (x, x - 2) to (x, sqrt(x)); the curve and the line meet at (4, 2).    The length of the vertical strip at is:   So   "
},
{
  "id": "ex-5-6-3",
  "level": "2",
  "url": "sec-5-6.html#ex-5-6-3",
  "type": "Example",
  "number": "27.4",
  "title": "You try!",
  "body": " You try!    Set up an integral that gives the area bounded by , and .   The red curve y = e^x, the orange line y = 1 - 2x and the purple line y = 3; the region below y = 3 and above both the line and the curve is shaded green, with its bottom corner at (0, 1).        The same region: the part from x = -1 to 0 is pink, with a strip from (x, 1 - 2x) up to (x, 3); the part from x = 0 to ln(3) is blue, with a strip from (x, e^x) up to (x, 3). The corners are (-1, 3), (ln(3), 3) and (0, 1).     So   "
},
{
  "id": "ex-5-6-4",
  "level": "2",
  "url": "sec-5-6.html#ex-5-6-4",
  "type": "Example",
  "number": "27.5",
  "title": "",
  "body": "  Set up a -integral for the region from .     Write the bounding curves in the form :   The region from the previous example with a purple horizontal strip at height y, from the point ((1 - y)\/2, y) on the line x = (1 - y)\/2 to the point (ln(y), y) on the curve x = ln(y); its length is l(y). The bottom corner is (0, 1) and the top is y = 3.     Then So   "
},
{
  "id": "ex-5-6-5",
  "level": "2",
  "url": "sec-5-6.html#ex-5-6-5",
  "type": "Example",
  "number": "27.6",
  "title": "You try!",
  "body": " You try!     The red sideways parabola x = y squared - 1, opening to the right, and the purple line y = -x\/2 + 1; they meet at (0, 1) and (8, -3), and the region between them is shaded green.    Calculate the area of the region bounded by and using:     a -integral.   : horizontal strips .    The same region with a dark green horizontal strip of thickness dy at a height y between -3 and 1, from the parabola on the left to the line on the right; its length is l(y) = x_right(y) - x_left = (2 - 2y) - (y squared - 1). The line is also written x = 2 - 2y.    The horizontal strip at has length Upper bound of integral = largest -value in region = 1. Lower bound of integral = least -value in region = .   So     a -integral.     : vertical strips . We need to express the parabola as functions of :    The same region cut by the y-axis: the part from x = -1 to 0, between the upper and lower branches of the parabola, is blue with a strip; the part from x = 0 to 8, between the line and the lower branch, is yellow with a strip. The branches are labelled y = sqrt(x + 1) and y = -sqrt(x + 1), and the points (-1, 0), (0, 1), (8, -3) are marked.    The region is not vertically simple: the top curve changes at .   If , top curve is .  If , the top curve is .  So    "
},
{
  "id": "ex-5-6-6",
  "level": "2",
  "url": "sec-5-6.html#ex-5-6-6",
  "type": "Example",
  "number": "27.7",
  "title": "You try!",
  "body": " You try!    Set up the area bounded by , and the -axis using integration with respect to .   The red curve y = 3\/(x + 1), decreasing, and the orange line y = x\/2 through the origin; they meet at (2, 1), and the region between them to the right of the y-axis is shaded green.       Write curves in form :  Right-bounding curve changes at , so we need 2 -integrals.    The same region cut by the dashed line y = 1: the part above, between the y-axis and the curve x = 3\/y - 1, is pink, with a horizontal strip from (0, y) to (3\/y - 1, y); the part below, between the y-axis and the line, is blue, with a strip from (0, y) to (2y, y). The points (0, 3) and (0, 0) are marked, and the line is labelled x = 2y.     So   "
},
{
  "id": "ws-5-6",
  "level": "1",
  "url": "ws-5-6.html",
  "type": "Worksheet",
  "number": "",
  "title": "Worksheet 27: Area Between Curves (§5.6)",
  "body": "  Worksheet :  Worksheet    For the lecture notes on this topic, head back to the Lecture Notes .      For each of the regions described below (i) sketch the region, clearly labeling the curves and their intersection points, (ii) calculate the area of the region using an -integral and (iii) calculate the area of the region using a -integral.     The region to the right of the parabola , below the line and to the left of the line .   (i)   The parabola y = 1 - (x-2)^2 (red), the line y = 1 (blue) and the line x - 2y = 3 (green); the shaded region lies under y = 1, right of the parabola and left of the line, with corners (2, 1), (3, 0) and (5, 1).   (ii) The region is not vertically simple, so we will need a sum of -integrals. For , the vertical strip at is bounded by on the top and on the bottom. For , the vertical strip at is bounded by on the top and the line on the bottom. Therefore the area is given by (iii) The region is horizontally simple. The horizontal strip at is bounded on the right by the line , which gives when expressed as a function of . The curve bounding on the left is the right branch of the parabola . Expressing this branch as a function of gives Note that since on the right branch of the parabola. Therefore the area is      The region bounded by the curves and .   (i)   The line y = 2x (blue) and the curve y = cube root of 32x (red), meeting at (-2, -4), (0, 0) and (2, 4); the two shaded regions lie between them.   (ii) The region is not vertically simple. For , the vertical strip at is bounded on the top by and on the bottom by . For , the vertical strip at is bounded on the top by and on the bottom by . Therefore (iii) We need to express the curves as functions of to use a -integral. The region is not horizontally simple. For , the horizontal strip at is bounded on the right by and on the left by . For , the horizontal strip at is bounded on the right by and on the left by . Therefore      The region bounded by the curves and .   (i)   The curve y = 4\/(x+2) (red) and the line y = 3 - x (green), meeting at (-1, 4) and (2, 1); the shaded region lies between them.   (ii) The region is vertically simple. The vertical strip at is bounded on the top by and on the bottom by . Therefore the area is (iii) We need to express the curves as functions of . The region is horizontally simple. The horizontal strip at is bounded on the right by and on the left by . Therefore        Calculate the area of the regions described below.     The region bounded by the parabola and the line .   A sketch of the region is included below.   The sideways parabola x = (y+3)^2 - 4 (red) and the line x = 3y + 9 (blue), meeting at (-3, -4) and (12, 1); the shaded region lies between them.   The region is horizontally simple, but not vertically simple. So computing the area using horizontal strips\/integration with respect to will be simpler than using vertical strips\/integration with respect to since we will only need one integral. The horizontal strip at is bounded on the right by the line and on the left by the parabola . Therefore the area is given by      The region bounded by and .   A sketch of the region is included below.   The bell-shaped curve y = 4\/(3+x^2) (red) above the line y = 1 (blue) between (-1, 1) and (1, 1); the shaded region lies between them.   Note that the region is both vertically and horizontally simple. So we would need only one integral to compute the area using integration with respect to either or . However, integration with respect to will be simpler here, both to set up the integral and compute the antiderivative. The vertical strip at is bounded on the top by and on the bottom by . So the area is given by the second equality holding because the integrand is even (or equivalently, because the region is symmetric with respect to the -axis). To compute the antiderivative of the first term of the integrand, we can factor out a 3 from the denominator and use the reference antiderivative This gives We can now use this to compute the area. We obtain      The region bounded by , the -axis and the line .   A sketch of the region is included below.   The curve y = 2 ln(x+1) (red) from (0, 0) to (4, 2 ln(5)) and the vertical line x = 4 (blue); the shaded region lies under the curve, above the x-axis, left of x = 4.    The region is both vertically and horizontally simple. Calculating the area using an -integral would require finding an antiderivative of , which we do not know how to do (yet! we will learn how to do this in Math 152 (§8.2)). So we will prefer a -integral here. We can express the curve as a function of as follows The horizontal strip at is bounded by the line on the right and the curve on the left. Therefore the area is      The region to the right of the -axis, above the graph of and below the graph of .   A sketch of the region is included below.   The curves y = 2 sec(x) (blue) and y = sec^2(x) (red) for x near 0, meeting at (pi\/3, 4); the shaded region lies between them, right of the y-axis.   The region is vertically simple. The vertical strip at is bounded on the top by and on the bottom by . Therefore the area is given by           For the regions sketched below, set up an expression that calculates the area of the region using (i) a -integral, and (ii) a -integral. You do not need to evaluate the integrals.      The region to the right of the curve , above the line and to the left of the line .   The hatched region above the line y = 1, bounded on the left by the parabola y = x^2 + 1 and on the right by the line y = 9 - 2x, which meet at the top of the region.      (i) First, note that and intersect at , and the lines and intersect at . To compute the area using a integral, we integrate top-minus-bottom from the least to the largest -values in the region. The bottom curve is throughout the region. The top curve is  from to ,  from to .  It follows that  (ii) We start by converting the curves to functions of : We now integrate right-minus-left from the least to the largest -values in the region:       The region to the right of the -axis, below the curve and above the line .   The hatched region to the right of the y-axis, under the upper half of the sideways parabola x = 9 - y^2 and above the line 2x + 9y = 18; both meet the x-axis at x = 9.      (i) First, note that the curves intersect at . To find the area using a -integral, we will need both curves expressed as functions of : We now integrate top-minus-bottom from the least to the largest -values in the region:  (ii) To find the area using a -integral, we will need both curves expressed as functions of . This is already the case for , and for the line we have We need to integrate right-minus-left in the region. Throughout the region, the right curve is the parabola . We have two different left curves for two parts of the region:    From to (the -intercept of the line), the left curve is the line .  From to (the -intercept of the parabola), the left curve is the -axis .  It follows that     "
},
{
  "id": "ws-5-6-ex-1",
  "level": "2",
  "url": "ws-5-6.html#ws-5-6-ex-1",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "",
  "body": "  For each of the regions described below (i) sketch the region, clearly labeling the curves and their intersection points, (ii) calculate the area of the region using an -integral and (iii) calculate the area of the region using a -integral.     The region to the right of the parabola , below the line and to the left of the line .   (i)   The parabola y = 1 - (x-2)^2 (red), the line y = 1 (blue) and the line x - 2y = 3 (green); the shaded region lies under y = 1, right of the parabola and left of the line, with corners (2, 1), (3, 0) and (5, 1).   (ii) The region is not vertically simple, so we will need a sum of -integrals. For , the vertical strip at is bounded by on the top and on the bottom. For , the vertical strip at is bounded by on the top and the line on the bottom. Therefore the area is given by (iii) The region is horizontally simple. The horizontal strip at is bounded on the right by the line , which gives when expressed as a function of . The curve bounding on the left is the right branch of the parabola . Expressing this branch as a function of gives Note that since on the right branch of the parabola. Therefore the area is      The region bounded by the curves and .   (i)   The line y = 2x (blue) and the curve y = cube root of 32x (red), meeting at (-2, -4), (0, 0) and (2, 4); the two shaded regions lie between them.   (ii) The region is not vertically simple. For , the vertical strip at is bounded on the top by and on the bottom by . For , the vertical strip at is bounded on the top by and on the bottom by . Therefore (iii) We need to express the curves as functions of to use a -integral. The region is not horizontally simple. For , the horizontal strip at is bounded on the right by and on the left by . For , the horizontal strip at is bounded on the right by and on the left by . Therefore      The region bounded by the curves and .   (i)   The curve y = 4\/(x+2) (red) and the line y = 3 - x (green), meeting at (-1, 4) and (2, 1); the shaded region lies between them.   (ii) The region is vertically simple. The vertical strip at is bounded on the top by and on the bottom by . Therefore the area is (iii) We need to express the curves as functions of . The region is horizontally simple. The horizontal strip at is bounded on the right by and on the left by . Therefore    "
},
{
  "id": "ws-5-6-ex-2",
  "level": "2",
  "url": "ws-5-6.html#ws-5-6-ex-2",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "",
  "body": "  Calculate the area of the regions described below.     The region bounded by the parabola and the line .   A sketch of the region is included below.   The sideways parabola x = (y+3)^2 - 4 (red) and the line x = 3y + 9 (blue), meeting at (-3, -4) and (12, 1); the shaded region lies between them.   The region is horizontally simple, but not vertically simple. So computing the area using horizontal strips\/integration with respect to will be simpler than using vertical strips\/integration with respect to since we will only need one integral. The horizontal strip at is bounded on the right by the line and on the left by the parabola . Therefore the area is given by      The region bounded by and .   A sketch of the region is included below.   The bell-shaped curve y = 4\/(3+x^2) (red) above the line y = 1 (blue) between (-1, 1) and (1, 1); the shaded region lies between them.   Note that the region is both vertically and horizontally simple. So we would need only one integral to compute the area using integration with respect to either or . However, integration with respect to will be simpler here, both to set up the integral and compute the antiderivative. The vertical strip at is bounded on the top by and on the bottom by . So the area is given by the second equality holding because the integrand is even (or equivalently, because the region is symmetric with respect to the -axis). To compute the antiderivative of the first term of the integrand, we can factor out a 3 from the denominator and use the reference antiderivative This gives We can now use this to compute the area. We obtain      The region bounded by , the -axis and the line .   A sketch of the region is included below.   The curve y = 2 ln(x+1) (red) from (0, 0) to (4, 2 ln(5)) and the vertical line x = 4 (blue); the shaded region lies under the curve, above the x-axis, left of x = 4.    The region is both vertically and horizontally simple. Calculating the area using an -integral would require finding an antiderivative of , which we do not know how to do (yet! we will learn how to do this in Math 152 (§8.2)). So we will prefer a -integral here. We can express the curve as a function of as follows The horizontal strip at is bounded by the line on the right and the curve on the left. Therefore the area is      The region to the right of the -axis, above the graph of and below the graph of .   A sketch of the region is included below.   The curves y = 2 sec(x) (blue) and y = sec^2(x) (red) for x near 0, meeting at (pi\/3, 4); the shaded region lies between them, right of the y-axis.   The region is vertically simple. The vertical strip at is bounded on the top by and on the bottom by . Therefore the area is given by    "
},
{
  "id": "ws-5-6-ex-3",
  "level": "2",
  "url": "ws-5-6.html#ws-5-6-ex-3",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "",
  "body": "   For the regions sketched below, set up an expression that calculates the area of the region using (i) a -integral, and (ii) a -integral. You do not need to evaluate the integrals.      The region to the right of the curve , above the line and to the left of the line .   The hatched region above the line y = 1, bounded on the left by the parabola y = x^2 + 1 and on the right by the line y = 9 - 2x, which meet at the top of the region.      (i) First, note that and intersect at , and the lines and intersect at . To compute the area using a integral, we integrate top-minus-bottom from the least to the largest -values in the region. The bottom curve is throughout the region. The top curve is  from to ,  from to .  It follows that  (ii) We start by converting the curves to functions of : We now integrate right-minus-left from the least to the largest -values in the region:       The region to the right of the -axis, below the curve and above the line .   The hatched region to the right of the y-axis, under the upper half of the sideways parabola x = 9 - y^2 and above the line 2x + 9y = 18; both meet the x-axis at x = 9.      (i) First, note that the curves intersect at . To find the area using a -integral, we will need both curves expressed as functions of : We now integrate top-minus-bottom from the least to the largest -values in the region:  (ii) To find the area using a -integral, we will need both curves expressed as functions of . This is already the case for , and for the line we have We need to integrate right-minus-left in the region. Throughout the region, the right curve is the parabola . We have two different left curves for two parts of the region:    From to (the -intercept of the line), the left curve is the line .  From to (the -intercept of the parabola), the left curve is the -axis .  It follows that    "
},
{
  "id": "app-trig",
  "level": "1",
  "url": "app-trig.html",
  "type": "Appendix",
  "number": "A",
  "title": "Trigonometry Cheat Sheet",
  "body": " Trigonometry Cheat Sheet    1. Definition of trigonometric functions    Right triangle definition    A right triangle with the angle theta at the left corner, the hypotenuse \"hyp\", the side opposite theta \"opp\", and the side adjacent to theta \"adj\".       Circle definition   A circle of radius r centered at the origin; the point (x, y) on the circle makes the angle theta with the positive x-axis; dashed segments show its coordinates x and y.         2. Basic properties           Function Domain Range Period Parity   Even  Odd  Odd  Even  Odd  Odd      3. Unit circle     The unit circle with the sixteen standard angles from 0 to 2 pi (multiples of pi\/6 and pi\/4), each labelled in radians and degrees, with the coordinates (cos, sin) of its point on the circle.      4. Symmetries      5. Key identities    Reciprocal identities     Pythagorean identities     Double-angle identities       6. Inverse trigonometry     is the angle in such that .  is the angle in such that .  is the angle in such that .  is the angle in s.t. .  is the angle in s.t. .  is the angle in such that .    "
},
{
  "id": "app-algebra",
  "level": "1",
  "url": "app-algebra.html",
  "type": "Appendix",
  "number": "B",
  "title": "Algebra and Trigonometry Formula Sheet",
  "body": " Algebra and Trigonometry Formula Sheet   Fractions           ,     Exponents  In the formulas below, and are any real numbers.             Logarithms   In the formulas below, , and is any real number.                Trigonometry              "
},
{
  "id": "app-limits",
  "level": "1",
  "url": "app-limits.html",
  "type": "Appendix",
  "number": "C",
  "title": "Limits Formula Sheet",
  "body": " Limits Formula Sheet   Standard limits  In formulas (1) and (2) below, is a constant (does not depend on ) positive integer.                      Limit Laws  If and , then        if  if constant   if is continuous at     Indeterminate forms    If substitution in a limit gives you one of the following forms, you cannot conclude anything about the limit, and you need to do more work (typically some algebra or L'Hôpital's Rule after we cover : ) to determine whether the limit exists or not, and its value if it does.             Determinate forms  The following forms are not indeterminate. If substitution in a limit gives one of these forms, whether the limit exists or not and its value if it does can be inferred from the form without further work.                   Squeeze Theorem   If for and , then .   "
},
{
  "id": "app-derivatives",
  "level": "1",
  "url": "app-derivatives.html",
  "type": "Appendix",
  "number": "D",
  "title": "Derivatives Formula Sheet",
  "body": " Derivatives Formula Sheet   Standard derivatives                       Differentiation rules     , ( constant)     (Chain Rule)    "
},
{
  "id": "app-antiderivatives",
  "level": "1",
  "url": "app-antiderivatives.html",
  "type": "Appendix",
  "number": "E",
  "title": "Antiderivatives Formula Sheet",
  "body": " Antiderivatives Formula Sheet   Standard antiderivatives     ,    ,             ,  ,       Rules for antiderivatives      with (substitution)    "
},
{
  "id": "backmatter-7",
  "level": "1",
  "url": "backmatter-7.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
