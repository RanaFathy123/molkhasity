import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

function App() {
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("الرئيسية");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleAddSummary = () => {
    setActivePage("إضافة ملخص");
  };

  const handleStudentClick = (student) => {
    console.log("الطالب المختار:", student);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:mr-72">
        <Navbar
          search={search}
          setSearch={setSearch}
          openSidebar={() => setSidebarOpen(true)}
        />

        {activePage === "الرئيسية" ? (
          <Dashboard
            search={search}
            onAddSummary={handleAddSummary}
            onStudentClick={handleStudentClick}
          />
        ) : (
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-[#183B35]">{activePage}</h2>
            <p className="mt-3 text-gray-500">
              سنقوم بإنشاء هذه الصفحة في المرحلة التالية.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
