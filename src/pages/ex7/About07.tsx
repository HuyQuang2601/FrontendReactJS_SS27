import { Link } from "react-router-dom";

export default function About07() {
  return (
    <>
      <div>
        <h1>About</h1>
        <p>Trang giới thiệu mẫu</p>
        <Link to={"/home07"} className="text-blue-400">
          Quay về trang chủ
        </Link>
      </div>
    </>
  );
}