import { useState } from "react";
import API from "../services/api";

function Upload() {
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({
    title: "",
    subject: "",
    branch: "",
    semester: ""
  });

  const handleUpload = async () => {
    const formData = new FormData();

    formData.append("file", file);
    formData.append("title", form.title);
    formData.append("subject", form.subject);
    formData.append("branch", form.branch);
    formData.append("semester", form.semester);

    try {
      const res = await API.post("/notes/upload", formData);
      alert(res.data);
    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    }
  };

  return (
    <div className="container mt-5 col-md-5">
      <div className="card p-4 shadow">
        <h3 className="text-center mb-3">Upload Notes 📤</h3>

        <input
          className="form-control mb-2"
          placeholder="Title"
          onChange={(e)=>setForm({...form,title:e.target.value})}
        />

        <input
          className="form-control mb-2"
          placeholder="Subject"
          onChange={(e)=>setForm({...form,subject:e.target.value})}
        />

        <input
          className="form-control mb-2"
          placeholder="Branch"
          onChange={(e)=>setForm({...form,branch:e.target.value})}
        />

        <input
          className="form-control mb-2"
          placeholder="Semester"
          onChange={(e)=>setForm({...form,semester:e.target.value})}
        />

        <input
          type="file"
          className="form-control mb-3"
          onChange={(e)=>setFile(e.target.files[0])}
        />

        <button className="btn btn-success w-100" onClick={handleUpload}>
          Upload
        </button>
      </div>
    </div>
  );
}

export default Upload;