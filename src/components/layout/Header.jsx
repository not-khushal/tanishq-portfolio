import { useState, useEffect } from 'react';
import logo from '../../assets/images/logo.svg';
import menuIcon from '../../assets/images/menu.svg';
import navLogo from '../../assets/images/nav-logo.svg';
import userIcon from '../../assets/images/user.svg';

const Header = () => {
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [isHeaderActive, setIsHeaderActive] = useState(false);

    // Toggle navigation and manage body scroll lock
    const toggleNav = () => {
        setIsNavOpen(!isNavOpen);
        document.body.classList.toggle('active');
    };

    const closeNav = () => {
        setIsNavOpen(false);
        document.body.classList.remove('active');
    };

    // Handle header background state on scroll
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsHeaderActive(true);
            } else {
                setIsHeaderActive(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Portfolio', href: '#portfolio' },
        { name: 'Contact us', href: '#contact' }
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full transition-all duration-500 z-40 ${isHeaderActive
                    ? 'bg-[var(--color-eerie-black)] py-[12px] shadow-[0_12px_30px_-10px_hsla(0,0%,14%,0.1)]'
                    : 'py-[18px] lg:py-[30px]'
                }`}
        >
            <div className="w-full max-w-[1580px] mx-auto px-[15px] xl:px-[35px] 2xl:px-[60px] flex justify-between items-center">

                {/* Logo */}
                <a href="#" className="block">
                    <img src={logo} width="40" height="40" alt="Richard home" className="block" />
                </a>

                {/* Mobile Menu Toggle Button */}
                <button
                    className="bg-transparent border-none cursor-pointer"
                    aria-label="open menu"
                    onClick={toggleNav}
                >
                    <img src={menuIcon} width="17" height="17" alt="menu icon" className="block" />
                </button>

                {/* Off-Canvas Navbar */}
                <nav
                    className={`fixed top-0 right-[-280px] sm:right-[-500px] w-full max-w-[280px] sm:max-w-[500px] h-screen bg-[var(--color-eerie-black)] p-[25px] lg:p-[40px] lg:pb-[10px] overflow-y-auto z-50 transition-all duration-250 ease-[cubic-bezier(0.33,0.85,0.4,0.96)] invisible ${isNavOpen ? '!visible -translate-x-[280px] sm:-translate-x-[500px] !duration-500' : ''
                        }`}
                >
                    <div className="flex justify-between items-center mb-[40px]">
                        <a href="#" className="block">
                            <img src={navLogo} width="140" height="40" alt="Richard home" className="w-[130px] block" />
                        </a>

                        {/* Close Menu Button (Animated X) */}
                        <button
                            className="w-[25px] h-[25px] relative group bg-transparent border-none cursor-pointer flex flex-col justify-center gap-[4px]"
                            aria-label="close menu"
                            onClick={toggleNav}
                        >
                            <span className="block bg-[var(--color-white-a80)] w-[25px] h-[3px] rounded-[5px] transition-colors duration-250 group-hover:bg-[var(--color-radical-red)] rotate-45 translate-x-[2px] translate-y-[2px]"></span>
                            <span className="block bg-[var(--color-white-a80)] w-[25px] h-[3px] rounded-[5px] transition-colors duration-250 group-hover:bg-[var(--color-radical-red)] -rotate-45 -translate-y-[5px]"></span>
                        </button>
                    </div>

                    <ul className="text-center py-[40px]">
                        {navLinks.map((link, index) => (
                            <li key={index} className="mb-[4px]">
                                <a
                                    href={link.href}
                                    className="block text-[20px] lg:text-[24px] font-[400] capitalize transition-colors duration-250 hover:text-[var(--color-radical-red)] py-[2px]"
                                    onClick={closeNav}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <button className="flex justify-center items-center gap-[15px] w-full bg-[var(--color-radical-red)] text-white py-[8px] px-[30px] rounded-[5px] mb-[50px] transition-colors">
                        <img src={userIcon} width="21" height="21" alt="user icon" className="block" />
                        <span className="font-[500] block">Login</span>
                    </button>

                    <p className="text-[18px] lg:text-[22px] font-[500] leading-none mb-[15px]">My Address</p>

                    <address className="not-italic text-[var(--color-white-a75)] font-[300] leading-[1.6] mb-[15px] lg:text-[19px] lg:mb-[30px]">
                        3287 Indiana Avenue, Waialua, Hawaii
                    </address>

                    <p className="text-[var(--color-white-a75)] font-[300] leading-[1.6] mb-[15px] lg:text-[19px] lg:mb-[30px]">
                        Urgent issue? call us at{' '}
                        <a
                            href="tel:8085613846"
                            className="inline text-[var(--color-radical-red)] text-[22px] font-[400] hover:underline"
                        >
                            808-561-3846
                        </a>
                    </p>
                </nav>

                {/* Dark Overlay Background */}
                <div
                    className={`fixed inset-0 bg-black z-30 transition-opacity duration-250 pointer-events-none opacity-0 ${isNavOpen ? '!opacity-75 !pointer-events-auto' : ''
                        }`}
                    onClick={toggleNav}
                ></div>
            </div>
        </header>
    );
};

export default Header;