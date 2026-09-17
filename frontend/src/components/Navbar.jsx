import { LuHouse, LuUser, LuAward, LuCode, LuBriefcase, LuMail } from "react-icons/lu";

const Navbar = () => {
  return (
    <nav className="min-h-[90px] flex items-center px-4 md:px-8 border-b border-[#353533] bg-bg">
      <div className="w-full flex flex-col md:flex-row items-center md:justify-evenly gap-3 md:gap-0 py-3 md:py-0">

        <div className="flex flex-col text-center md:text-start font-satisfy">
          <h1 className="text-lg md:text-4xl font-bold bg-gradient-to-r from-[#8f00ff] to-[#ff7927] bg-clip-text text-transparent p-1">
            Thierry Teixeira
          </h1>
        </div>

        <div className="flex items-center rounded-3xl border border-[#1f1d1f] bg-[#110f10] p-2 gap-1 font-inter overflow-x-auto max-w-full">
          <a href="#home" className="flex items-center px-2 md:px-4 py-2 text-[#b5b6b6] hover:text-white no-underline">
            <LuHouse /> <span className="hidden md:inline ml-2">Home</span>
          </a>
          <a href="#about" className="flex items-center px-2 md:px-4 py-2 text-[#b5b6b6] hover:text-white no-underline">
            <LuUser /> <span className="hidden md:inline ml-2">About</span>
          </a>
          <a href="#experience" className="flex items-center px-2 md:px-4 py-2 text-[#b5b6b6] hover:text-white no-underline">
            <LuAward /> <span className="hidden md:inline ml-2">Experience</span>
          </a>
          <a href="#skills" className="flex items-center px-2 md:px-4 py-2 text-[#b5b6b6] hover:text-white no-underline">
            <LuCode /> <span className="hidden md:inline ml-2">Skills</span>
          </a>
          <a href="#projects" className="flex items-center px-2 md:px-4 py-2 text-[#b5b6b6] hover:text-white no-underline">
            <LuBriefcase /> <span className="hidden md:inline ml-2">Projects</span>
          </a>
          <a href="#contact" className="flex items-center px-2 md:px-4 py-2 text-[#b5b6b6] hover:text-white no-underline">
            <LuMail /> <span className="hidden md:inline ml-2">Contact</span>
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar;