import { useState } from "react";
import API from "../services/api";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    branch: "",
    year: ""
  });

  const handleRegister = async () => {
    try {
      const res = await API.post("/auth/register", form);
      alert(res.data);
      window.location.href = "/login";
    } catch (err) {
      alert("Error registering user");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card p-4 shadow">
        <h3 className="text-center mb-3">Register</h3>

        <input className="form-control mb-2" placeholder="Name"
          onChange={(e)=>setForm({...form,name:e.target.value})}/>

        <input className="form-control mb-2" placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}/>

        <input className="form-control mb-2" placeholder="Password"
          type="password"
          onChange={(e)=>setForm({...form,password:e.target.value})}/>

        <input className="form-control mb-2" placeholder="Branch"
          onChange={(e)=>setForm({...form,branch:e.target.value})}/>

        <input className="form-control mb-3" placeholder="Year"
          onChange={(e)=>setForm({...form,year:e.target.value})}/>

        <button className="btn btn-success w-100" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;