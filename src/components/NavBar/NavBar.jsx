import { NavLink } from "react-router";
import PropTypes from "prop-types";
import {
  FaAddressCard,
  FaBriefcase,
  FaChevronLeft,
  FaChevronRight,
  FaCode,
  FaHome,
  FaUserTie,
} from "react-icons/fa";
import "./NavBar.css";

const navItems = [
  { to: "/", label: "Home", icon: FaHome },
  { to: "/projects", label: "Projects", icon: FaBriefcase },
  { to: "/experience", label: "Experience", icon: FaUserTie },
  { to: "/skills", label: "Toolkit", icon: FaCode },
  { to: "/contact", label: "Contact", icon: FaAddressCard },
];

export default function NavBar({ isCollapsed, onToggle }) {
  return (
    <nav className={`sidebarNav ${isCollapsed ? "collapsed" : ""}`}>
      <button
        className="sidebarHeader"
        onClick={onToggle}
        aria-label={isCollapsed ? "Expand menu" : "Collapse menu"}
        aria-expanded={!isCollapsed}
      >
        <span className="brandMark">SK</span>
        <span className="brandText">Steve Kaats</span>
        <span className="sidebarHeaderIcon" aria-hidden="true">
          {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </span>
      </button>

      <div className="sidebarLinks">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} title={item.label} end={item.to === "/"}>
            <span className="navIcon" aria-hidden="true">
              <item.icon />
            </span>
            <span className="navLabel">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

NavBar.propTypes = {
  isCollapsed: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};
