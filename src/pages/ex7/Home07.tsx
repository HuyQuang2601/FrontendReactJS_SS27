import { NavLink } from "react-router-dom";

export default function Home07() {
  return (
    <>
      <h1 className="font-bold">Trang chủ</h1>
      <p>Đây là trang chủ, thử gõ 1 đường dẫn không tồn tại(ví dụ/abcxz) vào thanh địa chỉ để xem trang 404</p>
      <NavLink to={"/about07"} className="border-[1px] bg-blue-400 text-white p-[5px]">
        About
      </NavLink>
    </>
  );
}