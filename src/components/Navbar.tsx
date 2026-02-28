import { NavLink } from "react-router-dom";
import WalletButton from "./WalletButton";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">DeFi Pool</div>
      <nav className="navbar__nav">
        <NavLink to="/" className="navbar__link">
          Dashboard
        </NavLink>
        <NavLink to="/pools" className="navbar__link">
          Pools
        </NavLink>
      </nav>
      <WalletButton />
    </header>
  );
};

export default Navbar;
