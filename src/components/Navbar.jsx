import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-red-600 shadow z-50">
  <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
    <Link to="/" className="font-extrabold text-2xl text-yellow-400">
      HCM202
    </Link>
    <div className="space-x-6">
      <Link to="/" className="text-white hover:text-yellow-300 font-medium transition-colors">
        Trang chủ
      </Link>
      <Link to="/lesson" className="text-white hover:text-yellow-300 font-medium transition-colors">
        Bài học
      </Link>
    </div>
  </div>
</nav>
  );
}
