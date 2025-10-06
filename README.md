# CRM ETL Pipeline

A Node.js-based ETL (Extract, Transform, Load) pipeline for synchronizing data between CRM systems (HubSpot, Salesforce) and a PostgreSQL database.

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **PostgreSQL** (v12 or higher)
- **HubSpot API Key** (if using HubSpot integration)
- **Salesforce API Credentials** (if using Salesforce integration)

## 🚀 Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd crm-etl
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create environment configuration:**
   ```bash
   cp .env.example .env
   ```

## ⚙️ Configuration

Create a `.env` file in the root directory with the following variables:

### Database Configuration

```env
# PostgreSQL Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=impactwon
DB_USER=postgres
DB_PASSWORD=your_password_here
```

### ETL Configuration

```env
# ETL Mode: 'once' for single run, 'interval' for continuous sync
ETL_MODE=once

# Sync interval in milliseconds (default: 300000 = 5 minutes)
ETL_SYNC_INTERVAL_MS=300000
```

### HubSpot Configuration (Optional)

```env
HUBSPOT_API_KEY=your_hubspot_api_key
HUBSPOT_BASE_URL=https://api.hubapi.com
```

### Salesforce Configuration (Optional)

```env
SALESFORCE_ACCESS_TOKEN=your_salesforce_token
SALESFORCE_BASE_URL=https://login.salesforce.com
```

## 🗄️ Database Setup

1. **Create PostgreSQL database:**

   ```sql
   CREATE DATABASE impactwon;
   ```

2. **Grant permissions to user:**

   ```sql
   GRANT ALL PRIVILEGES ON DATABASE impactwon TO postgres;
   ```

3. **Database schema will be automatically initialized** when you first run the application.

## 🏃‍♂️ Running the Application

### Development Mode

**Single ETL Run:**

```bash
npm start
```

**Continuous Sync Mode:**

```bash
ETL_MODE=interval npm start
```

## 📊 ETL Modes

### Once Mode (Default)

- Runs a single ETL sync cycle
- Application exits after completion
- Ideal for scheduled jobs (cron, Azure Functions, etc.)

```bash
ETL_MODE=once npm start
```

### Interval Mode

- Runs continuous ETL sync at specified intervals
- Application stays running
- Ideal for long-running services

```bash
ETL_MODE=interval ETL_SYNC_INTERVAL_MS=300000 npm start
```
