import { Outlet } from 'react-router';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export default function PublicLayout() {
  return (
    <div className="public-layout">
      <Navbar />

      <main className="public-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
