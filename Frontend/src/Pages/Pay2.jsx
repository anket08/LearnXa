import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Pay2 = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { course } = location.state || {};

  const [userId, setUserId] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('student');
    if (stored) {
      const parsed = JSON.parse(stored);
      setUserId(parsed.studentId);
    } else {
      alert('Please log in first.');
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    if (!course) {
      navigate('/');
    }
  }, [course, navigate]);

  if (!course) return null;

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert('Please fill in all fields.');
      return;
    }

    setProcessing(true);

    const paymentData = {
      courseId: Number(course.courseId),
      userId: Number(userId),
      teacherName: course.teacherName || '',
      amount: Number(course.fees),
      payerName: name.trim(),
      payerEmail: email.trim(),
      paymentMethod: 'Razorpay', // Explicitly set for Razorpay
    };

    try {
      await axios.post('http://localhost:8080/payment/confirm', paymentData, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      });
      alert(`Payment successful for ${course.courseName} via Razorpay!`);
      navigate(`/mycourse/${userId}`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black bg-opacity-80">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 font-sans relative">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg"
          alt="Razorpay"
          className="h-6 mb-4"
        />

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Complete your payment</h2>
        <p className="text-sm text-gray-500 mb-4">Pay securely using Razorpay</p>

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Course</span>
            <span className="font-medium text-gray-800">{course.courseName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Teacher</span>
            <span className="text-gray-800">{course.teacherName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Amount</span>
            <span className="text-gray-800 font-semibold">₹{course.fees}</span>
          </div>
        </div>

        <form onSubmit={handlePayment} className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2 border rounded-md text-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={processing}
            required
            autoComplete="name"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-2 border rounded-md text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={processing}
            required
            autoComplete="email"
          />

          <button
            type="submit"
            className={`w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 text-sm font-medium ${
              processing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={processing}
          >
            {processing ? 'Processing...' : `Pay ₹${course.fees}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Pay2;