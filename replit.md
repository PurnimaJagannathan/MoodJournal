# MindfulMoods - Mood & Journal Tracking Application

## Overview

MindfulMoods is a personal wellness application that enables users to track their daily moods and maintain a digital journal. The application provides mood visualization through charts, inspirational quotes, and a calendar view to help users understand their emotional patterns over time. Built as a full-stack web application with a React frontend and Express backend, it focuses on creating a mindful and user-friendly experience for personal reflection and mood tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessible, customizable interface components
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management, caching, and synchronization
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Charts**: Recharts for mood trend visualization
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful architecture with dedicated routes for mood entries, journal entries, and quotes
- **Request Logging**: Custom middleware for API request logging and performance monitoring
- **Error Handling**: Centralized error handling middleware with structured error responses

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for scalable cloud database hosting
- **Fallback Storage**: In-memory storage implementation for development and testing scenarios
- **Data Validation**: Zod schemas for runtime type checking and API request validation

### Key Features Architecture
- **Mood Tracking**: Daily mood entries with emoji representation, intensity scaling (1-10), and date-based organization
- **Journal System**: Rich text journal entries with word count tracking and auto-save functionality
- **Visualization**: Interactive charts showing mood trends over time periods
- **Inspirational Content**: Random quote system with refresh and sharing capabilities
- **Calendar Integration**: Month/year navigation with mood entry indicators
- **Responsive Design**: Mobile-first approach with adaptive layouts for different screen sizes

### Development & Deployment
- **Development Server**: Vite development server with HMR (Hot Module Replacement)
- **Production Build**: Optimized builds with code splitting and asset optimization
- **Type Safety**: Comprehensive TypeScript configuration across frontend, backend, and shared schemas
- **Code Quality**: ESLint configuration and consistent code formatting
- **Environment Configuration**: Environment variable management for database connections and API configuration

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL hosting for production database storage
- **Drizzle ORM**: Type-safe database toolkit for schema management and query building
- **PostgreSQL**: Primary database system for reliable data persistence

### UI & Styling
- **Radix UI**: Accessible component primitives for consistent, keyboard-navigable interface elements
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development and consistent design system
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **Recharts**: Charting library for mood trend visualization and data insights

### Development Tools
- **Vite**: Build tool and development server for fast development experience
- **TypeScript**: Static type checking for enhanced developer experience and code reliability
- **React Hook Form**: Form state management with minimal re-renders and excellent performance
- **Zod**: Runtime type validation for API requests and data schemas
- **TanStack Query**: Server state management for caching, synchronization, and background updates

### Fonts & Assets
- **Google Fonts**: Web fonts including Architects Daughter, DM Sans, Fira Code, and Geist Mono for typography variety
- **Custom CSS Variables**: Theme system supporting custom color schemes and consistent spacing

The application uses a modern, type-safe tech stack designed for maintainability and scalability while providing an excellent user experience for mood tracking and journaling.