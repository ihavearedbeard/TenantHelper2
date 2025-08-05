# Overview

This is a **Tenant Helper** web application designed to help tenants understand their rights, identify potentially illegal landlord practices, and find assistance when needed. The application is built as a full-stack TypeScript project with a React frontend and Express.js backend, focusing on providing educational resources and interactive tools for tenant advocacy.

The app features multiple sections including tenant rights education, a legal practice checker tool, and a help directory for finding tenant assistance organizations and legal aid.

## Recent Updates (January 2025)
- Standardized tagline to "Know Your Rights. Get Support" across header and home page
- Added location picker functionality with Los Angeles active and other cities as "Coming Soon"
- Redesigned header layout for improved visual presence and mobile responsiveness
- Updated footer with 2025 copyright and created functional About, Privacy, and Contact pages
- Added scroll-to-top functionality for all navigation and footer links
- Enhanced About page with personal story and partnership focus, emphasizing support for overwhelmed renters

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, rights education, legal checker, and help resources
- **UI Components**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query for server state management and caching
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting both light and dark modes

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Development**: Hot reload with tsx for development, esbuild for production builds
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) that can be extended for database integration

## Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Database Provider**: Neon Database serverless PostgreSQL
- **Schema Management**: Centralized schema definitions in shared directory with Zod validation
- **Migrations**: Drizzle Kit for database migrations and schema management

## Authentication and Authorization
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage
- **User Schema**: Basic user model with username/password authentication (currently minimal implementation)

## External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL hosting
- **UI Framework**: Radix UI primitives for accessible component foundations
- **Form Handling**: React Hook Form with Hookform/resolvers for validation
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Date Utilities**: date-fns for date manipulation
- **Development Tools**: Replit-specific plugins for development environment integration

## Design Patterns
- **Shared Types**: Common TypeScript interfaces and schemas shared between frontend and backend
- **Component Organization**: UI components separated into reusable primitives and application-specific components
- **Route Abstraction**: Centralized route registration with Express router pattern
- **Error Handling**: Structured error handling with HTTP status codes and JSON responses
- **Development Workflow**: Unified development experience with Vite serving frontend and Express backend in development mode