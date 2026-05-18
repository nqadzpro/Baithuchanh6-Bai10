document.querySelector('form').addEventListener('submit',function(e) {
    e.preventDefault();
    const amount = document.querySelector('input[name="soluong"]').value;
    const fromCurrency = document.getElementById('from').value;
    const toCurrency = document.getElementById('to').value;
    const conversionRates = {
        'USD': { 'VND' : 25000 },
        'VND': { 'USD' : 1/25000 }
    };
    if (conversionRates[fromCurrency] && conversionRates[fromCurrency][toCurrency]) 
    {
        const rate = conversionRates[fromCurrency][toCurrency];
        const result = amount * rate;
        document.getElementById('result').innerText = `${amount} ${fromCurrency} = ${result.toFixed(0)} ${toCurrency}`;
    } else {
        document.getElementById('result').innerText = "Conversion not available.";
    }
});         