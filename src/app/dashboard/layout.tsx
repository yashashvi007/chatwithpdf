import { ClerkLoaded } from '@clerk/nextjs'
import React from 'react'

function DashboardLayout({children} : {children: React.ReactNode}) {
  return (
    <ClerkLoaded>
      {children}
    </ClerkLoaded>
  )
}

export default DashboardLayout
