const API_URL = "http://65.2.153.67:5000";

function testBackend() {
    fetch(`${API_URL}/api/hello`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("result").innerText = data.message;
        })
        .catch(error => {
            console.error("API Error:", error);
            document.getElementById("result").innerText =
                "Backend connection failed";
        });
}