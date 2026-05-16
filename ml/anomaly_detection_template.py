"""
CyberSentinel AI - anomaly detection integration template.

This file is a starter template for connecting a real ML model. It is not used by
the demo Node.js backend yet. You can wrap this with FastAPI or call it from a
Python microservice later.
"""
from dataclasses import dataclass
from typing import Dict

@dataclass
class SecurityEvent:
    event_text: str
    source_ip: str
    failed_logins: int = 0
    bytes_out: float = 0.0

class DemoAnomalyModel:
    def predict(self, event: SecurityEvent) -> Dict[str, object]:
        text = event.event_text.lower()
        score = 0.15
        for term in ["malware", "phishing", "ransomware", "exfiltration", "admin", "failed login"]:
            if term in text:
                score += 0.15
        if event.failed_logins > 5:
            score += 0.2
        if event.bytes_out > 1_000_000_000:
            score += 0.2
        score = min(score, 0.99)
        return {
            "anomaly_score": round(score, 3),
            "risk_label": "Critical" if score > 0.85 else "High" if score > 0.65 else "Medium" if score > 0.4 else "Low",
            "recommendation": "Connect a trained model here for production-grade threat detection."
        }

if __name__ == "__main__":
    event = SecurityEvent("multiple failed login attempts followed by admin access", "185.220.101.14", failed_logins=12)
    print(DemoAnomalyModel().predict(event))
