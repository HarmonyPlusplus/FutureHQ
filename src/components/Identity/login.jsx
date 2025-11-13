import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext/AuthContext";

const Login = () => {
  const { login, loading } = useContext(AuthContext);
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [view, setView] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    const result = await login(username, password);

    if (result.success) {
      navigate("/dashboard", { replace: true });
    } else {
      setError(result.message);
    }
  };

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);


  const handleView = () => {
    setView(!view);
  };

  return (
    <div className="flex justify-center items-center h-screen gap-10 bg-gray-50 max-md:flex-col ">

      <div>
        <h1 className="text-4xl font-bold text-[#00A58E]">FUTUREHQ</h1>
      </div>


      <div className="p-6 bg-white shadow-lg rounded-xl w-[90%] max-w-[400px] max-md:p-4">
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold text-[#00A58E] mb-1.5">Login</h1>

          <input
            type="text"
            value={username}
            placeholder="Username"
            onChange={(e) => setUserName(e.target.value)}
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00A58E]"
          />

          <div className="relative items-center">
            <input
              type={view ? "text" : "password"}
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-[#00A58E]"
            />
            <button
              type="button"
              onClick={handleView}
              className="absolute right-3 top-2 text-gray-500 text-sm hover:text-[#00A58E]"
            >
              {view ? "Hide" : "View"}
            </button>
          </div>


          {error && <p className="text-red-500 text-sm">{error}</p>}


          <button
            type="submit"
            disabled={loading}
            className="bg-[#00A58E] text-white py-2 rounded-md hover:bg-[#008B77] transition-all duration-200"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-[#00A58E] font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
