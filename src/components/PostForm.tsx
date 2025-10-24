// src/components/PostForm.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Post } from '../types/Post';

// FIX: Định nghĩa Props Interface để chấp nhận type, posts, và setPosts
interface PostFormProps {
  type: 'create' | 'edit'; 
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostForm: React.FC<PostFormProps> = ({ type, posts, setPosts }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = type === 'edit';

  const initialPostState: Post = {
    id: '',
    title: '',
    author: '',
    thumbnailUrl: '',
    content: '',
    category: '',
    publishedDate: new Date().toISOString().split('T')[0],
  };

  const [formData, setFormData] = useState<Post>(initialPostState);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (isEdit && id) {
      const postToEdit = posts.find(p => p.id === id);
      if (postToEdit) {
        setFormData(postToEdit);
      } else {
        // Xử lý trường hợp không tìm thấy bài viết để sửa
        navigate('/404'); 
      }
    } else if (type === 'create') {
      // Đảm bảo form sạch khi tạo mới
      setFormData(initialPostState);
    }
  }, [isEdit, id, posts, navigate, type]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const generateUniqueId = (): string => {
    return 'p' + (Math.random() * 1000000000).toFixed(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!formData.title || !formData.content || !formData.author || !formData.category) {
      setErrorMessage('Vui lòng điền đầy đủ các trường bắt buộc.');
      return;
    }

    if (isEdit) {
      // Cập nhật bài viết
      setPosts(prevPosts => 
        prevPosts.map(p => (p.id === id ? formData : p))
      );
      navigate(`/posts/${id}`);
    } else {
      // Tạo bài viết mới
      const newPost: Post = {
        ...formData,
        id: generateUniqueId(),
        publishedDate: new Date().toISOString().split('T')[0],
      };
      setPosts(prevPosts => [newPost, ...prevPosts]);
      navigate(`/posts/${newPost.id}`);
    }
  };

  const titleText = isEdit ? 'Chỉnh sửa Bài viết' : 'Tạo Bài viết Mới';
  const submitButtonText = isEdit ? 'Lưu Thay đổi' : 'Đăng Bài viết';

  return (
    <div className="post-form-container">
      <h1 className="form-title">{titleText}</h1>
      <form onSubmit={handleSubmit} className="post-form">
        
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        
        <div className="form-group">
          <label htmlFor="title">Tiêu đề *</label>
          <input 
            type="text" 
            id="title"
            name="title"
            value={formData.title} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Tác giả *</label>
          <input 
            type="text" 
            id="author"
            name="author"
            value={formData.author} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Thể loại *</label>
          <select 
            id="category"
            name="category"
            value={formData.category} 
            onChange={handleChange} 
            required
          >
            <option value="">-- Chọn Thể loại --</option>
            <option value="Công nghệ">Công nghệ</option>
            <option value="Ẩm thực">Ẩm thực</option>
            <option value="Thiết kế Web">Thiết kế Web</option>
            <option value="Du lịch">Du lịch</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="thumbnailUrl">URL Ảnh Thumbnail</label>
          <input 
            type="text" 
            id="thumbnailUrl"
            name="thumbnailUrl"
            value={formData.thumbnailUrl} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Nội dung *</label>
          <textarea 
            id="content"
            name="content"
            value={formData.content} 
            onChange={handleChange} 
            rows={10} 
            required
          ></textarea>
        </div>

        <div className="form-actions">
          <button type="submit" className="button button-primary">
            {submitButtonText}
          </button>
          <button type="button" className="button button-secondary" onClick={() => navigate(-1)}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
