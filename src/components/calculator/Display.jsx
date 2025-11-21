function Display({ value }) {
  return (
    <div className="bg-gray-800 text-white text-right p-4 rounded-t-lg h-20 flex items-center justify-end overflow-hidden">
      <p className="text-5xl font-light truncate">{value}</p>
    </div>
  );
}

export default Display;