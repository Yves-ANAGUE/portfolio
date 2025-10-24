import { Container, Badge, Title } from '@mantine/core';

export default function SkillsSection({ skills }) {
  return (
    <Container size="xl" id="skills" style={{ marginTop: 30 }}>
      <Title order={2}>Compétences</Title>
      <div style={{ marginTop: 12 }}>
        {skills?.map((s) => (
          <Badge key={s._id} mr="sm" variant="outline">
            {s.name}
          </Badge>
        ))}
      </div>
    </Container>
  );
}
