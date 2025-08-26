import React from "react";
import styles from "../StudentInformation/StudentInformation.module.css";

const StudentInfoHeader = ({ items }) => {
  return (
    <div className={styles.studentInfoHeader}>
      <div className={styles.studentTextHeader}>
        {items.map((item) => (
          <div key={item.label} className={styles.studentInfoItem}>
            <div className={styles.studentLabel}>{item.label}</div>
            <div className={styles.studentValue}>{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentInfoHeader;
