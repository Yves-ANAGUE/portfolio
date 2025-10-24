"use client";
import { useEffect, useState } from "react";
import { Button, TextInput, Textarea, Card, Group, Title } from "@mantine/core";
import UploadForm from "./UploadForm";
import FileList from "./FileList";

export default function AdminPanel() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", technologies: "", link: "", repo: "" });
  const [skillForm, setSkillForm] = useState({ name: "", level: "" });

  // ---- FETCH DATA ----
  useEffect(() => {
    fetchProjects();
    fetchSkills();
  }, []);

  const fetchProjects = async () => {
    const res = await fetch("/api/projects");
    setProjects(await res.json());
  };

  const fetchSkills = async () => {
    const res = await fetch("/api/skills");
    setSkills(await res.json());
  };

  // ---- PROJECT CRUD ----
  const createProject = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ title: "", description: "", technologies: "", link: "", repo: "" });
      fetchProjects();
    }
  };

  const deleteProject = async (id) => {
    if (confirm("Supprimer ce projet ?")) {
      await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      fetchProjects();
    }
  };

  // ---- SKILL CRUD ----
  const createSkill = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(skillForm),
    });
    if (res.ok) {
      setSkillForm({ name: "", level: "" });
      fetchSkills();
    }
  };

  const deleteSkill = async (id) => {
    if (confirm("Supprimer cette compétence ?")) {
      await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
      fetchSkills();
    }
  };

  return (
    <div className="p-6 space-y-10">
      <Title order={2}>📂 Gestion du portfolio</Title>

      {/* Upload fichiers */}
      <Card shadow="sm" p="lg" radius="md">
        <Title order={4}>Fichiers (CV, images, vidéos)</Title>
        <UploadForm onUploadComplete={() => fetchProjects()} />
        <FileList />
      </Card>

      {/* Gestion des projets */}
      <Card shadow="sm" p="lg" radius="md">
        <Title order={4}>Projets</Title>
        <form onSubmit={createProject} className="space-y-3">
          <TextInput label="Titre" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <TextInput label="Technologies (séparées par ,)" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
          <TextInput label="Lien projet" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
          <TextInput label="Lien GitHub" value={form.repo} onChange={(e) => setForm({ ...form, repo: e.target.value })} />
          <Button type="submit">Ajouter projet</Button>
        </form>

        <div className="mt-6 space-y-3">
          {projects.map((p) => (
            <Card key={p._id} withBorder>
              <Title order={5}>{p.title}</Title>
              <p>{p.description}</p>
              <Button color="red" onClick={() => deleteProject(p._id)}>Supprimer</Button>
            </Card>
          ))}
        </div>
      </Card>

      {/* Gestion des compétences */}
      <Card shadow="sm" p="lg" radius="md">
        <Title order={4}>Compétences</Title>
        <form onSubmit={createSkill} className="space-y-3">
          <TextInput label="Nom" value={skillForm.name} onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })} required />
          <TextInput label="Niveau (%)" type="number" value={skillForm.level} onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })} required />
          <Button type="submit">Ajouter compétence</Button>
        </form>

        <div className="mt-6 space-y-3">
          {skills.map((s) => (
            <Card key={s._id} withBorder>
              <Title order={5}>{s.name}</Title>
              <p>Niveau : {s.level}%</p>
              <Button color="red" onClick={() => deleteSkill(s._id)}>Supprimer</Button>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}
