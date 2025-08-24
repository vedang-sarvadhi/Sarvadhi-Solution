export const initialState = {
	user: null,
	isAuthenticated: false,
	permissions: [],
};

export function authReducer(state, action) {
	switch (action.type) {
		case "login":
			return {
				...state,
				user: action.payload,
				isAuthenticated: true,
				permissions: action.payload.permissions || [],
			};
		case "logout":
			return { user: null, isAuthenticated: false, permissions: [] };
		case "restore":
			return {
				...state,
				user: action.payload,
				isAuthenticated: !!action.payload,
				permissions: action.payload?.permissions || [],
			};
		default:
			throw new Error("Unknown action type");
	}
}
