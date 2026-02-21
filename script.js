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
// const numbers = [1, 2, 3, 4, 5, 26, 31, 42, 55, 68, 77, 88, 99, 102];
// const evenNumbers = []
// for (const num of numbers) {
//     if (num % 2 === 0) {
//         evenNumbers.push(num);
//     }
// }

// console.log(evenNumbers);

//hw6.3
const book = {
    contacts: [
        {
            Name: 'John',
            Phone: '123-456-7891',
            Email: 'john@example.com'
        },
        {
            Name: 'Bob',
            Phone: '123-456-7892',
            Email: 'bob@example.com'
        },
        {
            Name: 'Alex',
            Phone: '123-456-7893',
            Email: 'alex@example.com'
        },

    ]
};
while (true) {
    const input = prompt('Enter action: add ore search. To stop, type "STOP"');
    if (input === null || input === 'STOP') {
        break;
    }
    if (input === 'add') {
        const userData = prompt('Enter phone data: Name/Phone/Email');
        if (!userData) continue;
        const parts = userData.split('/');
        if (parts.length !== 3) {
            alert('Wrong format! Use: Name/Phone/Email');
            continue;
        }
        

        const newRecord = {
            Name: parts[0],
            Phone: parts[1],
            Email: parts[2]
        };
        book.contacts.push(newRecord);
    }
    if (input === 'search') {
        console.log('Searching for contact...');
        const searchName = prompt('Enter name to search:');
        
        let notFound = true;
        for (let i = 0; i < book.contacts.length; i++) {
            if (book.contacts[i].Name === searchName) {
                
                 alert(
                    `Found contact:Name: ${book.contacts[i].Name}Phone: ${book.contacts[i].Phone}Email: ${book.contacts[i].Email}`
                );
                notFound = false;
                break
            }
        }
        if (notFound) {
            console.log("Contact not found.");
        }
    }
}
 console.log('Result:', book);