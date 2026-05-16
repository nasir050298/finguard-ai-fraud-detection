# FinGuard AI — AI Fraud Detection & Financial Risk Dashboard

FinGuard AI is a full-stack AI fraud detection and financial risk dashboard for transaction monitoring, suspicious activity analysis, customer risk scoring, AML review, fraud case management, and financial analytics.

The current version is a portfolio/demo system with a simulated fraud-risk engine and a machine-learning integration template. It is designed so real models such as Random Forest, XGBoost, Isolation Forest, Autoencoders, or PyTorch/TensorFlow models can be connected later.

---

## Project Overview

FinGuard AI provides a professional FinTech command center where users can analyze transaction behavior, monitor fraud alerts, review risk scores, and manage suspicious payment cases.

This project is suitable for:

- AI portfolio demonstration
- FinTech fraud detection prototype
- Banking risk dashboard concept
- Transaction monitoring system demo
- Full-stack AI application showcase

---

## Features

- Role-based demo login
- AI financial risk dashboard with KPIs
- Transaction fraud analysis workflow
- Simulated fraud probability and risk classification
- Suspicious payment case table
- AML and customer risk monitoring concept
- Fraud trend analytics using Recharts
- Risk distribution charts
- Realtime fraud alerts using Socket.IO
- Professional dark navy / emerald / gold FinTech theme
- Animated interface using Framer Motion
- Python fraud detection integration template

---

## Tech Stack

### Frontend

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
- Socket.IO Client

### Backend

- Node.js
- Express
- TypeScript
- Socket.IO
- JWT-style demo authentication
- In-memory demo data

### AI/ML Integration

- Python fraud detection template
- Model integration structure for fraud scoring
- Demo risk engine for current version

---

## Demo Login

Admin:

```txt
Email: admin@finguard.ai
Password: password123
```

Fraud Analyst:

```txt
Email: analyst@finguard.ai
Password: password123
```

Risk Manager:

```txt
Email: manager@finguard.ai
Password: password123
```

---

## Run Locally

Install root dependencies:

```bash
npm install
```

Install frontend and backend dependencies:

```bash
npm run install:all
```

Start the project:

```bash
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

---

## Project Structure

```txt
finguard-ai-fraud-detection/
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── ml/
│   └── fraud_detection_template.py
├── package.json
├── README.md
└── .gitignore
```

---

## Current AI Status

The current version uses a demo fraud-risk engine so the full-stack project can run without external APIs, private banking datasets, or trained model files.

Current status:

```txt
Frontend dashboard: Working
Backend API: Working
Transaction analyzer: Working
Fraud prediction workflow: Demo/simulated
Realtime fraud alerts: Working
Machine-learning template: Included
Real trained model integration: Not connected yet
```

This means the project is ready as a portfolio prototype, but real fraud detection requires connecting a trained model and real transaction datasets.

---

## How to Integrate a Real Fraud Model

To make FinGuard AI perform real fraud detection, a trained ML model can be connected using the included Python template.

Suggested steps:

1. Prepare a transaction fraud dataset.
2. Train a fraud detection model using Logistic Regression, Random Forest, XGBoost, Isolation Forest, Autoencoder, or a neural network.
3. Save the trained model as `.pkl`, `.joblib`, `.pt`, or another suitable format.
4. Update `ml/fraud_detection_template.py` to load the trained model.
5. Apply the same feature preprocessing used during training.
6. Send transaction features from the backend to the inference service.
7. Return real fraud probability, risk level, and recommendation to the frontend.
8. Store prediction history in a real database.

---

## Future Improvements

The current version of FinGuard AI is a portfolio/demo project. In future versions, the following improvements can be added:

- Real fraud detection model integration
- Support for Random Forest, XGBoost, Isolation Forest, Autoencoder, and neural-network models
- Real transaction dataset preprocessing pipeline
- Customer behavior profiling and historical spending analysis
- AML monitoring dashboard with suspicious transaction pattern detection
- KYC verification workflow
- Credit risk scoring module
- Fraud case investigation workflow with assigned analysts
- Rule engine for configurable fraud policies
- Batch transaction upload and batch fraud scoring
- Graph-based fraud ring detection
- Device fingerprinting and location anomaly scoring
- Merchant risk scoring and chargeback analysis
- Fraud model performance dashboard with precision, recall, F1-score, ROC-AUC, and confusion matrix
- Explainable AI reports using feature importance or SHAP-style explanations
- PDF export for fraud investigation reports
- Persistent database integration using MongoDB or PostgreSQL
- Secure authentication with password hashing and JWT refresh tokens
- Role-based access control for Admin, Analyst, Manager, and Auditor
- Audit logs for financial compliance
- Email/SMS alerts for critical fraud events
- API documentation using Swagger or Postman collection
- Docker support for deployment
- Production-level validation, logging, and error handling

---

## Security Notice

This project is for educational, portfolio, and demonstration purposes only. The current version uses demo authentication and a simulated fraud-risk engine. It should not be used in real banking, payment, or financial-risk environments without secure authentication, database persistence, model validation, privacy controls, audit logging, compliance review, and deployment hardening.

---

## GitHub Description

A full-stack AI fraud detection and financial risk dashboard built with React, TypeScript, Express, Socket.IO, Recharts, Framer Motion, and ML integration templates for transaction monitoring, risk scoring, suspicious activity alerts, and fraud analytics.
