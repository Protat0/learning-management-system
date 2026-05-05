// Applies the shared DashboardLayout shell to all (dashboard) route segments

import DashboardLayout from '@/components/layout/DashboardLayout'

export default function DashboardRouteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardLayout>{children}</DashboardLayout>
}
