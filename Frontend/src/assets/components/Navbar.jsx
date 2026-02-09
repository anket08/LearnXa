import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // Import useLocation
import { FaUserCircle } from "react-icons/fa";
import "./Navbar.css";
import logo from '../../assets/small.jpg'; 

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get the current location object
  const path = location.pathname; // Extract the pathname

  // Exact match routes where Navbar should be hidden
  const hideExactRoutes = [
    "/", "/login", "/signup", "/forgot-password",
    "/update-password", "/verify-otp",
    "/admin", "/studentadmin", "/teacheradmin", "/courseadmin",
    "/teacherpanel", "/teacherprofile", "/courseupload", "/viewcourse","/generate-assignment"
  ];

  // Prefix match routes where Navbar should be hidden
  const hidePrefixRoutes = [
    "/admin", // Matches /admin, /admin/student, /admin/teacher, /admin/course
    "/teacher", // Matches /teacherpanel, /teacherprofile, etc.
    "/upload" // Matches /upload, /upload/someCourseId
  ];

  // Determine if Navbar should be hidden
  const shouldHideNavbar =
    hideExactRoutes.includes(path) ||
    hidePrefixRoutes.some(route => path.startsWith(route));

  // If shouldHideNavbar is true, return null to not render the Navbar
  if (shouldHideNavbar) {
    return null;
  }

  const handleProfileClick = () => {
    const studentDataStr = localStorage.getItem("student");
    if (studentDataStr) {
      try {
        const studentData = JSON.parse(studentDataStr);
        const studentId = studentData.studentId;
        if (studentId) {
          navigate(`/student/${studentId}`);
          return;
        }
      } catch (err) {
        console.error("Error parsing student data from localStorage", err);
      }
    }
    navigate("/home");
  };


  return (
    <div className="navbar">
      <div className="navbar-logo">
        <Link to="/">
          <img src={logo} alt="Logo" className="h-15 w-auto" />
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/showcourse">Courses</Link>
       
        <Link to="/contact">Contact</Link>
      </div>
      <div
        className="profile-icon"
        onClick={handleProfileClick}
        style={{ cursor: "pointer" }}
        title="Profile"
      >
        <FaUserCircle size={30} color="#fff" />
      </div>
    </div>
  );
};

export default Navbar;