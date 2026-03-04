function analyzeURL() {
    const url = document.getElementById("urlInput").value.trim();
    const result = document.getElementById("result");

    if (url === "") {
        result.style.color = "yellow";
        result.innerText = "Please enter a URL!";
        return;
    }

    let riskScore = 0;

    // Check for HTTPS
    if (!url.startsWith("https://")) {
        riskScore++;
    }

    // Suspicious keywords
    const suspiciousWords = ["login", "verify", "bank", "free", "secure", "update"];
    suspiciousWords.forEach(word => {
        if (url.toLowerCase().includes(word)) {
            riskScore++;
        }
    });

    // URL length check
    if (url.length > 75) {
        riskScore++;
    }

    // Special characters check
    if (url.includes("@") || url.includes("-")) {
        riskScore++;
    }

    // Final result
    if (riskScore <= 1) {
        result.style.color = "lightgreen";
        result.innerText = "✅ Safe URL";
    } else if (riskScore <= 3) {
        result.style.color = "orange";
        result.innerText = "⚠️ Suspicious URL";
    } else {
        result.style.color = "red";
        result.innerText = "❌ Dangerous URL";
    }
}