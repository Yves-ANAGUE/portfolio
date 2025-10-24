// components/SiteHeader.js
"use client";
import Link from "next/link";
import { Container, Group } from "@mantine/core";
import { useState } from "react";

export default function SiteHeader() {
  const [opened, setOpened] = useState(false);

  return (
    <header style={{
      position: "sticky",
      top: 0,
      zIndex: 60,
      backdropFilter: "blur(6px)",
      background: "rgba(10,10,12,0.6)",
      borderBottom: "1px solid rgba(255,255,255,0.03)"
    }}>
      <Container
        size="xl"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
        }}
      >
        <Link
          href="/"
          style={{
            fontWeight: 700,
            fontSize: 18,
            textDecoration: "none",
            color: "inherit",
          }}
        >
          MonPortfolio
        </Link>

        <Group spacing="md" style={{ display: "flex", alignItems: "center" }}>
          <Link href="/#projects" style={{ textDecoration: "none", color: "inherit" }}>
            Projets
          </Link>
          <Link href="/#skills" style={{ textDecoration: "none", color: "inherit" }}>
            Compétences
          </Link>
          <Link href="/#contact" style={{ textDecoration: "none", color: "inherit" }}>
            Contact
          </Link>
          <Link href="/admin" style={{ textDecoration: "none", color: "inherit" }}>
            Admin
          </Link>
        </Group>
      </Container>
    </header>
  );
}
