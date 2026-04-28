import { action } from "@solidjs/router";

export const newPaste = action(async (formData: FormData) => {
  "use server";
  const pasteContent = formData.get("pasteContent");
  const pasteExpOn = formData.get("pasteExpiry");
  const burnAfterRead = formData.get("burnAfterRead");

  console.log(pasteContent);
  console.log(pasteExpOn);
  console.log(burnAfterRead);
}, "newPaste");
