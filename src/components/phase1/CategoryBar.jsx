const CategoryBar = ({ label, count, total }) => {
  const percentage = (count / total) * 100;

  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-900">{count}</span>
      </div>

      {/* الـ Progress Bar */}
      <div className="w-full mt-7 bg-gray-100 rounded-full h-1.5 overflow-hidden">
        <div 
          className="bg-indigo-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default CategoryBar;