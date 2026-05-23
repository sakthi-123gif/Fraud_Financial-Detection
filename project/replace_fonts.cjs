const fs = require('fs');
let content = fs.readFileSync('src/fintech-dashboard.jsx', 'utf8');
content = content.replace(/'JetBrains Mono', 'Courier New', monospace/g, "'Inter', sans-serif");
content = content.replace(/"monospace"/g, "\"'Outfit', sans-serif\"");
fs.writeFileSync('src/fintech-dashboard.jsx', content);
