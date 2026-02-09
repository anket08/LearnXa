import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CourseControlPanel = () => {
  const [courses, setCourses] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const navigate = useNavigate();
  const dropdownRefs = useRef({});

  const teacherData = JSON.parse(localStorage.getItem('teacher'));
  const teacherId = teacherData?.teacherId;

  useEffect(() => {
    if (!teacherId) return;
    axios
      .get(`http://localhost:8080/courset/teacher/${teacherId}`, { withCredentials: true })
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err));
  }, [teacherId]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      const isOutside = Object.values(dropdownRefs.current).every(
        (ref) => ref && !ref.contains(e.target)
      );
      if (isOutside) setDropdownOpen(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleUploadClick = (courseId) => {
    navigate(`/upload/${courseId}`);
    setDropdownOpen(null);
  };

  const handleViewStudentsClick = (courseId) => {
    navigate('/coursestudents', { state: { courseId } });
    setDropdownOpen(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-gray-800 text-gray-200 p-5"> {/* Main black background div */}
      <div className="max-w-4xl mx-auto py-5">
        <h1
          className="text-center mb-8 text-4xl font-extrabold"
          style={{ color: '#00ffea', textShadow: '0 0 8px #00ffea' }}
        >
          🎓 Your Added Courses
        </h1>

        {courses.length === 0 ? (
          <p className="text-center text-gray-400">No courses uploaded yet.</p>
        ) : (
          courses.map((course) => (
            <div
              key={course.courseId}
              className="bg-gray-900 min-w-5xl rounded-lg mb-8 p-6 flex items-start relative shadow-lg shadow-cyan-500/20"
            >
              <img
                src={`http://localhost:8080/courset/image/${course.courseId}`}
                alt={course.courseName}
                className="w-48 h-36 object-cover rounded-md mr-6 border-2 border-cyan-400"
              />
              <div className="flex-1">
                <h2
                  className="mt-0 mb-3 text-2xl font-bold"
                  style={{
                    background: 'linear-gradient(to right, #00f0ff, #ff00f0)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Course Name: {course.courseName}
                </h2>
                <p className="text-gray-300 mb-2">Description: {course.description}</p>
                <p className="text-gray-300 mb-2">
                  <strong className="text-cyan-300">Duration:</strong> {course.duration}
                </p>
                <p className="text-gray-300">
                  <strong className="text-cyan-300">Fees:</strong> ₹{course.fees}
                </p>
              </div>

              <div
                className="absolute top-4 right-4 z-10"
                ref={(el) => (dropdownRefs.current[course.courseId] = el)}
              >
                <button
                  onClick={() =>
                    setDropdownOpen((prev) => (prev === course.courseId ? null : course.courseId))
                  }
                  className="bg-transparent border-2 border-white rounded-md text-white text-2xl px-3 py-1 cursor-pointer hover:bg-gray-700 transition-colors"
                >
                  ⋮
                </button>

                {dropdownOpen === course.courseId && (
                  <div className="absolute top-10 right-0 bg-gray-700 rounded-md shadow-xl flex flex-col w-40">
                    <div
                      onClick={() => handleUploadClick(course.courseId)}
                      className="p-3 text-sm border-b border-gray-600 cursor-pointer text-cyan-400 hover:bg-gray-600 transition-colors"
                    >
                      Upload Details
                    </div>
                    <div
                      onClick={() => handleViewStudentsClick(course.courseId)}
                      className="p-3 text-sm cursor-pointer text-cyan-400 hover:bg-gray-600 transition-colors"
                    >
                      View Student Details
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseControlPanel;