import React from 'react'
import './LoginRegister.css'

export default function Forgetpassword() {
  return (
    <div className="wrapper">
      <div className="form-box signup">
        <form action="">
          <h1>Register</h1>
          <div className="input-box">
            <input type="password" placeholder="New Password" required />
          </div>
          <div className="input-box">
            <input type="password" placeholder="Confirm New Password" required />
          </div>
          <button type="submit" className="btn"><a href='/login'>Submit</a></button>
        </form>
      </div>
    </div>
  )
}
