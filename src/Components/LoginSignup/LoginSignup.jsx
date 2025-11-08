import React, { useState } from "react";
import "./LoginSignup.css"; // make sure this file exists
// import user_icon from "../../assets/user-icon.png";
// import email_icon from "../../assets/email-icon.png";
// import password_icon from "../../assets/password-icon.png";

const LoginSignup = () => {
  const [action, setAction] = useState("Sign Up");

  return (
    <div className="container">
      {/* Header Section */}
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      {/* Input Fields */}
      <div className="inputs">
        {action === "Sign Up" && (
          <div className="input">
            {/* <img src={user_icon} alt="" /> */}
            <input type="text" placeholder="Username" />
          </div>
        )}

        <div className="input">
          {/* <img src={email_icon} alt="" /> */}
          <input type="email" placeholder="Email" />
        </div>

        <div className="input">
          {/* <img src={password_icon} alt="" /> */}
          <input type="password" placeholder="Password" />
        </div>
      </div>

      {/* Buttons */}
      <div className="submit-container">
        <div
          className={action === "Sign Up" ? "submit gray" : "submit"}
          onClick={() => setAction("Login")}
        >
          Login
        </div>
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
