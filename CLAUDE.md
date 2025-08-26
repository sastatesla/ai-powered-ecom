# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:staging` - Build for staging environment
- `npm run preview` - Preview production build locally
- `npm run preview:staging` - Preview staging build locally

## Architecture Overview

This is a React + TypeScript + Vite frontend application focused on authentication functionality. The codebase follows a component-based architecture with clear separation of concerns.

### Key Architecture Patterns

**Path Aliases**: Uses `@/*` for `./src/*` imports configured in tsconfig.json

**API Layer**: Centralized axios client with interceptors for authentication and error handling
- Base URL configured via `VITE_API_URL` environment variable
- Automatic token injection from localStorage
- Global error handling via `ApiErrorHandler.ts`

**Component Structure**: Atomic design pattern with atoms, auth components, and layout components
- Atoms: Reusable UI components (Button, Card, InputField, LoadingSpinner, OtpInput)
- Auth: Authentication-specific components (LoginForm, ForgotPassword, OtpLogin, ResetPassword)
- Layout: Container and Layout wrapper components

**State Management**: Currently uses local React state; no global state management library

**Error Handling**: Dual error handling system
- `ApiErrorHandler.ts`: API-specific errors with toast notifications and automatic logout on 401
- `UiErrorHandler.tsx`: UI component for displaying form validation errors

**Toast System**: Uses react-toastify with Radix UI toast components for notifications

### Directory Structure

- `src/apis/`: API client configuration and service modules
- `src/components/`: Reusable components organized by type (atoms, auth, toaster)
- `src/constants/`: Application constants and configuration values
- `src/hooks/`: Custom React hooks (currently only toast hook)
- `src/layout/`: Layout and container components
- `src/pages/`: Page-level components (currently only AuthPage)
- `src/types/`: TypeScript type definitions
- `src/utils/`: Utility functions including error handlers and auth utilities

### Technology Stack

- **Build Tool**: Vite with React plugin and TailwindCSS plugin
- **Styling**: TailwindCSS v4 with tw-animate-css for animations
- **UI Components**: Custom components with Radix UI Toast and Lucide React icons
- **HTTP Client**: Axios with custom interceptors
- **Type Safety**: TypeScript with path resolution but strict mode disabled
- **Linting**: ESLint with TypeScript, React Hooks, and React Refresh plugins

### Authentication Flow

The application is currently auth-focused with components for:
- Login with email/password
- OTP-based login
- Password reset flow
- Forgot password functionality

Token-based authentication with automatic storage in localStorage and injection into API requests.

### Environment Configuration

Requires `VITE_API_URL` environment variable for API base URL. Supports staging and production build modes.