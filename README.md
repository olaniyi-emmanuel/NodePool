# NodePool Job Portal

NodePool is a modern job portal application connecting talent with opportunities. This project is built with **Next.js**, **React**, **TypeScript**, and **SCSS Modules**, ensuring a pixel-perfect implementation of the design while maintaining scalability and performance.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/nodepool-client.git
    cd nodepool-client
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**:
    -   [Tailwind CSS](https://tailwindcss.com/) (Global layout & utilities)
    -   [SCSS Modules](https://sass-lang.com/) (Component-specific styling for high-fidelity design reproduction)
-   **Assets**: Optimized images served from `public/images`.

## 📂 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── layout.tsx       # Global layout & metadata
│   ├── page.tsx         # Main landing page composition
│   └── globals.css      # Global styles & Tailwind directives
├── components/          # Reusable UI Components
│   ├── Hero/            # Hero section with search & stats
│   ├── RecentJobs/      # Job listing cards
│   ├── Categories/      # Job category grid
│   ├── InfoBlock/       # Feature section
│   ├── Banner/          # Call-to-action banner
│   ├── Testimonials/    # Customer reviews
│   ├── Blog/            # News & Blog section
│   └── Footer/          # Site footer
└── assets/              # Shared assets (if any)
public/
└── images/              # Static images (icons, backgrounds)
```

## 📐 Architecture & Design Decisions

### Hybrid Styling Approach
We utilized **SCSS Modules** alongside **Tailwind CSS**.
-   **Why SCSS Modules?** The design required pixel-perfect implementation from Figma exports involving complex absolute positioning, gradients, and specific box-shadows. SCSS Modules allowed us to encapsulate these specific styles without polluting the global scope or fighting with utility classes for every pixel.
-   **Why Tailwind?** Used for high-level layout containers (`flex`, `min-h-screen`, `max-w-7xl`) to ensure responsiveness and proper page structure.

### Component-Based Architecture
The landing page is decomposed into isolated, functional components. Each component resides in its own directory with its specific logic (`index.tsx`) and styles (`index.module.scss`), promoting separation of concerns and easier maintenance.

### Asset Management
All static assets (images, SVGs) are centralized in the `public/images` directory and referenced via absolute paths, leveraging Next.js's static file serving capabilities.

## 🤝 Contributing

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
