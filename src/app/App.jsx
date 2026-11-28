import { lazy, Suspense } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/services/queryClient';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from 'react-router-dom';
import PageNotFound from './NotFound';
import { AuthProvider, useAuth } from '@/features/authentication/AuthContext';
import UserNotRegisteredError from '@/features/authentication/UnregisteredAccount';
import ScrollToTop from './ScrollToTop.jsx';
import ProtectedRoute from '@/features/authentication/ProtectedRoute';
import Landing from '@/features/welcome/Landing';
import { safeReturnTo } from '@/features/authentication/returnTo';
import AppShell from '@/app/AppShell';
import SignIn from '@/features/authentication/SignIn';
import CreateAccount from '@/features/authentication/CreateAccount';
import ForgotPassword from '@/features/authentication/ForgotPassword';
import ResetPassword from '@/features/authentication/ResetPassword';

const Onboarding = lazy(() => import('@/features/onboarding/Onboarding'));
const Today = lazy(() => import('@/features/dashboard/Today'));
const Training = lazy(() => import('@/features/training/Training'));
const ActiveWorkout = lazy(() => import('@/features/training/ActiveWorkout'));
const Nutrition = lazy(() => import('@/features/nutrition/Nutrition'));
const RecipeLibrary = lazy(() => import('@/features/recipes/RecipeLibrary'));
const RecipeDetail = lazy(() => import('@/features/recipes/RecipeDetail'));
const RecipeEditor = lazy(() => import('@/features/recipes/RecipeEditor'));
const Coach = lazy(() => import('@/features/coaching/Coach'));
const Profile = lazy(() => import('@/features/account/Profile'));
const Settings = lazy(() => import('@/features/account/Settings'));

function LoadingScreen() {
  return (
    <div className="grid min-h-[12rem] place-items-center" role="status">
      <span className="sr-only">Loading Forge</span>
      <span
        aria-hidden="true"
        className="h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary"
      />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const returnTo = safeReturnTo();
  const {
    isAuthenticated,
    isLoadingAuth,
    isLoadingPublicSettings,
    authError,
    navigateToLogin,
  } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return <LoadingScreen />;
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to={returnTo === '/' ? '/today' : returnTo} replace />
          ) : (
            <Landing />
          )
        }
      />
      <Route path="/login" element={<SignIn />} />
      <Route path="/register" element={<CreateAccount />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route
        element={
          <ProtectedRoute
            unauthenticatedElement={
              <Navigate
                to={{
                  pathname: '/',
                  search:
                    '?' +
                    new URLSearchParams({
                      returnTo: location.pathname + location.search,
                    }),
                }}
                replace
              />
            }
          />
        }
      >
        <Route path="/onboarding" element={<Onboarding />} />
        <Route element={<AppShell />}>
          <Route path="/today" element={<Today />} />
          <Route path="/workout" element={<Training />} />
          <Route path="/workout/active/:id" element={<ActiveWorkout />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/recipes" element={<RecipeLibrary />} />
          <Route path="/recipes/new" element={<RecipeEditor />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/coach" element={<Coach />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <Suspense fallback={<LoadingScreen />}>
            <AppRoutes />
          </Suspense>
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;
