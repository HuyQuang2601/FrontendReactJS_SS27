import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <div className="bg-neutral-400 text-white w-[500px] h-[200px] flex flex-col justify-center items-center gap-3">
        <h1 className="font-bold">Trang bạn tìm không tồn tại</h1>
        <p>Có thể đường dẫn của bạn nhập sai hoặc trang đã được di chuyển</p>
        <div className="flex gap-3">
          <button onClick={() => navigate("/home07")} className="bg-blue-500 rounded-[5px] p-[5px]">
            Quay về trang chủ
          </button>
          <button onClick={() => navigate(-1)} className="border-[1px] rounded-sm p-[5px]">
            Quay lại
          </button>
        </div>
        <p>Nếu vẫn tiếp tục kiểm tra URL hoặc liên hệ trang quản lý</p>
      </div>
    </>
  );
}