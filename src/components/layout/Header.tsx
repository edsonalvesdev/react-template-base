import { Link } from "react-router-dom";
import { Container } from "../common/Container";

export function Header() {
    return (
        <header className="w-full bg-white shadow-sm">
            <Container>
                <div className="py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-pink-600">
                        Template Base
                    </h1>
                    <nav className="flex gap-6">
                        <ul className="flex space-x-4">
                            <Link to="/">
                                Home
                            </Link>
                            <Link to="/about">
                                Sobre
                            </Link>
                            <Link to="/contact">
                                Contato
                            </Link>
                        </ul>
                    </nav>
                </div>
            </Container>
        </header>
    )
}