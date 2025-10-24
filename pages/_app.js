// pages/_app.js
import { MantineProvider } from "@mantine/core";
import { SessionProvider } from "next-auth/react";
import Head from "next/head";
import "../styles/globals.css";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      <MantineProvider
        withGlobalStyles
        withNormalizeCSS
        theme={{
          colorScheme: "dark", // ou "light"
          fontFamily: "Inter, sans-serif",
        }}
      >
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Mon Portfolio</title>
        </Head>
        <Component {...pageProps} />
      </MantineProvider>
    </SessionProvider>
  );
}
