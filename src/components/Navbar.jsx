import { Search, Menu, Bell, UserRound } from "lucide-react";

const Navbar = ({ search, setSearch, openSidebar }) => {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-gray-100 bg-white/90 px-4 backdrop-blur-md md:px-8">
      <button
        onClick={openSidebar}
        className="rounded-lg bg-[#183B35] p-2 text-white lg:hidden"
      >
        <Menu />
      </button>

      <div className="relative w-full max-w-lg">
        <Search
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن طالب أو ملخص..."
          className="h-12 w-full rounded-full border border-gray-200 bg-[#F8F7F2] pr-12 pl-4 text-sm outline-none transition focus:border-[#C49A52] focus:bg-white"
        />
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button className="relative rounded-full bg-[#F8F7F2] p-3 text-[#183B35]">
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-[#183B35] text-white">
          <UserRound size={22} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
