# Auth Feature (`src/features/auth/`)

Handles user registration, sign-in, session hydration, account settings, and password recovery.

## Structure

```text
src/features/auth/
├── api/auth-api.ts
├── hooks/use-auth.ts
├── slices/auth-slice.ts
├── utils/auth-validation.ts
├── components/
│   ├── auth-card.tsx, auth-error-banner.tsx, auth-initializer.tsx
│   ├── login-form.tsx, login-view.tsx
│   ├── register-form.tsx, register-view.tsx
│   ├── change-password-form.tsx, account-settings-modal.tsx
│   └── forgot-password-view.tsx
└── features/password-reset/
    ├── hooks/use-password-reset.ts
    └── components/{forgot-password-form,password-reset-steps}.tsx
```

## Key Flows

1. **Session Hydration**: `AuthInitializer` mounts inside `src/components/providers.tsx` and calls `GET /auth/me` once to populate the `auth` Redux slice.
2. **Route Protection**: Authenticated routes (`/dashboard`) redirect to `/login` when `!isLoading && !isAuthenticated` (handled in `useWorkspace`). Auth routes redirect to `/dashboard` once authenticated.
3. **Password Reset (`features/password-reset/`)**: 4-step state machine (`EMAIL` → `VERIFY_CODE` → `NEW_PASSWORD` → `SUCCESS`) managed in `usePasswordReset` with separate Zod-validated forms per step.
4. **Silent Refresh**: Handled transparently in `src/store/services/api-slice.ts` using `async-mutex`. Components never manually call `/auth/refresh-token`.
