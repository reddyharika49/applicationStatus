import React, { useState } from "react";
import { Tabs, Tab } from "@mui/material";
import styles from "../Distribution/StepperTabs.module.css"; // ⬅️ import CSS module
import PaymentInformation from "../../../widget/PaymentInformation";
import StudentInformation from "../StudentInformation/StudentInformation";
import ProgressHeader from "../../../widget/ProgressHeader";

const StepperTabs = () => {
  const [step, setStep] = useState(0);
  const [isStudentInfoCompleted, setIsStudentInfoCompleted] = useState(false);
  const totalSteps = 2;

  const handleChange = (_e, newValue) => {
    if (newValue === 0) {
      setStep(0);
      return;
    }
    if (newValue === 1) return; // prevent clicking directly
  };

  return (
    <div className={styles.stepper_container}>
      {/* Progress Header */}
      <ProgressHeader step={step} totalSteps={totalSteps} />

      {/* Tabs */}
      <Tabs
        value={step}
        onChange={handleChange}
        variant="fullWidth"
        className={styles.tabs_root}
      >
        <Tab
          label={
            <div
              className={`${styles.tab_label} ${
                step === 0 ? styles.active : step > 0 ? styles.completed : ""
              }`}
            >
              <div
                className={`${styles.tab_circle} ${
                  step === 0 ? styles.active : step > 0 ? styles.completed : ""
                }`}
              >
                1
              </div>
              Student Information
            </div>
          }
          className={`${styles.tab_item} ${styles.left} ${
            step === 0 ? styles.active : step > 0 ? styles.completed : ""
          }`}
        />

        <Tab
          label={
            <div
              className={`${styles.tab_label} ${
                step === 1 ? styles.active : ""
              } ${!isStudentInfoCompleted ? styles.disabled : ""}`}
            >
              <div
                className={`${styles.tab_circle} ${
                  step === 1 ? styles.active : ""
                }`}
              >
                2
              </div>
              Payment Information
            </div>
          }
          className={`${styles.tab_item} ${styles.right} ${
            step === 1 ? styles.active : ""
          } ${!isStudentInfoCompleted ? styles.disabled : ""}`}
        />
      </Tabs>

      {/* Tab Content */}
      <div>
        {step === 0 && (
          <StudentInformation
            onNext={() => {
              setIsStudentInfoCompleted(true);
              setStep(1);
            }}
          />
        )}
        {step === 1 && isStudentInfoCompleted && <PaymentInformation />}
      </div>
    </div>
  );
};

export default StepperTabs;
