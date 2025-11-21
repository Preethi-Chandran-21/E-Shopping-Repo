"use client";
import Link from "next/link";
import { useState } from "react";
import { FiHeart, FiShoppingBag, FiUser, FiMenu, FiX, FiSearch } from "react-icons/fi";


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [dropdown, setDropdown] = useState("");

    const categories = [
        {
            name: "MEN",
            bgColor: "bg-blue-500",
            textColor: "text-blue-500",
            columns: [
                {
                    heading: "Topwear",
                    items: ["T-Shirts", "Shirts", "Formals", "Sweatshirts"],
                },
                {
                    heading: "Bottomwear",
                    items: ["Jeans", "Trousers", "Shorts", "Track Pants"],
                },
                {
                    heading: "Footwear",
                    items: ["Casual Shoes", "Sports Shoes", "Sandals", "Flipflops"],
                },
            ],
        },
        {
            name: "WOMEN",
            bgColor: "bg-rose-500",
            textColor: "text-rose-500",
            color: "",
            columns: [
                {
                    heading: "Topwear",
                    items: ["Tops", "Dresses", "Shirts", "Kurtis"],
                },
                {
                    heading: "Bottomwear",
                    items: ["Jeans", "Skirts", "Trousers", "Leggings"],
                },
                {
                    heading: "Footwear",
                    items: ["Heels", "Flats", "Sports Shoes", "Sandals"],
                },
            ],
        },
        {
            name: "KIDS",
            bgColor: "bg-orange-500",
            textColor: "text-orange-500",
            columns: [
                { heading: "Boys", items: ["T-Shirts", "Shirts", "Jeans"] },
                { heading: "Girls", items: ["Dresses", "Tops", "Leggings"] },
            ],
        },
        {
            name: "BEAUTY",
            bgColor: "bg-teal-500",
            textColor: "text-teal-500",
            columns: [
                { heading: "Makeup", items: ["Lipstick", "Foundation", "Eyeliner", "Mascara"] },
                { heading: "Skincare", items: ["Face Wash", "Moisturizer", "Sunscreen"] },
                { heading: "Fragrance", items: ["Perfume", "Deodorant"] },
            ],
        },
        {
            name: "GenZ",
            bgColor: "bg-purple-500",
            textColor: "text-purple-500",
            columns: [
                { heading: "Clothing", items: ["Crop Tops", "Oversized Tees", "Shorts", "Hoodies"] },
                { heading: "Accessories", items: ["Caps", "Bags", "Belts", "Socks"] },
                { heading: "Footwear", items: ["Sneakers", "Slides", "Boots"] },
            ],
        },
    ];
    return (
        <>
            <nav className="w-full flex justify-between items-center px-6 py-4 bg-white shadow-md">
                <div><Link href="/#">LOGO</Link></div>
                <div className="hidden md:flex gap-x-8 text-sm font-semibold tracking-wide">
                    {categories.map((cat) => (
                        <div className="relative" onMouseEnter={() => setDropdown(cat.name)}
                            onMouseLeave={() => setDropdown("")}>
                            <Link href='/#' className={`hover:text-blue-400 pb-1 transition`}>
                                {cat.name}
                            </Link>
                            {dropdown === cat.name && (
                                <span className={`absolute bottom-0 left-0 w-full ${cat.bgColor} h-1 rounded-sm`}></span>
                            )}
                            {dropdown === cat.name && (
                                <div className="absolute top-11 left-0 mt-2 w-[700px] bg-white shadow-lg rounded-md p-6 z-50 grid grid-cols-3 gap-6">
                                    {cat.columns.map((col) => (
                                        <div key={col.heading}>
                                            <h3 className={`font-semibold mb-2 ${cat.textColor}`}>{col.heading}</h3>
                                            <ul className="flex flex-col gap-1">
                                                {col.items.map((item) => (
                                                    <li key={item} className="text-gray-700 hover:text-blue-500 cursor-pointer">
                                                        <Link href="/#">{item}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    ))}
                </div>
                {/* <Link href='/#' className="hover:text-blue-400">MEN</Link>
                    <Link href='/about' className="hover:text-blue-400">WOMEN</Link>
                    <Link href='/contact' className="hover:text-blue-400">KIDS</Link>
                    <Link href='/services' className="hover:text-blue-400">BEAUTY</Link> */}
                <div className="hidden md:flex items-center w-full max-w-md relative ">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <FiSearch />
                    </span>
                    <input
                        type="text"
                        placeholder="Search for products, brands and more"
                        className="w-full pl-10 pr-4 py-3 md:py-2 text-md bg-gray-100 rounded-md focus:outline-gray-100 focus:bg-white"
                    />
                </div>
                <div className="flex items-center gap-x-8">
                    {/* <input className="hidden md:block border rounded-sm px-3 py-1 w-64" placeholder="Search for products, brands and more" /> */}

                    <div className="hidden md:flex flex-row gap-6 items-center text-xl cursor-pointer">
                        <FiUser />
                        <FiHeart />
                        <FiShoppingBag />

                    </div>
                    <div className="block md:hidden text-2xl cursor-pointer" onClick={() => setIsOpen(true)}><FiMenu /></div>
                </div>

            </nav >
            {isOpen && (
                <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black bg-opacity-40 z-40" />
            )
            }
            <div className={`fixed top-0 left-0 bg-white shadow-md h-full w-64 z-50 ${isOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300`}>
                <div className="w-full flex justify-end p-4"><FiX className="text-black text-2xl cursor-pointer" onClick={() => setIsOpen(false)} /></div>
                <div className="flex flex-col gap-6 px-6 py-4 text-lg font-semibold tracking-wide">
                    <Link href='/#' className="hover:text-blue-400">MEN</Link>
                    <Link href='/about' className="hover:text-blue-400">WOMEN</Link>
                    <Link href='/contact' className="hover:text-blue-400">KIDS</Link>
                    <Link href='/services' className="hover:text-blue-400">BEAUTY</Link>
                </div>

            </div>
        </>
    )
}

export default Navbar;