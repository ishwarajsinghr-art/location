document.getElementById('trackForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const phoneNumber = document.getElementById('phoneNumber').value;
    fetch('/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber }),
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('trackingStatus').innerText =
            `Status: ${data.status} for ${data.number} at ${data.time}`;
    })
    .catch(error => {
        console.error('Error:', error);
    });
});