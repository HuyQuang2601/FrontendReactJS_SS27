import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
type userType = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function Register() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<userType>({ email: "", password: "", confirmPassword: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.password !== inputValue.confirmPassword) {
      alert("Mật khẩu xác nhận không giống");
      return;
    } else {
      //   const userData = JSON.parse(localStorage.getItem("user") || "[]");
      //   const updateUser = [...userData, inputValue];
      localStorage.setItem("user", JSON.stringify(inputValue));
      alert("Đăng ký thành công");
      navigate("/login");
      setInputValue({ email: "", password: "", confirmPassword: "" });
    }
  };
  return (
    <>
      <h2 style={{ textAlign: "center" }}>Create account</h2>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <form
          onSubmit={handleSubmit}
          action=""
          style={{ display: "flex", flexDirection: "column", width: 300, gap: 10 }}
        >
          <label htmlFor="">Your email</label>
          <input
            type="email"
            name="email"
            placeholder="name@company.com"
            value={inputValue.email}
            onChange={handleChange}
          />
          <label htmlFor="">Password</label>
          <input
            type="password"
            name="password"
            placeholder="******"
            value={inputValue.password}
            onChange={handleChange}
          />
          <label htmlFor="">Confirm password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="******"
            value={inputValue.confirmPassword}
            onChange={handleChange}
          />
          <button type="submit" style={{ backgroundColor: "blue", color: "#fff", border: "none", padding: 5 }}>
            Create an account
          </button>
        </form>
        <p>
          Already have an acconut? <Link to="/login">Login here</Link>
        </p>
      </div>
    </>
  );
}