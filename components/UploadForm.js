// components/UploadForm.js
import { useState } from 'react';
import { FileInput, Button, TextInput, Group } from '@mantine/core';

export default function UploadForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Choisir un fichier");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", title);
    const res = await fetch('/api/files', { method: 'POST', body: fd });
    if (res.ok) {
      const json = await res.json();
      setFile(null); setTitle('');
      onUploaded(json);
    } else {
      const err = await res.json();
      alert(err.message || 'Erreur upload');
    }
  };

  return (
    <form onSubmit={submit}>
      <FileInput label="Fichier" value={file} onChange={setFile} placeholder="Choisir un fichier" />
      <TextInput label="Titre (optionnel)" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Group mt="sm">
        <Button type="submit">Uploader</Button>
      </Group>
    </form>
  );
}
