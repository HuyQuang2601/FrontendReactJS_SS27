import { Card } from "antd";
import posts from "./Posts";
import { Link } from "react-router-dom";

export default function Posts() {
  return (
    <>
      <h1 className="font-bold">Danh sách bài viết</h1>
      <div>
        {posts.map((post) => (
          <Card key={post.id}>
            <Link to={`/blog/posts/${post.id}`}>{post.title}</Link>
            <p>{post.excerpt}</p>
          </Card>
        ))}
      </div>
    </>
  );
}