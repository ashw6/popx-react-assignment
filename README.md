# PopX Assignment

A pixel-perfect React.js application that recreates the provided Adobe XD/mobile screens. This is a mobile-first application with a centered mobile container on desktop.

## Tech Stack

- **React.js** (Vite)
- **React Router DOM** for navigation
- **Plain CSS** (No Tailwind, No Bootstrap)
- **Functional Components**
- **Modern React Hooks**

## Project Structure

```
src/
├── components/
│    ├── Button.jsx
│    ├── button.css
│    ├── InputField.jsx
│    └── inputField.css
│
├── pages/
│    ├── Welcome.jsx
│    ├── Login.jsx
│    ├── Register.jsx
│    └── AccountSettings.jsx
│
├── styles/
│    ├── global.css
│    ├── welcome.css
│    ├── login.css
│    ├── register.css
│    └── account.css
│
├── App.jsx
└── main.jsx
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd PopX-Assignment
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Application Features

### Screens

1. **Welcome Page** (`/`)
   - Large heading and description
   - "Create Account" button (navigates to `/register`)
   - "Already Registered? Login" button (navigates to `/login`)

2. **Create Account Page** (`/register`)
   - Form with floating label inputs
   - Fields: Full Name, Phone Number, Email Address, Password, Company Name
   - Agency selection radio buttons (Yes/No)
   - Form validation for required fields
   - Navigates to `/account` on successful submission

3. **Login Page** (`/login`)
   - Email and password inputs with floating labels
   - Button changes color based on form completion
   - Form validation for required fields
   - Navigates to `/account` on successful login

4. **Account Settings Page** (`/account`)
   - Profile section with circular image and camera icon
   - User name and email display
   - Description text
   - Dashed dividers
   - Empty space section

### Design Specifications

- **Mobile Container**: 375px width, 812px min-height
- **Colors**:
  - Purple: `#6C25FF`
  - Light Purple: `#cebafb`
  - Background: `#f7f8f9`
  - Text: `#1d2226`
- **Typography**: System fonts with varying weights
- **Responsive**: Mobile container centered on desktop, full width on mobile devices

### Components

- **Button**: Reusable button component with primary and secondary variants
- **InputField**: Reusable input component with floating label design

## Deployment Instructions

### Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Vercel will automatically detect Vite and configure the build

### Netlify

1. Push your code to GitHub
2. Import project in Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the contents of the `dist` folder to your hosting provider

## Notes

- The application uses React Router for client-side navigation
- All forms include basic validation
- The mobile container is centered on desktop with a light gray background
- On screens smaller than 400px, the container takes full width
- No external UI libraries are used - all styling is custom CSS
