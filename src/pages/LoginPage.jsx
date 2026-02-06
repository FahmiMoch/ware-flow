import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox } from '@fortawesome/free-solid-svg-icons';
import { faGoogle, faApple } from '@fortawesome/free-brands-svg-icons';
import WarehouseImage from '../assets/Warehouse-Logistics.webp'; // pastikan path sesuai

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg flex overflow-hidden h-[600px] md:h-[700px]">
        {/* Left Logo Section with Background Image */}
        <div
          className="w-1/2 flex flex-col items-center justify-center p-12 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${WarehouseImage})` }}
        >
          {/* Content di atas gambar */}
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white p-4 rounded-xl mb-6">
              <FontAwesomeIcon icon={faBox} className="h-16 w-16 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 text-center drop-shadow-[0_0_2px_#1D4ED8]">
              WareFlow
            </h1>
            <p className="text-white text-lg text-center drop-shadow-[0_0_2px_#1D4ED8]">
              Warehouse Management System
            </p>
          </div>
        </div>

        {/* Right Login Form Section */}
        <div className="w-1/2 p-12 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-sm"
            >
              Login
            </button>
          </form>

          {/* Social Login Buttons */}
          <div className="mt-6 space-y-4">
            <button className="w-full flex items-center justify-center py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <FontAwesomeIcon icon={faGoogle} className="mr-2 text-red-500" />
              Login with Google
            </button>
            <button className="w-full flex items-center justify-center py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
              <FontAwesomeIcon icon={faApple} className="mr-2 text-gray-900" />
              Login with Apple
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Demo: Use any email and password
          </p>
        </div>
      </div>
    </div>
  );
}
