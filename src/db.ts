import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DatabaseSync } from 'node:sqlite'

const __dirname = dirname(fileURLToPath(import.meta.url))
const databasePath = join(__dirname, '..', 'data', 'cvai.sqlite')

if (!existsSync(dirname(databasePath))) {
  mkdirSync(dirname(databasePath), { recursive: true })
}

export const db = new DatabaseSync(databasePath)

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    plan TEXT NOT NULL DEFAULT 'free',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    target_role TEXT NOT NULL,
    experience TEXT NOT NULL,
    education TEXT NOT NULL,
    technical_skills TEXT NOT NULL,
    soft_skills TEXT NOT NULL,
    certifications TEXT NOT NULL,
    languages TEXT NOT NULL,
    projects TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS cvs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    profile_id INTEGER NOT NULL,
    template TEXT NOT NULL,
    target_role TEXT NOT NULL,
    ats_score INTEGER NOT NULL,
    content_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS job_matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cv_id INTEGER NOT NULL,
    job_title TEXT NOT NULL,
    job_description TEXT NOT NULL,
    match_score INTEGER NOT NULL,
    missing_skills_json TEXT NOT NULL,
    suggestions_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cv_id) REFERENCES cvs(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS interviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    profile_id INTEGER NOT NULL,
    interview_type TEXT NOT NULL,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    overall_score INTEGER NOT NULL,
    feedback_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
  );
`)

const seedUser = db.prepare('SELECT id FROM users WHERE email = ?').get('demo@cvai.local') as { id: number } | undefined

if (!seedUser) {
  const userResult = db
    .prepare('INSERT INTO users (email, full_name, plan) VALUES (?, ?, ?)')
    .run('demo@cvai.local', 'Valeria Mendoza', 'professional')

  db.prepare(`
    INSERT INTO profiles (
      user_id,
      target_role,
      experience,
      education,
      technical_skills,
      soft_skills,
      certifications,
      languages,
      projects
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    userResult.lastInsertRowid,
    'Product Manager Junior',
    'Analista de operaciones en fintech durante 2 anos. Coordinacion de dashboards, mejoras de procesos y pruebas con usuarios.',
    'Administracion de Empresas, Universidad del Pacifico',
    'SQL, Excel avanzado, Power BI, Notion, Jira, Figma',
    'Comunicacion, liderazgo, pensamiento analitico, colaboracion',
    'Scrum Fundamentals, Google Data Analytics',
    'Espanol nativo, Ingles B2',
    'Automatizacion de reporte semanal de operaciones con reduccion de 35% en tiempo de seguimiento.',
  )
}

export function parseJsonField<T>(value: string): T {
  return JSON.parse(value) as T
}
