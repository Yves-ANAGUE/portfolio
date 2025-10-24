import { Container, TextInput, Textarea, Button, Title } from '@mantine/core';
import { useState } from 'react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSent(true);
  };

  return (
    <Container size="xl" id="contact" style={{ marginTop: 30 }}>
      <Title order={2}>Contact</Title>
      <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
        <TextInput
          label="Nom"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          mb="sm"
        />
        <TextInput
          label="Email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          mb="sm"
        />
        <Textarea
          label="Message"
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          mb="sm"
        />
        <Button type="submit">Envoyer</Button>
        {sent && <div style={{ marginTop: 8 }}>Message envoyé — merci !</div>}
      </form>
    </Container>
  );
}
