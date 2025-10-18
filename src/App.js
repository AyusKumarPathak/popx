import React, { useState } from 'react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [user, setUser] = useState(null);

  const navigate = (page, userData = null) => {
    setCurrentPage(page);
    if (userData) setUser(userData);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm h-screen max-h-[687px] bg-white   overflow-hidden">
        {currentPage === 'welcome' && <Welcome navigate={navigate} />}
        {currentPage === 'login' && <Login navigate={navigate} />}
        {currentPage === 'signup' && <Signup navigate={navigate} />}
        {currentPage === 'account' && <Account user={user} />}
      </div>
    </div>
  );
};

const Welcome = ({ navigate }) => {
  return (
    <div className="flex flex-col h-full px-6 py-12 bg-gray-50">
      {/* Top content (logo/text) */}
        <div className="w-full space-y-4 mt-auto">

      {/* Buttons at the bottom */}
       <div className="text-center mb-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to PopX</h1>
        <p className="text-gray-500 text-sm px-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
   
        <button
          onClick={() => navigate('signup')}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-lg transition duration-200 shadow-sm"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate('login')}
          className="w-full bg-purple-200 hover:bg-purple-300 text-purple-700 font-semibold py-4 rounded-lg transition duration-200"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
};


const Login = ({ navigate }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const userData = { 
        name: formData.email.split('@')[0], 
        email: formData.email 
      };
      navigate('account', userData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="flex flex-col h-full px-6 py-12 bg-white">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2 leading-tight">
          Signin to your<br />PopX account
        </h1>
        <p className="text-gray-500 text-sm mt-3">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <div className="relative">
            <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700"
          />
            <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Email Address
            </label>
       
          </div>
       
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        
        <div>
           <div className="relative">
        
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-700"
          />
          <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Password
            </label>
            </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>
        
        <button
          onClick={handleSubmit}
          className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-4 rounded-lg transition duration-200 mt-8"
        >
          Login
        </button>
      </div>
    </div>
  );
};

const Signup = ({ navigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes'
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = 'Full name is required';
    if (!formData.phoneNumber) newErrors.phoneNumber = 'Phone number is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const userData = { 
        name: formData.fullName, 
        email: formData.email 
      };
      navigate('account', userData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="flex flex-col h-[687px] px-6 py-4 bg-white">
      {/* Heading */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800 leading-snug">
          Create your<br />PopX account
        </h1>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col justify-between h-full">
        <div className="space-y-4">
          {/* Full Name */}
          <div className="relative">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Marry Doe"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 peer"
            />
            <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Full Name*
            </label>
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
          </div>

          {/* Phone Number */}
          <div className="relative">
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="9876543210"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 peer"
            />
            <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Phone Number*
            </label>
            {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 peer"
            />
            <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Email Address*
            </label>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 peer"
            />
            <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Password*
            </label>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Company Name */}
          <div className="relative">
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Company Name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 peer"
            />
            <label className="absolute left-3 -top-2.5 bg-white px-1 text-purple-600 text-sm font-medium peer-focus:text-purple-600">
              Company Name
            </label>
          </div>

          {/* Agency */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">Are you an Agency?*</label>
            <div className="flex gap-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                  className="w-5 h-5 text-purple-600"
                />
                <span className="ml-2 text-gray-700">Yes</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                  className="w-5 h-5 text-purple-600"
                />
                <span className="ml-2 text-gray-700">No</span>
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            onClick={handleSubmit}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};

const Account = ({ user }) => {
  const displayUser = user || { name: 'Marry Doe', email: 'Marry@Gmail.Com' };
  
  return (
    <div className="flex flex-col h-full px-6 py-8 bg-white">
      <h1 className="text-xl font-bold text-gray-600 mb-8">Account Settings</h1>
      
      <div className="bg-gray-100 rounded-lg p-6 flex items-start gap-4">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="absolute bottom-0 right-0 w-5 h-5 bg-purple-600 rounded-full border-2 border-white flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </div>
        </div>
        
        <div>
          <h2 className="text-lg font-bold text-gray-800">{displayUser.name}</h2>
          <p className="text-sm text-gray-600">{displayUser.email}</p>
        </div>
      </div>
      
      <div className="mt-6 text-gray-600 text-sm leading-relaxed">
        Lorem Ipsum Dolor Sit Amet. Consectetur Sadipscing Elit. Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat. Sed Diam
      </div>
    </div>
  );
};

export default App;