import React from "react";
import "./header.css";
import NetflixLogo from "../../assets/images/NetflixLogo.jpg";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const Header = () => {
  return (
    <div>
      <header className="header_outer_container">
        <div className="header_container">
          <nav className="header_left">
            <ul>
              <li className="logo-item">
                <img src={NetflixLogo} alt="Netflix Logo" width="100" />
                {/* <span>Netflix</span>{" "} */}
                {/* Move "Netflix" text into the logo item */}
              </li>
              <li>Netflix</li>
              <li>Home</li>
              <li>TVShows</li>
              <li>Movies</li>
              <li>Latest</li>
              <li>MyList</li>
              <li>Browse By Languages</li>
            </ul>
          </nav>
          <div className="header_right">
            <ul>
              <li>
                <SearchIcon />
              </li>
              <li>
                <NotificationsIcon />
              </li>
              <li>
                <AccountBoxIcon />
              </li>
              <li>
                <ArrowDropDownIcon />
              </li>
            </ul>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
