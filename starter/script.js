// // ===================================================================
// // 33. Activating Strict Mode
// // ===================================================================
// //     chế độ nghiêm ngặt là một chế độ đặc biệt mà chúng ta có thể
// //     kích hoạt trong Javascript giúp chúng ta viết mã javascript
// //     an toàn và dễ dàng hơn
// //     việc sử dụng use strict giúp cho khi code bị những lỗi mà
// //     trình duyệt vẫn âm thầm chạy thì use strict sẽ hiện những
// //     lỗi và nhắc bug cho lập trình viên biết
// //     cách kích hoạt
// "use strict";
// // VÍ DỤ
// let hasDriversLisence = false;
// const passTest = true;

// const { jsx } = require("react/jsx-runtime");

// if (passTest) {
//   hasDriversLisence = true;
// }

// if (hasDriversLisence) console.log("I can drive!");
// /*
// ngoài ra nó cũng sẽ thông báo cho developer biết những lỗi khi đặt
// sai tên biến, sử dụng những biến không được phép
// */
// // const private = 546;
// // const interface = 123;
// ---------------------------------------------------------------------------
// // ===========================================================================
// // 34. Functions(hàm)
// // ===========================================================================
// function logger() {
//   console.log("My name is Jonas!");
// }
// //calling    / running    / invoking
// logger();
// logger();
// logger();
// // vidu
// function fruitProcessor(apples, oranges) {
//   console.log(apples, oranges);
//   const juice = `Juice with ${apples} apple and ${oranges} oranges!`;
//   return juice;
// }
// fruitProcessor(5, 0); // 5 0
// // muốn sử dụng được giá trị return của function thì phải gán nó cho một biến
// const juice1 = fruitProcessor(2, 5); // 2 5
// console.log(juice1); // output:Juice with 2 apple and 5 oranges!
// // hoặc sử dụng trực tiếp bằng hàm console.log()
// console.log(fruitProcessor(10, 4)); // output:Juice with 10 apple and 4 oranges!
//-----------------------------------------------------------------------------
// //============================================================================
// //35. Function Declarations vs. Expressions
// //============================================================================
// // CÁCH 1: KHAI BÁO HÀM
// function calcAge1(birthYear) {
//   //   const age = 2037 - birthYear;
//   //   return age;
//   // ngắn gọn hơn
//   return 2037 - birthYear;
// }
// const age1 = calcAge1(1991);
// console.log(age1);
// // CÁCH 2: KHAI BÁO HÀM
// const calcAge2 = function (birthYear) {
//   return 2037 - birthYear;
// };
// const age2 = calcAge2(1991);
// console.log(age1, age2);
//---------------------------------------------------------------------------
// //==========================================================================
// //36. Arrow function(hàm mũi tên)
// //==========================================================================
// /*
// hàm mũi tên là một biểu thức hàm đăc biệt , ngắn hơn và viết nhanh hơn
// các hàm truyền thống thông thường
// */
// // // hàm thông thường
// // const calcAge2 = function (birthYear) {
// //   return 2037 - birthYear;
// // };
// // hàm mũi tên
// const calcAge3 = (birthYear) => 2037 - birthYear;
// const age3 = calcAge3(1991);
// console.log(age3);
// // vidu2
// const yearUntilRetirement = (birthYear, FirstName) => {
//   const age = 2037 - birthYear;
//   const yearRetirement = 65 - age;
//   return `${FirstName} need ${yearRetirement} years to retire!`;
// };
// const soTuoiCanDeNghiHuu = yearUntilRetirement(1991, "Ducnguyen");
// console.log(soTuoiCanDeNghiHuu);
//-------------------------------------------------------------------------------
// //===========================================================================
// //37. Functions Calling Other Functions
// //===========================================================================

// function cutFruitPieces(fruit) {
//   return fruit * 4;
// }

// function fruitProcessor(apples, oranges) {
//   const applesPieces = cutFruitPieces(apples);
//   const orangesPieces = cutFruitPieces(oranges);
//   const juice = `Juice with ${applesPieces} pieces of apples and
//    ${orangesPieces} pieces of oranges!`;
//   return juice;
// }
// const juice1 = fruitProcessor(2, 5);
// console.log(juice1);

//----------------------------------------------------------------------------
//=========================================================================
//38. Reviewing Functions
//=========================================================================
/*

*/
//----------------------------------------------------------------------------
// //=========================================================================
// /*
// CHALLENGE #1
// Back to the two gymnastics teams, the Dolphins and the Koalas! There is a new gymnastics discipline, which works differently.

// Each team competes 3 times, and then the average of the 3 scores is calculated (so one average score per team).

// A team only wins if it has at least double the average score of the other team. Otherwise, no team wins!

// Your tasks:

// Create an arrow function calcAverage to calculate the average of 3 scores. This function should have three parameters and return a single number (the average score).

// Create two new variables — scoreDolphins and scoreKoalas, and assign the value returned from the calcAverage function to them (you will need to call this function, and pass scores as arguments).

// Create a function checkWinner that takes the average score of each team as parameters (avgDolphins and avgKoalas), and then logs the winner to the console, together with the victory points, according to the rule above. Example: Koalas win (30 vs. 13) (use avgDolphins and avgKoalas instead of hard-coded values).

// Use the checkWinner function to determine the winner for both DATA 1 and DATA 2.

// Ignore draws this time. Instead, log No team wins... to the console if there is no winner.

// TEST DATA 1: Dolphins scored 44, 23, and 71. Koalas scored 65, 54, and 49.

// TEST DATA 2: Dolphins scored 85, 54, and 41. Koalas scored 23, 34, and 27.
// */
// //=========================================================================
// const calcAverage = (time1, time2, time3) => (time1 + time2 + time3) / 3;
// const scoreDolphins = calcAverage(44, 23, 71);
// const scoreKoalas = calcAverage(65, 54, 49);
// // console.log(scoreDolphins, scoreKoalas);
// const checkWinner = function (avgDolphins, avgKoalas) {
//   if (scoreDolphins >= scoreKoalas * 2) {
//     console.log(`Dolphins win (${scoreDolphins} vs ${scoreKoalas})`);
//   } else if (scoreDolphins * 2 <= scoreKoalas) {
//     console.log(`Koalas win (${scoreKoalas} vs ${scoreDolphins})`);
//   } else {
//     console.log("No team wins...");
//   }
// };
// checkWinner(scoreDolphins, scoreKoalas);
//--------------------------------------------------------------------------------
//============================================================================
// //40. Introduction to Arrays
// //============================================================================
// // Introduction to Arrays
// const friend1 = "Michael";
// const friend2 = "Steven";
// const friend3 = "Peter";
// // cách 1 khai báo và gán giá trị cho mảng
// const friends = ["Michael", "Steven", "Peter"];
// console.log(friends);
// // cách 2 khai báo và gán giá trị cho mảng
// const y = new Array(1991, 1984, 2008, 2020);
// // gọi phần tử thứ index bên trong mảng
// console.log(friends[0]);
// console.log(friends[2]);
// // hàm lấy độ dài của mảng
// console.log(friends.length);
// // hàm lấy phần tử cuối cùng của mảng
// console.log(friends[friends.length - 1]);
// // gán giá trị cho phần tử thứ index bên trong mảng
// friends[2] = "Jay";
// console.log(friends);
// // friends = ['Bob', 'Alice']
// // ngoài ra cho thể gán các kiểu dữ liệu khác nhau bên trong mảng
// // hoặc mảng bên trong mảng
// const firstName = "Jonas";
// const jonas = [firstName, "Schmedtmann", 2037 - 1991, "teacher", friends];
// console.log(jonas);
// console.log(jonas.length);

// // Exercise
// const calcAge = function (birthYeah) {
//   return 2037 - birthYeah;
// };
// const years = [1990, 1967, 2002, 2010, 2018];

// const age1 = calcAge(years[0]);
// const age2 = calcAge(years[1]);
// const age3 = calcAge(years[years.length - 1]);
// console.log(age1, age2, age3);

// const ages = [
//   calcAge(years[0]),
//   calcAge(years[1]),
//   calcAge(years[years.length - 1]),
// ];
// console.log(ages);
//----------------------------------------------------------------------
// //=====================================================================
// //41. Basic Array Operator
// //=====================================================================
// const friends = ["Duc", "duy", "cuong"];
// // hàm thêm phần tử vào cuối mảng
// const newLength = friends.push("huy");
// console.log(friends);
// console.log(newLength);
// // hàm thêm phần tử vào đầu mảng
// friends.unshift("Luu");
// console.log(friends);
// // hàm xóa phần tử trong mảng
// friends.pop(); // xóa phần tử cuối cùng của mảng
// const popped = friends.pop(); // xóa phần tử cuối cùng của mảng
// console.log(popped);
// console.log(friends);
// //xoá phần tử đầu tiên trong mảng
// friends.shift(); //first
// console.log(friends); // đã xóa phần tử đầu tiên
// // hàm lấy index bằng giá trị của nó bên trong mảng
// console.log(friends.indexOf("Duc")); // output: 0
// console.log(friends.indexOf("Giang")); // output: -1
// // kiểm tra giá trị có bên trong mảng hay không(true or false)
// console.log(friends.includes("Duc")); //true
// console.log(friends.includes("hhshad")); //false
//------------------------------------------------------------------------
// //========================================================================
// // 41. CHALLENGE 2
// //========================================================================
// /*
// CHALLENGE #2
// Steven wants you to improve his tip calculator, using the same rules as before — tip 15% of the bill if the bill value is between 50 and 300, and if the value is different, the tip is 20%.

// Your tasks:

// Write a function calcTip that takes any bill value as an input and returns the corresponding tip, calculated based on the rules above (you can check out the code from the first tip calculator challenge if you need to). Use the function type you like the most. Test the function using a bill value of 100.

// And now let's use arrays! So, create an array called bills containing the test data below.

// Create an array called tips containing the tip value for each bill, calculated from the function you created before.

// BONUS: Create an array totals containing the total values, so the bill + tip.

// TEST DATA: 125, 555, and 44

// */
// const calcTip = function (bill) {
//   let tip;
//   if (bill >= 50 && bill <= 300) {
//     tip = bill * 0.15;
//   } else {
//     tip = bill * 0.2;
//   }
//   return tip;
// };
// const bills = [125, 555, 44];
// const tips = [calcTip(bills[0]), calcTip(bills[1]), calcTip(bills[2])];
// const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];
// console.log(totals);
//------------------------------------------------------------------
// //==================================================================
// // Introduction to Object
// //==================================================================
// const Jonas = {
//   firstName: "Jonas",
//   lastName: "Schmedtmann",
//   age: 2037 - 1991,
//   job: "teacher",
//   friends: ["Michel", "Steven", "John"],
// };
//-----------------------------------------------------------------------
// //=======================================================================
// //  44. Dot vs Bracket Notation
// //=======================================================================
// const Jonas = {
//   firstName: "Jonas",
//   lastName: "Schmedtmann",
//   age: 2037 - 1991,
//   job: "teacher",
//   friends: ["Michel", "Steven", "John"],
// };
// console.log(Jonas);
// //dot
// console.log(Jonas.lastName); //schmedtmann
// console.log(Jonas["lastName"]); //schmedtmann
// const nameKey = "Name";
// console.log(Jonas["first" + nameKey]); // có thể ghép 2 chuỗi kí tự
// console.log(Jonas["last" + nameKey]);
// const interestedIn = prompt(
//   "What do you want to know about Jonas? Choose between firstName, lastName, age, job and friends",
// );
// // console.log(Jonas[interestedIn]);
// // thêm thuộc tính trong đối tượng
// Jonas.location = "Portugal";
// Jonas["twitter"] = "@jonasschmedtmann";
// if (Jonas[interestedIn]) {
//   console.log(Jonas[interestedIn]);
// } else {
//   console.log("Wrong request!");
// }
// console.log(Jonas);
// // challenge
// // output: "Jonas has 3 friends, and his best friend is called Michel";
// //cach1
// console.log(
//   Jonas["firstName"] +
//     " has " +
//     Jonas.friends.length +
//     " friends, and his best friend is called " +
//     Jonas.friends[0],
// );
// //cach2
// console.log(
//   `${Jonas.firstName} has ${Jonas.friends.length} friends, and his best friend is called ${Jonas.friends[0]}`,
// );
//-------------------------------------------------------------------
// //=================================================================
// //45. Object method
// //=================================================================
// const jonas = {
//   firstName: "Jonas",
//   lastName: "Schmedtmann",
//   birthYeah: 1991,
//   job: "teacher",
//   friends: ["Michael", "Peter", "Steven"],
//   hasDriversLicense: true,

//   // calcAge: function (birthYeah) {
//   //   return 2037 - birthYeah;
//   // }

//   // calcAge: function () {
//   //   // console.log(this);
//   //   return 2037 - this.birthYeah;
//   // }

//   calcAge: function () {
//     this.age = 2037 - this.birthYeah;
//     return this.age;
//   },

//   getSummary: function () {
//     return `${this.firstName} is a ${this.calcAge()}-year old ${jonas.job}, and he has ${this.hasDriversLicense ? "a" : "no"} driver's license.`;
//   },
// };

// console.log(jonas.calcAge());

// console.log(jonas.age);
// console.log(jonas.age);
// console.log(jonas.age);
// console.log(jonas.getSummary());
//--------------------------------------------------------------------------
//=======================================================================
/*
CHALLENGE #3
Let's go back to Mark and John comparing their BMIs!

This time, let's use objects to implement the calculations! Remember: BMI = mass / (height * height) (mass in kg and height in meters).

Your tasks:

For each of them, create an object with properties for their full name, mass, and height (Mark Miller and John Smith). Name these objects as mark and john, and their properties exactly as fullName, mass and height.

Create a calcBMI method on each object to calculate the BMI (the same method on both objects). Assign the BMI value to a property called bmi (lowercase), and also return it from the method.

Log to the console who has the higher BMI, together with the full name and the respective BMI. Example: "John Smith's BMI (28.3) is higher than Mark Miller's (23.9)!".

TEST DATA: Marks weighs 78 kg and is 1.69 m tall. John weighs 92 kg and is 1.95 m tall.
*/
//=======================================================================
// const mark = {
//   fullName: "Mark Miller",
//   mass: 78,
//   height: 1.69,
//   calcBMI: function () {
//     this.bmi = this.mass / (this.height * this.height);
//     return this.bmi;
//   },
// };

// const john = {
//   fullName: "John Smith",
//   mass: 92,
//   height: 1.95,
//   calcBMI: function () {
//     this.bmi = this.mass / (this.height * this.height);
//     return this.bmi;
//   },
// };

// if (john.calcBMI() > mark.calcBMI()) {
//   console.log(
//     `${john.fullName}'s BMI (${john.bmi}) is higher than ${mark.fullName}'s (${mark.bmi})!`,
//   );
// } else {
//   console.log(
//     `${mark.fullName}'s BMI (${mark.bmi}) is higher than ${john.fullName}'s (${john.bmi})!`,
//   );
// }
//--------------------------------------------------------------------------
//==========================================================================
// // 47. Iteration: the for loop
// //==========================================================================
// //vòng lặp trong javascript
// for (let rep = 1; rep <= 10; rep++) {
//   console.log(`running step ${rep} !`);
// }
//--------------------------------------------------------------------------
// //==========================================================================
// // // 48. Looping Arrays, Breaking and Continuing
// // //==========================================================================
// const jonas = [
//   "Jonas",
//   "Schmedtmann",
//   2037 - 1991,
//   "teacher",
//   ["Michael", "Peter", "Steven"],
//   true,
// ];
// const types = [];

// // console.log(jonas[0])
// // console.log(jonas[1])
// // ...
// // console.log(jonas[4])
// // jonas[5] does NOT exist

// for (let i = 0; i < jonas.length; i++) {
//   // Reading from jonas array
//   console.log(jonas[i], typeof jonas[i]);

//   // Filling types array
//   // types[i] = typeof jonas[i];
//   types.push(typeof jonas[i]);
// }

// console.log(types);

// const years = [1991, 2007, 1969, 2020];
// const ages = [];

// for (let i = 0; i < years.length; i++) {
//   ages.push(2037 - years[i]);
// }
// console.log(ages);

// // continue and break
// console.log("--- ONLY STRINGS ---");
// for (let i = 0; i < jonas.length; i++) {
//   if (typeof jonas[i] !== "string") continue;

//   console.log(jonas[i], typeof jonas[i]);
// }

// console.log("--- BREAK WITH NUMBER ---");
// for (let i = 0; i < jonas.length; i++) {
//   if (typeof jonas[i] === "number") break;

//   console.log(jonas[i], typeof jonas[i]);
// }

// ///////////////////////////////////////
// // 49.Looping Backwards and Loops in Loops
// // có mảng jonas với các giá trị bên trong mảng
// const jonas = [
//   'Jonas',
//   'Schmedtmann',
//   2037 - 1991,
//   'teacher',
//   ['Michael', 'Peter', 'Steven'],
//   true
// ];

// // 0, 1, ..., 4
// // 4, 3, ..., 0
// // để có thể in ngược lại thứ tự của mảng ta dùng vòng lặp bên dưới
// for (let i = jonas.length - 1; i >= 0; i--) {
//   console.log(i, jonas[i]);
// }

// for (let exercise = 1; exercise < 4; exercise++) {
//   console.log(`-------- Starting exercise ${exercise}`);

//   for (let rep = 1; rep < 6; rep++) {
//     console.log(`Exercise ${exercise}: Lifting weight repetition ${rep} 🏋️‍♀️`);
//   }
// }

// ///////////////////////////////////////
// // 50.The while Loop
// // vòng lặp for
// for (let rep = 1; rep <= 10; rep++) {
//   console.log(`Lifting weights repetition ${rep} 🏋️‍♀️`);
// }
// // vòng lặp while
// // khai báo 1 biến rep
// let rep = 1;
// while (rep <= 10) {
//   console.log(`WHILE: Lifting weights repetition ${rep} 🏋️‍♀️`);
//   rep++;
// }

// let dice = Math.trunc(Math.random() * 6) + 1;

// while (dice !== 6) {
//   console.log(`You rolled a ${dice}`);
//   // đối với hàm này giá trị của dice sẽ là số nguyên và giao động 1->6
//   // hàm Math.trunc() làm rút gọn các số thập phân sang số nguyên (3.13 -> 3)
//   // hàm Math.random() sẽ trả về 1 số thập phân giá trị từ 0->1
//   // vậy khi Math.random()*6 sẽ có giá trị giao động từ 0->6
//   // mà mặt xúc xắc có 6 mặt với các giá trị từ 1->6
//   // cho nên ta cộng thêm 1 vào hàm Math.random()*6 để được hàm
//   // Math.random()*6+1 giá trị sẽ giao động từ 1->7
//   // Từ đó rút gọn đi phần thập phân sẽ được các giá trị nguyên 1->6
//   dice = Math.trunc(Math.random() * 6) + 1;
//   if (dice === 6) console.log("Loop is about to end...");
// }

//---------------------------------------------------------------------------
/*
CHALLENGE #4
Let's improve Steven's tip calculator even more, this time using loops!

Your tasks:

Create an array called bills containing all 10 test bill values.

Create empty arrays for the tips and the totals (tips and totals)

Use the calcTip function we wrote before (included in the starter code) to calculate tips and total values (bill + tip) for every bill value in the bills array. Use a for loop to perform the 10 calculations!



TEST DATA: 22, 295, 176, 440, 37, 105, 10, 1100, 86, and 52.



BONUS:

Write a function calcAverage which takes an array called arr as an argument. This function calculates the average of all numbers in the given array. This is a DIFFICULT challenge (we haven't done this before)! Here is how to solve it if you feel like it:

First, you will need to add up all values in the array. To do the addition, start by creating a variable sum that starts at 0. Then loop over the array using a for loop. In each iteration, add the current value to the sum variable. This way, by the end of the loop, you have all values added together.

To calculate the average, divide the sum you calculated before by the length of the array (because that's the number of elements).

Call the function with the totals array
*/
const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];
const calcTip2 = function (bill) {
  let tip;
  if (bill >= 50 && bill <= 300) {
    tip = bill * 0.15;
  } else {
    tip = bill * 0.2;
  }
  return tip;
};
let vet = 0;
for (vet = 0; vet < bills.length; vet++) {
  tips.push(calcTip2(bills[vet]));
  totals.push(bills[vet] + tips[vet]);
}
// console.log(bills);
// console.log(tips);
console.log(totals);
