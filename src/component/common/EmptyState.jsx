
export default function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#304237] bg-[#1B2920] p-8 text-center">
      {Icon && (
        <div className="mb-4 rounded-2xl bg-[#43D17D]/10 p-4 text-[#43D17D]">
          <Icon size={30} />
        </div>
      )}

      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
        {description}
      </p>
    </div>
  );
}
