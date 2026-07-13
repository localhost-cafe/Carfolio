# 🚗 Carfolio
**Carfolio** is a web application for car owners that helps maintain a detailed logbook, track maintenance costs, plan scheduled maintenance (TO), and keep the entire ownership history of your vehicles in one place.

## 🛠️ Tech Stack
- **Frontend:** React, TypeScript, React Router, Axios, CSS Modules / TailwindCSS.
- **Backend:** Node.js, Express.js, TypeScript.
- **Database & ORM:** PostgreSQL, Sequelize ORM.
- **DevOps:** Docker, Docker Compose.

---

## 🚀 Features
### Core (MVP)
* **Authentication:** New user registration (email, password), secure Login (JWT), and Logout.
* **Vehicle Management:** Add a vehicle (make, model, year, VIN), view the list of added vehicles. Support for multiple vehicles per account.
* **Record Management (Logbook):** Create and view service records:
  * Select vehicle from the list of added ones
  * Current mileage
  * Type of work (maintenance, repair, tuning)
  * Detailed description of work, cost, date, and location performed (service center / DIY).
* **Dashboard:** Quick overview of your vehicle fleet, feed of recent service records, quick-action buttons "Add Vehicle" and "Add Record".

### In Progress (Nice-to-have)
* [ ] Filtering records by type and displaying the "latest" (most recent) maintenance.
* [ ] Full CRUD — editing and deleting records.
* [ ] Uploading photos or scans of receipts/documents to records (`multer`).
* [ ] Exporting vehicle expense reports to PDF.
* [ ] Full-text search across records and work descriptions.

---

## 📦 Quick Start
### 1. Clone the project

```bash
git clone https://github.com/localhost-cafe/Carfolio.git
cd Carfolio
```