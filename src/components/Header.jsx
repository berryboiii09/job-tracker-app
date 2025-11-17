import { useState } from "react";
import {Menu, X, Settings, LayoutDashboard, PlusSquare, Moon, Sun} from "lucide-react";
import { Link } from "react-router-dom";
import DarkButton from "./DarkButton";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white dark:bg-slate-950 shadow-sm">
            <nav className="px-8 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="text-2xl font-bold text-purple-600">
                    Job Tracker
                </div>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                    <li className="hover:text-purple-600 dark:text-white"><DarkButton/></li>
                    <li className="hover:text-purple-600 dark:text-white"><Link to="/">Dashboard</Link></li>
                    <li className="text-white bg-purple-600 rounded-xl px-3 py-2 hover:bg-purple-300 hover:text-purple-900 dark:hover:bg-purple-900 dark:hover:text-purple-300">
                        <Link to="/add">Add Job</Link>
                    </li>
                    <li className="hover:text-purple-600 dark:text-white"><Link to="/settings"><Settings/></Link></li>
                </ul>
                <div className="flex items-center gap-4 md:hidden">
                    <div className="hover:text-purple-600 dark:text-white"><DarkButton/></div>
                    <button
                        className="md:hidden text-gray-700 dark:text-white"
                        onClick={() => setOpen(true)}>
                        <Menu className="w-7 h-7" />
                    </button>
                </div>
            </nav>

            {/* BACKDROP */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}

            {/* SLIDING SIDEBAR */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-slate-950 shadow-xl transform 
                transition-transform duration-300 md:hidden z-50
                ${open ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* CLOSE BUTTON */}
                <div className="flex justify-between items-center p-4 border-b dark:border-slate-800">
                    <h2 className="text-xl font-semibold text-purple-600">Job Tracker</h2>
                    <button
                        className="text-gray-700 dark:text-white"
                        onClick={() => setOpen(false)}
                    >
                        <X className="w-7 h-7" />
                    </button>
                </div>

                {/* Sidebar Navigation */}
                <ul className="flex flex-col gap-4 px-6 py-4 text-gray-700 dark:text-white font-medium">

                    <li className="hover:text-purple-600 px-3 py-2">
                        <Link to="/" onClick={() => setOpen(false)} className="flex justify-between">Dashboard <LayoutDashboard/></Link>
                    </li>

                    <li className="hover:text-purple-600 px-3 py-2">
                        <Link to="/settings" onClick={() => setOpen(false)} className="flex justify-between">Settings <Settings /></Link>
                    </li>

                    <li className="text-white bg-purple-600 rounded-xl px-3 py-2 hover:bg-purple-300 hover:text-purple-900 dark:hover:bg-purple-900 dark:hover:text-purple-300">
                        <Link to="/add" onClick={() => setOpen(false)} className="flex justify-between">Add Job<PlusSquare/></Link>
                    </li>

                </ul>
            </div>
        </header>
    );
}
