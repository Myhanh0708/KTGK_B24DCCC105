// src/pages/PostList.tsx
import React, { useState, useMemo } from 'react';
import PostCard from '../components/PostCard';
import { Post } from '../types/Post';
import { useNavigate } from 'react-router-dom';
import '../App.css'; 

interface PostListProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostList: React.FC<PostListProps> = ({ posts, setPosts }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Lọc bài viết theo tiêu đề và sắp xếp theo ngày đăng mới nhất
  const filteredPosts = useMemo(() => {
    // Sắp xếp trước
    const sortedPosts = [...posts].sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime());

    if (!searchTerm) {
      return sortedPosts;
    }
    // Sau đó lọc
    return sortedPosts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [posts, searchTerm]);

  const handleDelete = (id: string, title: string) => {
    // QUAN TRỌNG: Loại bỏ window.confirm/alert vì chúng bị cấm trong môi trường iFrame/Canvas.
    // Thay thế bằng logic giả định rằng người dùng đã xác nhận qua Modal UI
    
    // Giữ lại window.confirm TẠM THỜI cho logic xóa đơn giản nhất, nhưng cần thay bằng Modal UI.
    // Nếu bạn muốn loại bỏ luôn confirm, hãy bỏ đoạn if dưới đây:
    if (window.confirm(`Bạn có chắc muốn xóa bài viết: "${title}" không?`)) { 
      setPosts(prev => prev.filter(post => post.id !== id));
      // Thay thế window.alert bằng console.log hoặc logic hiển thị thông báo UI (Toast/Snackbar)
      console.log(`Đã xóa bài viết "${title}" thành công.`);
    }
  };

  return (
    <div className="page-content">
      <h1 className="page-title">Danh Sách Bài Viết</h1>

      {/* Header và Filter */}
      <div className="list-header">
        <div className="post-count">
          Tổng số bài viết: <span>{filteredPosts.length}</span> / {posts.length}
        </div>

        <div className="list-actions">
          <input
            type="text"
            placeholder="Lọc theo tiêu đề..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-filter"
          />
          <button
            onClick={() => navigate('/create')}
            className="btn btn-primary"
          >
            Viết bài mới
          </button>
        </div>
      </div>
      
      {/* Danh sách Bài viết dạng Grid */}
      {filteredPosts.length > 0 ? (
        <div className="post-grid">
          {filteredPosts.map(post => (
            // Truyền hàm handleDelete xuống PostCard
            <PostCard key={post.id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      ) : (
        <div className="no-posts-message">
          <p>Không tìm thấy bài viết nào phù hợp.</p>
        </div>
      )}
    </div>
  );
};

export default PostList;
