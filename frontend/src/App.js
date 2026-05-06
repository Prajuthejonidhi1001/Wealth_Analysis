import CryptoTracker from "./Components/CryptoTracker";
import About from "./Components/About";
import Home from "./Components/Home";
import { Route, Routes } from "react-router-dom";
import Explore from "./Components/Explore";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import CryptoExplore from "./Components/CryptoExplore";
import SIPCalculator from "./Components/SIPCalculator";
import LumpsumCalculator from "./Components/LumpSum";
import MutualFunds from "./Components/FooterComponents/MutualFunds";
import TypesOfFunds from "./Components/FooterComponents/TypesOfFunds";
import HowToInvest from "./Components/FooterComponents/HowToInvest";
import MutualFundsReturns from "./Components/FooterComponents/MutualFundReturns";
import InvestmentPlan from "./Components/FooterComponents/InvestmentPlan";
import Questions from "./Components/FooterComponents/Questions";
import Videos from "./Components/FooterComponents/Videos";
import Equity from "./Components/FooterComponents/Equity";
import Debt from "./Components/FooterComponents/Debt";
import ELSS from "./Components/FooterComponents/ELSS";
import IndexFund from "./Components/FooterComponents/IndexFund";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return (
      <div style={{ textAlign: "center", padding: "150px 20px", minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        <h1 style={{ color: "#fc8181", fontSize: "3rem", marginBottom: "20px", fontWeight: "bold" }}>Access Restricted</h1>
        <p style={{ color: "#a0aec0", fontSize: "1.2rem", maxWidth: "500px", lineHeight: "1.6" }}>
          This is a premium feature. Please <span style={{ color: "#10b983", fontWeight: "bold", cursor: "pointer" }}>Log In</span> or <span style={{ color: "#10b983", fontWeight: "bold", cursor: "pointer" }}>Sign Up</span> using the button in the top navigation bar to unlock it.
        </p>
      </div>
    );
  }

  return children;
};

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/crypto" element={<CryptoTracker />} />
        <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
        <Route path="/explorecrypto" element={<ProtectedRoute><CryptoExplore /></ProtectedRoute>} />
        <Route path="/sipcalculator" element={<ProtectedRoute><SIPCalculator /></ProtectedRoute>} />
        <Route path="/lumpsumCalculator" element={<ProtectedRoute><LumpsumCalculator /></ProtectedRoute>} />
        <Route path="/mutualFunds" element={<MutualFunds />} />
        <Route path="/typesOfFunds" element={<TypesOfFunds />} />
        <Route path="/howToInvest" element={<HowToInvest />} />
        <Route path="/mutualFundsReturns" element={<MutualFundsReturns />} />
        <Route path="/investmentPlan" element={<InvestmentPlan />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/videos" element={<Videos/>} />
        <Route path="/equity" element={<Equity/>} />
        <Route path="/debt" element={<Debt/>} />
        <Route path="/elss" element={<ELSS/>} />
        <Route path="/index-fund" element={<IndexFund/>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
