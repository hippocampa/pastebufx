import { createAsync } from "@solidjs/router";
import { For, Show } from "solid-js";
import { getNonExpiredPastes } from "~/server/action";
import { Icon } from "@iconify-icon/solid";

export default function Browse() {
  const pastes = createAsync(() => getNonExpiredPastes());

  return (
    <main class="container mx-auto px-4 py-8">
      <Show when={pastes()} fallback={<SkeletonList />}>
        {(data) => (
          <Show
            when={data().length > 0}
            fallback={
              <div class="text-center py-20 text-base-content/50">
                <Icon icon="mdi:ghost-outline" class="text-5xl mx-auto mb-3" />
                <p>No pastes found</p>
              </div>
            }
          >
            <div class="divide-y divide-base-300">
              <For each={data()}>
                {(paste) => (
                  <div class="py-3 hover:bg-base-200/30 transition-colors">
                    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <a
                        href={`/pastes/${paste.id}`}
                        class="text-blue-800 underline hover:font-bold break-all"
                      >
                        {paste.id}
                      </a>
                      <div class="flex gap-3 text-xs text-base-content/60">
                        {paste.burnAfterRead && (
                          <span class="inline-flex items-center gap-1">
                            <Icon icon="mdi:fire" class="text-xs" /> burn
                          </span>
                        )}
                        {paste.expiresAt ? (
                          <span>
                            expires{" "}
                            {new Date(paste.expiresAt).toLocaleDateString()}
                          </span>
                        ) : (
                          <span>∞ never</span>
                        )}
                        <span class="flex items-center gap-1">
                          <Icon icon="mdi:calendar" class="text-xs" />
                          {new Date(paste.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </Show>
        )}
      </Show>
    </main>
  );
}

function SkeletonList() {
  return (
    <div class="divide-y divide-base-300">
      {Array.from({ length: 6 }).map((_, i) => (
        <div class="py-3" key={i}>
          <div class="flex justify-between items-baseline">
            <div class="skeleton h-5 w-48"></div>
            <div class="skeleton h-4 w-36"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
