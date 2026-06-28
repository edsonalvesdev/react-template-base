import { MainLayout } from "@/layouts/MainLayout";

export function About() {
    return (
        <MainLayout>
            <section className="flex items-center justify-center min-h-[70vh] bg-[color:var(--color-background)]">
                <div className="text-center">
                    <h1 className="text-5xl font-bold text-[color:var(--color-primary)] mb-4">
                        Sobre
                    </h1>
                    <p className="text-gray-600">
                        Uma breve descrição sobre a empresa ou projeto.
                    </p>
                </div>
            </section>
        </MainLayout>
    )
}