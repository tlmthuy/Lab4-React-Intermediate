import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PostDetail from './pages/PostDetail';
import ProtectedRoute from './components/ProtectedRoute';

// Section 5.1: Cấu hình Router 
const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
    children: [
      // Section 5.2: Nested Route để hiển thị chi tiết bài viết [cite: 110]
      {
        path: "post/:postId",
        element: <PostDetail />,
      },
    ],
  },
]);

function App() {
  return (
    // Section 8.2: Bọc AuthProvider toàn app 
    <AuthProvider>
      {/* Section 6.2: Bọc ThemeProvider để quản lý giao diện */}
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;