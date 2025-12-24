import React, { useContext, useState } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { AuthContext } from '../contexts/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useFetch } from '../hooks/useFetch';
import { MouseTracker } from '../components/MouseTracker';
import { Link, Outlet } from 'react-router-dom';

const Dashboard = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { logout } = useContext(AuthContext);
  
  // Section 7: Custom Hook useLocalStorage
  const [count, setCount] = useLocalStorage('myCounter', 0);

  // Section 4: Controlled Form (Quản lý form bằng state)
  const [formData, setFormData] = useState({ email: '', password: '' });

  // Section 3 & 8: Data Fetching
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Check console for form data!");
  };

  return (
    <div className={`dashboard-root ${theme}`} style={{ padding: '20px', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc', pb: '10px' }}>
        <h1>Lab 4 - Intermediate React UI</h1>
        <div>
          <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
          <button onClick={logout} style={{ marginLeft: '10px' }}>Log Out</button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
        
        {/* CỘT TRÁI: Logic & Forms */}
        <div style={{ border: '1px solid gray', padding: '15px', borderRadius: '8px' }}>
          <section>
            <h3>1. Mouse Tracking (Effect Cleanup)</h3>
            <MouseTracker />
          </section>

          <hr />

          <section>
            <h3>2. Persistent Counter (Custom Hook)</h3>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
          </section>

          <hr />

          <section>
            <h3>3. Controlled Signup Form</h3>
            <form onSubmit={handleSignupSubmit}>
              <input 
                name="email" 
                value={formData.email} 
                onChange={handleInputChange} 
                placeholder="Email" 
              /><br />
              <input 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleInputChange} 
                placeholder="Password" 
              /><br />
              <button type="submit">Sign Up</button>
            </form>
          </section>
        </div>

        {/* CỘT PHẢI: API Data Fetching */}
        <div style={{ border: '1px solid gray', padding: '15px', borderRadius: '8px' }}>
          <h3>4. Posts List (Data Fetching & Params)</h3>
          {loading && <div>Loading posts...</div>}
          {error && <div>Error: {error.message}</div>}
          <ul>
            {posts && posts.map(post => (
              <li key={post.id}>
                <Link to={`post/${post.id}`}>{post.title}</Link>
              </li>
            ))}
          </ul>
          
          <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0', color: 'black' }}>
             <h3>Post Details (Nested Route)</h3>
             <Outlet /> {/* Nơi hiển thị PostDetail khi click vào Link */}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;