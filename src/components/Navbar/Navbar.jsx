import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
    ArrowUpRight,
    ChevronDown,
    Menu,
    X,
} from "lucide-react";

import "./Navbar.css";

const navigation = [
    {
        label: "Home",
        path: "/",
        type: "link",
    },
    {
        label: "Services",
        path: "/services",
        type: "dropdown",
        items: [
            {
                label: "All Services",
                path: "/services",
                description: "Explore our digital solutions",
                featured: true,
            },
            {
                label: "Data Analytics & BI",
                path: "/work/analytics",
                description: "Dashboards and business insights",
            },
            {
                label: "Excel & MIS Reporting",
                path: "/work/excel",
                description: "Reporting and spreadsheet solutions",
            },
            {
                label: "Data Cleaning & Management",
                path: "/work/data-management",
                description: "Organized and reliable business data",
            },
            {
                label: "Data & Workflow Automation",
                path: "/work/automation",
                description: "Smarter and efficient workflows",
            },
        ],
    },
    {
        label: "Work",
        path: "/work",
        type: "link",
    },
    {
        label: "Company",
        path: "/about",
        type: "dropdown",
        items: [
            {
                label: "About KRYOLT",
                path: "/about",
            },
            {
                label: "Careers",
                path: "/careers",
            },
            {
                label: "Testimonials",
                path: "/testimonials",
            },
        ],
    },
    {
        label: "Resources",
        path: "/blog",
        type: "dropdown",
        items: [
            {
                label: "Blog & Insights",
                path: "/blog",
                description: "Ideas, knowledge and updates",
            },
        ],
    },
    {
        label: "Contact Us",
        path: "/contact",
        type: "link",
        highlight: true,
    },
];

const mobileVariants = {
    hidden: {
        opacity: 0,
        height: 0,
    },
    visible: {
        opacity: 1,
        height: "auto",
        transition: {
            duration: 0.3,
            ease: [0.22, 1, 0.36, 1],
        },
    },
    exit: {
        opacity: 0,
        height: 0,
        transition: {
            duration: 0.22,
        },
    },
};

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [navbarHidden, setNavbarHidden] = useState(false);

    const [mobileDropdown, setMobileDropdown] = useState(null);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const location = useLocation();
    const navbarRef = useRef(null);

    const closeMenu = useCallback(() => {
        setMenuOpen(false);
        setMobileDropdown(null);
        setActiveDropdown(null);
        setNavbarHidden(false);
    }, []);

    const toggleMobileDropdown = (label) => {
        setMobileDropdown((current) =>
            current === label ? null : label
        );
    };

    useEffect(() => {
        closeMenu();

        if (location.hash) {
            requestAnimationFrame(() => {
                document
                    .querySelector(location.hash)
                    ?.scrollIntoView({ behavior: "smooth" });
            });
        } else {
            window.scrollTo(0, 0);
        }
    }, [location.pathname, location.hash, closeMenu]);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                navbarRef.current &&
                !navbarRef.current.contains(event.target)
            ) {
                setActiveDropdown(null);
                setMobileDropdown(null);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("touchstart", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("touchstart", handleOutsideClick);
        };
    }, []);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            setScrolled(currentScrollY > 15);

            if (menuOpen || currentScrollY <= 80) {
                setNavbarHidden(false);
                lastScrollY = currentScrollY;
                return;
            }

            const difference = currentScrollY - lastScrollY;

            if (Math.abs(difference) < 8) return;

            if (difference > 0) {
                setNavbarHidden(true);
                setActiveDropdown(null);
            } else {
                setNavbarHidden(false);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [menuOpen]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [closeMenu]);

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);

    const isDropdownActive = (item) => {
        return item.items?.some(
            (subItem) =>
                location.pathname === subItem.path ||
                location.pathname.startsWith(`${subItem.path}/`)
        );
    };

    const getDropdownHeader = (label) => {
        switch (label) {
            case "Services":
                return "WHAT WE DO";
            case "Company":
                return "GET TO KNOW US";
            case "Resources":
                return "EXPLORE & LEARN";
            default:
                return "EXPLORE";
        }
    };

    return (
        <MotionConfig reducedMotion="user">
            <header
                ref={navbarRef}
                className={[
                    "navbar",
                    scrolled ? "navbar-scrolled" : "",
                    navbarHidden && !menuOpen ? "navbar-hidden" : "",
                    menuOpen ? "navbar-menu-open" : "",
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                <div className="navbar-container">
                    {/* BRAND */}
                    <Link
                        to="/"
                        className="navbar-brand"
                        onClick={closeMenu}
                        aria-label="KRYOLT Home"
                    >
                        <img
                            src="/images/kryolt-logo.jpeg"
                            alt="KRYOLT"
                            className="navbar-logo"
                        />

                        <span className="navbar-brand-name">
                            KRYOLT
                        </span>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <nav
                        className="navbar-desktop"
                        aria-label="Main navigation"
                    >
                        {navigation.map((item) => {
                            const dropdownActive = isDropdownActive(item);
                            const isOpen = activeDropdown === item.label;

                            return (
                                <div
                                    key={item.label}
                                    className={[
                                        "navbar-nav-item",
                                        item.type === "dropdown" ? "has-dropdown" : "",
                                        isOpen ? "dropdown-open" : "",
                                    ]
                                        .filter(Boolean)
                                        .join(" ")}
                                    onMouseEnter={() => {
                                        if (item.type === "dropdown") {
                                            setActiveDropdown(item.label);
                                        }
                                    }}
                                    onMouseLeave={() => {
                                        setActiveDropdown((current) =>
                                            current === item.label ? null : current
                                        );
                                    }}
                                    onFocus={() => {
                                        if (item.type === "dropdown") {
                                            setActiveDropdown(item.label);
                                        }
                                    }}
                                    onBlur={(event) => {
                                        if (!event.currentTarget.contains(event.relatedTarget)) {
                                            setActiveDropdown((current) =>
                                                current === item.label ? null : current
                                            );
                                        }
                                    }}
                                >
                                    <NavLink
                                        to={item.path}
                                        end={item.path === "/"}
                                        onClick={closeMenu}
                                        aria-haspopup={
                                            item.type === "dropdown" ? "true" : undefined
                                        }
                                        aria-expanded={
                                            item.type === "dropdown" ? isOpen : undefined
                                        }
                                        className={({ isActive }) =>
                                            [
                                                "navbar-link",
                                                isActive || dropdownActive ? "active" : "",
                                                item.highlight ? "navbar-cta" : "",
                                            ]
                                                .filter(Boolean)
                                                .join(" ")
                                        }
                                    >
                                        <span>{item.label}</span>

                                        {item.type === "dropdown" && (
                                            <ChevronDown
                                                size={14}
                                                className="navbar-chevron"
                                                aria-hidden="true"
                                            />
                                        )}

                                        {item.highlight && (
                                            <ArrowUpRight
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        )}
                                    </NavLink>

                                    {item.type === "dropdown" && (
                                        <div className="navbar-dropdown">
                                            <div className="navbar-dropdown-header">
                                                {getDropdownHeader(item.label)}
                                            </div>

                                            <div className="navbar-dropdown-inner">
                                                {item.items.map((subItem) => (
                                                    <NavLink
                                                        key={subItem.path}
                                                        to={subItem.path}
                                                        onClick={closeMenu}
                                                        className={({ isActive }) =>
                                                            [
                                                                "navbar-dropdown-link",
                                                                isActive ? "active" : "",
                                                                subItem.featured ? "featured" : "",
                                                            ]
                                                                .filter(Boolean)
                                                                .join(" ")
                                                        }
                                                    >
                                                        <span className="navbar-dropdown-content">
                                                            <strong>
                                                                {subItem.label}
                                                            </strong>

                                                            {subItem.description && (
                                                                <small>
                                                                    {subItem.description}
                                                                </small>
                                                            )}
                                                        </span>

                                                        <ArrowUpRight
                                                            size={16}
                                                            className="navbar-dropdown-icon"
                                                            aria-hidden="true"
                                                        />
                                                    </NavLink>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </nav>

                    {/* MOBILE TOGGLE */}
                    <button
                        type="button"
                        className="navbar-toggle"
                        onClick={() => {
                            if (menuOpen) {
                                closeMenu();
                            } else {
                                setMenuOpen(true);
                                setMobileDropdown(null);
                                setActiveDropdown(null);
                                setNavbarHidden(false);
                            }
                        }}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={menuOpen ? "close" : "open"}
                                initial={{
                                    opacity: 0,
                                    rotate: -45,
                                }}
                                animate={{
                                    opacity: 1,
                                    rotate: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    rotate: 45,
                                }}
                                transition={{ duration: 0.18 }}
                            >
                                {menuOpen ? (
                                    <X size={22} aria-hidden="true" />
                                ) : (
                                    <Menu size={22} aria-hidden="true" />
                                )}
                            </motion.span>
                        </AnimatePresence>
                    </button>
                </div>

                {/* MOBILE NAVIGATION */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            id="mobile-navigation"
                            className="navbar-mobile"
                            variants={mobileVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            <nav
                                className="navbar-mobile-inner"
                                aria-label="Mobile navigation"
                            >
                                <div className="navbar-mobile-label">
                                    EXPLORE KRYOLT
                                </div>

                                {navigation.map((item) => (
                                    <div
                                        key={item.label}
                                        className={
                                            item.highlight
                                                ? "navbar-mobile-group navbar-mobile-group-cta"
                                                : "navbar-mobile-group"
                                        }
                                    >
                                        {item.type === "link" ? (
                                            <NavLink
                                                to={item.path}
                                                end={item.path === "/"}
                                                onClick={closeMenu}
                                                className={({ isActive }) =>
                                                    [
                                                        item.highlight
                                                            ? "navbar-mobile-cta"
                                                            : "navbar-mobile-link",
                                                        isActive ? "active" : "",
                                                    ]
                                                        .filter(Boolean)
                                                        .join(" ")
                                                }
                                            >
                                                <span>{item.label}</span>

                                                <ArrowUpRight
                                                    size={17}
                                                    aria-hidden="true"
                                                />
                                            </NavLink>
                                        ) : (
                                            <>
                                                <button
                                                    type="button"
                                                    className={`navbar-mobile-link ${mobileDropdown === item.label
                                                        ? "active"
                                                        : ""
                                                        }`}
                                                    onClick={() =>
                                                        toggleMobileDropdown(item.label)
                                                    }
                                                    aria-expanded={
                                                        mobileDropdown === item.label
                                                    }
                                                >
                                                    <span>{item.label}</span>

                                                    <ChevronDown
                                                        size={18}
                                                        aria-hidden="true"
                                                        className={
                                                            mobileDropdown === item.label
                                                                ? "rotated"
                                                                : ""
                                                        }
                                                    />
                                                </button>

                                                <AnimatePresence>
                                                    {mobileDropdown === item.label && (
                                                        <motion.div
                                                            className="navbar-mobile-submenu"
                                                            initial={{
                                                                opacity: 0,
                                                                height: 0,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                height: "auto",
                                                            }}
                                                            exit={{
                                                                opacity: 0,
                                                                height: 0,
                                                            }}
                                                            transition={{
                                                                duration: 0.25,
                                                            }}
                                                        >
                                                            {item.items.map((subItem) => (
                                                                <NavLink
                                                                    key={subItem.path}
                                                                    to={subItem.path}
                                                                    onClick={closeMenu}
                                                                    className={({ isActive }) =>
                                                                        `navbar-mobile-sublink ${isActive ? "active" : ""
                                                                        }`
                                                                    }
                                                                >
                                                                    <span>
                                                                        {subItem.label}
                                                                    </span>

                                                                    <ArrowUpRight
                                                                        size={15}
                                                                        aria-hidden="true"
                                                                    />
                                                                </NavLink>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </>
                                        )}
                                    </div>
                                ))}

                                <div className="navbar-mobile-footer">
                                    <span>Think Clear. Build Better.</span>
                                    <span>© KRYOLT</span>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </MotionConfig>
    );
}