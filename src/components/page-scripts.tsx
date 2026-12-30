"use client";

import { useEffect } from "react";

type PageScriptsProps = {
  fileName: string;
  scripts: string[];
};

export function PageScripts({ fileName, scripts }: PageScriptsProps) {
  useEffect(() => {
    const forms = [...document.querySelectorAll<HTMLFormElement>("form.demo")];
    const injectedScripts: HTMLScriptElement[] = [];
    const previewSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      const form = event.currentTarget as HTMLFormElement;
      const status = form.querySelector<HTMLElement>('[role="status"]');
      if (status) {
        status.textContent = "This is a preview — your details were not sent or saved.";
      }
    };
    forms.forEach((form) => form.addEventListener("submit", previewSubmit));

    if (document.body.dataset.pageScripts !== fileName) {
      document.body.dataset.pageScripts = fileName;
      for (const source of scripts) {
        const script = document.createElement("script");
        script.textContent = `(() => {\n${source}\n})();`;
        document.body.appendChild(script);
        injectedScripts.push(script);
      }
    }

    return () => {
      forms.forEach((form) => form.removeEventListener("submit", previewSubmit));
      injectedScripts.forEach((script) => script.remove());
      if (document.body.dataset.pageScripts === fileName) {
        delete document.body.dataset.pageScripts;
      }
    };
  }, [fileName, scripts]);

  return null;
}
