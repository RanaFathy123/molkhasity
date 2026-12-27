import { FileText, Download, Eye, Heart, CalendarDays } from "lucide-react";

const SummaryCard = ({ summary, onFavorite }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative flex h-36 items-center justify-center bg-[#F1EBDD]">
        <FileText size={65} className="text-[#B58A43]" />

        <span className="absolute right-3 top-3 rounded-md bg-[#C49A52] px-3 py-1 text-xs font-bold text-white">
          PDF
        </span>
      </div>

      <div className="p-4">
        <span className="text-xs font-semibold text-[#B58A43]">
          {summary.category}
        </span>

        <h3 className="mt-2 line-clamp-1 font-bold text-[#183B35]">
          {summary.title}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          أضيف بواسطة: {summary.student}
        </p>

        <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
          <CalendarDays size={15} />
          {summary.date}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
          <button className="flex items-center gap-1 text-sm font-semibold text-[#183B35] hover:text-[#C49A52]">
            <Eye size={17} />
            التفاصيل
          </button>

          <button className="rounded-lg bg-[#183B35] p-2 text-white hover:bg-[#24594F]">
            <Download size={17} />
          </button>

          <button
            onClick={() => onFavorite(summary.id)}
            className="rounded-lg p-2 text-gray-400 hover:text-red-500"
            aria-label="إضافة إلى المفضلة"
          >
            <Heart size={19} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
