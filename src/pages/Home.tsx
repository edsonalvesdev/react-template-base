import { Button } from "@/components/common/Button";
import { MainLayout } from "@/layouts/MainLayout";

export function Home() {
    return (
        <MainLayout>
            <section className="flex items-center justify-center min-h-[70vh] bg-[color:var(--color-background)]">
                <div className="text-center">
                    <h1 className="text-6xl font-bold text-[color:var(--color-primary)] mb-4">
                        React Template Base!
                    </h1>
                    <p className="text-lg text-gray-600">
                        Estrutura reutilizável para projetos modernos.
                    </p>
                    <div className="mt-8">
                        <Button>
                            Começar Agora
                        </Button>
                    </div>
                </div>
            </section>
        </MainLayout>
    )
}