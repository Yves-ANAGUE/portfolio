// components/FileList.js
import { Table, Button } from '@mantine/core';

export default function FileList({ files, onDelete }) {
  return (
    <Table>
      <thead>
        <tr><th>Fichier</th><th>Type</th><th>Taille</th><th>Actions</th></tr>
      </thead>
      <tbody>
        {files?.map(f => (
          <tr key={f._id}>
            <td><a href={f.url} target="_blank" rel="noreferrer">{f.filename}</a></td>
            <td>{f.type}</td>
            <td>{(f.size/1024).toFixed(1)} KB</td>
            <td>
              <Button color="red" onClick={() => onDelete(f._id)}>Supprimer</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
