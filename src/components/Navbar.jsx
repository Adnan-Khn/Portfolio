import { ArrowUpRight, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-6 md:px-10 py-6 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="#home"
          className="nav-item group flex items-center gap-3"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#39FF88]/40 text-sm font-semibold text-[#39FF88]">
            AD
          </span>
          <span className="hidden text-sm tracking-wide text-white sm:block">
            Adnan Khan
          </span>
        </a>

        <div className="nav-item hidden items-center gap-8 md:flex">
          <a
            href="#work"
            className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
          >
            Work
          </a>
          <a
            href="#about"
            className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
          >
            Contact
          </a>
          <a
            href="#lets-talk"
            className="group flex items-center gap-1 rounded-full border border-zinc-700 px-4 py-2 text-sm text-white transition-all duration-300 hover:border-[#39FF88] hover:text-[#39FF88]"
          >
            Let's talk
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
        <button className="nav-item flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 text-zinc-300 md:hidden">
          <Menu size={19} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;