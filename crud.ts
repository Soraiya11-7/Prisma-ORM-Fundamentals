import { prisma } from "./lib/prisma"

async function main() {
  // Create/Insert data into DB
  const creatUser = await prisma.user.create({
    data: {
      name: "Mahbub",
      email: "m@ph.com"
    }
  })

  console.log(creatUser);

//     const createPost = await prisma.post.create({
//     data: {
//       title: "This is a title",
//       content: "This is a big content",
//       authorId: 1
//     }
//   })

//   console.log(createPost);


// const createProfile = await prisma.profile.create({
//     data: {
//       bio: "...",
//       userId: 1
//     }
//   })

//   console.log(createProfile);

//   // Retrive all data from DB
//   const usersData = await prisma.user.findMany()
//   console.log(usersData)

//     const usersAllData = await prisma.user.findMany({
//     //  include:{
//     //     posts: true,
//     //     profile: true
//     //  }
//         select:{
//             id: true,
//             name:true,
//             email:true,
//             posts: true,
//             profile: true
//         }
//     })
//   console.dir(usersAllData, {depth: Infinity})


// const updatedUser = await prisma.user.update({
//   where: {
//      id: 2 
//     },
//   data: { 
//     name: "Mezba Abedin", 
//     email: "mezba@gmail.com" 
// }
// });

//   console.log(updatedUser)
// //   // Update user data by ID (only one user)
//   const updatedProfile = await prisma.profile.update({
//     where: {
//       userId: 1
//     },
//     data: {
//       bio: "hi!"
//     },
//     select:{
//         id: true,
//         bio: true,
//         user: {
//           select:{
//              name: true,
//              email: true
//           }
//         }
//     }
//   })

//   console.log(updatedProfile)



//   // Delete multiple users by condition
//   const deleteUser = await prisma.user.deleteMany({
//     where: {
//       id: 2
//     }
//   })

//   console.log(deleteUser)


  // By ID
// const user = await prisma.user.findUnique({
//   where: {
//     id: 2,
//   },
//   include:{
//     posts:true,
//     profile:true
//   }
// })

//   console.log(user)

// const upsertUser = await prisma.user.upsert({
//   where: {
//     email: 'jkm@ph.com',
//   },
//   update: {
//     name: 'Jhankar 3',
//   },
//   create: {
//     email: 'jkm@ph.com',
//     name: 'Jhankar 3',
//   },
// })
//   console.log(upsertUser)
//   // Retrive all data from DB
//   console.log(await prisma.user.findMany())
}

main()