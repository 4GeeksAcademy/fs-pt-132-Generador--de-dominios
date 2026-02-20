import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  console.log("Hello Rigo from the console!");
};

//matrices cuadradas perfectas, pero que bonitas 

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]

console.table(matrix)

console.log('matrix[0]', matrix[0]) // devuelve el array con index 0
console.log('matrix[0][2]', matrix[0][2])  // 3
console.log('matrix[0][0]', matrix[0][0]) // 1
console.log('matrix[1][1]', matrix[1][1]) // 5
console.log('matrix[2][0]', matrix[2][0]) // 5

matrix.forEach((el, i) => {
  console.log(`valor en matrix[${i}] ->`, el)
  el.forEach((val, k) => console.log(`valor en matrix[${i}][${k}] ->`, val)
  )
})

for (let i = 0; i < matrix.length; i++) {
  console.log(`valor de en i: ${i} y  matrix[${i}] ->`, matrix[i])
  for (let k = 0; k < matrix[i].length; k++) {
    console.log(`valor de en i: ${i}, valor de k ${k}, valor de matrix[${i}] ->`, matrix[i] + ' valor de matrix[i][k] ' + matrix[i][k])

  }
}


for (let vali of matrix) {
  console.log('vali', vali)
  for (let valk of vali) {
    console.log('valk', valk)
  }
}

let age = 55
let name = 'pepe'
console.log(`se llama ${name} y tiene ${age} años`)


// while (condicion){
//   //bloque de codigo
//   //si se te olvida ponerle un aumentador o cualquier cosa que haga que en algun momento la condicion sea falsa
//   //tienes un bucle infinito
// }

/*
// el do while, siempre va a ejecutarse al menos una vez
do {
//   //si se te olvida ponerle un aumentador o cualquier cosa que haga que en algun momento la condicion sea falsa
//   //tienes un bucle infinito
} while  (condicion)
*/


const saludos = ['hola', 'que vola', 'hi', 'gut', 'ohaio', 'jabadabadoo']
const names = ['pepe', 'lola', 'maria', 'matia']
const numbers = [1, 2, 3]

for (let i = 0; i < saludos.length; i++) {
  //console.log(saludos[i])
  for (let j = 0; j < names.length; j++) {
    //console.log(names[k])
    console.log(`${saludos[i]} ${names[j]}`)
    for (let k = 0; k < numbers.length; k++) {
      console.log(`${saludos[i]} ${names[j]} numbers${numbers[k]}`)

    }
  }
}
//for in es para indices
for (let i in saludos) {
  for (let j in names) {
    for (let k in numbers) {
      console.log(`for in ${saludos[i]} ${names[j]} ${numbers[k]}`)
    }
  }
}

// for of para valores
for (let vali of saludos) {
  for (let valj of names) {
    for (let valk of numbers) {
      console.log(`for of ${vali} ${valj} ${valk}`)
    }
  }
}

saludos.forEach((vali, i) => {
  names.forEach((valj, j) => {
    numbers.forEach((valk, k) => {
      console.log(`foreach usando los valores ${vali} ${valj} ${valk}`)
      console.log(`foreach usando los indices ${saludos[i]} ${names[j]} ${numbers[k]}`)
    })
  })
})



saludos.forEach((vali, i) => 
  names.forEach((valj, j) => 
    numbers.forEach((valk, k) => 
      console.log(`foreach usando los valores ${vali} ${valj} ${valk}`))))
