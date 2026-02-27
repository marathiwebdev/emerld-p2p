// Configuration
const BUY_RATE = 96.50;
const SELL_RATE = 92.25;
const WHATSAPP_NUMBER = "+919112693374";

let currentMode = 'buy'; // 'buy' or 'sell'

// DOM Elements
const modeText = document.getElementById('mode-text');
const displayRate = document.getElementById('display-rate');
const displayTotal = document.getElementById('display-total');
const amountInput = document.getElementById('amount');
const buyTab = document.getElementById('buy-tab');
const sellTab = document.getElementById('sell-tab');

function setMode(mode) {
    currentMode = mode;

    // Update UI
    if (mode === 'buy') {
        buyTab.classList.add('active');
        sellTab.classList.remove('active');
        modeText.innerText = 'pay';
    } else {
        sellTab.classList.add('active');
        buyTab.classList.remove('active');
        modeText.innerText = 'receive';
    }

    calculate();
}

function calculate() {
    const amount = parseFloat(amountInput.value) || 0;
    const rate = currentMode === 'buy' ? BUY_RATE : SELL_RATE;
    const total = amount * rate;

    displayRate.innerText = `₹ ${rate.toFixed(2)}`;
    displayTotal.innerText = `₹ ${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function redirectToWhatsApp() {
    const amount = amountInput.value || 0;
    const rate = currentMode === 'buy' ? BUY_RATE : SELL_RATE;
    const total = (amount * rate).toLocaleString('en-IN', { minimumFractionDigits: 2 });
    const action = currentMode === 'buy' ? 'Buying' : 'Selling';

    const message = `Hello, I am interested in ${action} assets on Emerald P2P.\n\n` +
        `*Amount:* ${amount} USD\n` +
        `*Expected Rate:* ₹ ${rate.toFixed(2)}\n` +
        `*Total ${currentMode === 'buy' ? 'Payable' : 'Receivable'}:* ₹ ${total}\n\n` +
        `Please confirm the transaction details.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    calculate();
});

