import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")

const VALID_SUBJECTS = new Set([
  "General Aptitude",
  "Programming & Data Structures",
  "Discrete Mathematics",
  "Engineering Mathematics",
  "Operating Systems",
  "Computer Networks",
  "Computer Organization & Architecture",
  "Algorithms",
  "DBMS",
  "TOC",
  "Digital Logic",
  "Compiler Design",
])

async function main() {
  const modPath = path.join(ROOT, "lib/exams/gate-cse/made-easy-fst-1.ts")
  const { MADE_EASY_FST_1_QUESTIONS: questions, MADE_EASY_FST_1_TEST: test } = await import(
    `file://${modPath}`
  )

  const errors = []
  const warnings = []

  // 1. Check test definition
  if (!test || typeof test.id !== "string" || !test.id) {
    errors.push("TestDefinition is missing a valid id.")
  }
  if (!Array.isArray(test.questionIds) || test.questionIds.length === 0) {
    errors.push("TestDefinition.questionIds must be a non-empty array.")
  }

  // 2. Check existing question-bank.ts for ID collisions
  const qbSrc = fs.readFileSync(path.join(ROOT, "lib/exams/gate-cse/question-bank.ts"), "utf8")
  const existingIds = new Set(
    [...qbSrc.matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1])
  )

  const qMap = new Map()
  for (const q of questions) {
    if (!q || typeof q !== "object") {
      errors.push("Found empty/invalid slot in MADE_EASY_FST_1_QUESTIONS.")
      continue
    }
    if (!q.id) {
      errors.push("Question missing id.")
      continue
    }
    if (qMap.has(q.id)) errors.push(`[${q.id}] Duplicate ID within pilot file.`)
    if (existingIds.has(q.id)) errors.push(`[${q.id}] Collides with existing ID in question-bank.ts.`)
    qMap.set(q.id, q)

    if (!VALID_SUBJECTS.has(q.subject)) {
      errors.push(`[${q.id}] Invalid subject "${q.subject}".`)
    }
    if (![1, 2].includes(q.marks)) {
      errors.push(`[${q.id}] Invalid marks "${q.marks}" (expected 1 or 2 for GATE CSE).`)
    }
    if (!q.text || !q.text.trim()) {
      errors.push(`[${q.id}] Empty question text.`)
    }
    if (!q.explanation || !q.explanation.trim()) {
      warnings.push(`[${q.id}] Missing explanation.`)
    }

    // Double-escaped \\n check
    for (const field of ["text", "explanation"]) {
      if (typeof q[field] === "string" && q[field].includes("\\n")) {
        // Ignore LaTeX commands like \neq, \nu, \nabla
        if (/\\n(?![a-zA-Z])/.test(q[field])) {
          errors.push(`[${q.id}] Double-escaped \\\\n found in ${field}.`)
        }
      }
    }

    // Un-anchored superscript check in KaTeX
    for (const field of ["text", "explanation", ...(q.options || [])]) {
      if (typeof field === "string" && /\$\s*\^/.test(field)) {
        errors.push(`[${q.id}] Un-anchored superscript "^" at start of KaTeX block.`)
      }
    }

    // Answer & options validation
    if (q.type === "MCQ") {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`[${q.id}] MCQ must have 4 options.`)
      } else if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= q.options.length) {
        errors.push(`[${q.id}] MCQ answer index out of range: ${JSON.stringify(q.answer)}`)
      }
    } else if (q.type === "MSQ") {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`[${q.id}] MSQ must have 4 options.`)
      } else if (
        !Array.isArray(q.answer) ||
        q.answer.length === 0 ||
        q.answer.some((idx) => typeof idx !== "number" || idx < 0 || idx >= q.options.length)
      ) {
        errors.push(`[${q.id}] MSQ answer must be a non-empty array of valid indices: ${JSON.stringify(q.answer)}`)
      }
    } else if (q.type === "NAT") {
      const validNum = typeof q.answer === "number" && Number.isFinite(q.answer)
      const validRange =
        q.answer &&
        typeof q.answer === "object" &&
        !Array.isArray(q.answer) &&
        typeof q.answer.min === "number" &&
        typeof q.answer.max === "number" &&
        q.answer.min <= q.answer.max
      if (!validNum && !validRange) {
        errors.push(`[${q.id}] NAT answer invalid: ${JSON.stringify(q.answer)}`)
      }
    } else {
      errors.push(`[${q.id}] Unknown question type "${q.type}".`)
    }

    // Image asset check
    if (q.imageUrl && q.imageUrl.startsWith("/")) {
      const assetPath = path.join(ROOT, "public", q.imageUrl.slice(1))
      if (!fs.existsSync(assetPath)) {
        errors.push(`[${q.id}] Missing image asset: public/${q.imageUrl.slice(1)}`)
      }
    }
  }

  // 3. Check test.questionIds resolve
  for (const qid of test.questionIds) {
    if (!qMap.has(qid)) {
      errors.push(`Test "${test.id}" references missing questionId "${qid}".`)
    }
  }

  const totalMarks = test.questionIds.reduce((sum, id) => sum + (qMap.get(id)?.marks || 0), 0)
  console.log(`Validated test "${test.id}" (${questions.length} questions, ${totalMarks} marks).`)
  if (warnings.length) {
    console.warn("Warnings:", warnings)
  }
  if (errors.length) {
    console.error("Validation FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"))
    process.exit(1)
  }
  console.log("Validation PASSED with 0 errors.")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
