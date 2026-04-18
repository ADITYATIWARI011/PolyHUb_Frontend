import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Welcome 🎓</h2>

      <div className="row">

        {/* Upload */}
        <div className="col-md-4">
          <div className="card shadow p-4 text-center">
            <h4>📤 Upload Notes</h4>
            <p>Share your notes with others</p>
            <button
              className="btn btn-info"
              onClick={() => navigate("/upload")}
            >
              Upload
            </button>
          </div>
        </div>

        {/* View Notes */}
        <div className="col-md-4">
          <div className="card shadow p-4 text-center">
            <h4>📚 View Notes</h4>
            <p>Access study materials</p>
            <button
              className="btn btn-success"
              onClick={() => navigate("/notes")}
            >
              View
            </button>
          </div>
        </div>

        {/* Papers */}
        <div className="col-md-4">
          <div className="card shadow p-4 text-center">
            <h4>📄 Previous Papers</h4>
            <p>Check exam papers</p>
            <button className="btn btn-warning">
              Coming Soon
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;