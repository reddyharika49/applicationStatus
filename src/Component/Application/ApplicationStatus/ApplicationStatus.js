import { NavLink, Routes, Route, Navigate, useLocation } from "react-router-dom";
// import Analytics from "./Analytics";
// import Distribute from "./Distribute";
// import ApplicationStatus from "./ApplicationStatus";
import { Tabs, Tab } from "@mui/material";
import { useState, useEffect } from "react";
import "../ApplicationStatus/ApplicationStatus.css";
import TermProgressBar from "../Distribution/StepperTabs";
import StepperTabs from "../Distribution/StepperTabs";
import PaymentInformation from "../../../widget/PaymentInformation";
import ConcessionInfoForm from "../../../widget/Concession";
import Concessions from "../../../widget/Concession";
import StatusHeader from "../../../widget/StatusHeader";

const Application = () => {
  const location = useLocation();
  const [value, setValue] = useState(false);

  const applicationtabs = [
    { label: "Analytics", path: "/application/analytics" },
    { label: "Distribute", path: "/application/distribute" },
    { label: "Application Status", path: "/application/status" },
  ];

  // sync active tab with URL
  useEffect(() => {
    const currentTab = applicationtabs.findIndex((tab) =>
      location.pathname.includes(tab.path.split("/").pop())
    );
    setValue(currentTab !== -1 ? currentTab : 0);
  }, [location.pathname]);

  return (
    <div className="application-container">
      {/* Navigation Tabs */}
      <div className="application-tabs">
        <Tabs
          value={value}
          onChange={(e, newValue) => setValue(newValue)}
          TabIndicatorProps={{ style: { display: "none" } }} // remove default indicator
          sx={{
            minHeight: "36px",
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 500,
              fontSize: "14px",
              padding: "6px 16px",
              minHeight: "36px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              marginRight: "8px",
              backgroundColor: "#fff",
              color: "#374151",
            },
            "& .Mui-selected": {
              backgroundColor: "#2563eb",
              color: "#fff !important",
              border: "1px solid #1d4ed8",
            },
          }}
        >
          {applicationtabs.map((tab, index) => (
            <Tab
              key={tab.label}
              label={tab.label}
              component={NavLink}
              to={tab.path}
            />
          ))}
        </Tabs>
      </div>

      {/* Content */}
      <div className="application-content">
        <Routes>
          <Route path="" element={<Navigate to="analytics" replace />} />
          <Route path="/analytics" element={<StatusHeader/>} />
          <Route path="/distribute/*" element={<StepperTabs/>} />
          <Route path="/status" element={<Concessions/>} />
        </Routes>
      </div>
    </div>
  );
};

export default Application;
