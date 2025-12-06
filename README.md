# Gym Management System

A modern, multi-tenant Gym Management System built with React, Tailwind CSS, and Framer Motion. This application provides distinct portals for System Admins and Gym Tenants, allowing for efficient management of members, subscriptions, and enquiries.

## 🚀 Features

### Public Interface
- **Landing Page**: High-conversion design with feature highlights and responsive layout.
- **Unified Login**: Secure authentication flow that routes users to their specific dashboard based on role.

### Admin Portal
- **Dashboard Overview**: System-wide analytics including total tenants, revenue, and system health status.
- **Tenant Management**: Full CRUD capabilities for managing gym tenants/owners.
- **System Reports**: (In-Progress) Visual analytics for system performance.

### Tenant Portal (Gym Owners)
- **Dashboard**: Real-time metrics on active members, new enquiries, and expiring subscriptions.
- **Member Management**:
    - Filterable member lists (Personal Training vs General).
    - Detailed user profiles with subscription history.
    - Quick actions for WhatsApp reminders and profile editing.
- **Enquiry Tracking**: Lead management system to track and convert potential members.
- **Renewal Alerts**: Dedicated/Automated view for memberships expiring soon or expired.

## 🛠️ Tech Stack

- **Frontend Framework**: React (Vite)
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **State Management**: React Context API
- **Utilities**: clsx, tailwind-merge

## 📦 Installation & Setup

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <your-repo-url>
    cd gym-mgmt-system
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Build for Production**:
    ```bash
    npm run build
    ```

## 🔑 Test Credentials

The application uses a mock backend with the following hardcoded credentials for demonstration:

| Role | Username | Password | Access |
|------|----------|----------|--------|
| **System Admin** | `admin` | `admin123` | Full System Access |
| **Gym Tenant 1** | `tenant1` | `pass` | Management of "Muscle Factory" |
| **Gym Tenant 2** | `tenant2` | `pass` | Management of "Fit Life Gym" |

## 🎨 Design System

The application features a premium "Dark Mode" aesthetic using a custom color palette:
- **Primary**: Indigo (`#6366f1`)
- **Secondary**: Pink (`#ec4899`)
- **Accent**: Violet (`#8b5cf6`)
- **Background**: Slate 900 (`#0f172a`)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
