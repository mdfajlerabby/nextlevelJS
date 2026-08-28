// const profile = {
//     id: 42,
//     personal: {
//         fullName: "Fajle Rabby",
//         location: {
//             city: "Rajshahi",
//             country: "UK"
//         }
//     },
//     skills: ["JavaScript", "React", "Node.js"]
// }

// const {
//     personal: {
//         fullName,
//         location: { city }
//     },
//     skills: [primarySkill, secondSkill]
// } = profile;

// console.log(fullName);
// console.log(city);
// console.log(primarySkill);


// const movieData = {
//     title: 'Inception',
//     year: 2010,
//     director: 'Christopher Nolan',
//     cast: [
//         { name: 'Leonardo DiCaprio', role: 'Cobb' },
//         { name: 'Joseph Gordon-Levitt', role: 'Arthur' }
//     ]
// };

// // WRITE YOUR DESTRUCTURING CODE HERE:
// // const { ... } = movieData;

// const {
//     title,
//     cast: [{ name: firstActorName }],
//     director: directorName
// } = movieData;
// console.log(title);
// console.log(firstActorName);
// console.log(directorName);

const userProfile = {
    username: 'coding_ninja',
    settings: {
        theme: 'dark',
        notifications: {
            email: true,
            sms: false
        }
    },
    tags: ['admin', 'moderator', 'beta-tester']
};

// WRITE YOUR DESTRUCTURING CODE HERE:
// const { ... } = userProfile;

const {
    username,
    settings: {
        theme: currentTheme,
        notifications: { sms = true }
    },
    tags: [, , userRole]
} = userProfile;

console.log(username);
console.log(currentTheme);
console.log(sms);
console.log(userRole);