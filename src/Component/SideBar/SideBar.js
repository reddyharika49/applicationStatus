import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../SideBar/SideBar.css";

const Sidebar = () => {
  const [sidebartab, setSidebarTab] = useState("Application");

  const sidebartabs = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Students", path: "/students" },
    { label: "Application", path: "/application" },
    { label: "Employee", path: "/employee" },
    { label: "Fleet", path: "/fleet" },
    { label: "Warehouse", path: "/warehouse" },
    { label: "SMS", path: "/sms" },
    { label: "Question Bank", path: "/question-bank" },
    { label: "Assets Management", path: "/assets-management" },
    { label: "Payments Service", path: "/payments-service" },
    { label: "CCTV", path: "/cctv" },
    { label: "HRMS", path: "/hrms" },
    { label: "Masters", path: "/masters" },
  ];

  return (
    <div className="sidebar">
      <ul className="sidebar-list">
        {sidebartabs.map((mode) => (
          <li key={mode.label} className="sidebar-item">
            <NavLink
              to={mode.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              end={mode.label !== "Application"}
            >
              {mode.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="sidebar-alerts"></div>
      <div className="sidebar-footer"></div>
    </div>
  );
};

export default Sidebar;
