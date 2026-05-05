// Feature stat card used across role dashboards to display a key metric with optional description

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  colorClass?: string
}

export default function StatCard({
  title,
  value,
  description,
  colorClass = 'bg-blue-500',
}: StatCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className={`mb-4 h-1 w-10 rounded-full ${colorClass}`} />
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
      {description && (
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      )}
    </div>
  )
}
