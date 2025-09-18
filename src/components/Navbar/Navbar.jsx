import { ShoppingCart, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Left side: Logo + Mobile Menu */}
          <div className="flex items-center gap-4">
            <button className="p-2 lg:hidden">
              <Menu size={24} className="text-gray-700" />
            </button>
            <a href="#" className="text-2xl font-bold text-blue-600 tracking-wide">
              E-Comm
            </a>
          </div>

          {/* Center: Navigation */}
          <nav className="hidden lg:flex gap-12">
            <a
              href="#"
              className="text-sm font-medium text-blue-600 border-b-2 border-blue-600 pb-1"
            >
              HOME
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:border-blue-600 border-b-2 border-transparent pb-1"
            >
              BAG
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:border-blue-600 border-b-2 border-transparent pb-1"
            >
              SNEAKERS
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:border-blue-600 border-b-2 border-transparent pb-1"
            >
              BELT
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:border-blue-600 border-b-2 border-transparent pb-1"
            >
              CONTACT
            </a>
          </nav>

          {/* Right side: Cart */}
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <ShoppingCart className="h-6 w-6" />
              <span className="text-sm font-medium">0.00</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
