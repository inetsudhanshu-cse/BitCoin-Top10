import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [bitcoinData, setBitcoinData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);
  useEffect(() => {
   const fetchData = async () => {
  try {
    setLoading(true);
    const response = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1"
    );
    const data = await response.json();
    setBitcoinData(data);
  } catch (error) {
    console.error("Error", error);
  } finally {
    setLoading(false); 
  }
};
    fetchData();
  }, [refresh]);

  if (loading) {
    return (
      <div className="CryptoApp">
        <div className="CryptoHeader">
          <h1>🌐 Crypto Dashboard</h1>
          <p>Fetching top 10 coins by market cap...</p>
        </div>
        <div className="LoadingState">Loading...</div>
      </div>
    );
  }

  return (
    <div className="CryptoApp">
      <div className="CryptoHeader">
        <h1>🌐 Crypto Dashboard</h1>
        <p>Top 10 coins by market cap, refreshed from CoinGecko.</p>
      </div>
      <button className="RefreshButton" onClick={() => setRefresh(!refresh)}>
        Refresh
      </button>
      <div className="CoinGrid">
        {bitcoinData.map((coin) => (
          <div key={coin.id} className="CoinCard">
            <img className="CoinImage" src={coin.image} alt={coin.name} />
            <div className="CoinInfo">
              <h3>{coin.name}</h3>
              <p className="CoinPrice">${coin.current_price.toLocaleString()}</p>
              <p className="CoinMeta">
                Market Cap: ${coin.market_cap.toLocaleString()}
              </p>
              <p className={coin.price_change_percentage_24h >= 0 ? 'PriceChange positive' : 'PriceChange negative'}>
                24h: {coin.price_change_percentage_24h.toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;