import "server-only";

import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

const STEM_ALIASES: Record<string, string[]> = {
  "tower-defense-vampire": ["tower-defence", "tower-defense"],
  "survive-for-10-sec": ["survivefor10sec", "survive-for-10sec"],
  "prahavati-hackathon": ["prahavati", "smart-traffic"],
  "linkedin-sentiment-analysis": ["sentiment-analysis", "linkedin-sentiment"],
  "intel-global-impact": ["intel", "intel-global"],
  "human-pose-estimation": ["pose-estimation", "human-pose"],
  "iot-aviation-presentation": ["iot-aviation", "aviation-iot"],
  "pathfinding-visualizer": ["pathfinding", "search-algo"],
  "shortest-path-map": ["shortest-path", "shortest-path-on-map"],
  "satkarma-leo-booklet": ["satkarma", "leo-booklet"],
  "step-wisely": ["step-wisely", "stepwisely"],
  "glowing-snake": ["glowing-snake", "glowingsnake"],
  "skill-match": ["skill-match", "skillmatch"],
  "docu-split": ["docu-split", "docusplit"],
  "grain": ["grain"],
  "project-hunter": ["project-hunter", "projecthunter"],
  "accred-portal": ["accresds", "accreds", "accredportal"],
  "doc-suite": ["docusuite", "doc-suite", "docsuite", "productivity-tool"],
  "resume-space": ["resume-space", "resumespace"],
  "graymatter": ["graymatter", "gray-matter"],
  "pong-assembly": ["pong-assembly", "pong"],
};

let cachedFiles: string[] | null = null;

function getProjectImageFiles(): string[] {
  if (cachedFiles) return cachedFiles;

  const projectsDir = path.join(process.cwd(), "public", "projects");

  if (!fs.existsSync(projectsDir)) {
    cachedFiles = [];
    return cachedFiles;
  }

  cachedFiles = fs
    .readdirSync(projectsDir)
    .filter((file) =>
      IMAGE_EXTENSIONS.some((extension) =>
        file.toLowerCase().endsWith(extension),
      ),
    );

  return cachedFiles;
}

function normalizeStem(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function findMatchingFile(projectId: string, files: string[]): string | null {
  const candidateStems = [
    projectId,
    ...(STEM_ALIASES[projectId] ?? []),
  ].map(normalizeStem);

  for (const file of files) {
    const fileStem = normalizeStem(file.replace(/\.[^.]+$/, ""));
    if (candidateStems.includes(fileStem)) return file;
  }

  const idStem = normalizeStem(projectId);
  let bestMatch: { file: string; score: number } | null = null;

  for (const file of files) {
    const fileStem = normalizeStem(file.replace(/\.[^.]+$/, ""));
    const idParts = projectId.split("-").map(normalizeStem).filter(Boolean);
    const matchedParts = idParts.filter(
      (part) => part.length > 2 && fileStem.includes(part),
    );
    const score = matchedParts.length;

    if (score >= Math.min(2, idParts.length)) {
      if (!bestMatch || score > bestMatch.score) {
        bestMatch = { file, score };
      }
    }

    if (fileStem.includes(idStem) || idStem.includes(fileStem)) {
      if (!bestMatch || score >= bestMatch.score) {
        bestMatch = { file, score: Math.max(score, 2) };
      }
    }
  }

  return bestMatch?.file ?? null;
}

export function resolveProjectThumbnail(projectId: string): string {
  const files = getProjectImageFiles();
  const matchedFile = findMatchingFile(projectId, files);

  if (matchedFile) {
    return `/projects/${matchedFile}`;
  }

  return "";
}
