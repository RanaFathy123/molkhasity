import { UserRound, ArrowLeft } from "lucide-react";

const StudentCard = ({ student, onClick }) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-2xl font-bold ${student.color}`}
        >
          {student.avatar}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-bold text-[#183B35]">{student.name}</h3>
          <p className="mt-1 text-sm text-gray-500">{student.count} ملخصات</p>
        </div>
      </div>

      <button
        onClick={() => onClick(student)}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#183B35] py-3 text-sm font-semibold text-white transition hover:bg-[#24594F]"
      >
        عرض صفحة الطالب
        <ArrowLeft size={17} />
      </button>
    </div>
  );
};

export default StudentCard;
