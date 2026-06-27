import express from 'express';
import { db, parseJsonField } from './db.js';
const app = express();
const port = Number(process.env.PORT ?? 4000);
app.use(express.json({ limit: '1mb' }));
app.use((_, response, next) => {
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});
app.options(/.*/, (_, response) => {
    response.sendStatus(204);
});
app.get('/health', (_, response) => {
    response.json({ ok: true, database: 'sqlite' });
});
app.get('/api/users', (_, response) => {
    const users = db.prepare('SELECT id, email, full_name, plan, created_at FROM users ORDER BY created_at DESC').all();
    response.json({ users });
});
app.get('/api/profiles', (_, response) => {
    const profiles = db
        .prepare(`
        SELECT profiles.*, users.full_name
        FROM profiles
        INNER JOIN users ON users.id = profiles.user_id
        ORDER BY profiles.updated_at DESC
      `)
        .all();
    response.json({ profiles: profiles.map(mapProfile) });
});
app.post('/api/profiles', (request, response) => {
    const input = request.body;
    const requiredFields = [
        'userId',
        'targetRole',
        'experience',
        'education',
        'technicalSkills',
        'softSkills',
        'certifications',
        'languages',
        'projects',
    ];
    const missingField = requiredFields.find((field) => input[field] === undefined || input[field] === '');
    if (missingField) {
        response.status(400).json({ error: `Missing field: ${missingField}` });
        return;
    }
    const profileInput = input;
    const result = db
        .prepare(`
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
      `)
        .run(profileInput.userId, profileInput.targetRole, profileInput.experience, profileInput.education, profileInput.technicalSkills, profileInput.softSkills, profileInput.certifications, profileInput.languages, profileInput.projects);
    response.status(201).json({ id: result.lastInsertRowid });
});
app.post('/api/cvs', (request, response) => {
    const { profileId, template = 'Ejecutivo ATS' } = request.body;
    if (!profileId) {
        response.status(400).json({ error: 'Missing field: profileId' });
        return;
    }
    const profile = db
        .prepare(`
        SELECT profiles.*, users.full_name
        FROM profiles
        INNER JOIN users ON users.id = profiles.user_id
        WHERE profiles.id = ?
      `)
        .get(profileId);
    if (!profile) {
        response.status(404).json({ error: 'Profile not found' });
        return;
    }
    const cvContent = buildCvContent(profile);
    const atsScore = calculateAtsScore(profile);
    const result = db
        .prepare(`
        INSERT INTO cvs (profile_id, template, target_role, ats_score, content_json)
        VALUES (?, ?, ?, ?, ?)
      `)
        .run(profile.id, template, profile.target_role, atsScore, JSON.stringify(cvContent));
    response.status(201).json({
        cv: {
            id: result.lastInsertRowid,
            profileId: profile.id,
            template,
            targetRole: profile.target_role,
            atsScore,
            content: cvContent,
        },
    });
});
app.get('/api/cvs', (_, response) => {
    const cvs = db.prepare('SELECT * FROM cvs ORDER BY created_at DESC').all();
    response.json({ cvs: cvs.map(mapCv) });
});
app.post('/api/job-matches', (request, response) => {
    const { cvId, jobTitle = 'Oferta laboral', jobDescription } = request.body;
    if (!cvId || !jobDescription) {
        response.status(400).json({ error: 'Missing fields: cvId and jobDescription' });
        return;
    }
    const cv = db.prepare('SELECT * FROM cvs WHERE id = ?').get(cvId);
    if (!cv) {
        response.status(404).json({ error: 'CV not found' });
        return;
    }
    const content = parseJsonField(cv.content_json);
    const analysis = analyzeJobMatch(`${content.summary} ${content.skills.join(' ')} ${content.highlights.join(' ')}`, jobDescription);
    const result = db
        .prepare(`
        INSERT INTO job_matches (
          cv_id,
          job_title,
          job_description,
          match_score,
          missing_skills_json,
          suggestions_json
        ) VALUES (?, ?, ?, ?, ?, ?)
      `)
        .run(cvId, jobTitle, jobDescription, analysis.matchScore, JSON.stringify(analysis.missingSkills), JSON.stringify(analysis.suggestions));
    response.status(201).json({ match: { id: result.lastInsertRowid, cvId, jobTitle, ...analysis } });
});
app.get('/api/job-matches', (_, response) => {
    const matches = db.prepare('SELECT * FROM job_matches ORDER BY created_at DESC').all();
    response.json({ matches: matches.map(mapMatch) });
});
app.post('/api/interviews', (request, response) => {
    const { profileId, interviewType = 'Recursos Humanos', answer = '' } = request.body;
    if (!profileId) {
        response.status(400).json({ error: 'Missing field: profileId' });
        return;
    }
    const profile = db.prepare('SELECT * FROM profiles WHERE id = ?').get(profileId);
    if (!profile) {
        response.status(404).json({ error: 'Profile not found' });
        return;
    }
    const question = buildInterviewQuestion(interviewType, profile.target_role);
    const feedback = buildInterviewFeedback(answer);
    const result = db
        .prepare(`
        INSERT INTO interviews (
          profile_id,
          interview_type,
          question,
          answer,
          overall_score,
          feedback_json
        ) VALUES (?, ?, ?, ?, ?, ?)
      `)
        .run(profileId, interviewType, question, answer, feedback.overallScore, JSON.stringify(feedback));
    response.status(201).json({
        interview: {
            id: result.lastInsertRowid,
            profileId,
            interviewType,
            question,
            answer,
            ...feedback,
        },
    });
});
app.get('/api/interviews', (_, response) => {
    const interviews = db.prepare('SELECT * FROM interviews ORDER BY created_at DESC').all();
    response.json({ interviews: interviews.map(mapInterview) });
});
app.listen(port, () => {
    console.log(`CV AI API running on http://localhost:${port}`);
});
function buildCvContent(profile) {
    return {
        name: profile.full_name,
        targetRole: profile.target_role,
        summary: `Profesional orientado a ${profile.target_role}, con experiencia en ejecucion, datos y mejora continua.`,
        highlights: [
            profile.experience,
            profile.projects,
            `Formacion: ${profile.education}`,
            `Certificaciones: ${profile.certifications}`,
        ],
        skills: [...splitList(profile.technical_skills), ...splitList(profile.soft_skills)],
        languages: splitList(profile.languages),
    };
}
function calculateAtsScore(profile) {
    const sections = [
        profile.experience,
        profile.education,
        profile.technical_skills,
        profile.soft_skills,
        profile.certifications,
        profile.languages,
        profile.projects,
    ];
    const filledSections = sections.filter((section) => section.trim().length > 16).length;
    return Math.min(98, 62 + filledSections * 5);
}
function analyzeJobMatch(cvText, jobDescription) {
    const cvWords = normalizeWords(cvText);
    const jobWords = normalizeWords(jobDescription);
    const matchedWords = jobWords.filter((word) => cvWords.includes(word));
    const missingSkills = jobWords.filter((word) => !cvWords.includes(word)).slice(0, 10);
    const matchScore = Math.min(98, Math.round((matchedWords.length / Math.max(jobWords.length, 1)) * 100) + 20);
    return {
        matchScore,
        missingSkills,
        suggestions: [
            'Agrega keywords faltantes en resumen y experiencia sin perder naturalidad.',
            'Cuantifica impacto con metricas de negocio, eficiencia o calidad.',
            'Ordena habilidades segun la prioridad de la oferta laboral.',
        ],
    };
}
function buildInterviewQuestion(interviewType, targetRole) {
    const questions = {
        'Recursos Humanos': `Que te motiva a postular a un rol de ${targetRole}?`,
        Tecnica: `Como resolverias un problema complejo relacionado con ${targetRole}?`,
        Conductual: 'Cuentame sobre una vez que manejaste prioridades en conflicto.',
        Liderazgo: 'Como alineas a un equipo cuando no tienes autoridad formal?',
        Ventas: 'Como adaptarias tu propuesta a un cliente dificil?',
        Software: 'Como explicarias una decision tecnica a una audiencia no tecnica?',
        Marketing: 'Como evaluarias si una campana fue exitosa?',
        Finanzas: 'Como analizarias el retorno de una iniciativa nueva?',
    };
    return questions[interviewType] ?? questions['Recursos Humanos'];
}
function buildInterviewFeedback(answer) {
    const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
    const overallScore = Math.min(95, 55 + wordCount);
    return {
        overallScore,
        confidence: wordCount > 35 ? 'alta' : 'media',
        clarity: wordCount > 20 ? 'buena' : 'necesita mas detalle',
        strengths: ['Respuesta directa', 'Criterios claros'],
        weaknesses: wordCount > 25 ? ['Falta un resultado cuantificable'] : ['Respuesta demasiado breve', 'Falta contexto'],
        recommendations: ['Usa estructura STAR', 'Cierra con impacto medible', 'Conecta la respuesta con el puesto objetivo'],
    };
}
function mapProfile(profile) {
    return {
        id: profile.id,
        userId: profile.user_id,
        fullName: profile.full_name,
        targetRole: profile.target_role,
        experience: profile.experience,
        education: profile.education,
        technicalSkills: profile.technical_skills,
        softSkills: profile.soft_skills,
        certifications: profile.certifications,
        languages: profile.languages,
        projects: profile.projects,
        createdAt: profile.created_at,
        updatedAt: profile.updated_at,
    };
}
function mapCv(cv) {
    return {
        id: cv.id,
        profileId: cv.profile_id,
        template: cv.template,
        targetRole: cv.target_role,
        atsScore: cv.ats_score,
        content: parseJsonField(cv.content_json),
        createdAt: cv.created_at,
    };
}
function mapMatch(match) {
    return {
        id: match.id,
        cvId: match.cv_id,
        jobTitle: match.job_title,
        jobDescription: match.job_description,
        matchScore: match.match_score,
        missingSkills: parseJsonField(match.missing_skills_json),
        suggestions: parseJsonField(match.suggestions_json),
        createdAt: match.created_at,
    };
}
function mapInterview(interview) {
    return {
        id: interview.id,
        profileId: interview.profile_id,
        interviewType: interview.interview_type,
        question: interview.question,
        answer: interview.answer,
        overallScore: interview.overall_score,
        feedback: parseJsonField(interview.feedback_json),
        createdAt: interview.created_at,
    };
}
function splitList(value) {
    return value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
}
function normalizeWords(value) {
    return Array.from(new Set(value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter((word) => word.length > 4)));
}
//# sourceMappingURL=server.js.map