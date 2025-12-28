import React from 'react';
import './LoginRegister.css';

const Signup = () => {
  return (
    <div className="wrapper">
      <div className="form-box signup">
        <form action="">
          <h1>Register</h1>
          <div className="input-box">
            <input type="text" placeholder="Username" required />
          </div>
          <div className="input-box">
            <input type="email" placeholder="Email" required />
          </div>
          <div className="input-box">
            <input type="password" placeholder="Password" required />
          </div>
          <div className="input-box">
            <input type="password" placeholder="Confirm Password" required />
          </div>
          <button type="submit" className="btn">Sign Up</button>
          <div className="register-link">
            <p>Already have an account? <a href="/login">Login</a></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;