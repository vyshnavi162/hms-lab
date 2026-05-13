# 🔬 Labs HMS - Modern Laboratory Information System

A high-performance, professional Hospital Management System (HMS) specifically tailored for Laboratory workflows. Built with a modern tech stack to provide seamless patient registration, billing, sample tracking, and clinical reporting.

---

## 🚀 Core Workflow

The system follows a strict, logically gated 11-step clinical workflow to ensure data integrity and patient safety:

```mermaid
graph LR
    A[Consultation] --> B[Test Ordered]
    B --> C[Billing]
    C --> D[Collection]
    D --> E[Barcoding]
    E --> F[Transport]
    F --> G[Processing]
    G --> H[Result Entry]
    H --> I[Verification]
    I --> J[Report Gen]
    J --> K[Doctor Review]

    style C fill:#f59e0b,stroke:#d97706,color:#fff
    style D fill:#10b981,stroke:#059669,color:#fff
    style G fill:#8b5cf6,stroke:#7c3aed,color:#fff
```

1.  **Doctor Consultation**: Initial visit and diagnostic request.
2.  **Test Ordered**: Entry of lab tests into the LIS.
3.  **Billing & Approval**: Financial clearance and insurance validation.
4.  **Sample Collection**: Specimen acquisition by phlebotomy staff.
5.  **Barcode Generation**: Unique labeling for sample tracking and identification.
6.  **Sample Transport**: Logged movement of samples to the processing lab.
7.  **Laboratory Processing**: Technical analysis using automated or manual methods.
8.  **Result Entry**: Precise input of test findings into the system.
9.  **Pathologist Verification**: Clinical review and quality validation of results.
10. **Report Generation**: Preparation of the final, authorized diagnostic report.
11. **Doctor Review**: Final clinical assessment by the referring physician.

---

## ✨ Key Features

-   **Professional Aesthetics**: A premium "Emerald-Indigo" theme with high-contrast Dark/Light mode support.
-   **Dynamic Analytics**: Real-time dashboard with KPIs, workload trends, and critical alert monitoring using Recharts.
-   **Micro-Animations**: Fluid UI transitions and feedback using Framer Motion for a premium user experience.
-   **Responsive Design**: Fully responsive layout that adapts to tablets, workstations, and mobile devices.
-   **Clinical Safety**: Built-in gates to prevent sample collection before payment or report release before approval.

---

## 🛠️ Technology Stack

-   **Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Charts**: [Recharts](https://recharts.org/)
-   **Routing**: [React Router 7](https://reactrouter.com/)

### Brand Identity (Tailwind Config)
| Entity | Color | Hex |
| :--- | :--- | :--- |
| **Primary** | Emerald | `#10b981` |
| **Secondary** | Indigo | `#6366f1` |
| **Accent** | Rose | `#f43f5e` |
| **Surface** | Glass | `rgba(31, 38, 135, 0.07)` |

---

## 📂 Project Structure

```text
src/
├── components/        # Reusable UI components (Layout, Header, Sidebar, etc.)
├── pages/             # Individual workflow modules (Dashboard, Billing, etc.)
├── data/              # Mock data and constants for the LIS demo
├── assets/            # Static assets and images
├── App.jsx            # Main routing configuration
└── index.css          # Global styles and tailwind directives
```

---

## 🏁 Getting Started

### Prerequisites
-   Node.js (Latest LTS)
-   npm or yarn

### Installation
1.  Clone the repository
2.  Install dependencies:
    ```bash
    npm install
    ```

### Development
Start the local development server:
```bash
npm run dev
```

### Production Build
Create an optimized production bundle:
```bash
npm run build
```

---

## 🎨 Design Philosophy

The project adheres to a **"Pure & Professional"** design philosophy:
-   **High Visibility**: Utilizing pure whites and deep blacks for maximum readability in clinical environments.
-   **Brand Consistency**: Emerald accents for clinical success states and Indigo for primary navigation.
-   **Efficiency First**: Minimalistic data entry forms designed to reduce clicks and cognitive load for lab technicians.

---

