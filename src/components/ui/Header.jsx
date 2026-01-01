import { useState, useEffect, useRef } from 'react';
import Notification from "./notification/Notification";
import Button from './Button';
import { useLocation } from 'react-router-dom';

const Header = ({open, setOpen}) => {
    const location = useLocation();
    const pathNames = location.pathname;
    const [count, setCount] = useState(3);
    const [showNotifications, setShowNotifications] = useState(false);
    const notificationRef = useRef(null);

    // Close notifications when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    console.log(pathNames);

  return (
    <header className='px-5 mb-5'>
    <svg className='hidden' xmlns="http://www.w3.org/2000/svg">
        <symbol id='notification-icon' width="24" height="24" fill="currentColor"><path d="M19 12.59V10c0-3.22-2.18-5.93-5.14-6.74C13.57 2.52 12.85 2 12 2s-1.56.52-1.86 1.26C7.18 4.08 5 6.79 5 10v2.59L3.29 14.3a1 1 0 0 0-.29.71v2c0 .55.45 1 1 1h16c.55 0 1-.45 1-1v-2c0-.27-.11-.52-.29-.71zM19 16H5v-.59l1.71-1.71a1 1 0 0 0 .29-.71v-3c0-2.76 2.24-5 5-5s5 2.24 5 5v3c0 .27.11.52.29.71L19 15.41zm-4.18 4H9.18c.41 1.17 1.51 2 2.82 2s2.41-.83 2.82-2"/></symbol>
        {/* hamburger-icon */}
        <symbol id='hamburger-icon' fill="currentColor" viewBox="0 0 24 24"><path d="M3 5h18v2H3zM3 11h18v2H3zM3 17h18v2H3z"/></symbol>
    </svg>

    <div className='flex items-center justify-between'>
        {/* Chap tomondagi hamburger button */}
        <div className="flex-1 flex items-center gap-5 ">
            {!open && (
                <button className="lg:hidden" onClick={() => setOpen(prev => !prev)}>
                    <svg className="w-6 h-6 text-gray-600">
                        <use href='#hamburger-icon'/>
                    </svg>
                </button>
            )}

            {(pathNames.includes("teachers") || pathNames.includes("students")) && (
  <Button>
    <button className="px-3.5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white active:bg-blue-400 rounded-sm font-semibold">
      Add Teachers
    </button>
  </Button>
)}
        </div>

        {/* O'ng tomondagi notification va log out buttonlari */}
        <div className="flex items-center gap-6">
            <div className="relative" ref={notificationRef}>
                <Button>
                    <button
                    className='relative inline-block cursor-pointer p-1.5 rounded-full hover:bg-gray-100 transition-colors'
                    onClick={() => setShowNotifications(prev => !prev)}
                >
                    <svg className='w-6 h-6 fill-current text-gray-700 hover:text-blue-400'>
                        <use href='#notification-icon'/>
                    </svg>
                    {count > 0 && (
                        <span className='absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue-500 font-medium text-white text-xs flex items-center justify-center'>
                            {count}
                        </span>
                    )}
                </button>
                </Button>
                {showNotifications && <Notification onClose={() => setShowNotifications(false)} />}
            </div>
            <button className='py-1 px-1.5 text-sm rounded-sm font-semibold bg-blue-400 text-white hover:bg-blue-500 active:bg-blue-400 cursor-pointer'>
                Log out
            </button>
            <Button/>
        </div>
    </div>
    </header>
  )
}

export default Header