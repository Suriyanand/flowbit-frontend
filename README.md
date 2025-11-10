# 🚀 Flowbit AI Analytics Dashboard

An interactive analytics dashboard with AI-powered natural language querying.

---

## 📊 Project Overview
This project is part of the **Flowbit Internship Assessment**.

It includes:
1. **Task 1 – Analytics Dashboard (Next.js + Prisma + Postgres)**
2. **Task 2 – Chat with Data (FastAPI + Groq + PostgreSQL)**

---

## 🧩 Folder Structure
task1-dashboard-starter/
├── apps/
│ └── web/
│ ├── app/
│ │ ├── page.tsx
│ │ ├── chat-with-data/
│ │ │ └── page.tsx
│ │ ├── layout.tsx
│ │ └── globals.css
│ ├── components/
│ │ ├── Overview.tsx
│ │ ├── Charts.tsx
│ │ ├── InvoiceTable.tsx
│ │ ├── ui/
│ │ │ ├── button.tsx
│ │ │ └── card.tsx
│ └── lib/
│ └── utils.ts
│
├── app/
│ └── services/
│ └── vanna/
│ ├── main.py
│ ├── .env
│ └── requirements.txt
│
├── prisma/
│ ├── schema.prisma
│ └── seed.ts
│
├── data/
│ └── Analytics_Test_Data.json
│
├── .env.local # Frontend environment variables
├── package.json
├── README.md
└── docker-compose.yml # optional


---

## 🛠️ Setup Instructions


Follow these steps to set up and run the **Flowbit AI Analytics Dashboard** locally.

---

### 1️⃣ Clone the Repository
Clone your GitHub repository to your local machine:
```bash
git clone https://github.com/<your-username>/flowbit-dashboard.git
cd flowbit-dashboard
```


### 2️⃣ Start PostgreSQL with Docker

Launch a local PostgreSQL container named flowbit_pg:
```bash
docker run -d ^
  --name flowbit_pg ^
  -e POSTGRES_USER=app ^
  -e POSTGRES_PASSWORD=app ^
  -e POSTGRES_DB=flowbit ^
  -p 5432:5432 ^
  postgres:16
```

### Verify it’s running:
```bash
docker ps 
```

### 3️⃣ Configure the Database with Prisma

Push schema to PostgreSQL and seed it with sample data:
```bash
npx prisma db push
npx tsx prisma/seed.ts
```


You can verify tables inside the database:
```bash
docker exec -it flowbit_pg psql -U app -d flowbit
\dt
```

### 4️⃣ Set Up the Vanna AI Backend (FastAPI)

This service handles natural-language-to-SQL conversion using Groq models.

Navigate to the backend service folder:

cd app/services/vanna


Create a virtual environment and activate it:
```bash
python -m venv .venv
.\.venv\Scripts\activate
```


Install all Python dependencies:
```bash
pip install -r requirements.txt
```


Ensure your .env file inside this folder looks like this:
```bash
DATABASE_URL=postgresql://app:app@localhost:5432/flowbit
GROQ_API_KEY="your_groq_api_key"
GROQ_MODEL=llama-3.1-8b-instant
VANNA_PORT=8000
```


Run the backend server:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```


Test it by opening:
👉 http://localhost:8000/docs

You should see the FastAPI Swagger documentation with /nlq route.

5️⃣ Start the Frontend (Next.js Dashboard)

Now launch the main analytics dashboard.

Go back to the project root:

cd ../../../..

```bash
Install Node dependencies:

npm install
```


Ensure your frontend .env.local file exists in the root directory:
```bash
NEXT_PUBLIC_API_BASE=/api
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_VANNA_API=http://localhost:8000
```

Run the frontend development server:
```bash
npm run dev
```

Open in browser:
👉 http://localhost:3000

6️⃣ Test the Full Flow

Visit / → Dashboard page should show charts, KPIs, and invoice data.

Visit /chat-with-data → Ask:

List top 5 vendors by spend


It should return both SQL and results (e.g. “Acme Corp – 74000”).

7️⃣ Optional: Seed or Reset Database

If you need to reset database data:
```bash
docker exec -it flowbit_pg psql -U app -d flowbit
\i prisma/seed.sql
```

8️⃣ (Optional) Deployment
🚀 Deploy Frontend on Vercel

Go to https://vercel.com

Import your GitHub repo

Add environment variables:
```bash
NEXT_PUBLIC_API_BASE=/api
NEXT_PUBLIC_APP_URL=https://yourapp.vercel.app
NEXT_PUBLIC_VANNA_API=https://your-vanna.onrender.com
```

Deploy → get a live URL like https://flowbit-suriya.vercel.app

### ☁️ Deploy Backend on Render

Go to https://render.com

Create a Web Service

Connect your GitHub repo

In the start command:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000


Add environment variables:

DATABASE_URL=postgresql://app:app@render-db-url:5432/flowbit
GROQ_API_KEY=your_key
GROQ_MODEL=llama-3.1-8b-instant


Deploy → get live API like https://your-vanna.onrender.com/docs

```

## 🧠 Chat with Data Workflow

Flow:

User enters a question (e.g., “List top 5 vendors by spend”)

Frontend sends it to FastAPI /nlq endpoint

FastAPI → Groq API (LLM) → SQL generation

SQL executes on PostgreSQL

Query result sent back as JSON

Frontend displays SQL + results in a table

### 🧾 Example Query

Question: List top 5 vendors by spend

Generated SQL

```bash
SELECT v.name, SUM(i."totalAmount") AS total_spent
FROM public.invoices i
JOIN public.vendors v ON i."vendorId" = v.id
WHERE i.status IN ('APPROVED', 'PAID')
GROUP BY v.name
ORDER BY total_spent DESC
LIMIT 5;

```

Response

name	total_spent
Acme Corp	74000

### 🌍 Deployment URLs

Frontend (Vercel): https://yourapp.vercel.app

Backend API (FastAPI): https://your-vanna.onrender.com

Postgres (Docker local): port 5432