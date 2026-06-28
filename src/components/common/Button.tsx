import type { ReactNode } from "react"

type ButtonProps = {
    children: ReactNode
}

export function Button({ children }: ButtonProps) {
    return (
        <button 
            className="
                bg-[var(--color-primary)]
                hover:bg-[var(--color-primary-hover)]
                active:bg-[var(--color-primary-active)]
                text-white
                px-6
                py-3
                rounded-full
                transition
                cursor-pointer
            "
        >
            {children}
        </button>
    )
}