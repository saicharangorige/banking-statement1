import {useState} from 'react';
import axios from 'axios';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const login = async () => {
    try {
      const res = await axios.post('http://127.0.0.1:8000/login', {
        username,
        password,
      });
      setMessage(res.data.message || JSON.stringify(res.data));
    } catch (error) {
      setMessage(error.response?.data?.message || error.message || 'Login failed');
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button onClick={login}>Login</button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
