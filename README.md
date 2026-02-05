# Audit Dashboard Project

A high-fidelity Audit Dashboard built with React, TypeScript, and Tailwind CSS, featuring key standard tracking, performance charts, and mobile-responsive navigation.

## 🚀 How to Run the Project

1.  **Install Dependencies**:

    ```bash
    npm install
    ```

2.  **Start Development Server**:

    ```bash
    npm run dev
    ```

3.  **Build for Production**:

    ```bash
    npm run build
    ```

4.  **Access the Application**:
    Open [http://localhost:5173](http://localhost:5173) in your browser. The "Perspectives" page can be reached at `/perspectives`.

## 🛠️ How I Built the Code

- **Architecture**: I followed a feature-based folder structure (`src/features/...`) to keep the codebase modular. Reusable UI components like cards and headers are kept in `src/components/layout`.
- **Styling**: Used **Tailwind CSS** for a utility-first approach, enabling rapid development of custom UI components that match Figma designs exactly.
- **Responsive Design**: Implemented a custom mobile-first navigation system. The sidebar transitions into a slide-in drawer on mobile, and the top header adjusts to include search and menu toggles dynamically.
- **Interactivity**:
  - Used **React Router** for seamless client-side navigation.
  - Implemented a custom `useClickOutside` hook for dropdowns and mobile menu management.
  - Segmented control tabs for state-based content switching (Overview vs. Evidence).
- **Data Visualization**: Integrated **Recharts** for performance tracking and custom SVG-based Gauge charts for compliance visualization.

## 🧠 Assumptions Made

1.  **Data Structure**: I assumed a mock data structure that closely follows the UI requirements, keeping it separate in `mockData.ts` for easy replacement with a real API later.
2.  **Navigation Flow**: Assumed that the "Perspectives" link in the sidebar should be the primary entry point for the detailed audit view.
3.  **Browser Support**: Focused on modern Evergreen browsers (Chrome, Firefox, Safari, Edge) that support modern CSS features like Grid and Flexbox.

## 📈 Future Improvements

1.  **Real API Integration**: Replace the mock data layer with an Axios or TanStack Query implementation to fetch live audit data.
2.  **State Management**: For a larger application, I would introduce Redux Toolkit or Zustand to manage global user state and audit filters.
3.  **Comprehensive Testing**: Add Unit tests with Vitest/React Testing Library and E2E tests with Playwright to ensure layout stability across devices.
4.  **Dark Mode Support**: Although the current design is light-themed, the Tailwind setup allows for easy implementation of a system-wide Dark Mode.
5.  **Accessibility (a11y)**: Enhance ARIA labels and keyboard navigation for more complex interactive elements like the filter dropdowns and gauge charts.
