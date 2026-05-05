'use client'
// Guards a UI section to only render for users with the required role.
// Wire up to your auth session provider in a future iteration.

import type { UserRole } from '@/types'

interface RoleGuardProps {
  allowedRoles: UserRole[]
  currentRole: UserRole | null
  children: React.ReactNode
  fallback?: React.ReactNode
}

export default function RoleGuard({
  allowedRoles,
  currentRole,
  children,
  fallback = null,
}: RoleGuardProps) {
  if (!currentRole || !allowedRoles.includes(currentRole)) {
    return <>{fallback}</>
  }
  return <>{children}</>
}
