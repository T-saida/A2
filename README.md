# Assignment 2: Clinic Appointments (Variant 14)

**Student:**  Saida Tleugeldi, 251649, group SE2522  
Express 5 app with EJS pages: doctor CRUD and the BMI calculator from A1.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Routes

### Pages (EJS)
- `/doctors` — list, search (`q`), filter (`specialty`), sort
- `/doctors/new` — add a new doctor
- `/doctors/:id` — doctor details
- `/doctors/:id/edit` — edit doctor

### API
- `/api/doctors`
- `/api/doctors/:id`
- `/api/calculate`
- `/api/history`

## Business rule

Two doctors cannot use the same room on the same day (`409 Conflict`).

## Screenshots
<img width="1462" height="927" alt="image" src="https://github.com/user-attachments/assets/5a870c8d-4765-491d-95ea-d1538c700399" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/7e143946-9e53-4400-bf4f-b018615ae40e" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/49d18454-19af-41a5-b9f2-a2273b266b76" />

<!-- Add your screenshots here by dragging and dropping images into GitHub editor -->
