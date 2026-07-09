import { NavLink } from "react-router";
import PropTypes from "prop-types";
import {
  FaAddressCard,
  FaBars,
  FaBriefcase,
  FaChevronLeft,
  FaChevronRight,
  FaCode,
  FaHome,
} from "react-icons/fa";
import "./NavBar.css";

const navItems = [
  { to: "/", label: "Home", icon: FaHome },
  { to: "/projects", label: "Projects", icon: FaBriefcase },
  { to: "/skills", label: "Skills", icon: FaCode },
  { to: "/contact", label: "Contact", icon: FaAddressCard },
];

export default function NavBar({ isCollapsed, onToggle }) {
  return (
    <nav className={`sidebarNav ${isCollapsed ? "collapsed" : ""}`}>
      <button
        className="sidebarToggle"
        onClick={onToggle}
        aria-label={isCollapsed ? "Expand menu" : "Collapse menu"}
        aria-expanded={!isCollapsed}
      >
        {isCollapsed ? (
          <FaChevronRight aria-hidden="true" />
        ) : (
          <FaChevronLeft aria-hidden="true" />
        )}
      </button>

      <NavLink className="sidebarBrand" to="/">
        <span className="brandMark">
          <FaBars aria-hidden="true" />
        </span>
        <span className="brandText">Steve Kaats</span>
      </NavLink>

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
