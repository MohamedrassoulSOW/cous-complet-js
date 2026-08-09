// les variables
/*let name = "Alice";
let age = 30;
console.log("hello world !", name, "a", age, "ans");
console.log(name);
console.log(age);
*/

/*let variable1 = 10;
let variable2 = 5;

const condition = variable1 < variable2;

if (condition) {
    console.log("la condition est vraie");
}
else {
    console.log("la condition est fausse");
}
*/
/*
let myage = 30;

if (myage < 18) {
  console.log("tu es mineur");
} else if (myage == "30") {
  console.log("tu as 18 ans");
} else {
  console.log("tu n'es pas mineur");
}
*/

//---------------------------------
/*
const numbers1 = [1, 2, 3, 4, 5, 6];
numbers1;

numbers1[0] = 44;

numbers1;

const numbers1 = [1, 2, 3];
numbers1;
*/
//---------------------------------------
/*
// splede operator
const numbers1 = [1, 2, 3, 4, 5, 6];
const numbers2 = numbers1;
const numbers3 = [...numbers1];

numbers1[0] = 44;

numbers1;
numbers3;

console.log(...numbers3);
console.log(numbers1);
*/
//---------------------------------
/*
//destricturing
const house = {
  size : 42,
  color : "red",
  height : 100
}
const {size, ...newHouse} = house;

newHouse;

*/

//=========================================

// Impérative
/*
for(let i = 1; i < 10; i++){
  console.log(i, "i")
}
  */
/*
const users = [
  {
    id: 0,
    name: "Moustapha",
  },
  {
    id: 1,
    name: "Aliou",
  },
  {
    id: 2,
    name: "Julienne",
  },
];

console.log(users.length);
const userCopy = [];

for (let i = 0; i < users.length; i++) {
  const user = users[i];
  user.id = user.id + 1;
  userCopy.push({ ...user });
}
users;
*/
//==================================================
//-----------------pyramides normal et pyramide inversée------------
/*
function afficherPyramide(taille, inverse = false) {
  if (inverse) {
    for (let ligne = taille; ligne >= 1; ligne--) {
      console.log(" ".repeat(taille - ligne) + "*".repeat(ligne));
    }
  } else {
    for (let ligne = 1; ligne <= taille; ligne++) {
      console.log(" ".repeat(taille - ligne) + "*".repeat(ligne));
    }
  }
}

afficherPyramide(5);
console.log("---");
afficherPyramide(5, true);
*/
//-----------------pyramides normal et pyramide inversée------------
function afficherPyramide(taille, rows, inverse) {
  let result = "";
  if (!inverse) {
    for (let i = 1; i <= rows; i++) {
      result += " ".repeat(taille - i);
      result += taille.repeat(2 * i - 1);
      result += "\n";
    }
  } else {
    for (let i = rows; i >= 1; i--) {
      result += " ".repeat(taille - i);
      result += taille.repeat(2 * i - 1);
      result += "\n";
    }
  }
  return result;
}
console.log(afficherPyramide("o", 5, false));
