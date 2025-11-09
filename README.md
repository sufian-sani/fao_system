# 🧪 Microbiology Reporting System

A full‑stack application for managing patient reports, organisms, and antibiotic sensitivity.  
Built with **Django REST Framework** (backend) and **React + Material UI** (frontend).

---

## 📂 Project Structure
project-root/ │ ├── backend/ # Django + DRF backend │ ├── reports/ # App with models, serializers, views │ └── manage.py │ ├── frontend/ # React + Vite + MUI frontend │ ├── src/ │ └── package.json │ └── README.md


---

## ⚙️ Backend (Django)

### Requirements
- Python 3.10+
- Django 4+
- Django REST Framework
- django-cors-headers

### Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Linux/Mac
.venv\Scripts\activate      # Windows

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

Models
Patient → basic patient info

PatientInfo → report metadata

Organism → linked via ForeignKey to PatientInfo, fields: organism_isolated, condition, growth

Antibiotic → linked via ForeignKey to PatientInfo, fields: antibiotic_name, sensitivity

Frontend (React + MUI)

Requirements
Node.js 18+

npm or yarn

Setup:
cd frontend
npm install
npm run dev



