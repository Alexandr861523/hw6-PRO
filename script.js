//hw6.1
const user = {
    name: 'John',
    age: 30,
    city: 'New York'
};
for (const key of Object.keys(user)) {
    console.log(`${key}: ${user[key]}`);
}