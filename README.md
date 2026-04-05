# Finance Dashboard UI

This project is a functional, responsive frontend application built with **React** and **Vite** that visualizes personal finance data. It uses custom **Vanilla CSS** with CSS variables for a premium, lightweight UI theme without relying on utility classes like Tailwind, demonstrating deep frontend and layout knowledge.

## Core Features
1. **Dashboard Overview**: Summary statistics (Total Balance, Income, Expenses) dynamically calculated step-by-step from data.
2. **Data Visualizations**: An Area Chart showing the user's historical account balance and a Doughnut Chart displaying the breakdown of expenses. Both powered by `recharts`.
3. **Transaction Management**: A responsive table view allowing the user to search, sort, and add/edit/delete transactions using a modal UI.
4. **Insights**: Simple logical insights derived locally, such as Top Spending Category, Largest Single Expense, and Savings Rate.
5. **State Management & Persistence**: A `FinanceContext` wrapper provides a unified state to all components. The application leverages `localStorage` to save User Transactions, Light/Dark Modes, and the currently simulated Role.

## Basic Role-Based Access Control
You can simulate different user flows. Switch the active role seamlessly from the application header dropdown:
- **Viewer**: Read-only display of transactions and stats.
- **Admin**: Inherits Viewer rights + conditionally reveals buttons to Add, Edit, and Delete transactions.

## Installation & Setup
1. **Clone/Download** the repository.
2. Ensure you have **Node.js** installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Future Optional Enhancements Ready for Implementation
The initial framework has been written with reusability in mind. Integrating an external database, actual Authentication (JWT), or exporting tabular data would be seamless extensions.
