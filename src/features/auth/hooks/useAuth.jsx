import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

export function useAuth() {
	const {
		user,
		isAuthenticated,
		permissions,
		login,
		logout,
		hasPermission,
		loading,
	} = useContext(AuthContext);

	return {
		user,
		isAuthenticated,
		permissions,
		login,
		logout,
		hasPermission,
		loading,
	};
}
