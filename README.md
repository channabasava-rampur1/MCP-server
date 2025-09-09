# Network Utility MCP Server

A modern web application that simulates classic network diagnostic tools (Telnet and DNS Lookup) with a beautiful, responsive UI. Built with React, Vite, Tailwind CSS, and Radix UI components.

## Features

- **Telnet Tool:** Simulate port connectivity tests to any host/IP and port. Realistic terminal output and connection simulation.
- **DNS Lookup Tool:** Query mock DNS records for domain names and IP addresses. Supports multiple record types (A, AAAA, CNAME, MX, NS, TXT, SOA, PTR).
- **Tabbed Interface:** Easily switch between tools with clear visual indication of the active tab.
- **Terminal Output:** Styled, scrollable terminal output for both tools.
- **Reusable UI Components:** Button, Card, Input, Tabs, Select, etc., built with Radix UI and Tailwind CSS.
- **Modern Design:** Responsive layout, custom color theme, and Lucide icons.
- **Safe Demo:** All network operations are simulated in-browser for security.

## Project Structure

```
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx                # Main app with tabbed interface
│   ├── main.jsx               # Entry point
│   ├── index.css              # Tailwind and custom CSS
│   ├── components/
│   │   ├── TelnetTool.jsx     # Telnet simulation tool
│   │   ├── DNSLookupTool.jsx  # DNS lookup simulation tool
│   │   ├── TerminalOutput.jsx # Styled terminal output
│   │   └── ui/                # Reusable UI components
│   └── assets/
├── styles/
│   └── globals.css            # (Optional) global styles
├── tailwind.config.js         # Tailwind theme/config
├── vite.config.js             # Vite config
├── package.json               # Project metadata & scripts
└── README.md
```

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start the development server:**
   ```sh
   npm run dev
   ```
3. **Open** [http://localhost:5173](http://localhost:5173) **in your browser.**

## Build for Production

```sh
npm run build
```

## Lint

```sh
npm run lint
```

## Customization
- Edit `tailwind.config.js` for theme/colors.
- UI components are in `src/components/ui/` and can be reused or extended.

## Notes
- This app is for demonstration and educational purposes only. No real network operations are performed.
- All network and DNS results are simulated in-browser.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
