import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

export function Layout() {
  return (
    <div className="flex flex-col h-full" style={{ position: 'relative' }}>
      <div className="flex-1" style={{ overflow: 'hidden' }}>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
