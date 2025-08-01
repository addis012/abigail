# Overview

This is a React.js-based cleaning services website for "ABIGAIL Cleaning Services" in Addis Ababa. The application provides a professional online presence with service listings, contact forms, and customer testimonials. It features a modern, responsive design built with React, TypeScript, and Express.js backend.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Build Tool**: Vite for fast development and optimized builds
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and responsive design
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth page transitions and interactive elements

## Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API endpoints
- **Database ORM**: Drizzle ORM with PostgreSQL dialect support
- **Schema Validation**: Zod for runtime type checking and validation
- **Storage**: In-memory storage implementation with interface for future database integration

## Component Structure
- **Layout Components**: Navigation, Footer, Hero sections
- **Feature Components**: Services showcase, Before/After gallery, Testimonials
- **Form Components**: Contact form with validation and submission handling
- **UI Components**: Reusable design system components from Shadcn/ui

## API Design
- **Contact Endpoints**: POST `/api/contact` for form submissions, GET `/api/contact-messages` for admin access
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **Request Validation**: Schema-based validation using Zod for all incoming data

## Development Setup
- **Hot Reload**: Vite development server with HMR support
- **Code Quality**: TypeScript strict mode enabled for compile-time error checking
- **Module Resolution**: Path aliases configured for clean imports (`@/` for client, `@shared/` for shared types)

# External Dependencies

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide Icons**: Consistent icon set for the application interface
- **Framer Motion**: Animation library for enhanced user experience

## Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL database (via @neondatabase/serverless)
- **Database Migrations**: Drizzle Kit for schema management and migrations

## Form Handling and Validation
- **React Hook Form**: Performance-focused form library with minimal re-renders
- **Zod**: Schema validation for both client and server-side validation
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation

## Development Tools
- **TypeScript**: Static typing for better developer experience and code reliability
- **Vite**: Modern build tool with fast development server and optimized production builds
- **ESBuild**: Fast JavaScript bundler for server-side code compilation

## Communication Features
- **WhatsApp Integration**: Floating WhatsApp button for direct customer communication
- **Email Contact**: Contact form submission for business inquiries
- **Toast Notifications**: User feedback for form submissions and interactions