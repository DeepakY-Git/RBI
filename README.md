# RBI Assistant Prep Workspace

- Web app: index.html
- Styles: styles.css
- App logic: app.js
- Mandatory wireframe: WIREFRAME.md
- PYQ source sheet: RBI_Assistant_PYQ_Subject_Wise.md
- 30-day plan baseline: RBI_Assistant_30_Day_2hr_After6PM_Plan.md

## Run Portal

From workspace root:

python3 server.py

Then open:

http://localhost:5500

## Backend APIs

- GET /api/health
- GET /api/progress/plan?date=YYYY-MM-DD
- POST /api/progress/plan
- GET /api/progress/mocks
- POST /api/progress/mock

Data is stored in SQLite at data/prep.db.

## New Features Added

- No-login in-app PYQ-style subject sets (Quant, Reasoning, English)
- Prelims exam simulator with:
	- Full pattern mode: 100 questions, 60 minutes
	- Quick mode: 30 questions, 18 minutes
	- Section-wise timer flow
	- Question palette navigation
	- Negative marking: -0.25 per wrong answer
	- Saved exam attempt history

Additional exam APIs:

- GET /api/progress/exam-attempts
- POST /api/progress/exam-attempt
- GET /api/progress/reported-questions
- POST /api/progress/report-question