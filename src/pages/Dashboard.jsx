import { useMemo, useState } from "react";
import {
  BookOpen,
  Users,
  FileText,
  Plus,
  Search,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import { students, summaries } from "../data/dummyData";
import StatCard from "../components/StatCard";
import StudentCard from "../components/StudentCard";
import SummaryCard from "../components/SummaryCard";

const Dashboard = ({ search, onAddSummary, onStudentClick }) => {
  const [favorites, setFavorites] = useState([]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => student.name.includes(search));
  }, [search]);

  const filteredSummaries = useMemo(() => {
    return summaries.filter((summary) =>
      `${summary.title} ${summary.student} ${summary.category}`.includes(
        search,
      ),
    );
  }, [search]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <main className="space-y-8 p-4 md:p-8">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#102F29] via-[#183B35] to-[#315B4E] p-7 text-white md:p-12">
        <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/5" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 flex items-center gap-2 text-[#E9C982]">
            <Sparkles size={22} />
            <span className="text-sm">مساحة تجمعنا للمعرفة</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-relaxed md:text-5xl">
            مرحباً بك في ملخصاتي
          </h1>

          <p className="mt-3 text-sm leading-8 text-emerald-100 md:text-lg">
            كل ملخصاتنا في مكان واحد، شارك معرفتك واستفد من ملخصات زملائك.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onAddSummary}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#C49A52] px-6 py-3 font-bold text-white transition hover:bg-[#D3AB67]"
            >
              <Plus size={20} />
              أضف ملخصاً جديداً
            </button>

            <button
              onClick={() =>
                document.getElementById("summaries")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"
            >
              تصفح الملخصات
            </button>
          </div>
        </div>

        <div className="absolute left-8 top-1/2 hidden -translate-y-1/2 opacity-20 md:block">
          <BookOpen size={190} />
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="عدد الطلاب المشاركين"
          value={students.length}
          icon={Users}
          color="bg-amber-100 text-amber-700"
        />

        <StatCard
          title="إجمالي الملخصات"
          value={summaries.length}
          icon={FileText}
          color="bg-emerald-100 text-emerald-700"
        />

        <StatCard
          title="المواد الدراسية"
          value="8"
          icon={BookOpen}
          color="bg-violet-100 text-violet-700"
        />
      </section>

      {/* Students */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#183B35] md:text-2xl">
              زملاؤنا المشاركون
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              تعرف على زملائك وتصفح ملخصاتهم
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm font-bold text-[#B58A43]">
            عرض الكل
            <ArrowLeft size={17} />
          </button>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onClick={onStudentClick}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-white p-6 text-center text-gray-500">
            لا يوجد طلاب بهذا الاسم.
          </p>
        )}
      </section>

      {/* Summaries */}
      <section id="summaries" className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#183B35] md:text-2xl">
              أحدث الملخصات
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              آخر الملخصات التي شاركها زملاؤك
            </p>
          </div>

          <button className="flex items-center gap-1 text-sm font-bold text-[#B58A43]">
            المزيد
            <ArrowLeft size={17} />
          </button>
        </div>

        {filteredSummaries.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredSummaries.map((summary) => (
              <SummaryCard
                key={summary.id}
                summary={summary}
                onFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-white p-6 text-center text-gray-500">
            لا توجد ملخصات مطابقة للبحث.
          </p>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
        ملخصاتي © 2026 - معاً نتعلم ونشارك المعرفة
      </footer>
    </main>
  );
};

export default Dashboard;
