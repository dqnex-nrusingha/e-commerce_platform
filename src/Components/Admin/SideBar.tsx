import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiPlus,
  FiList,
  FiHome,
  FiUsers,
  FiSettings,
  FiMenu,
  FiX,
} from 'react-icons/fi';

const SideBar: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 1024);

  // Handle screen resizing
  useEffect(() => {
    const handleResize = () => {
      const isNowMobile = window.innerWidth < 1024;
      setIsMobile(isNowMobile);
      setIsOpen(!isNowMobile);
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // initialize on mount

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle clicking outside of sidebar on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById('sidebar');
      const burgerButton = document.getElementById('burger-button');
      if (
        isOpen &&
        sidebar &&
        !sidebar.contains(event.target as Node) &&
        burgerButton &&
        !burgerButton.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <>
      {/* Mobile Burger Button */}
      {isMobile && (
        <button
          id="burger-button"
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-4 left-4 z-40 p-2 rounded-md bg-gray-800 text-white lg:hidden"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      )}

      {/* Sidebar */}
      <div
        id="sidebar"
        className={`fixed min-w-[260px] lg:relative z-30 w-64 min-h-screen bg-gray-800 text-white overflow-y-auto transition-all duration-300 ease-in-out
          ${isOpen ? 'left-0' : '-left-72'} lg:left-0`}
      >
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="Back to home"
          >
            <FiHome className="text-lg" />
          </button>
        </div>

        <nav className="p-4">
          {/* Dashboard Home */}
          <NavLink
            to="/admin/dashboard"
            onClick={() => isMobile && setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg mb-2 transition-colors ${
                isActive ? 'bg-blue-600' : 'hover:bg-gray-700'
              }`
            }
          >
            <FiHome className="mr-3" />
            Dashboard
          </NavLink>

          {/* Stamp Management Section */}
          <div className="mb-6">
            <h2 className="text-sm uppercase font-semibold text-gray-400 mb-2 px-3">
              Stamp Management
            </h2>

            <NavLink
              to="/admin/addstamp"
              onClick={() => isMobile && setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center p-3 rounded-lg mb-1 transition-colors ${
                  isActive ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`
              }
            >
              <FiPlus className="mr-3" />
              Add New Stamp
            </NavLink>

            <NavLink
              to="/admin/stamps"
              onClick={() => isMobile && setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center p-3 rounded-lg mb-1 transition-colors ${
                  isActive ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`
              }
            >
              <FiList className="mr-3" />
              All Stamps
            </NavLink>
          </div>

          {/* User Management Section */}
          <div className="mb-6">
            <h2 className="text-sm uppercase font-semibold text-gray-400 mb-2 px-3">
              User Management
            </h2>
            <NavLink
              to="/admin/users"
              onClick={() => isMobile && setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center p-3 rounded-lg mb-1 transition-colors ${
                  isActive ? 'bg-blue-600' : 'hover:bg-gray-700'
                }`
              }
            >
              <FiUsers className="mr-3" />
              Manage Users
            </NavLink>
          </div>

          {/* Settings */}
          <NavLink
            to="/admin/settings"
            onClick={() => isMobile && setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center p-3 rounded-lg transition-colors ${
                isActive ? 'bg-blue-600' : 'hover:bg-gray-700'
              }`
            }
          >
            <FiSettings className="mr-3" />
            Settings
          </NavLink>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-[rgba(0,0,0,0.1)] bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default SideBar;
