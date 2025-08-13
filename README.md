# 📱 Next.js Authentication Flow (App Router + TypeScript + SCSS Modules)

A minimal but production-ready authentication example built with **Next.js 15**, **TypeScript**, **SCSS Modules**, **Axios**, **React Query**, and **Zod** validation.  
It demonstrates a simple login → dashboard flow with:

- Client-side state via **React Context**
- API calls via **Axios** with a reusable instance
- Form validation with **Zod** & `react-hook-form`
- Fully modular and type-safe folder structure

---

## 🚀 Features
- **Phone number validation** (Iranian format: `09xxxxxxxxx`)
- **Reusable UI components** (`Input`, `Button`)
- **SCSS Modules** with nested styles
- **Axios instance** with interceptors
- **React Query** for API state management
- **Server + Client hybrid rendering**
- **Protected routes** — redirect to `/auth` if no cookie is found

---

## 🛠 Tech Stack
- [Next.js 15 (App Router)](https://nextjs.org/docs/app)
- [TypeScript](https://www.typescriptlang.org/)
- [SCSS Modules](https://nextjs.org/docs/app/building-your-application/styling/css-modules)
- [Axios](https://axios-http.com/)
- [React Query](https://tanstack.com/query)
- [Zod](https://zod.dev/)
- [React Hook Form](https://react-hook-form.com/)

---

## 📂 Folder Structure
```plaintext
src/
  app/
    api/
      auth/route.ts        # Route handler to store user cookie
    auth/
      page.tsx             # Login page
      auth.module.scss
    dashboard/
      page.tsx             # Server component for dashboard
      DashboardClient.tsx  # Client component to hydrate context
      dashboard.module.scss
    layout.tsx
    globals.scss
  components/
    ui/
      Input/
        Input.tsx
        Input.module.scss
      Button/
        Button.tsx
        Button.module.scss
  context/
    AuthContext.tsx        # React Context for storing logged-in user
  lib/
    api/
      axiosInstance.ts     # Configured Axios instance
      authApi.ts           # API functions
    validations/
      authSchema.ts        # Zod validation schema
  server/
    actions/
      authActions.ts       # Cookie read helpers
  types/
    user.ts                # Type definitions
  providers/
    ReactQueryProvider.tsx # React Query provider

