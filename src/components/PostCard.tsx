import { Link } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, onDelete }: Props) {
  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
    }
  };

  return (
    <div className="card">
      <img className="card-thumbnail" src={post.thumbnail} alt={post.title} />
      <div className="card-content">
        <h3 className="card-title">{post.title}</h3>
        <p className="card-author">
          <b>Tác giả:</b> {post.author}
        </p>
        <p className="card-excerpt">
          {post.content.length > 100
            ? post.content.slice(0, 100) + "..."
            : post.content}
        </p>
        <div className="card-actions">
          <Link className="btn-read" to={`/posts/${post.id}`}>
            Đọc thêm
          </Link>
          <button className="btn-delete" onClick={handleDelete}>
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}
