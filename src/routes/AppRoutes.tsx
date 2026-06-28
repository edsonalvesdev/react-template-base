import { About } from "@/pages/About"
import { Contact } from "@/pages/Contact"
import { Home } from "@/pages/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom"

export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    )
}