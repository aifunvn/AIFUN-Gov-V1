import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Trang chu', icon: '🏠' },
  { to: '/ho-dan', label: 'Ho dan', icon: '👪' },
  { to: '/phan-anh', label: 'Phan anh', icon: '📢' },
  { to: '/khoan-thu', label: 'Quy thu', icon: '💰' },
  { to: '/them', label: 'Them', icon: '☰' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-1 z-40">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center py-1 px-2 text-xs ${isActive ? 'text-green-600 font-semibold' : 'text-gray-500'}`
          }
        >
          <span className="text-xl">{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
