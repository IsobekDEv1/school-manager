import { NavLink } from "react-router-dom";
import Profile from "./Profile";

const SideBar = ({setOpen, open}) => {
  return (
    <div className={`fixed lg:static z-50 w-60 pt-5 bg-[#152259] flex flex-col items-center text-center min-h-screen transition-all duration-300 ease-in-out transform ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      {/* SVG ICONS */}
      <svg style={{ display: "none" }} xmlns="http://www.w3.org/2000/svg">
        {/* home */}
        <symbol id="mini-home" viewBox="0 0 16 16" fill="none">
          <path
            d="M14.6668 7.00003C14.6668 6.19336 14.1268 5.16003 13.4668 4.70003L9.34683 1.81336C8.4135 1.16003 6.9135 1.19336 6.0135 1.89336L2.42016 4.69336C1.82016 5.16003 1.3335 6.15336 1.3335 6.90669V11.8467C1.3335 13.3934 2.5935 14.66 4.14016 14.66H11.8602C13.4068 14.66 14.6668 13.3934 14.6668 11.8534V9.78669"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 11.9933V9.99329"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        {/* book */}
        <symbol id="icon-book" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M21 3h-7c-.77 0-1.47.3-2 .78-.53-.48-1.23-.78-2-.78H3c-.55 0-1 .45-1 1v15c0 .55.45 1 1 1h5.76c.53 0 1.04.21 1.41.59l1.12 1.12c.09.08.18.15.29.2.12.05.25.08.38.08s.26-.03.38-.08c.11-.05.21-.12.29-.2l1.12-1.12c.37-.37.89-.59 1.41-.59h5.76c.55 0 1-.45 1-1V4c0-.55-.45-1-1-1Z"
          />
        </symbol>
      </svg>
      {/* PROFILE */}
    <div className="mb-4 border-b-2 pb-7 border-[#2a3a6b] w-full px-4">
      <Profile />
    </div>
      {/* CLOSE BUTTON - Only show on mobile */}
      <button onClick={() => setOpen(false)} className="lg:hidden absolute top-3 right-3">
        <i className="bx bx-x text-white text-2xl"></i>
      </button>
    {/* MENU */}
    <ul className="flex flex-col gap-2 w-full px-3">
      <li >
        <NavLink
          to="/dashboard"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <svg width={16} height={16}>
            <use href="#mini-home" />
          </svg>
          <span className="flex-1 text-left">Dashboard</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/teachers"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <svg width={16} height={16}>
            <use href="#mini-home" />
          </svg>
          <span className="flex-1 text-left">Teachers</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/students"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <i className="bx bx-education text-lg"></i>
          <span className="flex-1 text-left">Students / Classes</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/grades"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <svg width={16} height={16}>
            <use href="#icon-book" />
          </svg>
          <span className="flex-1 text-left">Baxolar / Grades</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/billing"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <i className='bx  bx-parent-child text-base'></i>
          <span className="flex-1 text-left">Parents</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/settings"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <i className="bx bx-cog text-base"></i>
          <span className="flex-1 text-left">Settings & Profile</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/exams"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <i className="bx bx-bar-chart-square"></i>
          <span className="flex-1 text-left">Exams</span>
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/features"
          className={({isActive}) => `navLink py-2.5 px-4 rounded-sm flex items-center gap-4 text-white font-semibold text-[14px] ${isActive ? 'bg-[#1e2f5a]' : 'hover:bg-[#1e2f5a]'}`}
          onClick={() => window.innerWidth < 768 && setOpen(false)}
        >
          <i className="bx bx-star"></i>
          <span className="flex-1 text-left">Features</span>
          <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">NEW</span>
        </NavLink>
      </li>
    </ul>

    {/* Support Button - Only show on mobile */}
    <div className="md:hidden fixed bottom-6 right-6">
      <button className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg">
        <i className="bx bx-support text-2xl"></i>
      </button>
    </div>
    </div>
  );
};

export default SideBar;
