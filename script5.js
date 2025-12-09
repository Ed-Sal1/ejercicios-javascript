/*For each of the exercises below, assume you are starting with the following people array.
let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
Write a command that prints out all of the people in the list.
Write the command to remove "Dani" from the array.
Write the command to remove "Juan" from the array.
Write the command to move "Luis" to the front of the array.
Write the command to add your name to the end of the array.
Using a loop, iterate through this array and after console.log "Maria", exit from the loop.
Write the command that gives the indexOf where "Maria" is located.
At the end of the exercise, there should be 4 people in the array.*/

let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];

console.log (people) //Write a command that prints out all of the people in the list.

//Write the command to remove "Dani" from the array.
let posDani = people.indexOf("Dani")
people.splice(posDani,1) 

// Write the command to remove "Juan" from the array.
let posJuan = people.indexOf("Juan")
people.splice(posJuan,1) 

//Write the command to move "Luis" to the front of the array.
let posLuis = people.indexOf("Luis")
people.splice(posLuis,1) 
people.unshift("Luis")

//Write the command to add your name to the end of the array.
people.push("Edgar")

//Using a loop, iterate through this array and after console.log "Maria", exit from the loop.

for ( let i = 0 ; i < people.length ; i++){
   console.log(people[i]);
   if(people[i] === "Maria"){
   break; 
    }
} 

//Write the command that gives the indexOf where "Maria" is located.
let mariaIndex = (element) => element === "Maria"
console.log(people.findIndex(mariaIndex))

//At the end of the exercise, there should be 4 people in the array.*/
console.log(people)

