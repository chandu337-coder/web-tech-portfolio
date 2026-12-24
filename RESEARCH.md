# Web Technology Portfolio – Research Report

**Student:** T. Thirta Chandra  
**University:** KLE Technological University, School of Computer Science and Engineering  
**Semester / Division / Roll No:** 3rd Semester, Division F, Roll No. 629  
**Email:** teluguthirta@gmail.com  
**GitHub:** https://github.com/Chandu337coder  

---

## A. Reference Website Structure

### 1. Reference 1: `https://sites.google.com/view/webportfoliobhakti/home?authuse`
- **Accessibility:** Publicly accessible on 12 pages; `/assignments` redirected to Google sign-in (`accounts.google.com`). Embedded Google Drive `.mp4` and `.pdf` previews were cross-origin `permission-required` in the browser sandbox, though their filenames were readable.
- **Navigation (Top Bar — 8 top-level items, 5 subpages under Learning):**
  - `Home`
  - `About Me` (student details, background, tech summary)
  - `Learning` → `HTML` (Travel Blog), `CSS` (Travel Blog styles), `JavaScript` (Airline Reservation System), `Node.js` (Movie Management with MySQL + Express), `React.js` (Online Pizza Order / Pedro's Pizzeria)
  - `Assignments` *(requires authentication)*
  - `Skills`
  - `Projects` (*Result Analysis using React* — team details, problem statement, objectives, functional/non-functional requirements, block diagram, 8 module descriptions)
  - `DevOps certificate` (3 embedded Drive PDFs: `Agile certificate.pdf`, `CI CD Certificate.pdf`, `Usn 01FE22BCS094(RNo 315).pdf`)
  - `Contact` (email, LinkedIn)

### 2. Reference 2: `https://sites.google.com/view/ashutosh-web-developement/about-me`
- **Accessibility:** All 16 pages publicly accessible. Some `Custom embed` (`gstatic.com`) and Google Drive iframes were `permission-required` in the browser sandbox, while Drive filenames were readable.
- **Navigation (Collapsible Left Sidebar — 8 top-level items, 8 subpages):**
  - `Home`
  - `Software engineering` (`DevOps Certifications` with `USN -01FE22BCS143_(RNO 322).pdf`)
  - `About me` (KLE Tech contact info + embedded Google Map)
  - `Learning` → `HTML and CSS`, `JAVASCRIPT`, `NODE & EXPRESS` (Express + MySQL), `React`
  - `Assignments` → `Evaluation1` (HTML/CSS + Drive video), `Evaluation2` (Node/Express `INDEX.JS`, `INSERT.JS`, `SERVER.JS` + Drive video), `Evaluation3` (React Ride Booking app: `App.jsx`, `BookingCon.jsx`, `BookingForm.jsx`, `Login.jsx`, `RideList.jsx`), `Evaluation4` (Full-stack Railway Assessment Portal: React + `Server.js` + MySQL)
  - `Skills`
  - `Projects` (*Hotel and Service Management System* — problem statement, introduction, objectives, use case diagram, functional/non-functional requirements, Drive demo video)
  - `Contact`

---

## B. Drive Accessibility and File Inventory

- **URL:** `https://drive.google.com/drive/u/1/folders/1PnAEos8T2KE0y5oUHGTqy03K1b23IZkM`
- **Status:** **Downloaded and extracted locally** into `Web Technologies Practice Programs-20261224T125147Z-1-001\Web Technologies Practice Programs\`.
- **Summary:** 277 non-`node_modules`/`.git` files across 6 folders (`HTML Programs`, `CSS Programs`, `JS_lab_executed_programs`, `NODEJS`, `REACT`, `final_pp`) plus 3 duplicate `.zip` archives. See [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md) for the complete breakdown.

---

## C. Assignment and Program Inventory

- **From Extracted Google Drive Folder:**
  - **HTML:** 17 programs (`P1.html`–`P16.html`, `Student_Portal.html`) + `P2.docx`
  - **CSS & Bootstrap:** 20 programs (`c_p1.html`–`c_p18.html`, `bs_p1.html`, `bs_p2.html`) + `style.css`, `style1.css`, `c_p8.docx`
  - **JavaScript:** 28 programs (`program_01`–`program_28`, each with `index.html` + `script.js`)
  - **Node.js & Express:** 10 JS files (`1test.js`–`3test.js`, `mymodule.js`, `4db.js`–`6db.js`, `express1.js`–`express3.js`)
  - **React.js:** 4 Vite React projects (`FirstReactProject-2026`, `Reactf1`, `Project1`, `Project1_React_8_Components`) + 5 reference docs (`.pptx`, `.docx`, `.txt`)
  - **Full-Stack Capstone:** `final_pp/pillpoint-fullstack` (PILLPOINT — React + Vite + Tailwind CSS + Node.js + Express + SQLite)
- **From GitHub (`https://github.com/Chandu337coder` — 5 public repositories):**
  1. `mlfq-sim` (HTML/CSS — `index.html`, `about-mlfq.html`, `simulator.html`, `styles.css`)
  2. `mlfq-simulation` (HTML/CSS — MLFQ CPU Scheduling Simulator)
  3. `dbm-connectivity` (JavaScript — Hospital Management System with SQLite: `server.js`, `db.js`, `hospital.db`, `package.json`, `public/`)
  4. `DBMS-connectivity` (JavaScript — Hospital Management System with SQLite)
  5. `dsc-challenges-2026` (Python — forked Data Science Club KLE sprint challenges template)

---

## D. CivicFix Project Summary

- **Live URL:** `https://civicfix-ashy.vercel.app/`
- **Pages (7 HTTP 200 HTML pages):** `index.html`, `login.html`, `register.html`, `dashboard.html`, `report.html`, `my-reports.html`, `admin.html`.
- **Tech Stack:** Static HTML, CSS (`css/style.css`), vanilla JavaScript (`js/main.js`, `js/auth.js`, `js/translations.js`) hosted on Vercel; Node.js + Express backend hosted on Render (`https://civicfix-z5bc.onrender.com`). Uses `localStorage` for JWT (`civicfix_token`), user metadata (`civicfix_user`), and language (`civicfix_lang`).
- **Observed Functionality:**
  - Live multi-language UI translation (`English`, `ಕನ್ನಡ`, `हिन्दी`).
  - **4 Issue Categories:** Potholes, Damaged Streetlights, Garbage Accumulation, Water Leakage.
  - **Citizen Flow:** Register (name, email, 10-digit mobile, password) → Login → Submit report (title, category, description min 20 chars, location, optional JPG/PNG photo max 5 MB) → Track status (`Pending` → `In Progress` → `Resolved`) with search/filter and complaint details.
  - **Role-Based Access (`citizen` & `admin`):** `admin` role is routed to `admin.html` to view total/pending counts, filter complaints, and update complaint statuses.

---

## E. Missing Information or Files

1. **Google Drive Folder Contents (Critical):** All actual Web Technology assignments, programs, source code files, screenshots, outputs, and DevOps/certificates from `1PnAEos8T2KE0y5oUHGTqy03K1b23IZkM` are currently inaccessible due to Google authentication.
2. **GitHub Repositories Not Found:** `CivicFix`, `Network Routing Simulator`, and `Personal Developer Portfolio` were not among the 5 public repositories on `Chandu337coder`.
3. **Profile Image & Certificates:** No profile image or verified certificate files are in the local workspace yet.
