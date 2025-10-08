import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import images from "../../images/images";
import { logout } from "@/store/actions/authActions";
import { RootState, AppDispatch } from "../../store/store";
import MegaMenuCountries from "./MegaMenuCountries"; // Import the MegaMenuCountries component

const Navigation: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const pathname = usePathname();
  const auth = useSelector((state: RootState) => state.auth.token);
  const user = useSelector((state: RootState) => state.auth.user);
  const [isDropdownVisible, setDropdownVisible] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null); // Ref for the dropdown menu
  const toggleRef = useRef<HTMLAnchorElement>(null); // Ref for the dropdown toggle

  const toggleDropdown = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default behavior of the <a> element
    setDropdownVisible((prev) => !prev); // Toggle dropdown visibility
  };

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  const isActive = (href: string) => (pathname === href ? "active" : "");

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        toggleRef.current &&
        !toggleRef.current.contains(event.target as Node)
      ) {
        setDropdownVisible(false);
      } else {
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setDropdownVisible(false);
  }, [pathname]);

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark navbar-custom">
        <div className="container">
          <Link className="navbar-brand" href="/">
            <img src={images.Logo.src} height={60} width={140} alt="logo" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#main_nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="main_nav">
            <ul className="navbar-nav ms-auto navbar-ul">
              <li className="nav-item dropdown has-megamenu">
                <a
                  ref={toggleRef} // Attach the ref to the dropdown toggle
                  className="nav-link dropdown-toggle align-items-center"
                  href="#"
                  onClick={toggleDropdown}
                >
                  Destinations <i className="fa-solid fa-chevron-down"></i>
                </a>
                <div
                  ref={dropdownRef} // Attach the ref to the dropdown menu
                  className={`destinationDropDown dropdown-menu megamenu custom-megamenu container ${
                    isDropdownVisible ? "show" : ""
                  }`}
                  role="menu"
                >
                  {isDropdownVisible && (
                    <MegaMenuCountries setDropdownVisible={setDropdownVisible} />
                  )}
                </div>
              </li>
              <li className={`nav-item ${isActive("/")}`}>
                <Link className="nav-link" href="/">
                  Home
                </Link>
              </li>
              <li className={`nav-item ${isActive("/what-an-esim")}`}>
                <Link className="nav-link" href="/what-an-esim">
                  What is an eSIM
                </Link>
              </li>
              <li className={`nav-item ${isActive("/partnership")}`}>
                <Link className="nav-link" href="/partnership">
                  Partnerships
                </Link>
              </li>
              <li className={`nav-item ${isActive("/about")}`}>
                <Link className="nav-link" href="/about">
                  About Us
                </Link>
              </li>
              <li className={`nav-item ${isActive("/blog")}`}>
                <Link className="nav-link" href="/blog">
                  Blog
                </Link>
              </li>
              <li className={`nav-item ${isActive("/contact-us")}`}>
                <Link className="nav-link" href="/contact-us">
                  Contact Us
                </Link>
              </li>
              <li className="nav-item">
                {auth ? (
                  user?.user_type === "User" ? (
                    <Link
                      className="nav-link login-btn"
                      href="/users/dashboard"
                    >
                      Dashboard
                    </Link>
                  ) : (
                    <Link
                      className="nav-link login-btn"
                      href="/influencer/dashboard"
                    >
                      Dashboard
                    </Link>
                  )
                ) : (
                  <Link
                    className={`nav-link login-btn justify-content-center ${isActive("/login")}`}
                    href="/login"
                  >
                    Login
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navigation;
