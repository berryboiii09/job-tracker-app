import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
            <nav className="px-8 py-4 flex items-center justify-between">

                {/* Logo */}
                <div className="text-2xl font-bold text-blue-600">
                    Job Tracker
                </div>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
                    <li className="hover:text-blue-600 transition-all duration-200 ease-in-out cursor-pointer">Dashboard</li>
                    <li className="text-white bg-blue-600 rounded-2xl p-2 transition-all duration-200 ease-in-out hover:bg-blue-300 hover:text-blue-900 cursor-pointer">Add Job</li>
                    <li className="hover:text-blue-600 transition-all duration-200 ease-in-out cursor-pointer">About</li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-700"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-white shadow-md">
                    <ul className="flex flex-col gap-4 px-6 py-4 text-gray-700 font-medium">
                        <li className="hover:text-blue-600 cursor-pointer">Home</li>
                        <li className="hover:text-blue-600 cursor-pointer">Projects</li>
                        <li className="hover:text-blue-600 cursor-pointer">About</li>
                        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
                    </ul>
                </div>
            )}
        </header>
    );
}
