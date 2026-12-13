import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem('isLoggedIn') === 'true') navigate('/home', { replace: true });
  }, [navigate]);

  function handleSubmit(event) {
    event.preventDefault();
    if (email.trim() === 'ram@gmail.com' && password === 'Ram123') {
      sessionStorage.setItem('isLoggedIn', 'true');
      setMessage('Login successful! Opening StreamFlix...');
      setMessageType('success');
      navigate('/home', { replace: true });
    } else {
      setMessage('Invalid email or password. Please try again.');
      setMessageType('error');
    }
  }

  return <div className="login-page">
    <nav className="login-navbar"><Link to="/login" className="login-logo">STREAMFLIX</Link><Link to="/login" className="home-link">← Back to Home</Link></nav>
    <main className="login-container"><div className="login-box">
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <div className="input-group"><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email or mobile number" required /></div>
        <div className="input-group"><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required /></div>
        <button type="submit" className="login-submit">Sign In</button>
        {message && <p className={`login-message ${messageType}`} role="status">{message}</p>}
      </form>
      <div className="login-options"><label className="remember"><input type="checkbox" /> Remember me</label><button className="text-link" onClick={() => {setMessageType('notice');setMessage('Password recovery is not available in this demo.');}}>Forgot password?</button></div>
      <div className="divider">OR</div>
      <p className="signup">New to StreamFlix? <button className="signup-link" onClick={() => {setMessageType('notice');setMessage('Registration is not available in this demo.');}}>Sign up now.</button></p>
      <p className="terms">This page is protected by StreamFlix. By continuing, you agree to our <a href="#terms">Terms of Use</a> and <a href="#privacy">Privacy Policy</a>.</p>
    </div></main>
    <footer className="login-footer">© 2026 StreamFlix. All rights reserved.</footer>
  </div>;
}
