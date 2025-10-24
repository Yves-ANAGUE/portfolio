import { Container, Text } from '@mantine/core';

export default function Footer() {
  return (
    <footer style={{ marginTop: 40, padding: 20, borderTop: '1px solid #eee' }}>
      <Container size="xl">
        <Text size="sm">© {new Date().getFullYear()} ANAGUE Yves San-nong — Portfolio</Text>
      </Container>
    </footer>
  );
}
