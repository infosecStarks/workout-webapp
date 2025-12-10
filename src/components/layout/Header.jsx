import { format } from 'date-fns';
import useAppStore from '../../stores/useAppStore';

function Header({ toggleSidebar }) {
  const user = useAppStore((state) => state.user);
  const today = format(new Date(), 'EEEE, MMMM d, yyyy');

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
      {/* Left: Mobile Menu + Date */}
      <div className="flex items-center space-x-4">
        {/* Mobile Hamburger */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden text-primary-navy hover:text-accent-navy"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Date */}
        <div className="hidden sm:block">
          <p className="text-sm text-neutral-gray">Today</p>
          <p className="text-sm font-semibold text-primary-navy">{today}</p>
        </div>
      </div>

      {/* Right: User Info */}
      <div className="flex items-center space-x-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-primary-navy">{user.name}</p>
          <p className="text-xs text-neutral-gray">
            Goal: {user.weight}kg → {user.goalWeight}kg
          </p>
        </div>
        <div className="w-10 h-10 rounded-full bg-accent-navy text-white flex items-center justify-center font-bold">
          {user.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}

export default Header;
