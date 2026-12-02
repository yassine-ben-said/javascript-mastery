//         ===  2D Arrays Pratice ===

const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

// Exp1 : Calculate the sum of all elements
let sum = 0;
for (let i = 0 ; i<matrix.length; i++) {
    for (let j=0; j<matrix[i].length; j++) {
        sum += matrix[i][j];
    }
}
console.log(sum)

// Exp2 - Calculate the Sum of each row
for (let i =0; i<matrix.length; i++) {
    let sum = 0;
    for (let j=0; j<matrix[i].length; j++) {
        sum += matrix[i][j];
    }
    console.log(`Sum of row ${i+1} : ${sum}`)
}

// Exp 3 - Find the maximum element

let max = matrix[0][0];

for (let i=0; i<matrix.length; i++) {
    for (let j=0; j<matrix[i].length; j++) {
        if (matrix[i][j]>max) {
            max = matrix[i][j];
        }
    }
}
console.log(`The maximum in the matrix is ${max}`)

// Exp 4 - Search for an element

let X = 35;

let found = false;
for (let i =0; i<matrix.length; i++) {
    for (let j=0; j<matrix[i].length ; j++) {
        if (matrix[i][j] === X) {
            found = true
        }
    }
}

if (found) {
    console.log("Element found");
}else {
    console.log("Element not found !")
}
