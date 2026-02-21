//hw6.1
// const user = {
//     name: 'John',
//     age: 30,
//     city: 'New York'
// };
// for (const key of Object.keys(user)) {
//     console.log(`${key}: ${user[key]}`);
// }


//hw6.2
const numbers = [1, 2, 3, 4, 5, 26, 31, 42, 55, 68, 77, 88, 99, 102];
const evenNumbers = []
for (const num of numbers) {
    if (num % 2 === 0) {
        evenNumbers.push(num);
    }
}

console.log(evenNumbers);