import { useParams } from "react-router-dom";
import posts from "./Posts";

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  if (!post) {
    return <h2>Không tìm thấy</h2>;
  }
  return (
    <>
      <div>
        <h2 className="font-bold">{post.title}</h2>
        <p>{post.content}</p>
      </div>
    </>
  );
}