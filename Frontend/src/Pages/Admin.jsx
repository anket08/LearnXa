// File: Admin.jsx
import React from 'react';
import { FaUser, FaTachometerAlt, FaSignOutAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Import Link

function Admin (){
const handleLogout = () => {
    axios.post('http://localhost:8080/auth/logout', {}, { withCredentials: true })
      .then(() => {
        localStorage.removeItem('teacher');
        window.location.href = '/'; // or use navigate('/login') if you're using react-router
      })}
  

  return (
    <div className="flex h-screen bg-gray-800">
     
       <div className="flex flex-col items-center justify-between bg-gray-900 w-64 p-6 shadow-lg">
        <div>
          <h1 className="text-3xl font-bold text-white mb-10">Admin Panel</h1>
          <nav>
            <ul>
              <li className="mb-4">
                <Link to="/admin-dashboard" className="flex items-center text-gray-300 hover:text-white transition duration-300">
                  <FaTachometerAlt className="mr-3 text-xl" />
                  Dashboard
                </Link>
              </li>
              <li className="mb-4">
                <Link to="/studentadmin" className="flex items-center text-gray-300 hover:text-white transition duration-300">
                  <FaUser className="mr-3 text-xl" />
                  Manage Students
                </Link>
              </li>
              <li className="mb-4">
                <Link to="/teacheradmin" className="flex items-center text-gray-300 hover:text-white transition duration-300">
                  <FaUser className="mr-3 text-xl" />
                  Manage Teachers
                </Link>
              </li>
              <li className="mb-4">
                <Link to="/courseadmin" className="flex items-center text-gray-300 hover:text-white transition duration-300">
                  <FaUser className="mr-3 text-xl" /> {/* You might want a different icon for courses */}
                  Manage Courses
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <Link to="/" >
        <button
          className="flex items-center text-red-400 hover:text-red-600 transition duration-300 mb-4"
        >
          <FaSignOutAlt className="mr-3 text-xl" />
          Logout
        </button></Link>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-10 bg-gray-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Manage Students */}
          <Link to="/studentadmin" className="block"> {/* Wrap with Link */}
            <div className="bg-gradient-to-r from-pink-400 to-pink-600 text-white rounded-xl p-6 shadow-md transform transition-transform duration-300 hover:scale-105 cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Manage</h2>
              <p className="text-3xl font-bold">STUDENTS</p>
            </div>
          </Link>

          {/* Manage Teachers */}
          <Link to="/teacheradmin" className="block"> {/* Wrap with Link */}
            <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-xl p-6 shadow-md transform transition-transform duration-300 hover:scale-105 cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Manage</h2>
              <p className="text-3xl font-bold">TEACHERS</p>
            </div>
          </Link>

          {/* Manage Courses */}
          <Link to="/courseadmin" className="block"> {/* Wrap with Link */}
            <div className="bg-gradient-to-r from-green-400 to-green-600 text-white rounded-xl p-6 shadow-md transform transition-transform duration-300 hover:scale-105 cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Manage</h2>
              <p className="text-3xl font-bold">Courses</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Admin;