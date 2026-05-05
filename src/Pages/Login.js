import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('This is a placeholder form — no login system is connected.');
  };

  return (
    <div className="page">
      <div className="card">

        <h1>Sign In</h1>
        <p>Welcome back</p>

       <form onSubmit={handleSubmit}>

  <label htmlFor="email">Email</label>
  <input
    type="email"
    id="email"
    placeholder="you@gmail.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />    

  <label htmlFor="password">Password</label>
  <input
    type="password"
    id="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button type="submit">Sign In</button>

</form> 

 <p className="auth-switch">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link">Create one</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;