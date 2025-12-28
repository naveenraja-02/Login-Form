import React from 'react'
import './LoginRegister.css';

const Loginregister = () => {
  return (
    <div className='wrapper'>
        <div className="form-box login"></div>
        <form action="">
            <h1>login</h1>
            <div className='input-box'>
                <input type="text" placeholder='username' required />
            </div>
            <div className='input-box'>
                <input type="password" placeholder='password' required />
            </div>
            <div className="remember-forgot">
                <label><input type="checkbox" /> Remember Me</label>
                <a href="/forget">Forgot password?</a>
            </div>
            <button type='submit'>Login</button>
            <div className="register-link">
                <p>Don't have an account? <a href="/signup"> Register </a></p>
            </div>
        </form>
    </div>
  );
}; 

export default Loginregister