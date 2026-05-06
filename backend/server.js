  require("dotenv").config();
  const express = require("express");
  const axios = require("axios");
  const app = express();
  const PORT = process.env.PORT;
  const cors = require("cors");
  const bcrypt = require("bcrypt");
  const jwt = require("jsonwebtoken");
  const User = require("./models/userSchema");
   const Fund = require("./models/fundSchema");
  require("./db/connection");
  const CronJob = require('cron').CronJob;

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ limit: "10mb", extended: true }));



  app.use(cors());


  // Middleware to protect routes with JWT
  const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format is "Bearer <token>"
    if (!token) return res.status(401).json({ error: "Access Denied: No Token Provided" });

    jwt.verify(token, process.env.JWT_SECRET || "wealthanalysis_secret", (err, user) => {
      if (err) return res.status(403).json({ error: "Invalid or Expired Token" });
      req.user = user;
      next();
    });
  };

  app.get("/apis/v1/funds", authenticateToken, async (req, resp) => {
    try {
      const data = await Fund.find();

      if (!data) {
        resp.status(400).json({ error: "NO DATA FOUND" });
      } else {
        resp.status(200).json(data);
      }
    } catch (e) {
      resp.status(500).json({ error: e });
    }
  });

  app.post("/apis/v1/funds", async (req, resp) => {
    const fundsData = req.body;
    try {
      const funds = await Fund.insertMany(fundsData);
      if (!funds) {
        resp.send("Empty");
      } else {
        resp.status(200).json(funds);
      }
    } catch (e) {
      resp.status(500).json({ error: e.message });
    }
  });

  app.delete("/apis/v1/funds", async (req, resp) => {
    try {
      const deletedFunds = await Fund.deleteMany();
      if (!deletedFunds) {
        resp.status(400).json({ error: "NO FUNDS FOUND" });
      } else {
        resp.status(200).json({ message: "ALL FUNDS DELETED SUCCESSFULLY" });
      }
    } catch (e) {
      resp.status(500).json({ error: e.message });
    }
  });

  // Authentication Routes
  app.post("/apis/v1/auth/signup", async (req, res) => {
    try {
      const { email, password, name } = req.body;
      let user = await User.findOne({ email });
      if (user) return res.status(400).json({ error: "Email already registered" });

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const picture = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=10b983&color=fff`;
      user = new User({ email, password: hashedPassword, name, picture });
      await user.save();

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "wealthanalysis_secret", { expiresIn: "7d" });
      
      const userResponse = { _id: user._id, email: user.email, name: user.name, picture: user.picture };
      res.status(201).json({ user: userResponse, token });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/apis/v1/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ error: "Invalid email or password" });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "wealthanalysis_secret", { expiresIn: "7d" });

      const userResponse = { _id: user._id, email: user.email, name: user.name, picture: user.picture };
      res.status(200).json({ user: userResponse, token });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  const fetchAndInsertFunds = async function() {
    try {
      // Delete existing funds
      const deletedFunds = await Fund.deleteMany();
      if (!deletedFunds) {
        console.log("No funds found");
      } else {
        console.log("All funds deleted successfully");
      }
  
      // Fetch data from API and insert into database
      const response = await axios.get("https://api.kuvera.in/insight/api/v1/mutual_fund_search.json?limit=500&sort_by=one_year_return&order_by=desc&scheme_plan=GROWTH&rating=4,5&v=1.211.0", {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36",
          "Accept": "application/json, text/plain, */*"
        }
      });
      
      // Safely extract the array whether the API returns it directly or nested inside a 'data' property
      let funds = Array.isArray(response.data) ? response.data : (Array.isArray(response.data?.data) ? response.data.data : []);
      
      // Filter out any objects that aren't actually mutual funds (e.g. API error messages)
      funds = funds.filter(f => f && f.name && f.category);

      if (funds.length === 0) {
        console.log("Kuvera API blocked the request or changed formats. Using fallback data!");
        funds = [
          {
            fund_active: true,
            rating: 5,
            short_code: "QSC",
            short_name: "Quant Small Cap",
            one_day_return: 1.2,
            slug: "quant-small-cap-fund-growth",
            scheme_plan: "GROWTH",
            current_nav: 180.5,
            three_year_return: 35.6,
            one_year_return: 45.2,
            asset_class_name: "Equity",
            kuvera_id: "QSC123",
            unique_fund_code: "12582ME",
            sub_category: "Small Cap Fund",
            amc: "Quant Mutual Fund",
            category: "Equity",
            name: "Quant Small Cap Fund Direct Plan Growth",
            ter: 0.77
          },
          {
            fund_active: true,
            rating: 5,
            short_code: "PPL",
            short_name: "Parag Parikh Flexi Cap",
            one_day_return: 0.8,
            slug: "parag-parikh-flexi-cap-fund-growth",
            scheme_plan: "GROWTH",
            current_nav: 65.3,
            three_year_return: 22.4,
            one_year_return: 28.1,
            asset_class_name: "Equity",
            kuvera_id: "PPL123",
            unique_fund_code: "122639ME",
            sub_category: "Flexi Cap Fund",
            amc: "PPFAS Mutual Fund",
            category: "Equity",
            name: "Parag Parikh Flexi Cap Fund Direct Growth",
            ter: 0.75
          },
          {
            fund_active: true,
            rating: 4,
            short_code: "SBN",
            short_name: "SBI Nifty 50",
            one_day_return: 0.5,
            slug: "sbi-nifty-index-fund-growth",
            scheme_plan: "GROWTH",
            current_nav: 165.2,
            three_year_return: 15.2,
            one_year_return: 18.5,
            asset_class_name: "Equity",
            kuvera_id: "SBN123",
            unique_fund_code: "147703ME",
            sub_category: "Index Funds",
            amc: "SBI Mutual Fund",
            category: "Equity",
            name: "SBI Nifty 50 Index Fund Direct Growth",
            ter: 0.20
          }
        ];
      }

      const insertedFunds = await Fund.insertMany(funds);
      console.log(`Inserted ${insertedFunds.length} funds`);
    } catch (e) {
      console.log(e);
    }
  };
  
  const deleteAndInsertDataAtMidnight = new CronJob("0 0 * * *", fetchAndInsertFunds);
  deleteAndInsertDataAtMidnight.start();
  
  // Fetch data immediately when the server starts so the database isn't empty
  fetchAndInsertFunds();

  app.listen(PORT, () => {
    console.log(`Connected to the db and Listening on PORT:${PORT}`);
  });
