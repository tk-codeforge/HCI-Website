// export const jwtConstants = {
//     secret: 'your_secret_key',
//   };



export const jwtConstants = {
    secret: process.env.JWT_SECRET || 'your_secret_key',
   };