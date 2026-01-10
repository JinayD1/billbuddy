# BillBuddy 💸

BillBuddy is a fintech web application that helps users **track unexpected price hikes in recurring bills** and **automatically initiate negotiations with service providers**.  
The project won **1st place out of 50+ teams** at the **UWaterloo PM Club Hackathon** and was designed with **bank-grade security, consent, and scalability** in mind.

---

## Project info

**Hackathon**: UWaterloo PM Club Hackathon  
**Achievement**: 🥇 1st Place (50+ hackers)  
**Author**: Jinay Desai  

---

## 🎥 Demo video
https://github.com/user-attachments/assets/7973693b-1cef-4eb5-8786-f53a383e496c

## What does BillBuddy do?

BillBuddy enables users to:
- Upload and store bills securely
- Track historical bill prices and identify anomalies
- Visualize pricing trends over time
- Automatically generate and send negotiation emails to service providers
- Explore future integration with **consent-based Open Banking APIs**

---

## Key features

- 📄 **Bill Upload & Secure Storage**  
  Upload utility and subscription bills with secure storage using cloud infrastructure.

- 📊 **Price Analytics & Trend Detection**  
  Detect unexpected price hikes by comparing historical bill data.

- ✉️ **Automated Negotiation Emails**  
  Generate and send provider outreach emails when anomalies are detected.

- 🏦 **Open Banking–Ready Architecture**  
  Designed to support consent-based bill detection via financial data aggregators.

---

## Tech stack

**Frontend**
- React
- Tailwind CSS

**Backend**
- Node.js
- Express
- PostgreSQL

**Infrastructure & Services**
- AWS S3 (bill storage)
- OAuth-based authentication
- Email automation (SMTP / transactional email service)

**Exploratory / Future**
- Plaid API (consent-based recurring bill detection)
- Open Banking integrations
---

## System architecture (high-level)
User Uploads Bill
↓
Secure Cloud Storage (AWS)
↓
Bill Parsing & Price Extraction
↓
PostgreSQL (Historical Price Tracking)
↓
Price Anomaly Detection
↓
Automated Negotiation Email

---

## Security & compliance considerations

- No direct access to user bank credentials
- Explicit user consent required for all financial data
- Architecture aligned with Open Banking principles
- No scraping of financial institutions
