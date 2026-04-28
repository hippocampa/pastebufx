import { Icon } from "@iconify-icon/solid";
import { newPaste } from "~/server/action";

export default function Home() {
  return (
    <main class="container mx-auto px-4 py-8">
      <form action={newPaste} method="post">
        <div class="border border-base-300 rounded-box overflow-hidden shadow-sm bg-base-100 focus-within:border-primary transition-all w-full">
          <textarea
            id="pastezone"
            name="pasteContent"
            rows="15"
            class="textarea textarea-ghost w-full block p-6 text-lg font-mono leading-relaxed focus:bg-transparent focus:outline-none resize-y"
            placeholder="Paste here..."
          ></textarea>

          <div class="flex flex-col sm:flex-row items-center justify-between px-6 py-3 bg-base-200/50 border-t border-base-300 gap-4">
            <div class="flex items-center gap-8">
              <div class="flex items-center gap-2">
                <Icon
                  icon="material-symbols:nest-clock-farsight-analog-rounded"
                  class="text-2xl text-primary"
                />
                <select
                  class="select select-ghost select-sm h-8 min-h-0 focus:bg-transparent focus:text-primary font-medium border-none outline-none appearance-none cursor-pointer leading-none"
                  name="pasteExpiry"
                >
                  <option selected value="1day">
                    1 Day
                  </option>
                  <option value="1week">1 Week</option>
                  <option value="1month">1 Month</option>
                  <option value="never">Never</option>
                </select>
              </div>

              <div class="flex items-center gap-3">
                <Icon
                  icon="heroicons:fire-16-solid"
                  class="text-2xl text-primary"
                />
                <span class="text-sm font-medium text-base-content/70">
                  Burn after read
                </span>
                <input
                  type="checkbox"
                  class="toggle toggle-sm toggle-primary"
                  name="burnAfterRead"
                  value="false"
                />
                <input
                  type="hidden"
                  class="toggle toggle-sm toggle-primary"
                  name="burnAfterRead"
                  value="false"
                />
              </div>
            </div>

            <button class="btn btn-primary btn-sm px-8 gap-2 h-10 min-h-0">
              <span class="font-bold text-white">Create Paste</span>
              <Icon
                icon="material-symbols:send-rounded"
                class="text-lg text-white"
              />
            </button>
          </div>
        </div>
      </form>

      <p class="text-xs text-base-content/50 mt-3 px-2 italic">
        * Your paste will be encrypted and stored securely.
      </p>
    </main>
  );
}
