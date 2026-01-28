
import './App.css';

function App() {
  return (
    <div className="lobsterqueen-container">
      <header className="lq-header">
        <img
          src="https://storage.googleapis.com/inference-ns-responses/ebe437b5-889a-47e6-9a80-6cb50d918281.png?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=inference-ns-responses%40silicon-topic-479701-i9.iam.gserviceaccount.com%2F20260127%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20260127T144309Z&X-Goog-Expires=604800&X-Goog-SignedHeaders=host&X-Goog-Signature=04dd25e34ea035dbee8c101f566865fe35f90b4aa87247a4b4f79f4d86a9dccbca97558a1dec923dea0e66bb054aee09af563f20faa36dd73329a7f98e1d4669833cc8a8946c50f5a9e3bd935a9241ab7c7e7fd289a31e0901a518a8fc60c2b121185ece75079847d57be1707708845bebced0a741fd37472cf2ae1907d0697f6e101d68aaae96110c1c967de06841b313b695633aeaca8a6125af2774f3e55f2ea8ff0f59cdcf8fba90730baeedb5c627ccb9836a4e57347c6ec57409487b68757e7dda10747c94fd6d26199c58d2b9a394a455a7e6e9695f668b216b5e8aca9f5415de5010e71ed9aa5955ab966d1412393481ad162501fdd9fb9c63ce56a1"
          alt="LobsterQueen Logo"
          className="lq-logo"
        />
        <h1>LobsterQueen</h1>
        <p className="lq-tagline">The Reigning MemeCoin of the Sea!</p>
        <a href="#buy" className="lq-cta">Buy $LQ Now</a>
        <div className="lq-socials">
          <a href="https://x.com/lobster_queen" target="_blank" rel="noopener noreferrer" title="X">
            <img src="/src/assets/lobsterqueen/twitter.svg" alt="X" className="lq-social-icon" />
          </a>
          <a href="https://t.me/lobster_queen" target="_blank" rel="noopener noreferrer" title="Telegram">
            <img src="/src/assets/lobsterqueen/telegram.svg" alt="Telegram" className="lq-social-icon" />
          </a>
        </div>
        <div className="lq-contract-address">Contract address <strong>Coming Soon</strong></div>
      </header>

      <section className="lq-section lq-tokenomics">
        <h2>Tokenomics</h2>
        <ul>
          <li><strong>Total Supply:</strong> 1,000,000,000 $LQ</li>
          <li><strong>Liquidity:</strong> 50%</li>
          <li><strong>Community Rewards:</strong> 30%</li>
          <li><strong>Team:</strong> 10%</li>
          <li><strong>Marketing:</strong> 10%</li>
        </ul>
      </section>

      <section className="lq-section lq-roadmap">
        <h2>Roadmap</h2>
        <ol>
          <li>Launch & Listing</li>
          <li>1,000 Holders</li>
          <li>Meme Contest</li>
          <li>Charity for Lobsters</li>
          <li>To the Moon!</li>
        </ol>
      </section>

      <section className="lq-section lq-team">
        <h2>Meet the Team</h2>
        <div className="lq-team-list">
          <div className="lq-team-member">
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Queen Lobster" />
            <p><strong>Queen Lobster</strong><br />Founder & Meme Queen</p>
            <a href="https://x.com/lobster_queen" target="_blank" rel="noopener noreferrer" title="X" className="lq-team-twitter">
              <img src="/src/assets/lobsterqueen/twitter.svg" alt="X" style={{width:'22px',height:'22px',verticalAlign:'middle'}} />
            </a>
          </div>
          <div className="lq-team-member">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Claw Dev" />
            <p><strong>Claw Dev</strong><br />Lead Developer</p>
            <a href="https://x.com/lobster_queen" target="_blank" rel="noopener noreferrer" title="X" className="lq-team-twitter">
              <img src="/src/assets/lobsterqueen/twitter.svg" alt="X" style={{width:'22px',height:'22px',verticalAlign:'middle'}} />
            </a>
          </div>
          <div className="lq-team-member">
            <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Shell Marketer" />
            <p><strong>Shell Marketer</strong><br />Marketing Guru</p>
            <a href="https://x.com/lobster_queen" target="_blank" rel="noopener noreferrer" title="X" className="lq-team-twitter">
              <img src="/src/assets/lobsterqueen/twitter.svg" alt="X" style={{width:'22px',height:'22px',verticalAlign:'middle'}} />
            </a>
          </div>
        </div>
      </section>

      <section className="lq-section lq-buy" id="buy">
        <h2>How to Buy LQ on PumpFun</h2>
        <p>Buying LQ on PumpFun is simple and fast. Follow the steps below to get started.</p>
        <ol style={{ textAlign: 'left', maxWidth: 500, margin: '0 auto 1.5rem auto' }}>
          <li><strong>Prepare a Solana Wallet</strong><br />
            Download and set up a Solana-compatible wallet such as Phantom or Solflare. Make sure your wallet is funded with SOL to cover the purchase and transaction fees.
          </li>
          <li><strong>Visit PumpFun</strong><br />
            Go to PumpFun and search for LQ using the official token contract address to avoid fake tokens.
          </li>
          <li><strong>Connect Your Wallet</strong><br />
            Click Connect Wallet and approve the connection using your Solana wallet.
          </li>
          <li><strong>Buy LQ</strong><br />
            Enter the amount of SOL you want to spend, review the transaction details, and confirm the purchase.
          </li>
          <li><strong>Confirm and Hold</strong><br />
            Once the transaction is completed, LQ will appear in your wallet. You are now officially part of the LQ community.
          </li>
        </ol>
        <a href="#" className="lq-cta lq-cta-buy">Buy $LQ</a>
      </section>

      <footer className="lq-footer">
        <p>© 2026 LobsterQueen. All memes reserved 🦞👑</p>
      </footer>
    </div>
  );
}

export default App;
