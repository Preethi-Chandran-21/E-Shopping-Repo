import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from "react-icons/fi";

const Footer = () => {
    const footerColumns = [
        {
            heading: "ONLINE SHOPPING",
            items: ["Men", "Women", "Kids", "Home & Living", "Beauty"],
        },
        {
            heading: "CUSTOMER POLICIES",
            items: ["Contact Us", "FAQ", "T&C", "Privacy Policy", "Shipping Policy"],
        },
        {
            heading: "COMPANY INFO",
            items: ["About Us", "Careers", "Blog", "Whitehat"],
        },
        {
            heading: "SOCIAL LINKS",
            items: ["Instagram", "Facebook", "Twitter", "YouTube"],
        },
    ];

    return (
        <footer className="bg-gray-100 text-gray-300 mt-10">
            {/* Top section */}
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
                {footerColumns.map((col) => (
                    <div key={col.heading}>
                        <h3 className="text-black font-semibold mb-4">{col.heading}</h3>
                        <ul className="flex flex-col gap-2">
                            {col.items.map((item) => (
                                <li key={item} className="text-gray-400 text-sm cursor-pointer flex items-center gap-2">
                                    {col.heading === "SOCIAL LINKS" && item === "Instagram" && <FiInstagram />}
                                    {col.heading === "SOCIAL LINKS" && item === "Facebook" && <FiFacebook />}
                                    {col.heading === "SOCIAL LINKS" && item === "Twitter" && <FiTwitter />}
                                    {col.heading === "SOCIAL LINKS" && item === "YouTube" && <FiYoutube />}
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom section */}
            <div className="border-t border-gray-300 mt-6 py-4 text-sm text-gray-500 text-center">
                &copy; 2025 Myntra. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
