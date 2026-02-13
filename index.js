const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>DigitalOcean App</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        
        .container {
          text-align: center;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          max-width: 600px;
          margin: 0 1rem;
        }
        
        h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .emoji {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .description {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          opacity: 0.9;
          line-height: 1.6;
        }
        
        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }
        
        .feature {
          background: rgba(255, 255, 255, 0.1);
          padding: 1rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .feature h3 {
          margin-bottom: 0.5rem;
          color: #ffd700;
        }
        
        .status {
          display: inline-block;
          background: #4caf50;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          margin-top: 1rem;
          font-weight: 600;
        }
        
        @media (max-width: 768px) {
          h1 { font-size: 2rem; }
          .emoji { font-size: 3rem; }
          .description { font-size: 1rem; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="emoji">🚀</div>
        <h1>Welcome to DigitalOcean</h1>
        <p class="description">
          Your application is running successfully on DigitalOcean's cloud infrastructure. 
          Experience fast, reliable, and scalable hosting for your projects.
        </p>
        
        <div class="features">
          <div class="feature">
            <h3>⚡ Lightning Fast</h3>
            <p>Optimized performance</p>
          </div>
          <div class="feature">
            <h3>� Secure</h3>
            <p>Enterprise-grade security</p>
          </div>
          <div class="feature">
            <h3>📈 Scalable</h3>
            <p>Grow with your needs</p>
          </div>
        </div>
        
        <div class="status">🟢 Server Online</div>
      </div>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
  console.log("📍 Visit: http://localhost:3000");
});
