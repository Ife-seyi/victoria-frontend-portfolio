import { useEffect, useRef } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { Header } from "./components/Header";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;600&display=swap" />
        <Meta /><Links />
      </head>
      <body>{children}<ScrollRestoration /><Scripts /></body>
    </html>
  );
}

export default function App() {
  const { pathname, hash } = useLocation();
  const last = useRef(pathname);
  useEffect(() => {
    if (last.current !== pathname && !hash) document.querySelector("h1")?.focus({ preventScroll: true });
    last.current = pathname;
  }, [pathname, hash]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-paper focus:p-3">Skip to content</a>
      <Header />
      <main id="main" className="wrap"><Outlet /></main>
      <footer id="contact" className="wrap border-t border-rule py-16">
        <h2 className="h2">Let’s talk.</h2>
        <ul className="mt-6 flex flex-wrap gap-8 underline">
          <li><a href="mailto:victoriaonvirtual@gmail.com">Email</a></li>
          <li><a href="https://github.com/Ife-seyi/">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/victoria-archibong-tech">LinkedIn</a></li>
        </ul>
      </footer>
    </>
  );
}
