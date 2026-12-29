import Card from '../../../components/ui/Card'
import Skeleton from '../../../components/ui/Skeleton'

export default function DashboardSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-6 lg:gap-8">
      <p role="status" className="sr-only">Loading dashboard</p>
      <Skeleton className="h-16 w-full max-w-md" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-40 w-full" />
        ))}
      </div>
      <div className="grid gap-4 sm:gap-6 xl:grid-cols-12">
        <Skeleton className="h-80 w-full xl:col-span-8" />
        <Skeleton className="h-80 w-full xl:col-span-4" />
      </div>
      <Card as="div" className="h-64" />
    </div>
  )
}
