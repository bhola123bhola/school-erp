# School ERP (Angular 21)

School ERP frontend scaffold for campus operations.

## Stack

- Angular CLI `21.2.20`
- Node.js `20.19.4`
- npm `10.8.2`

## Run

```bash
npm start
```

Open `http://localhost:4200/`

## Demo login

- Email: `admin@school.com` / Password: any 4+ chars
- Role demo: `teacher@...`, `student@...`, `parent@...`, `account@...`, `library@...`

## Structure

- `src/app/core` – auth, guards, interceptors, models
- `src/app/shared` – layout and reusable UI
- `src/app/features` – dashboard, students, attendance, fees, exams, timetable, notices, settings
