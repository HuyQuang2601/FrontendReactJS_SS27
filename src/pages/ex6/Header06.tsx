import { NavLink, Outlet } from "react-router-dom";

export default function Header06() {
  return (
    <>
      <div className="bg-blue-500 flex justify-around text-white p-3">
        <NavLink className={({ isActive }) => (isActive ? "bg-red-600" : "")} to={""}>
          Home
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? "bg-red-600" : "")} to={"product06"}>
          Product
        </NavLink>
        <NavLink className={({ isActive }) => (isActive ? "bg-red-600" : "")} to={"detail06"}>
          Detail
        </NavLink>
      </div>
      <Outlet />
    </>
  );
}