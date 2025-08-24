import { Container, Flex, Group } from "@mantine/core";
import { Outlet } from "react-router-dom";
export default function PublicLayout() {
	return (
		<div>
			<div style={{ borderBottom: "1px solid #eaeaea", background: "white" }}>
				<Container size="xl">
					<Flex justify="space-between" align="center" py="sm">
						<Group>
							<img src="/36.svg" alt="Sarvadhi" style={{ height: 40 }} />
							<img src="/47.svg" alt="Sarvadhi" style={{ height: 40 }} />
						</Group>
					</Flex>
				</Container>
			</div>
			<Outlet />
		</div>
	);
}
