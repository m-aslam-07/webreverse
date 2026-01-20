function encode() {
  const input = document.getElementById("inp").value;

  const utf8Bytes = new TextEncoder().encode(input);

  let binary = "";
  for (const b of utf8Bytes) {
    binary += String.fromCharCode(b);
  }

  const base64 = btoa(binary);

  document.getElementById("out").textContent = base64;
}

// Add animated binary background
function createBinaryBackground() {
  const container = document.createElement('div');
  container.className = 'binary-background';
  document.body.appendChild(container);
  
  const chars = ['0', '1'];
  
  function createDigit() {
    const digit = document.createElement('div');
    digit.className = 'binary-digit';
    digit.textContent = chars[Math.floor(Math.random() * chars.length)];
    digit.style.left = Math.random() * 100 + 'vw';
    digit.style.animationDuration = (Math.random() * 10 + 10) + 's';
    digit.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(digit);
    
    setTimeout(() => {
      digit.remove();
    }, parseFloat(digit.style.animationDuration) * 1000);
  }
  
  // Create initial digits
  for(let i = 0; i < 50; i++) {
    createDigit();
  }
  
  // Keep creating new digits
  setInterval(createDigit, 300);
}

// Create scan line
function createScanLine() {
  const scanLine = document.createElement('div');
  scanLine.className = 'scan-line';
  document.body.appendChild(scanLine);
}

// Initialize effects when page loads
document.addEventListener('DOMContentLoaded', function() {
  createBinaryBackground();
  createScanLine();
  
  // Add placeholder text to input
  const inp = document.getElementById('inp');
  inp.placeholder = 'Enter text to encode...';
  
  // Add cursor effect to output
  const output = document.getElementById('out');
  output.style.cursor = 'text';
});