import { MainLayout } from "@/layouts/MainLayout";

export function Contact() {
    return (
        <MainLayout>
            <section className="flex items-center justify-center min-h-[70vh] bg-[color:var(--color-background)]">
                <div className="text-center">
                    <h1 className="text-5xl font-bold text-[color:var(--color-primary)] mb-4">
                        Contato
                    </h1>
                    <p className="text-gray-600">
                        Informações de contato da empresa ou projeto.
                    </p>
                </div>
            </section>
        </MainLayout>
    )
}