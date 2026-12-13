# StreamFlix – React version

A React conversion of the original StreamFlix HTML, CSS and JavaScript frontend.

## Tech stack
- React
- Vite
- React Router DOM
- CSS

## Run the project

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal in the `streamflix-react` folder.
4. Install the dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Demo login
- Email: `ram@gmail.com`
- Password: `Ram123`

## Routes
- `/login` – Sign in
- `/home` – Home page
- `/movies` – Movies page and live search
- `/series` – Series page and live search
- `/mylist` – Saved titles, filters, search and remove action
- `/watch` – Video player page

## Project structure

```text
src/
├── components/
│   ├── Footer.jsx
│   ├── MovieCard.jsx
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Movies.jsx
│   ├── MyList.jsx
│   ├── Series.jsx
│   └── Watch.jsx
├── styles/
│   ├── Login.css
│   └── Watch.css
├── App.jsx
├── App.css
├── data.js
└── main.jsx
```

## Notes
- Login state uses `sessionStorage`, so it lasts for the browser tab session. This is a frontend demo, not production authentication.
- Movie and series information is currently stored in `src/data.js`. A backend/database can be connected later.
- Images use the original external Unsplash image URLs. The video player uses the sample MP4 URL from the original project.
