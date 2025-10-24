import { useParams, useNavigate, Link } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

export default function PostDetail({ posts, onDelete }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <h2>Không tìm thấy bài viết</h2>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
      navigate("/");
    }
  };

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <p><b>Tác giả:</b> {post.author} | {post.date}</p>
      <img src={post.thumbnail} alt={post.title} />
      <p>{post.content}</p>
      <div>
        <button onClick={() => navigate("/")}>Quay lại</button>
        <Link to={`/posts/edit/${post.id}`}>Chỉnh sửa</Link>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  );
}
