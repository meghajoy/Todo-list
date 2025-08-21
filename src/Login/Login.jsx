import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const response = await axios.post("https://reqres.in/api/login", {
        email: user.email,
        password: user.password,
      });
      if (response.data.token) {
        let accessToken = response.data.token;
        localStorage.setItem("token", accessToken);
        console.log("Login successful!");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div>
      <h2 className="text-center text-2xl font-bold">Login</h2>
      <form action="POST">
        <input
          type="text"
          placeholder="Email"
          value={user.email}
          onChange={(e) => {
            setUser({ ...user, email: e.target.value });
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) => {
            setUser({ ...user, password: e.target.value });
          }}
        />
        <button onClick={handleLogin}>Login</button>
      </form>
    </div>
  );
}
