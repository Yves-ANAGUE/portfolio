// components/AboutSection.js
import { Container, Grid, Image, Text } from '@mantine/core';

export default function AboutSection({ profile }) {
  const safeProfile = profile || {};

  return (
    <Container size="xl" style={{ marginTop: 30 }}>
      <Grid>
        <Grid.Col span={3}>
          <Image
            src={safeProfile.photoUrl || '/placeholder/profile.png'}
            alt="Photo"
            radius="md"
          />
        </Grid.Col>
        <Grid.Col span={9}>
          <Text size="md">
            {safeProfile.bio || 'Présentez-vous ici...'}
          </Text>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
