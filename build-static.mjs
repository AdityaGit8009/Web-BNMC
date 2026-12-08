import { copyFile, lstat, mkdir, realpath, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL(".", import.meta.url)));
const output = join(root, "dist");

// Keep the published file list explicit. Add new public assets here.
const publicFiles = [
  "5.jpg",
  "6.jpg",
  "7.png",
  "9.jpg",
  "a2.jpg",
  "about.html",
  "admission.html",
  "bootstrap.bundle.min.js",
  "bootstrap.css",
  "c691bf7b312539f040895aac5eadc93f.jpg",
  "college1.png",
  "courses.html",
  "d43501b61cdc418ff629ec87941b9f49.jpg",
  "dd1d8eb2956247543d3e467e739f9877.jpg",
  "index.html",
  "logo1.png",
  "logo3.png",
  "logo4.png",
  "logo5.png",
  "logo6.jpg",
  "logo7.jpg",
  "new.gif",
  "nitish.jpg",
  "principal (1).png",
  "principal.png",
  "prinncipal.html",
  "rajendra.jpg",
  "slider1.png",
  "slider2.jpg",
  "slider3.png",
  "style.css",
  "vc_prof_sanjay_kumar_choudhary.jpeg"
];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (existingOutput && (!existingOutput.isDirectory() || (await realpath(output)) !== output)) {
  throw new Error("Expected dist to be a regular build directory");
}
await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
    throw new Error(`Expected a regular file in the repository: ${file}`);
  }
  const target = join(output, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}
