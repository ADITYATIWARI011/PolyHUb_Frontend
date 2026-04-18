import { Link } from "react-router-dom";

function navbar() {
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <h4 className="text-white">Study Hub</h4>

      <div>
        <Link to="/" className="btn btn-outline-light mx-2">Home</Link>

        {isLoggedIn ? (
          <button onClick={handleLogout} className="btn btn-danger">
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn btn-outline-light">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default navbar;