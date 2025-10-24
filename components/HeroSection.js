// components/HeroSection.js
import { Container, Title, Text, Button, Group } from '@mantine/core';

export default function HeroSection({ profile }) {
  const safeProfile = profile || {};

  return (
    <Container size="xl" style={{ paddingTop: 80, paddingBottom: 40 }}>
      <Title order={1}>{safeProfile.name || 'Ton Nom'}</Title>
      <Text size="lg" mt="md">
        {safeProfile.bio || 'Développeur Full Stack.'}
      </Text>
      <Group mt="md">
        <Button
          component="a"
          href={safeProfile.cvUrl || '#'}
          target="_blank"
        >
          Télécharger CV
        </Button>
      </Group>
    </Container>
  );
}
