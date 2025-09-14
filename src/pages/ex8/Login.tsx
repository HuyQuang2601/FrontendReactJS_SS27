import { Link } from "react-router-dom";

export default function Login() {
  return (
    <>
      <h2 style={{ textAlign: "center" }}>Login account</h2>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <form action="" style={{ display: "flex", flexDirection: "column", gap: 10, width: 300 }}>
          <label htmlFor="">Your email</label>
          <input type="email" placeholder="name@company.com" />
          <label htmlFor="">Password</label>
          <input type="password" placeholder="******" />
          <button type="submit" style={{ backgroundColor: "blue", color: "#fff", border: "none", padding: 5 }}>
            Login an account
          </button>
        </form>
        <p>
          Already have an account? <Link to={"/register"}>Register </Link>
        </p>
      </div>
    </>
  );
}