import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../AuthContext/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const { signup, loading } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [view, setView] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const result = await signup(email, username, password);
    if (result.success) {
      navigate('/');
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

  const handleView = () => setView(!view);

  return (
    <div className="flex justify-center items-center h-screen gap-10 bg-gray-50 px-3 max-md:flex-col max-md:px-2">
      <div>
        <h1 className="text-4xl font-bold text-[#00A58E]">FUTUREHQ</h1>
      </div>

      <div className="p-6 bg-white shadow-lg rounded-xl w-full max-w-[400px] max-md:p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 py-6">
          <h2 className="text-2xl font-bold text-[#00A58E] mb-1.5">Sign Up</h2>

          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00A58E]"
          />

          <input
            type="text"
            value={username}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00A58E]"
          />

          <div className="relative">
            <input
              type={view ? 'text' : 'password'}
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
              {view ? 'Hide' : 'View'}
            </button>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#00A58E] text-white rounded-md p-2 hover:bg-[#008f7e] transition-all duration-200"
          >
            {loading ? 'Signing Up...' : 'Sign Up'}
          </button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/" className="text-[#00A58E] font-medium hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
