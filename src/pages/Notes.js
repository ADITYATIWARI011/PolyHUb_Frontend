import { useEffect, useState } from "react";
import API from "../services/api";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [branch, setBranch] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await API.get("/notes/all");
      setNotes(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 🔍 filter logic
  const filteredNotes = notes.filter((note) =>
    note.subject.toLowerCase().includes(search.toLowerCase()) &&
    note.branch.toLowerCase().includes(branch.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h3>📚 Notes</h3>

      {/* 🔍 Search */}
      <input
        className="form-control my-2"
        placeholder="Search by subject..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🎯 Filter */}
      <input
        className="form-control my-2"
        placeholder="Filter by branch..."
        onChange={(e) => setBranch(e.target.value)}
      />

      {/* 📄 Notes */}
      {filteredNotes.map((note) => (
        <div key={note.id} className="card p-3 my-3 shadow">
          <h5>{note.title}</h5>
          <p>Subject: {note.subject}</p>
          <p>Branch: {note.branch}</p>
          <p>Semester: {note.semester}</p>

          <button
            className="btn btn-primary"
            onClick={() =>
              window.open(
                `http://localhost:8080/api/notes/download/${note.fileName}`
              )
            }
          >
            Download 📥
          </button>
        </div>
      ))}
    </div>
  );
}

export default Notes;