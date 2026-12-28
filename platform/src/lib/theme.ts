/** Browser toolbar colours. Keep in step with --page in globals.css. */
export const themeColors = { light: "#ffffff", dark: "#141c2b" };

/** Runs before the first paint so the page never flashes in the wrong theme. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;
