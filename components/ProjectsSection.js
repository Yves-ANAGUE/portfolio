import { Container, SimpleGrid, Card, Image, Text, Button } from '@mantine/core';

export default function ProjectsSection({ projects }) {
  return (
    <Container size="xl" id="projects" style={{ marginTop: 30 }}>
      <SimpleGrid cols={2} spacing="lg">
        {projects?.map((p) => (
          <Card key={p._id} shadow="sm" p="lg" radius="md" withBorder>
            {p.coverUrl && <Image src={p.coverUrl} height={160} alt={p.title} />}
            <Text weight={500} mt="sm">
              {p.title}
            </Text>
            <Text size="sm" mt="sm">
              {p.description}
            </Text>
            <div style={{ marginTop: 12 }}>
              {p.videoUrl && (
                <video controls style={{ width: '100%', marginTop: 8 }}>
                  <source src={p.videoUrl} />
                </video>
              )}
              <Button mt="md" component="a" href={p.link || '#'} target="_blank">
                Voir le site
              </Button>
              <Button
                mt="md"
                ml="sm"
                variant="outline"
                component="a"
                href={p.repo || '#'}
                target="_blank"
              >
                Code
              </Button>
            </div>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  );
}
