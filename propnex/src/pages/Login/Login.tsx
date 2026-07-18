import { useState } from "react";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();
      console.log("API Response:", data);

      if (data.token) {


  const userResponse = await fetch(
    "http://localhost:5000/api/auth/profile",
    {
      headers:{
        Authorization:
        `Bearer ${data.token}`
      }
    }
  );


  const userData = await userResponse.json();


  const completeUser = {
    ...userData,
    token:data.token
  };


  localStorage.setItem(
    "userInfo",
    JSON.stringify(completeUser)
  );


  alert("Login Successful");


  window.location.href="/";

} else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p>Login to your account</p>

        <form onSubmit={submitHandler}>
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />
          </div>

          <button
  type="submit"
  className="login-submit-btn"
>
  Login
</button>
        </form>
      </div>
    </div>
  );
};

export default Login;