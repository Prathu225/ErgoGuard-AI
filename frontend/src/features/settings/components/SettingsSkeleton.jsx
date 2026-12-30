import Skeleton from '../../../components/ui/Skeleton'

export default function SettingsSkeleton() {
  return (
    <div aria-busy="true" className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-8">
      <p role="status" className="sr-only">Loading settings</p>
      <Skeleton className="hidden h-64 w-full xl:block" />
      <div className="flex flex-col gap-6">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  )
}
