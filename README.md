# PassToFix 🛠️

**PassToFix** is Algeria's premier digital infrastructure for electronics repair. It connects skilled technicians, hardware enthusiasts, and component suppliers at the wilaya level, fostering a circular economy for hardware.

![License](https://img.shields.io/badge/license-MIT-black.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)
![Prisma](https://img.shields.io/badge/Prisma-7-black.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-black.svg)

## 🌟 Key Features

### 👨‍🔧 Expert Protocol
- **Verified Technician Badges**: High-trust ecosystem for professional repair shops.
- **Advanced Diagnostic Feed**: Post complex technical cases and get solutions from specialized experts.
- **AI-Enhanced Feed Algorithm**: Personalized content based on your technical specialty and location.

### 📦 Marketplace Hierarchy
- **Hard-to-find Inventory**: Algeria's largest dump for rare chips, screens, and salvaged components.
- **Wilaya-Level Trading**: Filter parts and experts by your specific location (58 Wilayas covered).
- **Direct Sourcing**: Secure direct communication between buyers and sellers.

### ⚡ Technical Excellence
- **Monochrome Design System**: High-performance, minimalist UI optimized for clarity and speed.
- **Optimized Performance**: Progressive rendering using Next.js Suspense and optimized asset loading.
- **Secure Authentication**: Robust session management via NextAuth.js.

## 🚀 Tech Stack

- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS, Framer Motion
- **Backend**: Next.js Server Actions, Prisma ORM
- **Database**: PostgreSQL
- **Auth**: NextAuth.js
- **Styling**: Shadcn UI + Custom Monochrome Design System

## 🛠️ Getting Started

### Prerequisites
- Node.js 20+ 
- PostgreSQL database
- Environment variables configured (see `env.example.md`)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/SGMHA.git
   cd passtofix
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Database Setup**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📈 Current Roadmap
- [x] High-conversion monochrome landing page
- [x] Optimized feed performance with Suspense
- [x] Enhanced expert verification workflow
- [ ] Wallet integration for secure transactions
- [ ] Mobile app for on-the-go diagnostics

## 📄 License
MIT License - see [LICENSE](LICENSE) for details.

---
*Built with ❤️ for the Algerian Hardware Community.*
