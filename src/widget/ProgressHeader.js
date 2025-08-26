// src/widget/ProgressHeader.js
import React from "react";
import { Typography } from "@mui/material";
import styles from "../widget/ProgressHeader.module.css";
const ProgressHeader = ({ step, totalSteps }) => {
  return (
    <div className={styles.progress_header}>
      <Typography variant="body2" className={styles.progress_label}>
        Step: <span style={{ color: "#3425FF" }}>{step + 1} </span>
      </Typography>

      <div className={styles.progress_wrapper}>
        {/* Progress bar */}
        <div
          className={styles.progress_bar}
          style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
        />

        {/* Generate slashes dynamically */}
        {[...Array(totalSteps - 1)].map((_, i) => (
          <div
            key={i}
            className={styles.progress_slash}
            style={{
              left: `${((i + 1) / totalSteps) * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressHeader;
