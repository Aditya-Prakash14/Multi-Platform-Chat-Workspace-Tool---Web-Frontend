# Multi-Platform Chat Workspace - Web Frontend

A modern React web application for the Multi-Platform Chat Workspace, built with Vite, React Router, Zustand, and Tailwind CSS.

## 📁 Project Structure

```
client/
├── src/
│   ├── api/
│   │   ├── axiosClient.js      # Axios instance with interceptors
│   │   └── auth.js             # Authentication API calls
│   │
│   ├── pages/
│   │   ├── Landing.jsx         # Landing page
│   │   ├── Register.jsx        # User registration
│   │   ├── Login.jsx           # User login
│   │   ├── Dashboard.jsx       # Workspace dashboard
│   │   └── Workspace.jsx       # Workspace chat interface
│   │
│   ├── layouts/
│   │   └── DashboardLayout.jsx # Main dashboard layout
│   │
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Sidebar.jsx         # Workspace sidebar
│   │   ├── Input.jsx           # Reusable input component
│   │   ├── Button.jsx          # Reusable button component
│   │   └── Loader.jsx          # Loading spinner
│   │
│   ├── store/
│   │   ├── authStore.js        # Authentication state (Zustand)
│   │   └── workspaceStore.js   # Workspace state (Zustand)
│   │
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # App entry point
│   └── index.css               # Global styles with Tailwind
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running (default: http://localhost:3000)

### Installation

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and configure your API URL:
   ```
   VITE_API_URL=http://localhost:3000/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🎨 Tech Stack

### Core
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing

### State Management
- **Zustand** - Lightweight state management

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

### HTTP Client
- **Axios** - HTTP requests with interceptors

## 🔐 Authentication Flow

1. User logs in or registers
2. Access token and refresh token stored in localStorage
3. Axios interceptor adds token to requests
4. On 401 error, automatically refreshes token
5. On refresh failure, redirects to login

## 🗺️ Routes

### Public Routes
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page

### Protected Routes (require authentication)
- `/dashboard` - User dashboard with workspaces
- `/workspace/:id` - Individual workspace with channels and messages

## 🎯 Features

### Pages
- **Landing** - Hero section with feature highlights
- **Register** - User registration form
- **Login** - User authentication
- **Dashboard** - Workspace management and creation
- **Workspace** - Real-time messaging with channels

### Components
- **Navbar** - Global navigation with user menu
- **Sidebar** - Workspace and channel navigation
- **Input** - Styled form input with validation
- **Button** - Multi-variant button with loading state
- **Loader** - Animated loading indicator

### State Management
- **authStore** - User authentication state, token management
- **workspaceStore** - Workspace and channel data

## 🔧 Configuration

### Environment Variables
```env
VITE_API_URL=http://localhost:3000/api
```

### Tailwind CSS
Configured in `tailwind.config.js` with content paths for optimal tree-shaking.

### Vite
See `vite.config.js` for build and dev server configuration.

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🚧 Development

### Adding a New Page
1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Wrap in `ProtectedRoute` if authentication required

### Adding a New Component
1. Create component in `src/components/`
2. Follow existing component patterns
3. Use Tailwind for styling

### State Management
Use Zustand stores for global state:
```javascript
import { useAuthStore } from './store/authStore';

const user = useAuthStore((state) => state.user);
```

## 🔒 Security

- Tokens stored in localStorage (consider httpOnly cookies for production)
- Protected routes require authentication
- Automatic token refresh on expiration
- CORS configured for backend communication

## 📄 License

ISC
