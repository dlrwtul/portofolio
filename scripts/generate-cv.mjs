// One-off script: renders a branded HTML resume from the site's content
// and prints it to PDF via Playwright. Not part of the Next.js build —
// re-run this manually whenever content.fr.ts / content.en.ts changes.
//
// Requires Playwright (with Chromium) to be resolvable from this script.
// If `npm i -D playwright` isn't available, set PLAYWRIGHT_REQUIRE_PATH to
// an absolute path to a playwright install (e.g. a global one).
//
// Usage: node --experimental-strip-types scripts/generate-cv.mjs

import { fileURLToPath } from "node:url";
import path from "node:path";

const playwrightSpecifier = process.env.PLAYWRIGHT_REQUIRE_PATH ?? "playwright";
const playwrightModule = await import(playwrightSpecifier);
const chromium = playwrightModule.chromium ?? playwrightModule.default.chromium;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const { contentFr } = await import(path.join(root, "src/data/content.fr.ts"));
const { contentEn } = await import(path.join(root, "src/data/content.en.ts"));

const labels = {
  fr: {
    docTitle: "CV",
    summary: "Profil",
    experience: "Expérience",
    education: "Formation",
    skills: "Compétences",
    projects: "Projets",
    present: "Présent",
    generated: "Généré depuis",
  },
  en: {
    docTitle: "Resume",
    summary: "Summary",
    experience: "Experience",
    education: "Education",
    skills: "Skills",
    projects: "Projects",
    present: "Present",
    generated: "Generated from",
  },
};

function esc(s) {
  return String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
}

function renderTag(label) {
  return `<span class="tag">${esc(label)}</span>`;
}

function renderCv(data, lang) {
  const t = labels[lang];
  const { profile, experience, education, skills, projects } = data;

  const experienceHtml = experience
    .map(
      (job) => `
      <div class="entry">
        <div class="entry-head">
          <span class="entry-title">${esc(job.role)} <span class="dim">@</span> ${esc(job.company)}</span>
          <span class="entry-period">${esc(job.period)}</span>
        </div>
        <div class="entry-sub">${esc(job.location)}</div>
        <ul class="bullets">
          ${job.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
        <div class="tags">${job.tools.map(renderTag).join("")}</div>
      </div>`
    )
    .join("");

  const educationHtml = education
    .map(
      (e) => `
      <div class="edu-entry">
        <div class="entry-head">
          <span class="entry-title">${esc(e.degree)}</span>
          <span class="entry-period">${esc(e.period)}</span>
        </div>
        <div class="entry-sub">${esc(e.school)}${e.mention ? ` · <span class="accent">${esc(e.mention)}</span>` : ""}</div>
      </div>`
    )
    .join("");

  const skillsHtml = skills
    .map(
      (group) => `
      <div class="skill-group">
        <div class="skill-cat">${esc(group.category)}</div>
        <div class="tags">${group.items.map(renderTag).join("")}</div>
      </div>`
    )
    .join("");

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const orderedProjects = [...featured, ...rest];
  const projectsHtml = orderedProjects
    .map(
      (p) => `
      <div class="project-entry">
        <div class="entry-head">
          <span class="entry-title">${esc(p.title)}</span>
        </div>
        <div class="entry-sub">${esc(p.description)}</div>
        <div class="tags">${p.tags.map(renderTag).join("")}</div>
      </div>`
    )
    .join("");

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>${esc(profile.name)} — ${esc(t.docTitle)}</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #0a0a0a;
    color: #e5e5e5;
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page { padding: 42px 50px; }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
  .accent { color: #34d399; }
  .dim { color: #737373; }

  .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 18px; }
  .badge { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: #34d399; border: 1px solid rgba(255,255,255,0.15); border-radius: 999px; padding: 3px 10px; margin-bottom: 10px; }
  h1 { margin: 0; font-size: 28px; letter-spacing: -0.01em; color: #fafafa; }
  .role { margin-top: 4px; font-size: 14px; color: #a3a3a3; }
  .contact { text-align: right; font-size: 11px; color: #a3a3a3; line-height: 1.9; }
  .contact a { color: #a3a3a3; text-decoration: none; }

  .section { margin-top: 22px; }
  .section-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #34d399; margin-bottom: 10px; }
  .summary { font-size: 12.5px; line-height: 1.6; color: #d4d4d4; }

  .entry, .edu-entry, .project-entry, .skill-group { margin-bottom: 14px; break-inside: avoid; page-break-inside: avoid; }
  .section-title { break-after: avoid; page-break-after: avoid; }
  .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  .entry-title { font-size: 13px; font-weight: 600; color: #fafafa; }
  .entry-period { font-size: 10.5px; color: #737373; white-space: nowrap; }
  .entry-sub { font-size: 11px; color: #a3a3a3; margin-top: 2px; }
  .bullets { margin: 6px 0 0; padding-left: 16px; font-size: 11.5px; line-height: 1.55; color: #d4d4d4; }
  .bullets li { margin-bottom: 2px; }

  .tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
  .tag { font-size: 9.5px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; background: rgba(255,255,255,0.08); color: #d4d4d4; border-radius: 999px; padding: 2px 8px; }

  .skills-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 24px; }
  .skill-cat { font-size: 11px; font-weight: 600; color: #34d399; margin-bottom: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }

  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

  .footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.1); font-size: 9.5px; color: #525252; text-align: center; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
</style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div>
        <div class="badge mono">&gt;_ ${esc(profile.githubUsername)}</div>
        <h1>${esc(profile.name)}</h1>
        <div class="role mono">${esc(profile.role)}</div>
      </div>
      <div class="contact">
        <div>${esc(profile.location)}</div>
        <div>${esc(profile.email)}</div>
        <div>github.com/${esc(profile.githubUsername)}</div>
        <div>${esc(profile.socials.linkedin.replace("https://www.", ""))}</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t.summary}</div>
      <p class="summary">${esc(profile.bio)}</p>
    </div>

    <div class="section">
      <div class="section-title">${t.experience}</div>
      ${experienceHtml}
    </div>

    <div class="two-col">
      <div class="section" style="margin-top:0">
        <div class="section-title">${t.education}</div>
        ${educationHtml}
      </div>
      <div class="section" style="margin-top:0">
        <div class="section-title">${t.skills}</div>
        <div class="skills-grid">${skillsHtml}</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">${t.projects}</div>
      ${projectsHtml}
    </div>

    <div class="footer">${t.generated} dlrwtul.github.io/portofolio</div>
  </div>
</body>
</html>`;
}

async function main() {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

  for (const [lang, data] of [
    ["fr", contentFr],
    ["en", contentEn],
  ]) {
    const html = renderCv(data, lang);
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle" });
    const outPath = path.join(root, "public", `cv-ibrahima-lang-diop-${lang}.pdf`);
    await page.pdf({
      path: outPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    await page.close();
    console.log("Wrote", outPath);
  }

  await browser.close();
}

main();
