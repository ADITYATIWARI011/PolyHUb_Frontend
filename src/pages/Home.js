import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container text-center mt-5">

      <h1 className="fw-bold">🎓 Polytechnic Study Hub</h1>
      <p className="text-muted">
        Previous Papers | Notes | Resources
      </p>

      <div className="mt-4">
        <Link to="/login">
          <button className="btn btn-primary m-2 px-4">Login</button>
        </Link>

        <Link to="/register">
          <button className="btn btn-outline-primary m-2 px-4">Register</button>
        </Link>
      </div>

      <div className="row mt-5">
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>📄 Previous Papers</h5>
            <p>Access last year questions easily</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>📚 Notes</h5>
            <p>Get subject-wise notes</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h5>🎥 Resources</h5>
            <p>Video lectures & materials</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;