// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function SignUp() {
//   const [user, setUser] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//   });

//   useEffect(() => {
//     const handleSignUp = async () => {
//       try {
//         const response = await axios.get(
//           "https://jsonplaceholder.typicode.com/posts"
//         );
//         setUser(response.data);
//       } catch (error) {
//         console.error("Error during sign up:", error);
//       }
//     };
//     handleSignUp();
//   }, []);
//   return (
//     <div>
//       <h2>Sign Up</h2>
//       <form action="">
//         <input
//           type="text"
//           placeholder="Fullname"
//           value={user.fullName}
//         />
//       </form>
//     </div>
//   );
// }
