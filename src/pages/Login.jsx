import React, { useEffect, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Login = () => {
  // 1. Dùng useRef để quản lý input Username (Section 2.1 & 8.6)
  const usernameRef = useRef(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 2. Tự động focus vào ô input khi component mount (Section 8.6)
  useEffect(() => {
    usernameRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // 3. Lấy giá trị từ Ref (Uncontrolled Component - Section 2.1)
    const username = usernameRef.current.value;
    
    if (username) {
      alert(`Welcome, ${username}!`);
      login(); // Đổi trạng thái isAuthenticated sang true
      navigate('/dashboard'); // Chuyển hướng
    } else {
      alert("Please enter a username");
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>BlogDash Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            ref={usernameRef} // Gắn ref vào input
            placeholder="Username"
            style={{ padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ padding: '8px 20px', cursor: 'pointer' }}>
          Log In
        </button>
      </form>
    </div>
  );
};

export default Login;