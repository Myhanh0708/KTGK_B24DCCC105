// src/App.tsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { initialPosts } from './data/InitialPosts';
import { Post } from './types/Post';

// Import Components/Pages
import Navbar from './components/Navbar';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostForm from './components/PostForm'; 

// Import styles
import './App.css'; 

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  return (
    <Router>
      <Navbar />
      <main className="main-content-wrapper">
        <div className="container app-container">
          <Routes>
            {/* Trang chủ - Danh sách bài viết */}
            {/* Lỗi TS2322 được khắc phục bằng cách truyền component vào element */}
            <Route path="/" element={<PostList posts={posts} setPosts={setPosts} />} />
            <Route path="/posts" element={<PostList posts={posts} setPosts={setPosts} />} />

            {/* Trang Tạo bài viết mới - Gán posts là mảng rỗng vì không cần dùng trong chế độ tạo */}
            <Route 
              path="/create" 
              element={<PostForm type="create" posts={[]} setPosts={setPosts} />} 
            />
            
            {/* Trang Chi tiết bài viết */}
            <Route 
              path="/posts/:id" 
              element={<PostDetail posts={posts} setPosts={setPosts} />} 
            />
            
            {/* Trang Chỉnh sửa bài viết */}
            <Route 
              path="/posts/edit/:id" 
              element={<PostForm type="edit" posts={posts} setPosts={setPosts} />} 
            />
            
            {/* 404 Route */}
            <Route path="*" element={
                <div className="not-found">
                    <h1 className="not-found-title">404 - Trang không tồn tại</h1>
                    <p>Địa chỉ bạn truy cập không hợp lệ.</p>
                </div>
            } />
          </Routes>
        </div>
      </main>
    </Router>
  );
};

export default App;
