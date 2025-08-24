export const PERMISSIONS = {
	admin: [
		"dashboard.read",
		"dashboard.write",
		"employees.read",
		"employees.write",
		"projects.read",
		"projects.write",
		"tasks.read",
		"tasks.write",
	],
	employee: ["projects.read", "projects.write", "tasks.read", "tasks.write"],
};
