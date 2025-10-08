import { Header } from '@/components/header'
import { ReactNode } from 'react'

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="main-h-screen max-[1600px] grid-row: mx-auto grid w-full">
      <Header />
      {children}
    </div>
  )
}
