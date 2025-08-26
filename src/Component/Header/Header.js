import React from "react";
import logo from "../../Assets/Logo.png";
import Profile from "../../Assets/Profile.png";
import "../Header/Header.css"
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const Header=()=>{

    return(
        <div className="header">
            <div className="logo">
                <figure className="logo_img">
                    <img src={logo} alt="logo"/>
                </figure>
            </div>
            <div className="header_right">
                <div className="search">
                     <div class="tophead_searchflex">
                                <i class="fa fa-search" aria-hidden="true"></i>
                                <input type="text" class="sc_topheader_input" placeholder="Ask for anything"/>
                     </div>
                </div>
                <div className="profile_info">
                    <div className="notification_bell">
                          <svg width="28" height="29" viewBox="0 0 25 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 17.4791H9.63539H15.1979H19.8333L18.5308 16.1766C18.1775 15.8234 17.9791 15.3443 17.9791 14.8448V11.9166C17.9791 9.4947 16.4312 7.43428 14.2708 6.67068V6.35416C14.2708 5.33013 13.4406 4.5 12.4166 4.5C11.3926 4.5 10.5625 5.33013 10.5625 6.35416V6.67068C8.40202 7.43428 6.85416 9.4947 6.85416 11.9166V14.8448C6.85416 15.3443 6.65571 15.8234 6.30248 16.1766L5 17.4791Z" fill="white"/>
                            <path d="M15.1979 17.4791H19.8333L18.5308 16.1766C18.1775 15.8234 17.9791 15.3443 17.9791 14.8448V11.9166C17.9791 9.4947 16.4312 7.43428 14.2708 6.67068V6.35416C14.2708 5.33013 13.4406 4.5 12.4166 4.5C11.3926 4.5 10.5625 5.33013 10.5625 6.35416V6.67068C8.40202 7.43428 6.85416 9.4947 6.85416 11.9166V14.8448C6.85416 15.3443 6.65571 15.8234 6.30248 16.1766L5 17.4791H9.63539M15.1979 17.4791V18.4062C15.1979 19.9422 13.9527 21.1874 12.4166 21.1874C10.8806 21.1874 9.63539 19.9422 9.63539 18.4062V17.4791M15.1979 17.4791H9.63539" stroke="#3F3F46" stroke-width="1.06799" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>
                    </div>
                    <div className="profile">
                        <figure className="emp_profile_figure">
                            <img className="emp_profile_img" src={Profile}/>
                        </figure>
                        <div className="emp_details">
                            <p className="emp_name">Harika</p>
                            <p className="emp_role">Junior Developer</p>
                        </div>
                        <ExpandMoreIcon />

                    </div>


                </div>

            </div>
        </div>
        
    )

}
export default Header;