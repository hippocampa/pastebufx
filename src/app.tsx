import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";
import { MetaProvider } from "@solidjs/meta"; // Tambahkan ini
import Nav from "~/components/Nav";
import "./app.css";

export default function App() {
  return (
    <Router
      root={(props) => (
        <MetaProvider>
          <div class="min-h-screen flex flex-col bg-base-100">
            <Nav />

            <main class="grow">
              <Suspense>{props.children}</Suspense>
            </main>

            <footer class="footer footer-center bg-base-300 text-base-content p-6 border-t border-base-content/5">
              <div class="container mx-auto">
                <aside>
                  <p class="text-sm opacity-80">
                    Copyright © {new Date().getFullYear()} - All rights reserved
                    by{" "}
                    <a
                      href="https://github.com/hippocampa"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="link link-primary font-bold no-underline hover:underline"
                    >
                      hippocampa
                    </a>
                  </p>
                </aside>
              </div>
            </footer>
          </div>
        </MetaProvider>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
