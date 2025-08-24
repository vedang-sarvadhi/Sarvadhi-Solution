import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth.jsx";

export default function RoleGuard({ permission }) {
	const { isAuthenticated, hasPermission, loading } = useAuth();

	if (loading) {
		return <div>Loading...</div>;
	}

	if (!isAuthenticated) {
		return <Navigate to="/" replace />;
	}

	if (!hasPermission(permission)) {
		return <Navigate to="/unauthorized" replace />;
	}

	return <Outlet />;
}
