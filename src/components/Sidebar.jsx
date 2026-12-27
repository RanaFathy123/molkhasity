import {
  House,
  Users,
  Files,
  PlusCircle,
  Heart,
  UserRound,
  LogOut,
  BookOpen,
  X,
} from "lucide-react";

const Sidebar = ({ activePage, setActivePage, isOpen, closeSidebar }) => {
  const menuItems = [
    { name: "الرئيسية", icon: House },
    { name: "زملاؤنا", icon: Users },
    { name: "جميع الملخصات", icon: Files },
    { name: "إضافة ملخص", icon: PlusCircle },
    { name: "المفضلة", icon: Heart },
    { name: "صفحتي الشخصية", icon: UserRound },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed right-0 top-0 z-50 flex h-screen w-72
          flex-col bg-[#183B35] px-5 py-6 text-white
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C49A52]">
              <BookOpen size={27} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold">ملخصاتي</h1>
              <p className="text-xs text-emerald-100">مساحة تجمعنا للمعرفة</p>
            </div>
          </div>

          <button onClick={closeSidebar} className="lg:hidden">
            <X />
          </button>
        </div>

        <p className="mb-4 text-xs text-emerald-200">القائمة الرئيسية</p>

        <nav className="flex flex-1 flex-col gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  closeSidebar();
                }}
                className={`
                  flex items-center gap-4 rounded-xl px-4 py-3
                  text-right transition
                  ${
                    active
                      ? "bg-[#C49A52] font-bold text-white shadow-lg"
                      : "text-emerald-50 hover:bg-white/10"
                  }
                `}
              >
                <Icon size={21} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-white/20 pt-5">
          <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-emerald-50 hover:bg-white/10">
            <LogOut size={21} />
            تسجيل الخروج
          </button>

          <div className="mt-8 text-center">
            <p className="text-lg font-bold text-[#E9C982]">معاً نحقق التميز</p>
            <BookOpen size={65} className="mx-auto mt-3 text-[#C49A52]" />
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
