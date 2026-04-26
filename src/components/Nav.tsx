import { A, useLocation } from "@solidjs/router";

export default function Nav() {
  return (
    <div class="navbar bg-base-100 shadow-sm flex justify-center mb-2 px-2">
      <div class="container">
        {" "}
        <div class="flex-1">
          <a class="btn btn-ghost text-xl">pastebufx</a>
        </div>
        <div class="flex-none">
          <ul class="menu menu-horizontal px-1">
            <li>
              <A
                href="/"
                end
                activeClass="underline decoration-2 underline-offset-4 font-bold text-primary"
                class="hover:text-primary transition-all"
              >
                Link
              </A>
            </li>
            <li>
              <A
                href="/browse"
                end
                activeClass="underline decoration-2 underline-offset-4 font-bold text-primary"
                class="hover:text-primary transition-all"
              >
                Browse
              </A>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
