// script.js
// Mock data with added image URLs (use real Unsplash links or your assets)
const priceData = {
    "Rice (per kg)": {
        "Lagos Market": 1500,
        "Abuja Market": 1400,
        "Kano Market": 1300,
        "Benin Market": 1450,
        image: "https://source.unsplash.com/random/300x200/?rice"
    },
    "Beans (per kg)": {
        "Lagos Market": 1200,
        "Abuja Market": 1100,
        "Kano Market": 1000,
        "Benin Market": 1150,
        image: "https://source.unsplash.com/random/300x200/?beans"
    },
    "Tomatoes (per basket)": {
        "Lagos Market": 5000,
        "Abuja Market": 4500,
        "Kano Market": 4000,
        "Benin Market": 4800,
        image: "https://source.unsplash.com/random/300x200/?tomatoes"
    },
    "Cooking Oil (per liter)": {
        "Lagos Market": 2000,
        "Abuja Market": 1900,
        "Kano Market": 1800,
        "Benin Market": 1950,
        image: "https://source.unsplash.com/random/300x200/?oil"
    }
};

document.getElementById('compareForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const item = document.getElementById('itemSelect').value;
    const selectedMarkets = Array.from(document.getElementById('marketSelect').selectedOptions).map(option => option.value);
    
    if (!item || selectedMarkets.length === 0) {
        alert('Please select an item and at least one market.');
        return;
    }
    
    const resultsSection = document.getElementById('results');
    resultsSection.innerHTML = ''; // Clear previous
    
    // Create chart container
    const chartContainer = document.createElement('div');
    chartContainer.className = 'mb-5 animate-fade-in';
    const canvas = document.createElement('canvas');
    canvas.id = 'priceChart';
    chartContainer.appendChild(canvas);
    resultsSection.appendChild(chartContainer);
    
    // Prepare data for chart and cards
    let prices = [];
    let labels = [];
    let marketPrices = {};
    selectedMarkets.forEach(market => {
        const price = priceData[item][market] || 'N/A';
        marketPrices[market] = price;
        if (price !== 'N/A') {
            prices.push(price);
            labels.push(market);
        }
    });
    
    // Render Chart.js bar chart
    new Chart(canvas, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: `${item} Prices (NGN)`,
                data: prices,
                backgroundColor: 'rgba(40, 167, 69, 0.7)', // Green bars
                borderColor: 'rgba(40, 167, 69, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true }
            },
            animation: { duration: 1500 }
        }
    });
    
    // Find min/max
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    
    // Create cards row
    const cardsRow = document.createElement('div');
    cardsRow.className = 'row g-4';
    selectedMarkets.forEach(market => {
        const price = marketPrices[market];
        if (price === 'N/A') return;
        
        const col = document.createElement('div');
        col.className = 'col-md-3';
        const card = document.createElement('div');
        card.className = 'card h-100 animate-fade-in';
        
        // Item image
        const img = document.createElement('img');
        img.src = priceData[item].image;
        img.className = 'card-img-top';
        img.alt = item;
        card.appendChild(img);
        
        const body = document.createElement('div');
        body.className = 'card-body text-center';
        body.innerHTML = `
            <h5 class="card-title">${market}</h5>
            <p class="card-text fw-bold">₦${price}</p>
        `;
        
        // Badges for min/max
        if (prices.length > 1) {
            if (price === minPrice) {
                const badge = document.createElement('span');
                badge.className = 'badge badge-success mb-2';
                badge.textContent = 'Cheapest';
                body.appendChild(badge);
            }
            if (price === maxPrice) {
                const badge = document.createElement('span');
                badge.className = 'badge badge-danger mb-2';
                badge.textContent = 'Highest';
                body.appendChild(badge);
            }
        }
        
        card.appendChild(body);
        col.appendChild(card);
        cardsRow.appendChild(col);
    });
    
    resultsSection.appendChild(cardsRow);
    
    // Summary
    const summary = document.createElement('p');
    summary.className = 'text-center mt-4 lead';
    summary.textContent = `Visual comparison of ${item} across ${selectedMarkets.length} markets. Save up to ₦${maxPrice - minPrice} by shopping smart!`;
    resultsSection.appendChild(summary);
    
    // For real data: Uncomment and adapt
    // fetch('https://api.example.com/prices?item=' + item).then(response => response.json()).then(data => { /* Update priceData */ });
});