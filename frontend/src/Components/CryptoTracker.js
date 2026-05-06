import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CryptoTracker.css";
import { Input } from "@chakra-ui/react";
import { Spinner } from "@chakra-ui/react";
import TicketViewWidget from "./ticketTape";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function CryptoTracker() {
  const [cryptoData, setCryptoData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12); // Number of items to display per page
  const [selectedCrypto, setSelectedCrypto] = useState("bitcoin");
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=200&page=1&sparkline=false`
        );

        setCryptoData(response.data);
        if (response.data) {
          setTimeout(() => {
            setIsLoading(false);
          }, 1500);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await axios.get(
          `https://api.coingecko.com/api/v3/coins/${selectedCrypto}/market_chart?vs_currency=usd&days=30&interval=daily`,
          { crossDomain: true }
        );
        const chartData = {
          labels: response.data.prices.map((data) =>
            new Date(data[0]).toLocaleDateString()
          ),
          datasets: [
            {
              label: `${selectedCrypto.toUpperCase()} Price (USD)`,
              data: response.data.prices.map((data) => data[1]),
              fill: false,
              borderColor: "#0879dc",
              tension: 0.1,
              pointRadius: 4,
            },
          ],
        };
        setChartData(chartData);
      } catch (error) {
        console.log(error);
      }
    };

    if (selectedCrypto) {
      fetchChartData();
    }
  }, [selectedCrypto]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCryptoClick = (id) => {
    setSelectedCrypto(id);
     window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to the top of the page
  };

  const filteredCryptoData = cryptoData.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCryptoData.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  return (
    <>
      <TicketViewWidget />
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        style={{ padding: "60px 20px", textAlign: "center", background: "radial-gradient(circle, rgba(16,185,131,0.05) 0%, rgba(0,0,0,0) 60%)" }}
      >
        <h1 className="future" style={{ marginBottom: "15px", fontSize: "3rem", fontWeight: "900", letterSpacing: "-1px" }}>
          Invest in the future with <br/>
          <span style={{ color: "#10b983", textShadow: "0px 4px 20px rgba(16, 185, 131, 0.4)" }}>Wealth</span> 
          <span style={{ color: "#0879dc", textShadow: "0px 4px 20px rgba(8, 121, 220, 0.4)" }}> Analysis</span>
        </h1>
        <p style={{ color: "#a0aec0", fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
          Track top-performing assets, analyze market trends, and make data-driven investment decisions with our premium financial tools.
        </p>
      </motion.div>
      {selectedCrypto && chartData && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="chart" 
          style={{ background: "rgba(255, 255, 255, 0.03)", padding: "20px", borderRadius: "20px", backdropFilter: "blur(10px)", border: "1px solid rgba(255, 255, 255, 0.05)", margin: "0 auto 40px auto", maxWidth: "90%", boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.3)" }}
        >
          <Line data={chartData} className="chart_data" />
        </motion.div>
      )}
      <div className="cryptoContainer">
        <div className="container">
          <div className="search-bar-holder" style={{ marginBottom: "40px", textAlign: "center" }}>
            <Input
              color="#fff"
              bg="rgba(255, 255, 255, 0.05)"
              borderColor="rgba(255,255,255,0.1)"
              borderRadius="30px"
              p="25px 20px"
              fontSize="1.1rem"
              boxShadow="0 4px 15px rgba(0,0,0,0.2)"
              _focus={{ borderColor: "#10b983", boxShadow: "0 0 15px rgba(16, 185, 131, 0.4)", bg: "rgba(255, 255, 255, 0.1)" }}
              _hover={{ bg: "rgba(255, 255, 255, 0.08)" }}
              placeholder="🔍 Search cryptos at your fingertips..."
              _placeholder={{ opacity: 0.7, color: "#a0aec0" }}
              onChange={handleSearch}
              className="search2"
              width="100%"
              maxWidth="600px"
              mx="auto"
            />
          </div>
          {isLoading ? (
            <div className="spinner">
              <Spinner
                thickness="10"
                emptyColor="black"
                speed="0.85s"
                color="red"
                size="xl"
                height={65}
                width={65}
              />
            </div>
          ) : (
            <>
              <ul className="crypto-list">
                <div className="crypto_Grid">
                  {currentItems.map((item) => (
                    <li
                      key={item.id}
                      className="crypto-item"
                      onClick={(e) => {
                        handleCryptoClick(item.id);
                      }}
                    >
                      <div className="crypto-item-symbol">
                        <img
                          src={item.image}
                          alt={`${item.name} logo`}
                          width="20"
                          height="20"
                        />
                        {item.symbol.toUpperCase()}
                      </div>
                      <div className="crypto-item-details">
                        <div className="crypto-item-name">{item.name}</div>
                        <div className="crypto-item-price">
                          Price: ${item.current_price.toLocaleString()}
                        </div>
                        <div
  className={
    item.price_change_percentage_24h && item.price_change_percentage_24h > 0
      ? "crypto-item-change positive"
      : "crypto-item-change negative"
  }
>
  24h Change:{" "}
  {item.price_change_percentage_24h
    ? item.price_change_percentage_24h.toFixed(2)
    : "N/A"}%
</div>
                        <div className="crypto-item-market-cap">
                          Market Cap: ${item.market_cap.toLocaleString()}
                        </div>
                      </div>
                    </li>
                  ))}
                </div>
              </ul>
             
            </>
          )}
        </div>
        <div className="pagination">
  <button
    onClick={() => paginate(currentPage - 1)}
    disabled={currentPage === 1}
  >
    Previous
  </button>
  <button
    onClick={() => paginate(currentPage + 1)}
    disabled={indexOfLastItem >= filteredCryptoData.length}
  >
    Next
  </button>
</div>

        <div className="explore_div">
          <Link to={"/explorecrypto"}>
          <button className="explore_button">
            <span> </span>
            <span> </span>
            <span> </span>
            <span> </span>
           <div className="arr"> Explore More <FaArrowRight/> </div>
          </button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default CryptoTracker;
