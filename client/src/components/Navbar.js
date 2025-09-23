import { Link } from "react-router-dom";
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import AddIcon from '@mui/icons-material/Add';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import LogoutIcon from '@mui/icons-material/Logout';
import LockOpenIcon from '@mui/icons-material/LockOpen';import { useContext } from "react";
import HowToRegIcon from '@mui/icons-material/HowToReg';
import InstagramIcon from '@mui/icons-material/Instagram';
import { AuthContext } from "../helpers/AuthContext";
import "../styles/Navbar.css";


function Navbar({ logout }) {
  const { authState } = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="navbar-logo">
        <div className="button-logo">
          <InstagramIcon style={{ cursor: "pointer", fontSize: 32, color: "white" }}/>
        </div>
      </div>
      <div className="navbar-links">
        <Link to="/Home">
          <div className="button">
            <HomeFilledIcon style={{ cursor: "pointer" }} />
          </div>
        </Link>
        <Link to="/Createpost">
          <div className="button">
            <AddIcon style={{ cursor: "pointer" }} />
          </div>
        </Link>
        {authState.status ? (
          <Link to={`/Profile/${authState.id}`}>
            <div className="button">
              <AccountBoxIcon style={{ cursor: "pointer" }} />
            </div>
          </Link>
        ) :
          (
            <>
              <Link to={"/Login"}>
                <div className="button">
                  <LockOpenIcon style={{ cursor: "pointer" }} />
                </div>
              </Link>
              <Link to={"/Registration"}>
                <div className="button">
                  <HowToRegIcon style={{ cursor: "pointer" }} />
                </div>
              </Link>
            </>
          )
        }
      </div>
      <div className="navbar-logout">
        <div className="button" onClick={logout}>
          <LogoutIcon style={{ cursor: "pointer", fontSize: 32, color: "white" }} />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
