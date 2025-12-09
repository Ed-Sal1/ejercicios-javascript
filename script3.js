/*Write a program to compute the sum and product (multiplication) 
of an array of numbers. Print out the sum and the product.
Example: Given an array [1, 2, 3, 4] The sum is 10. The product is 24.*/

const numbers2 = [1,2,3,4];
const sumNumbers = numbers2.reduce((iteration, element) =>{
    return iteration = iteration + element;
})
const multiplicationNumbers = numbers2.reduce((iteration,element) =>{
    return iteration = iteration * element;
})

console.log(`The sum is ${sumNumbers}. The product is ${multiplicationNumbers}`);