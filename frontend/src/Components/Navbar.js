
import "./Navbar.css";
import LoginButton from "./login";
import { Link } from "react-router-dom";
import { FaFeatherAlt, FaChartPie } from "react-icons/fa";



export default function Navbar() {


  return (
    <>
      <header className="header" style={{ position: "sticky", top: 0, zIndex: 1000, background: "rgba(15, 23, 42, 0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="Navbar">
          <Link to="/" className="logo_container" style={{ textDecoration: "none" }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '26px', fontWeight: '800', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
              <FaChartPie style={{ color: '#10b983', fontSize: '32px' }} />
              <span style={{ letterSpacing: '1px' }}>Wealth<span style={{ color: '#10b983' }}>Analysis</span></span>
            </div>
          </Link>

         
          <div className="links">
            <Link to="/crypto">
              <button className="buttons">Explore Crypto</button>
            </Link>

            <Link to="/explorecrypto">
            <button className="buttons">Crypto Insights </button>
            </Link>

            
            <Link to="/explore">
            <button className="buttons"> Explore Mutual Funds<FaFeatherAlt/> </button>
            </Link>

            <Link to="/sipcalculator">
            <button className="buttons">SIP Calculator </button>
            </Link>

            
            <Link to="/lumpsumCalculator">
            <button className="buttons">Lumpsum Calculator</button>
            </Link>
           
         

            <LoginButton />
          </div>
        </div>
        </header>
      
      
    </>
  );
}
