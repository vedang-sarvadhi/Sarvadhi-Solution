"use client";

import {
	Button,
	Container,
	Paper,
	PasswordInput,
	Stack,
	Text,
	TextInput,
	Title,
} from "@mantine/core";
import { useReducer } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.jsx";

const initialState = {
	email: "",
	password: "",
	error: "",
};

function reducer(state, action) {
	switch (action.type) {
		case "SET_EMAIL":
			return { ...state, email: action.payload };
		case "SET_PASSWORD":
			return { ...state, password: action.payload };
		case "SET_ERROR":
			return { ...state, error: action.payload };
		case "RESET":
			return initialState;
		default:
			return state;
	}
}

export default function Login() {
	const [state, dispatch] = useReducer(reducer, initialState);
	const { login, hasPermission } = useAuth();
	const navigate = useNavigate();

	const handleLogin = () => {
		console.log("[Login] Attempting login with:", state.email, state.password);

		const result = login({ email: state.email, password: state.password });
		console.log("[Login] login result:", result);

		if (!result.success) {
			dispatch({ type: "SET_ERROR", payload: result.message });
		} else {
			dispatch({ type: "RESET" });
			if (hasPermission("dashboard.read")) {
				navigate("/dashboard");
			} else if (hasPermission("projects.read")) {
				navigate("/projects");
			} else {
				navigate("/");
			}
		}
	};

	return (
		<Container size={420} mt={160}>
			<Title align="center" style={{ fontWeight: 700 }}>
				Welcome back
			</Title>
			<Text c="dimmed" size="sm" align="center" mt={5}>
				Admin and Employee login
			</Text>

			<Paper withBorder shadow="md" p="xl" radius="md" mt={30}>
				<Stack>
					<TextInput
						label="Email"
						placeholder="Email"
						value={state.email}
						onChange={(e) =>
							dispatch({ type: "SET_EMAIL", payload: e.currentTarget.value })
						}
						required
					/>
					<PasswordInput
						label="Password"
						placeholder="Password"
						value={state.password}
						onChange={(e) =>
							dispatch({ type: "SET_PASSWORD", payload: e.currentTarget.value })
						}
						required
					/>
					{state.error && (
						<Text c="red" size="sm">
							{state.error}
						</Text>
					)}
					<Button fullWidth mt="md" size="md" onClick={handleLogin}>
						Log in
					</Button>
				</Stack>
			</Paper>
		</Container>
	);
}
