
export default function PageHeader({ title, description, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-white md:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          {description}
        </p>
      </div>

      {children}
    </div>
  );
}
