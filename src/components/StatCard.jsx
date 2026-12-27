const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="mt-2 text-3xl font-extrabold text-[#183B35]">{value}</h2>
      </div>

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
      >
        <Icon size={28} />
      </div>
    </div>
  );
};

export default StatCard;
