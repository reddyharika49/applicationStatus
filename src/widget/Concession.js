import React from "react";
import { Formik, Form, Field } from "formik";
import InputBox from "../widget/InputBox"; 
import Dropdown from "../widget/dropdown"; // ✅ custom widget
import { Button } from "@mui/material";
import "../widget/Concession.css";

const Concessions = () => {
  const fields = [
    { label: "1st Year Concession", name: "firstYear" },
    { label: "2nd Year Concession", name: "secondYear" },
    { label: "3rd Year Concession", name: "thirdYear" },
    { label: "Given By", name: "givenBy" },
    { label: "Description", name: "description" },
    { label: "Authorized By", name: "authorizedBy" },
  ];

  const reasonOptions = [
    { value: "financial", label: "Financial Issue" },
    { value: "merit", label: "Merit" },
    { value: "sports", label: "Sports" },
  ];

  return (
    <Formik
      initialValues={{
        coupon: "",
        firstYear: "",
        secondYear: "",
        thirdYear: "",
        givenBy: "",
        description: "",
        authorizedBy: "",
        concessionWritten: "",
        reason: "",
      }}
      onSubmit={(values) => {
        console.log("Form Values:", values);
      }}
    >
      {({ setFieldValue, values }) => (
        <Form className="concessions-container">
          {/* Coupon Section */}
        <div className="applyCoupon_label">
            <label>
              Apply Coupon
              <div className="line"></div>
            </label>
        </div>
          <div className="coupon-section">
             <InputBox 
    // label="Apply Coupon" 
    name="coupon" 
    placeholder="Enter Coupon"
    className="coupon-input" 
  />
            <Button variant="contained" className="apply-btn">
              Apply Coupon
            </Button>
          </div>

          {/* Input Fields */}
          <div className="concessions-fields">
            {fields.map((field, index) => (
              <div className="concession-input" key={index}>
                <Field
                  name={field.name}
                  as={InputBox}
                  label={field.label}
                />
              </div>
            ))}
            
            <div className="yesno-section">
              <label>Concession Written on Application</label>
              <div className="yesno-buttons">
                <Button
                  variant={values.concessionWritten === "yes" ? "contained" : "outlined"}
                  className="yes"
                  onClick={() => setFieldValue("concessionWritten", "yes")}
                >
                  Yes
                </Button>
                <Button
                  variant={values.concessionWritten === "no" ? "contained" : "outlined"}
                  className="no"
                  onClick={() => setFieldValue("concessionWritten", "no")}
                >
                  No
                </Button>
              </div>
            </div>

            <div className="dropdown-section">
              <Field
                name="reason"
                as={Dropdown}
                dropdownname="Reason"
                label="Reason"
                options={reasonOptions}
              />
            </div>
          </div>
          

          {/* Yes/No + Dropdown Grid */}
          

          {/* Proceed Button */}
          <div className="proceed-btn">
             <button type="submit" className="next-btn">
                Proceed to Add Address
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="24"
                  viewBox="0 0 25 24"
                  fill="none"
                >
                  <path
                    d="M5.5 11C4.94772 11 4.5 11.4477 4.5 12C4.5 12.5523 4.94772 13 5.5 13V11ZM21.2071 12.7071C21.5976 12.3166 21.5976 11.6834 21.2071 11.2929L14.8431 4.92893C14.4526 4.53841 13.8195 4.53841 13.4289 4.92893C13.0384 5.31946 13.0384 5.95262 13.4289 6.34315L19.0858 12L13.4289 17.6569C13.0384 18.0474 13.0384 18.6805 13.4289 19.0711C13.8195 19.4616 14.4526 19.4616 14.8431 19.0711L21.2071 12.7071ZM5.5 12V13H20.5V12V11H5.5V12Z"
                    fill="white"
                  />
                </svg>
              </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default Concessions;
