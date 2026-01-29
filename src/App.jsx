import React from 'react';
import './App.css';

function App() {
  const handleSubmit = (event, type) => {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerText;

    btn.innerHTML = `Processing...`;
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        alert(`${type} successful!`);
    }, 1500);
  };

  return (
    <div className="glass-container">
      <form className="glass" onSubmit={(e) => handleSubmit(e, 'Login')}>
        <h2>Login Dashboard</h2>
        <div className="input-group">
          <label>Email</label>
          <input type="email" required placeholder="email@example.com" />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" required placeholder="••••••••" />
        </div>
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default App;