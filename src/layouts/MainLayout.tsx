import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import type { ReactNode } from "react"

type MainLayoutProps = {
    children: ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    )
}