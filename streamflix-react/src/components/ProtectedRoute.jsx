import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  return sessionStorage.getItem('isLoggedIn') === 'true'
    ? children
    : <Navigate to="/login" replace />;
}
