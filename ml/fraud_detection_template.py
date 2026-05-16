"""
FinGuard AI - Fraud Detection Template

This file is a placeholder for connecting a real machine-learning model.
Possible models:
- Logistic Regression / Random Forest / XGBoost
- Isolation Forest for anomaly detection
- Autoencoder-based transaction anomaly detection
- Graph-based fraud ring detection

Expected input example:
{
    "amount": 4820,
    "merchant_risk": 0.78,
    "location_distance_km": 3800,
    "attempts_last_10min": 12,
    "new_device": 1,
    "customer_age_days": 540
}
"""

from dataclasses import dataclass

@dataclass
class FraudPrediction:
    fraud_probability: float
    risk_level: str
    recommendation: str


def predict_fraud(features: dict) -> FraudPrediction:
    """Replace this demo logic with a trained sklearn/XGBoost/PyTorch model."""
    amount = float(features.get("amount", 0))
    attempts = int(features.get("attempts_last_10min", 0))
    new_device = int(features.get("new_device", 0))
    merchant_risk = float(features.get("merchant_risk", 0.2))

    score = 0.20
    if amount > 1000:
        score += 0.12
    if amount > 5000:
        score += 0.18
    if attempts >= 5:
        score += 0.20
    if new_device:
        score += 0.15
    score += min(0.25, merchant_risk * 0.25)
    score = min(score, 0.97)

    if score >= 0.85:
        level = "Critical"
        action = "Freeze transaction and escalate to fraud operations."
    elif score >= 0.70:
        level = "High"
        action = "Hold transaction for manual review."
    elif score >= 0.45:
        level = "Medium"
        action = "Request step-up verification."
    else:
        level = "Low"
        action = "Approve with passive monitoring."

    return FraudPrediction(score, level, action)


if __name__ == "__main__":
    sample = {
        "amount": 4820,
        "merchant_risk": 0.8,
        "attempts_last_10min": 12,
        "new_device": 1
    }
    print(predict_fraud(sample))
