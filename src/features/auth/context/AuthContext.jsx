import { createContext, useEffect, useReducer } from "react";
import { PERMISSIONS } from "../../../core/config/permissions.js";
import { authReducer, initialState } from "./AuthReducer.jsx";

export const AuthContext = createContext();

const FAKE_ADMIN = {
	name: "Jack",
	email: "jack@example.com",
	password: "qwerty",
	role: "admin",
};

const FAKE_EMPLOYEE = {
	name: "Jay",
	email: "jay@gmail.com",
	password: "12345",
	role: "employee",
};

export function AuthProvider({ children }) {
	const [state, dispatch] = useReducer(authReducer, initialState);

	useEffect(() => {
		const savedUser = localStorage.getItem("user");
		if (savedUser) {
			dispatch({ type: "restore", payload: JSON.parse(savedUser) });
		}
	}, []);

	function login({ email, password }) {
		let user = null;

		if (email === FAKE_ADMIN.email && password === FAKE_ADMIN.password) {
			user = FAKE_ADMIN;
		} else if (
			email === FAKE_EMPLOYEE.email &&
			password === FAKE_EMPLOYEE.password
		) {
			user = FAKE_EMPLOYEE;
		}

		if (user) {
			const userWithPermissions = {
				...user,
				permissions: PERMISSIONS[user.role] || [],
			};
			localStorage.setItem("user", JSON.stringify(userWithPermissions));
			dispatch({ type: "login", payload: userWithPermissions });
			return { success: true, user: userWithPermissions };
		}

		return { success: false, message: "Invalid email or password" };
	}

	function logout() {
		localStorage.removeItem("user");
		dispatch({ type: "logout" });
	}

	function hasPermission(permission) {
		return state?.user?.permissions?.includes(permission) ?? false;
	}

	return (
		<AuthContext.Provider
			value={{
				...state,
				login,
				logout,
				hasPermission,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
