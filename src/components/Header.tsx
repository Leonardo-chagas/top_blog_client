import { Link } from "react-router";
import { useState } from "react";
import '../css/styles.css'
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import type { CategoryData } from "../types";

type HeaderProps = {
    categories: CategoryData[]
}

function Header({categories}:HeaderProps){
    const [open, setOpen] = useState(false);

    const handleToggle = () => {
        setOpen(!open);
    }

    return(
        <header className="sticky top-0 z-10 bg-purple-600 text-white">
            <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
                <section className="space-x-8 flex">
                    <Link to={'/'}>Home</Link>
                    <div className="relative">
                        <button type="button" onClick={handleToggle} className="flex justify-center align-middle hover:cursor-pointer">
                            Categories <span className="flex items-center">{open ? <FaChevronUp/> : <FaChevronDown/>}</span>
                        </button>
                        {open && (
                            <div className=" bg-purple-600 absolute left-1/2 -translate-x-1/2 top-12 rounded-md">
                                <ul className="w-56 h-auto shadow-md rounded-md p-1 border text-white">
                                    {categories.map((category, index) => (
                                    <Link className="relative flex items-center gap-2 px-4 py-2 text-sm rounded-md hover:bg-amber-300" to={`/category/${category.id}`} key={index}>{category.category}</Link>
                                ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>
                <section className="space-x-8">
                    <Link to={'/login'}>Login</Link>
                    <Link to={'/signup'}>Signup</Link>
                </section>
            </div>
        </header>
    );
}

export default Header;