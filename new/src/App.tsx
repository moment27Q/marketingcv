import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import './splash-landing.css'

type SectionKey = 'dashboard' | 'cv' | 'matching' | 'interview' | 'plans' | 'profile'
type AppStage = 'splash' | 'landing' | 'auth' | 'dashboard'
type AuthMode = 'login' | 'register'
type LandingPage = 'home' | 'funciones' | 'planes' | 'proceso'

type Profile = {
  name: string
  targetRole: string
  experience: string
  education: string
  technicalSkills: string
  softSkills: string
  certifications: string
  languages: string
  projects: string
}

const initialProfile: Profile = {
  name: 'Valeria Mendoza',
  targetRole: 'Product Manager Junior',
  experience:
    'Analista de operaciones en fintech durante 2 años. Coordinacion de mejoras de procesos, dashboards y pruebas con usuarios.',
  education: 'Administracion de Empresas, Universidad del Pacifico',
  technicalSkills: 'SQL, Excel avanzado, Power BI, Notion, Jira, Figma',
  softSkills: 'Comunicacion, liderazgo, pensamiento analitico, colaboracion',
  certifications: 'Scrum Fundamentals, Google Data Analytics',
  languages: 'Espanol nativo, Ingles B2',
  projects:
    'Automatizacion de reporte semanal de operaciones. Reduccion de 35% en tiempo de seguimiento de incidencias.',
}

const jobOffer =
  'Buscamos Product Manager Junior con experiencia en investigacion de usuarios, analisis de datos, roadmap, SQL, metodologias agiles, comunicacion con stakeholders y capacidad para priorizar iniciativas de producto.'

const navItems: { key: SectionKey; label: string; icon: string }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: 'M3 12h7V3H3v9Zm0 9h7v-7H3v7Zm11 0h7v-9h-7v9Zm0-11h7V3h-7v7Z' },
  { key: 'cv', label: 'Generador CV', icon: 'M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5M9 12h6M9 16h6M9 20h4' },
  { key: 'matching', label: 'Oferta laboral', icon: 'M11 19a8 8 0 1 1 5.66-2.34L21 21l-1.4 1.4-4.34-4.34A7.96 7.96 0 0 1 11 19Zm0-2a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z' },
  { key: 'interview', label: 'Entrevista IA', icon: 'M4 5h16v10H7l-3 3V5Zm5 3h6M9 12h8' },
  { key: 'plans', label: 'Planes', icon: 'M12 2 2 7l10 5 10-5-10-5Zm-8 9 8 4 8-4v6l-8 4-8-4v-6Z' },
]

const templates = ['Harvard', 'ATS Ejecutivo', 'Funcional', 'Moderno Bicolor']
const interviewModes = ['Recursos Humanos', 'Tecnica', 'Conductual', 'Liderazgo', 'Ventas', 'Software', 'Marketing', 'Finanzas']

const plans = [
  {
    name: 'Gratuito',
    price: 'S/ 0',
    detail: 'Para probar el flujo completo',
    features: ['1 CV mensual', '3 entrevistas al mes', 'Feedback basico', 'Plantillas limitadas'],
  },
  {
    name: 'Profesional',
    price: 'S/ 39.90',
    detail: 'Para postulaciones activas',
    features: ['CVs ilimitados', 'Entrevistas ilimitadas', 'Optimizacion ATS', 'PDF y Word'],
    featured: true,
  },
  {
    name: 'Premium',
    price: 'S/ 79.90',
    detail: 'Preparacion profunda con voz',
    features: ['Entrevistas por voz', 'Analisis de comunicacion', 'Mentor IA', 'Empresas especificas'],
  },
  {
    name: 'Empresarial',
    price: 'A medida',
    detail: 'Universidades y equipos',
    features: ['Multiples usuarios', 'Dashboard institucional', 'API', 'Soporte prioritario'],
  },
]

const metricCards = [
  { label: 'CVs creados', value: '12', trend: '+4 este mes' },
  { label: 'Entrevistas', value: '28', trend: '7 dias de racha' },
  { label: 'Match promedio', value: '82%', trend: '+16 puntos' },
  { label: 'Confianza', value: '8.4', trend: 'nivel alto' },
]

type JobListing = {
  id: string; company: string; color: string; role: string
  location: string; modality: 'Remoto' | 'Hibrido' | 'Presencial'
  salary: string; type: 'Full-time' | 'Part-time'
  requiredSkills: string[]; description: string; postedDays: number
}
type JobCard = JobListing & { score: number; matched: string[]; missing: string[] }

const jobListings: JobListing[] = [
  { id:'1', company:'Rappi', color:'#f97316', role:'Product Manager Junior', location:'Lima, Peru', modality:'Hibrido', salary:'S/ 3,500 - 5,000', type:'Full-time', postedDays:2,
    requiredSkills:['Jira','SQL','Figma','Scrum','stakeholders'],
    description:'Buscamos PM Junior para liderar el roadmap de nuestra plataforma de delivery. Trabajaras con equipos de ingenieria, diseno y datos para priorizar iniciativas de alto impacto.' },
  { id:'2', company:'BCP', color:'#2563eb', role:'Analista de Producto Digital', location:'Lima, Peru', modality:'Hibrido', salary:'S/ 3,000 - 4,200', type:'Full-time', postedDays:5,
    requiredSkills:['SQL','Power BI','Excel','Notion','agiles'],
    description:'Analiza datos de comportamiento de usuarios en canales digitales y propone mejoras. Coordina con el equipo de producto y tecnologia para priorizar el backlog.' },
  { id:'3', company:'Falabella', color:'#16a34a', role:'PM de Ecommerce', location:'Lima, Peru', modality:'Presencial', salary:'S/ 4,000 - 6,000', type:'Full-time', postedDays:1,
    requiredSkills:['Jira','SQL','roadmap','stakeholders','datos'],
    description:'Gestiona las iniciativas de ecommerce para el mercado peruano. Define OKRs, prioriza el backlog y coordina con marketing y logistica.' },
  { id:'4', company:'Globant', color:'#7c3aed', role:'Business Analyst Junior', location:'Remoto', modality:'Remoto', salary:'USD 800 - 1,200', type:'Full-time', postedDays:3,
    requiredSkills:['SQL','Excel','Jira','comunicacion','stakeholders'],
    description:'Apoya a equipos de producto en levantamiento de requerimientos, documentacion y analisis de datos. Trabaja con clientes internacionales en proyectos agiles.' },
  { id:'5', company:'Culqi', color:'#0891b2', role:'Product Owner', location:'Lima, Peru', modality:'Hibrido', salary:'S/ 4,500 - 6,500', type:'Full-time', postedDays:7,
    requiredSkills:['Scrum','Jira','SQL','Figma','roadmap','agiles'],
    description:'Define y prioriza el backlog del producto de pagos digitales. Trabaja directamente con el CTO y equipos de ingenieria.' },
  { id:'6', company:'Yape', color:'#8b5cf6', role:'Analista de Operaciones', location:'Lima, Peru', modality:'Hibrido', salary:'S/ 2,800 - 3,800', type:'Full-time', postedDays:4,
    requiredSkills:['Excel','Power BI','SQL','Notion','comunicacion'],
    description:'Optimiza procesos operativos del aplicativo de pagos. Crea dashboards de seguimiento y coordina con equipos multidisciplinarios.' },
  { id:'7', company:'Crehana', color:'#f59e0b', role:'Growth PM', location:'Remoto', modality:'Remoto', salary:'S/ 4,000 - 5,500', type:'Full-time', postedDays:10,
    requiredSkills:['SQL','Figma','Jira','datos','agiles','stakeholders'],
    description:'Lidera experimentos de crecimiento para la plataforma educativa. Define hipotesis, analiza resultados y escala lo que funciona.' },
  { id:'8', company:'Interbank', color:'#dc2626', role:'Digital Product Analyst', location:'Lima, Peru', modality:'Hibrido', salary:'S/ 3,500 - 4,500', type:'Full-time', postedDays:6,
    requiredSkills:['SQL','Power BI','Excel','comunicacion','agiles'],
    description:'Analiza metricas del aplicativo movil y propone mejoras. Trabaja con PM, diseno e ingenieria en ciclos de dos semanas.' },
  { id:'9', company:'Mercado Libre', color:'#f59e0b', role:'Product Manager Logistica', location:'Lima, Peru', modality:'Hibrido', salary:'USD 1,500 - 2,200', type:'Full-time', postedDays:3,
    requiredSkills:['SQL','Jira','roadmap','stakeholders','datos','agiles'],
    description:'Mejora la experiencia de entrega para millones de compradores. Define metricas, prioriza features y lidera equipos tech.' },
  { id:'10', company:'Konecta', color:'#64748b', role:'Coordinador de Mejora de Procesos', location:'Lima, Peru', modality:'Presencial', salary:'S/ 2,500 - 3,500', type:'Full-time', postedDays:8,
    requiredSkills:['Excel','Power BI','comunicacion','liderazgo','Notion'],
    description:'Identifica oportunidades de mejora en los procesos de atencion al cliente. Implementa soluciones y mide el impacto.' },
  { id:'11', company:'Rimac', color:'#0f766e', role:'Analista de Datos de Producto', location:'Lima, Peru', modality:'Hibrido', salary:'S/ 3,200 - 4,500', type:'Full-time', postedDays:2,
    requiredSkills:['SQL','Power BI','Excel','datos','comunicacion'],
    description:'Genera insights de comportamiento de asegurados para mejorar productos digitales y reducir el churn.' },
  { id:'12', company:'Buk', color:'#7c3aed', role:'Implementation Specialist', location:'Remoto', modality:'Remoto', salary:'S/ 2,800 - 3,600', type:'Full-time', postedDays:9,
    requiredSkills:['comunicacion','Excel','Notion','stakeholders','liderazgo'],
    description:'Acompana la implementacion del software de RRHH en empresas clientes. Capacita usuarios, configura el sistema y asegura la adopcion.' },
]

type InterviewPhase = 'setup' | 'live' | 'results'
type InterviewResults = {
  overall: number
  categories: Record<string, number>
  improvements: string[]
  perQuestion: { question: string; answer: string; score: number; feedback: string }[]
}

function getRoleQuestions(role: string, mode: string, skills: string): string[] {
  const r = role || 'este puesto'
  const top = skills.split(',').slice(0, 3).map(s => s.trim()).filter(Boolean).join(', ') || 'tus habilidades'
  const banks: Record<string, string[]> = {
    'Recursos Humanos': [
      `Cuentame sobre ti y por que quieres trabajar como ${r}.`,
      `¿Cual es tu mayor fortaleza para el rol de ${r}?`,
      `¿Por que estas buscando este cambio y como encaja ${r} en tu plan de carrera?`,
      `Describe una situacion donde fallaste y que aprendiste de eso.`,
      `¿Donde te ves en 3 anos como ${r}?`,
    ],
    'Tecnica': [
      `¿Como aplicas ${top} en el dia a dia como ${r}?`,
      `Describe el proyecto mas complejo que hayas ejecutado en ${r}.`,
      `¿Como priorizas cuando tienes multiples entregables urgentes?`,
      `¿Como mides el exito de una iniciativa tecnica como ${r}?`,
      `Dame un ejemplo de decision basada en datos que tomaste como ${r}.`,
    ],
    'Conductual': [
      `Cuentame de una vez que priorizaste con informacion incompleta como ${r}.`,
      `Describe un conflicto profesional y como lo resolviste.`,
      `¿Cuando tomaste una decision dificil sin consenso del equipo?`,
      `Cuentame de una vez que te adaptaste a un cambio inesperado.`,
      `¿Como manejas la presion y los deadlines ajustados en ${r}?`,
    ],
    'Liderazgo': [
      `¿Como motivas a tu equipo cuando hay obstaculos como ${r}?`,
      `Describe como has liderado sin autoridad formal.`,
      `¿Como alineas a stakeholders con visiones distintas como ${r}?`,
      `Dame un ejemplo de una decision impopular que tomaste y como la comunicaste.`,
      `¿Como desarrollas el talento en tu equipo como ${r}?`,
    ],
    'Ventas': [
      `¿Como presentarias el valor de tu perfil como ${r} a un cliente esceptico?`,
      `Describe tu proceso para identificar las necesidades clave del cliente.`,
      `¿Como manejas el rechazo en el contexto de ${r}?`,
      `Dame un ejemplo de cuando superaste objetivos usando ${top}.`,
      `¿Cual es tu metodologia de cierre mas efectiva?`,
    ],
    'Software': [
      `¿Como garantizas calidad de codigo con deadlines ajustados como ${r}?`,
      `Describe tu enfoque para disenar un sistema escalable.`,
      `¿Como manejas la deuda tecnica en proyectos de ${r}?`,
      `Dame un ejemplo de un bug critico que resolviste y el proceso que seguiste.`,
      `¿Como usas ${top} en tus proyectos como ${r}?`,
    ],
    'Marketing': [
      `¿Como defines la estrategia de contenido para un lanzamiento como ${r}?`,
      `Dame un ejemplo de campana exitosa con resultados medibles.`,
      `¿Como usas ${top} para optimizar campanas como ${r}?`,
      `¿Como identificas el publico objetivo para un nuevo producto?`,
      `Describe como mides el ROI de tus iniciativas de marketing.`,
    ],
    'Finanzas': [
      `¿Como construyes un modelo para evaluar una nueva iniciativa como ${r}?`,
      `Dame un ejemplo de analisis financiero usando ${top}.`,
      `¿Como comunicas resultados complejos a stakeholders no financieros como ${r}?`,
      `¿Como priorizas inversiones cuando el presupuesto es limitado?`,
      `Describe una decision que tomaste con datos incompletos como ${r}.`,
    ],
  }
  return banks[mode] ?? banks['Conductual']
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d={path} />
    </svg>
  )
}

/* ─── Splash Screen ─────────────────────────────────────────────── */
function SplashScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 300)
    const t2 = setTimeout(() => setPhase('out'), 2600)
    const t3 = setTimeout(() => onDone(), 3200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <div className={`splash-root ${phase === 'out' ? 'splash-out' : phase === 'hold' ? 'splash-hold' : 'splash-in'}`}>
      <div className="splash-glow-blue" />
      <div className="splash-glow-purple" />
      <div className="splash-grid" />

      <div className={`splash-logo-wrap ${phase !== 'in' ? 'splash-logo-visible' : ''}`}>
        <img src="/logo.png" alt="JobMentor AI" className="splash-logo" />
      </div>

      <p className={`splash-tagline ${phase !== 'in' ? 'splash-tagline-visible' : ''}`}>
        Tu CV Perfecto · Potenciado por IA
      </p>

      <div className={`splash-dots ${phase !== 'in' ? 'splash-dots-visible' : ''}`}>
        <span className="splash-dot dot-cyan" />
        <span className="splash-dot dot-blue" />
        <span className="splash-dot dot-purple" />
      </div>
    </div>
  )
}

/* ─── App ────────────────────────────────────────────────────────── */
function App() {
  const [appStage, setAppStage] = useState<AppStage>('splash')
  const [landingPage, setLandingPage] = useState<LandingPage>('home')
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [authForm, setAuthForm] = useState({
    name: 'Valeria Mendoza',
    email: 'valeria@cvai.pe',
    password: 'preparacion123',
  })
  const [activeSection, setActiveSection] = useState<SectionKey>('dashboard')
  const [profile, setProfile] = useState<Profile>(initialProfile)
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0])
  const [offer, setOffer] = useState(jobOffer)
  const [matchingTab, setMatchingTab] = useState<'search' | 'analyze'>('search')
  const [jobModalityFilter, setJobModalityFilter] = useState<string>('Todos')
  const [applyingJob, setApplyingJob] = useState<JobCard | null>(null)
  const [coverLetter, setCoverLetter] = useState('')
  const [applySubmitted, setApplySubmitted] = useState(false)
  const [interviewMode, setInterviewMode] = useState(interviewModes[0])
  const [interviewRole, setInterviewRole] = useState(initialProfile.targetRole)
  const [interviewPhase, setInterviewPhase] = useState<InterviewPhase>('setup')
  const [interviewAnswers, setInterviewAnswers] = useState<string[]>([])
  const [interviewResults, setInterviewResults] = useState<InterviewResults | null>(null)
  const [liveQuestionIdx, setLiveQuestionIdx] = useState(0)
  const [answer, setAnswer] = useState('')
  const [selectedPlan, setSelectedPlan] = useState<string | null>('Profesional')
  const [callSeconds, setCallSeconds] = useState(0)
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'ai' | 'user'; text: string }>>([])
  const [isTyping, setIsTyping] = useState(false)
  const [liveInput, setLiveInput] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)
  const cvRef = useRef<HTMLDivElement>(null)
  const cvUploadRef = useRef<HTMLInputElement>(null)
  const avatarInputRef = useRef<HTMLInputElement>(null)
  const [profileImage, setProfileImage] = useState<string | null>(null)
  const [profileSaved, setProfileSaved] = useState(false)
  const [showCurrentPass, setShowCurrentPass] = useState(false)
  const [showNewPass, setShowNewPass] = useState(false)
  const [editForm, setEditForm] = useState({
    name: initialProfile.name,
    email: 'valeria@cvai.pe',
    targetRole: initialProfile.targetRole,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [uploadedCV, setUploadedCV] = useState<{ name: string; size: string } | null>(null)
  const [isDraggingCV, setIsDraggingCV] = useState(false)
  const cameraVideoRef = useRef<HTMLVideoElement>(null)
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)
  const [appearanceTip, setAppearanceTip] = useState<{ type: string; text: string } | null>(null)
  const [appearanceLog, setAppearanceLog] = useState<string[]>([])

  const handleExportCV = () => {
    window.print()
  }

  const handleCVUpload = (file: File) => {
    const bytes = file.size
    const size = bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`
    setUploadedCV({ name: file.name, size })
  }

  const jobMatch = (job: JobListing): { score: number; matched: string[]; missing: string[] } => {
    const userText = [profile.technicalSkills, profile.softSkills, profile.experience, profile.targetRole]
      .join(' ').toLowerCase()
    const matched = job.requiredSkills.filter(s => userText.includes(s.toLowerCase()))
    const missing = job.requiredSkills.filter(s => !userText.includes(s.toLowerCase()))
    const score = Math.min(98, Math.round((matched.length / job.requiredSkills.length) * 100) + 10)
    return { score, matched, missing }
  }

  const filteredJobs = useMemo(() => {
    const withScores = jobListings.map(j => ({ ...j, ...jobMatch(j) }))
    const filtered = jobModalityFilter === 'Todos' ? withScores : withScores.filter(j => j.modality === jobModalityFilter)
    return filtered.sort((a, b) => b.score - a.score)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.technicalSkills, profile.softSkills, profile.targetRole, jobModalityFilter])

  const currentQuestions = useMemo(
    () => getRoleQuestions(interviewRole || profile.targetRole, interviewMode, profile.technicalSkills),
    [interviewRole, interviewMode, profile.targetRole, profile.technicalSkills],
  )

  const generateResults = (answers: string[]): InterviewResults => {
    const scores = currentQuestions.map((_, i) => {
      const a = answers[i] || ''
      const words = a.trim().split(/\s+/).filter(Boolean).length
      const hasMetric = /\d+%|\d+\s*(mes|año|dia|hora|semana)|reduci|increment|mejor|logr/i.test(a)
      const hasExample = /ejemplo|vez que|cuando|situacion|proyecto|trabaj/i.test(a)
      const hasResult = /resultado|impacto|logr|consegui|mejor|reduci|subi/i.test(a)
      let s = 30
      s += Math.min(32, words * 2.8)
      if (hasMetric) s += 14
      if (hasExample) s += 14
      if (hasResult) s += 10
      return Math.min(98, Math.round(s))
    })
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 50
    const clamp = (v: number) => Math.max(10, Math.min(100, v))
    const improvements: string[] = []
    if (avg < 90) improvements.push('Usa el metodo STAR (Situacion, Tarea, Accion, Resultado) en cada respuesta.')
    if (avg < 80) improvements.push('Cuantifica tus logros con numeros concretos: %, tiempo, ingresos.')
    if (avg < 72) improvements.push('Prepara 2-3 historias de impacto que puedas adaptar a distintas preguntas.')
    if (avg < 62) improvements.push('Practica en voz alta: la claridad y el ritmo mejoran con repeticion.')
    improvements.push(`Repasa preguntas frecuentes de ${interviewMode} para el rol de ${interviewRole || profile.targetRole}.`)
    return {
      overall: avg,
      categories: {
        Claridad: clamp(avg + 3),
        Estructura: clamp(avg - 5),
        Relevancia: clamp(avg + 7),
        Confianza: clamp(avg - 2),
      },
      improvements: improvements.slice(0, 4),
      perQuestion: currentQuestions.map((q, i) => ({
        question: q,
        answer: answers[i] || '(Sin respuesta)',
        score: scores[i] ?? 30,
        feedback:
          (scores[i] ?? 0) >= 80
            ? 'Respuesta solida con buena estructura y ejemplos claros.'
            : (scores[i] ?? 0) >= 60
            ? 'Buena base. Agrega un ejemplo concreto con resultado medible.'
            : 'Desarrolla mas: usa una historia real con situacion, acciones y resultado.',
      })),
    }
  }

  const stopCamera = (stream: MediaStream | null) => {
    stream?.getTracks().forEach(t => t.stop())
    setCameraStream(null)
  }

  const startInterview = async () => {
    setInterviewPhase('live')
    setCallSeconds(0)
    setLiveQuestionIdx(0)
    setInterviewAnswers([])
    setChatHistory([{ role: 'ai', text: currentQuestions[0] }])
    setIsTyping(false)
    setLiveInput('')
    setAppearanceLog([])
    setAppearanceTip(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      setCameraStream(stream)
    } catch { /* camara no disponible */ }
  }

  const finishInterview = (answers: string[]) => {
    setInterviewResults(generateResults(answers))
    setInterviewPhase('results')
    setCallSeconds(0)
    stopCamera(cameraStream)
  }

  const resetInterview = () => {
    setInterviewPhase('setup')
    setInterviewAnswers([])
    setInterviewResults(null)
    setLiveQuestionIdx(0)
    setChatHistory([])
    setCallSeconds(0)
    setLiveInput('')
    stopCamera(cameraStream)
    setAppearanceLog([])
    setAppearanceTip(null)
  }

  const profileText = Object.values(profile).join(' ').toLowerCase()
  const offerWords = useMemo(
    () =>
      Array.from(
        new Set(
          offer
            .toLowerCase()
            .replace(/[.,;:]/g, '')
            .split(/\s+/)
            .filter((word) => word.length > 4),
        ),
      ),
    [offer],
  )

  const matchedWords = offerWords.filter((word) => profileText.includes(word))
  const missingWords = offerWords.filter((word) => !profileText.includes(word)).slice(0, 8)
  const matchScore = Math.min(96, Math.round((matchedWords.length / Math.max(offerWords.length, 1)) * 100) + 24)
  void answer // used for scoring in generateResults

  const generatedBullets = [
    `Perfil orientado a ${profile.targetRole}, con experiencia conectando operacion, datos y mejora continua.`,
    `Fortaleza en ${profile.technicalSkills.split(',').slice(0, 4).join(', ')} para tomar decisiones basadas en evidencia.`,
    `Proyectos con impacto medible: ${profile.projects}`,
  ]

  const handleProfileChange = (field: keyof Profile, value: string) => {
    setProfile((currentProfile) => ({ ...currentProfile, [field]: value }))
  }

  const linkedinSlug = profile.name.toLowerCase().replace(/\s+/g, '.')
  const allSkills = [...profile.technicalSkills.split(','), ...profile.softSkills.split(',')]
    .map(s => s.trim()).filter(Boolean)

  const renderCV = () => {
    if (selectedTemplate === 'Harvard') {
      return (
        <article className="resume-preview cv-doc cv-harvard" ref={cvRef}>
          <div className="cv-h-head">
            <h2 className="cv-h-name">{profile.name.toUpperCase()}</h2>
            <p className="cv-h-role">{profile.targetRole}</p>
            <p className="cv-h-contacts">Lima, Peru &nbsp;·&nbsp; {authForm.email} &nbsp;·&nbsp; linkedin.com/in/{linkedinSlug}</p>
            <hr className="cv-h-rule" />
          </div>
          <div className="cv-h-sec">
            <h4 className="cv-h-title">Education</h4>
            <p className="cv-h-body">{profile.education}</p>
          </div>
          <div className="cv-h-sec">
            <h4 className="cv-h-title">Professional Experience</h4>
            <p className="cv-h-body">{profile.experience}</p>
          </div>
          <div className="cv-h-sec">
            <h4 className="cv-h-title">Skills</h4>
            <p className="cv-h-body"><strong>Technical:</strong> {profile.technicalSkills}</p>
            <p className="cv-h-body"><strong>Interpersonal:</strong> {profile.softSkills}</p>
          </div>
          {profile.projects && (
            <div className="cv-h-sec">
              <h4 className="cv-h-title">Projects &amp; Achievements</h4>
              <p className="cv-h-body">{profile.projects}</p>
            </div>
          )}
          <div className="cv-h-sec">
            <h4 className="cv-h-title">Certifications &amp; Languages</h4>
            <p className="cv-h-body">{profile.certifications}</p>
            <p className="cv-h-body" style={{ marginTop: 4 }}>{profile.languages}</p>
          </div>
        </article>
      )
    }

    if (selectedTemplate === 'Funcional') {
      return (
        <article className="resume-preview cv-doc cv-funcional" ref={cvRef}>
          <div className="cv-f-bar" />
          <div className="cv-f-head">
            <h2 className="cv-f-name">{profile.name}</h2>
            <p className="cv-f-role">{profile.targetRole}</p>
            <div className="cv-f-contacts">
              <span>{authForm.email}</span>
              <span className="cv-dot">·</span>
              <span>Lima, Peru</span>
              <span className="cv-dot">·</span>
              <span>linkedin.com/in/{linkedinSlug}</span>
            </div>
          </div>
          <div className="cv-f-sec">
            <h4 className="cv-f-title">Competencias Clave</h4>
            <div className="cv-f-skills">
              {allSkills.map(s => <span key={s} className="cv-f-skill">{s}</span>)}
            </div>
          </div>
          <div className="cv-f-sec">
            <h4 className="cv-f-title">Perfil Profesional</h4>
            <p className="cv-f-body">{generatedBullets[0]}</p>
          </div>
          {profile.projects && (
            <div className="cv-f-sec">
              <h4 className="cv-f-title">Logros y Proyectos</h4>
              <p className="cv-f-body">{profile.projects}</p>
            </div>
          )}
          <div className="cv-f-sec">
            <h4 className="cv-f-title">Experiencia Laboral</h4>
            <p className="cv-f-body">{profile.experience}</p>
          </div>
          <div className="cv-f-two-col">
            <div className="cv-f-sec">
              <h4 className="cv-f-title">Educacion</h4>
              <p className="cv-f-body">{profile.education}</p>
            </div>
            <div className="cv-f-sec">
              <h4 className="cv-f-title">Certificaciones</h4>
              <ul className="cv-f-list">
                {profile.certifications.split(',').filter(Boolean).map(c => <li key={c}>{c.trim()}</li>)}
              </ul>
            </div>
          </div>
          <div className="cv-f-sec">
            <h4 className="cv-f-title">Idiomas</h4>
            <p className="cv-f-body">{profile.languages}</p>
          </div>
        </article>
      )
    }

    if (selectedTemplate === 'Moderno Bicolor') {
      return (
        <article className="resume-preview cv-doc cv-bicolor" ref={cvRef}>
          <div className="cv-b-sidebar">
            <div className="cv-b-name-block">
              <h2 className="cv-b-name">{profile.name}</h2>
              <p className="cv-b-role">{profile.targetRole}</p>
            </div>
            <div className="cv-b-sec">
              <h4 className="cv-b-title">Contacto</h4>
              <ul className="cv-b-info">
                <li>{authForm.email}</li>
                <li>Lima, Peru</li>
                <li>linkedin.com/in/{linkedinSlug}</li>
              </ul>
            </div>
            <div className="cv-b-sec">
              <h4 className="cv-b-title">Habilidades Tecnicas</h4>
              <div className="cv-b-skills">
                {profile.technicalSkills.split(',').filter(Boolean).map(s => (
                  <span key={s} className="cv-b-skill">{s.trim()}</span>
                ))}
              </div>
            </div>
            <div className="cv-b-sec">
              <h4 className="cv-b-title">Habilidades Blandas</h4>
              <div className="cv-b-skills">
                {profile.softSkills.split(',').filter(Boolean).map(s => (
                  <span key={s} className="cv-b-skill cv-b-skill-soft">{s.trim()}</span>
                ))}
              </div>
            </div>
            <div className="cv-b-sec">
              <h4 className="cv-b-title">Idiomas</h4>
              <ul className="cv-b-info">
                {profile.languages.split(',').filter(Boolean).map(l => <li key={l}>{l.trim()}</li>)}
              </ul>
            </div>
            {profile.certifications && (
              <div className="cv-b-sec">
                <h4 className="cv-b-title">Certificaciones</h4>
                <ul className="cv-b-info">
                  {profile.certifications.split(',').filter(Boolean).map(c => <li key={c}>{c.trim()}</li>)}
                </ul>
              </div>
            )}
          </div>
          <div className="cv-b-main">
            <div className="cv-b-main-sec cv-b-main-profile">
              <p className="cv-b-main-summary">{generatedBullets[0]}</p>
            </div>
            <div className="cv-b-main-sec">
              <h4 className="cv-b-main-title">Experiencia Laboral</h4>
              <p className="cv-b-main-body">{profile.experience}</p>
            </div>
            <div className="cv-b-main-sec">
              <h4 className="cv-b-main-title">Educacion</h4>
              <p className="cv-b-main-body">{profile.education}</p>
            </div>
            {profile.projects && (
              <div className="cv-b-main-sec">
                <h4 className="cv-b-main-title">Proyectos Destacados</h4>
                <p className="cv-b-main-body">{profile.projects}</p>
              </div>
            )}
          </div>
        </article>
      )
    }

    // Default: ATS Ejecutivo
    return (
      <article className="resume-preview cv-doc cv-tpl-exec" ref={cvRef}>
        <div className="cv-head">
          <div className="cv-head-info">
            <h2 className="cv-name">{profile.name}</h2>
            <p className="cv-role">{profile.targetRole}</p>
            <div className="cv-contacts">
              <span>Lima, Peru</span>
              <span className="cv-dot">·</span>
              <span>{authForm.email}</span>
              <span className="cv-dot">·</span>
              <span>linkedin.com/in/{linkedinSlug}</span>
            </div>
          </div>
          <div className="cv-ats-circle">
            <strong>{matchScore}</strong>
            <small>ATS</small>
          </div>
        </div>
        <div className="cv-sec">
          <h4 className="cv-sec-title">Perfil Profesional</h4>
          <p className="cv-text">{generatedBullets[0]}</p>
        </div>
        <div className="cv-sec">
          <h4 className="cv-sec-title">Experiencia Laboral</h4>
          <p className="cv-text">{profile.experience}</p>
        </div>
        <div className="cv-sec">
          <h4 className="cv-sec-title">Educacion</h4>
          <p className="cv-text">{profile.education}</p>
        </div>
        <div className="cv-two-col">
          <div className="cv-sec">
            <h4 className="cv-sec-title">Habilidades Tecnicas</h4>
            <div className="cv-tags">
              {profile.technicalSkills.split(',').filter(Boolean).map(s => (
                <span key={s} className="cv-tag">{s.trim()}</span>
              ))}
            </div>
          </div>
          <div className="cv-sec">
            <h4 className="cv-sec-title">Habilidades Blandas</h4>
            <div className="cv-tags">
              {profile.softSkills.split(',').filter(Boolean).map(s => (
                <span key={s} className="cv-tag cv-tag-b">{s.trim()}</span>
              ))}
            </div>
          </div>
        </div>
        {profile.projects && (
          <div className="cv-sec">
            <h4 className="cv-sec-title">Proyectos Destacados</h4>
            <p className="cv-text">{profile.projects}</p>
          </div>
        )}
        <div className="cv-two-col">
          {profile.certifications && (
            <div className="cv-sec">
              <h4 className="cv-sec-title">Certificaciones</h4>
              <ul className="cv-list">
                {profile.certifications.split(',').filter(Boolean).map(c => <li key={c}>{c.trim()}</li>)}
              </ul>
            </div>
          )}
          {profile.languages && (
            <div className="cv-sec">
              <h4 className="cv-sec-title">Idiomas</h4>
              <ul className="cv-list">
                {profile.languages.split(',').filter(Boolean).map(l => <li key={l}>{l.trim()}</li>)}
              </ul>
            </div>
          )}
        </div>
      </article>
    )
  }

  const openAuth = (mode: AuthMode) => {
    setAuthMode(mode)
    setAppStage('auth')
  }

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setProfile((currentProfile) => ({ ...currentProfile, name: authForm.name || currentProfile.name }))
    setActiveSection('dashboard')
    setAppStage('dashboard')
  }



  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [landingPage])

  useEffect(() => {
    if (appStage === 'landing') setLandingPage('home')
  }, [appStage])

  useEffect(() => {
    if (interviewPhase !== 'live') return
    const id = setInterval(() => setCallSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [interviewPhase])

  useEffect(() => {
    if (cameraVideoRef.current && cameraStream) {
      cameraVideoRef.current.srcObject = cameraStream
    }
  }, [cameraStream, interviewPhase])

  const vcAppearanceTips = [
    { type: 'warn', text: 'Postura: intenta mantenerte mas erguido — proyecta mas confianza.' },
    { type: 'ok',   text: 'Buen contacto visual con la camara. Sigue mirando al frente.' },
    { type: 'warn', text: 'Iluminacion: coloca una fuente de luz frente a ti para verte mejor.' },
    { type: 'ok',   text: 'Tu fondo se ve limpio y profesional.' },
    { type: 'warn', text: 'Vestimenta: opta por ropa formal o business casual para mejor impresion.' },
    { type: 'ok',   text: 'Tu expresion facial transmite seguridad y atencion.' },
  ]

  useEffect(() => {
    if (interviewPhase !== 'live') { setAppearanceTip(null); return }
    let tipIdx = 0
    const show = () => {
      const tip = vcAppearanceTips[tipIdx % vcAppearanceTips.length]
      setAppearanceTip(tip)
      setAppearanceLog(prev => [...prev, tip.text])
      tipIdx++
      setTimeout(() => setAppearanceTip(null), 5500)
    }
    const first = setTimeout(show, 9000)
    const interval = setInterval(show, 20000)
    return () => { clearTimeout(first); clearInterval(interval) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interviewPhase])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, isTyping])

  const formatCallTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const sendLiveAnswer = () => {
    if (!liveInput.trim() || isTyping) return
    const text = liveInput.trim()
    const newAnswers = [...interviewAnswers, text]
    setInterviewAnswers(newAnswers)
    setAnswer(text)
    setChatHistory((h) => [...h, { role: 'user', text }])
    setLiveInput('')
    const nextIdx = liveQuestionIdx + 1
    if (nextIdx >= currentQuestions.length) {
      setIsTyping(true)
      setTimeout(() => {
        setChatHistory((h) => [...h, { role: 'ai', text: 'Perfecto, eso es todo. Analizando tus respuestas...' }])
        setIsTyping(false)
        setTimeout(() => finishInterview(newAnswers), 1400)
      }, 1200)
    } else {
      setIsTyping(true)
      setTimeout(() => {
        setLiveQuestionIdx(nextIdx)
        setChatHistory((h) => [...h, { role: 'ai', text: currentQuestions[nextIdx] }])
        setIsTyping(false)
      }, 1800)
    }
  }

  /* ── SPLASH ── */
  if (appStage === 'splash') {
    return <SplashScreen onDone={() => setAppStage('landing')} />
  }

  /* ── LANDING ── */
  if (appStage === 'landing') {
    const isHome = landingPage === 'home'
    const isFunciones = landingPage === 'funciones'
    const isPlanes = landingPage === 'planes'
    const isProceso = landingPage === 'proceso'

    return (
      <main className="lp-root">

        {/* NAV */}
        <header className="lp-nav">
          <div className="lp-nav-brand" style={{cursor:'pointer'}} onClick={() => setLandingPage('home')}>
            <span className="lp-nav-brand-name">JobMentor</span>
            <span className="lp-nav-brand-ai">AI</span>
          </div>
          <nav className="lp-nav-links">
            <button type="button" className={isHome ? 'lp-nav-link-active' : ''} onClick={() => setLandingPage('home')}>Inicio</button>
            <button type="button" className={isFunciones ? 'lp-nav-link-active' : ''} onClick={() => setLandingPage('funciones')}>Funciones</button>
            <button type="button" className={isPlanes ? 'lp-nav-link-active' : ''} onClick={() => setLandingPage('planes')}>Planes</button>
            <button type="button" className={isProceso ? 'lp-nav-link-active' : ''} onClick={() => setLandingPage('proceso')}>Proceso</button>
          </nav>
          <div className="lp-nav-actions">
            <button type="button" className="lp-nav-login" onClick={() => openAuth('login')}>
              Iniciar sesion
            </button>
            <button type="button" className="lp-nav-cta" onClick={() => openAuth('register')}>
              Empezar gratis
            </button>
          </div>
        </header>

        {/* HOME — HERO */}
        {isHome && (
          <section className="lp-hero" id="hero">
            <div className="lp-hero-glow-blue" />
            <div className="lp-hero-glow-purple" />
            <div className="lp-hero-glow-cyan" />
            <div className="lp-hero-grid" />
            <div className="lp-ring lp-ring-1" />
            <div className="lp-ring lp-ring-2" />
            <div className="lp-ring lp-ring-3" />
            {[...Array(8)].map((_,i) => (
              <div key={i} className={`lp-particle lp-particle-${i+1}`} />
            ))}
            <div className="lp-hero-split">
              <div className="lp-hero-left">
                <div className="lp-hero-logo-wrap">
                  <div className="lp-hero-logo-atmosphere" />
                  <div className="lp-hero-logo-ring" />
                  <div className="lp-hero-logo-card">
                    <div className="lp-hero-logo-shine" />
                    <img src="/logo.png" alt="JobMentor AI" className="lp-hero-logo" />
                  </div>
                </div>
              </div>
              <div className="lp-hero-right">
                <div className="lp-badge">
                  <span className="lp-badge-dot" />
                  Career Copilot · IA Generativa
                </div>
                <h1 className="lp-hero-title">
                  Consigue el trabajo<br />
                  <span className="lp-hero-title-gradient">que mereces</span>
                </h1>
                <p className="lp-hero-tagline">
                  Optimiza tu CV, detecta brechas con ofertas reales y practica
                  entrevistas con feedback inteligente de IA.
                </p>
                <div className="lp-hero-ctas">
                  <button type="button" className="lp-btn-primary lp-btn-lg" onClick={() => openAuth('register')}>
                    ✦ Empezar gratis
                  </button>
                  <button type="button" className="lp-btn-ghost lp-btn-lg" onClick={() => openAuth('login')}>
                    Iniciar sesion
                  </button>
                </div>
                <div className="lp-hero-perks">
                  {['Sin tarjeta de credito', 'Analisis en 2 min', '100% privado'].map(p => (
                    <span key={p} className="lp-perk">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="7" fill="rgba(34,211,238,0.15)"/><path d="M4 7l2 2 4-4" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <a className="lp-scroll-hint" href="#stats" aria-label="Ver estadisticas">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
          </section>
        )}

        {/* HOME — STATS */}
        {isHome && (
          <section className="lp-stats" id="stats">
            {[
              { value: '+12,000', label: 'CVs optimizados' },
              { value: '3×', label: 'mas entrevistas' },
              { value: '98%', label: 'satisfaccion' },
              { value: '< 2 min', label: 'analisis IA' },
            ].map((s, i) => (
              <div key={s.label} className="lp-stat" style={i>0?{borderLeft:'1px solid #e2e8f0'}:{}}>
                <strong className="lp-stat-value">{s.value}</strong>
                <span className="lp-stat-label">{s.label}</span>
              </div>
            ))}
          </section>
        )}

        {/* FUNCIONES sub-page header */}
        {isFunciones && (
          <div className="lp-subpage-hero">
            <div className="lp-subpage-hero-content">
              <p className="lp-eyebrow">Funcionalidades</p>
              <h1 className="lp-subpage-title">Todo lo que necesitas<br />para conseguir el trabajo</h1>
              <p className="lp-subpage-sub">Una plataforma completa que combina IA, diseno y estrategia para potenciar tu carrera profesional.</p>
            </div>
          </div>
        )}

        {/* FEATURES — home or funciones */}
        {(isHome || isFunciones) && (
          <section className="lp-section lp-features-bg" id="funciones">
            <div className="lp-container">
              {isHome && (
                <div className="lp-section-head">
                  <p className="lp-eyebrow">Funcionalidades</p>
                  <h2 className="lp-section-title">Todo lo que necesitas para conseguir el trabajo</h2>
                  <p className="lp-section-sub">Una plataforma completa que combina IA, diseno y estrategia para potenciar tu carrera.</p>
                </div>
              )}
              <div className="lp-feature-grid">
                {[
                  { icon: '✦', color: '#2563eb', bg: 'rgba(37,99,235,0.08)', border: 'rgba(37,99,235,0.2)', title: 'Analisis IA de CV', desc: 'Detecta errores, brechas y oportunidades de mejora con analisis semantico avanzado en segundos.' },
                  { icon: '◎', color: '#7c3aed', bg: 'rgba(124,58,237,0.08)', border: 'rgba(124,58,237,0.2)', title: 'Optimizacion por Puesto', desc: 'Pega la descripcion del trabajo y la IA adapta tu CV para maximizar el match con filtros ATS.' },
                  { icon: '◈', color: '#00b4d8', bg: 'rgba(0,180,216,0.08)', border: 'rgba(0,180,216,0.2)', title: 'Career Copilot', desc: 'Asistente conversacional que te prepara para entrevistas y responde tus dudas de carrera.' },
                  { icon: '▣', color: '#059669', bg: 'rgba(5,150,105,0.08)', border: 'rgba(5,150,105,0.2)', title: 'Plantillas ATS Premium', desc: 'Disenos profesionales compatibles con sistemas ATS de las empresas mas grandes del mundo.' },
                  { icon: '◑', color: '#d97706', bg: 'rgba(217,119,6,0.08)', border: 'rgba(217,119,6,0.2)', title: 'Analisis de Mercado', desc: 'Conoce el salario promedio, las skills mas demandadas y el nivel de competencia para tu perfil.' },
                  { icon: '⬡', color: '#e11d48', bg: 'rgba(225,29,72,0.08)', border: 'rgba(225,29,72,0.2)', title: 'Simulador de Entrevistas', desc: 'Practica con IA y recibe feedback detallado por cada respuesta. Modos RR.HH., tecnica y mas.' },
                ].map(f => (
                  <article key={f.title} className="lp-feature-card" style={{ borderColor: f.border }}>
                    <div className="lp-feature-icon" style={{ background: f.bg, color: f.color }}>{f.icon}</div>
                    <h3 className="lp-feature-title">{f.title}</h3>
                    <p className="lp-feature-desc">{f.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FUNCIONES — extra content */}
        {isFunciones && (
          <>
            {/* AI deep-dive */}
            <section className="lp-section lp-how-bg">
              <div className="lp-container" style={{position:'relative',zIndex:1}}>
                <div className="lp-section-head">
                  <p className="lp-eyebrow lp-eyebrow-cyan">Bajo el capo</p>
                  <h2 className="lp-section-title" style={{color:'#0a1d4e'}}>IA generativa aplicada a tu carrera</h2>
                  <p className="lp-section-sub" style={{color:'#64748b'}}>No es solo un editor de CV. Es un copiloto que entiende el mercado laboral en tiempo real.</p>
                </div>
                <div className="lp-feature-grid">
                  {[
                    { icon: '🧠', color: '#1565c0', bg: 'rgba(21,101,192,0.10)', border: 'rgba(21,101,192,0.22)', title: 'Analisis semantico profundo', desc: 'Comprende el contexto real de tu experiencia y la relaciona con los requisitos del puesto, mas alla de simples palabras clave.' },
                    { icon: '⚡', color: '#00b8a9', bg: 'rgba(0,184,169,0.10)', border: 'rgba(0,184,169,0.22)', title: 'Correccion ATS automatica', desc: 'Detecta y corrige los errores de formato y contenido que hacen que los robots rechacen tu CV antes de llegar a RRHH.' },
                    { icon: '🎯', color: '#0097a7', bg: 'rgba(0,151,167,0.10)', border: 'rgba(0,151,167,0.22)', title: 'Match con ofertas reales', desc: 'Analiza ofertas laborales activas y calcula exactamente que habilidades y experiencias te faltan para conseguir esa entrevista.' },
                    { icon: '💬', color: '#059669', bg: 'rgba(5,150,105,0.10)', border: 'rgba(5,150,105,0.22)', title: 'Mentor IA conversacional', desc: 'Pregunta dudas de carrera, pide reescribir secciones o practica respuestas: el mentor responde como un experto de RRHH.' },
                    { icon: '📊', color: '#d97706', bg: 'rgba(217,119,6,0.10)', border: 'rgba(217,119,6,0.22)', title: 'Inteligencia de mercado', desc: 'Conoce salarios reales, skills mas demandadas y nivel de competencia para tu perfil en tiempo real.' },
                    { icon: '🔒', color: '#e11d48', bg: 'rgba(225,29,72,0.10)', border: 'rgba(225,29,72,0.22)', title: 'Privacidad garantizada', desc: 'Tu CV y datos nunca se comparten con terceros. Cifrado extremo a extremo y politica de zero data retention.' },
                  ].map(f => (
                    <article key={f.title} className="lp-feature-card" style={{background:'#ffffff', borderColor:f.border, boxShadow:'0 2px 12px rgba(21,101,192,0.08)'}}>
                      <div className="lp-feature-icon" style={{background:f.bg, color:f.color}}>{f.icon}</div>
                      <h3 className="lp-feature-title" style={{color:'#0a1d4e'}}>{f.title}</h3>
                      <p className="lp-feature-desc" style={{color:'#476280'}}>{f.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Comparison */}
            <section className="lp-section lp-features-bg">
              <div className="lp-container">
                <div className="lp-section-head">
                  <p className="lp-eyebrow">Diferencia real</p>
                  <h2 className="lp-section-title">Con vs sin JobMentor AI</h2>
                  <p className="lp-section-sub">El mismo esfuerzo, resultados completamente distintos.</p>
                </div>
                <div className="lp-compare-table">
                  <div className="lp-compare-head">
                    <span>Tarea</span>
                    <span>Sin IA</span>
                    <span>Con JobMentor AI</span>
                  </div>
                  {[
                    ['Crear CV profesional', '3-5 horas', '5 minutos'],
                    ['Adaptar CV por oferta', '45 minutos', '30 segundos'],
                    ['Detectar skills faltantes', 'Imposible', 'Automatico'],
                    ['Preparar entrevista', '2-3 dias', '20 minutos'],
                    ['Calcular match con oferta', 'Subjetivo', 'Score exacto'],
                    ['Feedback sobre respuestas', 'Ninguno', 'Detallado por respuesta'],
                  ].map(([task, before, after], i) => (
                    <div key={task} className={`lp-compare-row${i%2===0?' lp-compare-row-alt':''}`}>
                      <span className="lp-compare-task">{task}</span>
                      <span className="lp-compare-no">{before}</span>
                      <span className="lp-compare-yes">{after}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="lp-cta-banner">
              <div className="lp-cta-banner-glow" />
              <div className="lp-container" style={{position:'relative',zIndex:1,textAlign:'center'}}>
                <p className="lp-eyebrow lp-eyebrow-cyan">Empieza hoy</p>
                <h2 className="lp-cta-banner-title">Tu proximo trabajo empieza con un mejor CV</h2>
                <p className="lp-cta-banner-sub">Unete a mas de 12,000 profesionales que ya optimizan su carrera con IA.</p>
                <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap',marginTop:32}}>
                  <button type="button" className="lp-btn-primary lp-btn-lg" onClick={() => openAuth('register')}>✦ Empezar gratis</button>
                  <button type="button" className="lp-btn-ghost lp-btn-lg" onClick={() => setLandingPage('planes')}>Ver planes →</button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PROCESO sub-page header */}
        {isProceso && (
          <div className="lp-subpage-hero">
            <div className="lp-subpage-hero-content">
              <p className="lp-eyebrow lp-eyebrow-cyan">Proceso</p>
              <h1 className="lp-subpage-title">En 3 pasos,<br />listo para aplicar</h1>
              <p className="lp-subpage-sub">Desde subir tu CV hasta postular con confianza. Rapido, sencillo y potenciado por IA.</p>
            </div>
          </div>
        )}

        {/* HOW IT WORKS — home or proceso */}
        {(isHome || isProceso) && (
          <section className="lp-section lp-how-bg" id="proceso">
            <div className="lp-container">
              {isHome && (
                <div className="lp-section-head" style={{textAlign:'center'}}>
                  <p className="lp-eyebrow lp-eyebrow-cyan">Proceso</p>
                  <h2 className="lp-section-title" style={{color:'#0a1d4e'}}>En 3 pasos, listo para aplicar</h2>
                </div>
              )}
              <div className="lp-steps">
                {[
                  { n: '01', color: '#1565c0', title: 'Sube tu CV', desc: 'Carga tu CV en PDF o Word, o crealo desde cero con nuestras plantillas profesionales.' },
                  { n: '02', color: '#00b8a9', title: 'La IA lo analiza', desc: 'En menos de 2 minutos obtienes un informe completo con puntaje, errores y sugerencias.' },
                  { n: '03', color: '#f59e0b', title: 'Descarga y aplica', desc: 'Descarga tu CV optimizado y postula con confianza. Mas entrevistas, mas oportunidades.' },
                ].map((step, i) => (
                  <div key={step.n} className="lp-step">
                    <div className="lp-step-circle" style={{ borderColor: `${step.color}66`, background: `${step.color}22` }}>
                      <span className="lp-step-num" style={{ color: step.color }}>{step.n}</span>
                    </div>
                    {i < 2 && <div className="lp-step-line" />}
                    <h3 className="lp-step-title">{step.title}</h3>
                    <p className="lp-step-desc">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PROCESO — extra content */}
        {isProceso && (
          <>
            {/* Detailed steps */}
            <section className="lp-section lp-features-bg">
              <div className="lp-container">
                <div className="lp-section-head">
                  <p className="lp-eyebrow">Detalle del proceso</p>
                  <h2 className="lp-section-title">Que ocurre en cada paso</h2>
                  <p className="lp-section-sub">Cada etapa esta disenada para maximizar tus posibilidades de conseguir el trabajo.</p>
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:20}}>
                  {[
                    { n:'01', color:'#2563eb', title:'Sube tu CV o crealo desde cero', tag:'Inicio inmediato',
                      bullets:['Acepta PDF, Word o texto plano','O usa nuestras plantillas ATS premium','La IA lee y comprende tu perfil en segundos','Sin limites de paginas ni formato'] },
                    { n:'02', color:'#7c3aed', title:'La IA analiza, puntua y optimiza', tag:'Menos de 2 minutos',
                      bullets:['Puntaje ATS de 0 a 100 con explicacion','Detecta errores de formato y contenido','Compara con la oferta que te interesa','Sugiere mejoras concretas por seccion'] },
                    { n:'03', color:'#00d4ff', title:'Descarga, practica y aplica', tag:'Listo para postular',
                      bullets:['CV en PDF y Word listos para enviar','Simula la entrevista con IA antes de aplicar','Recibe feedback detallado por cada respuesta','Aplica con confianza y preparacion real'] },
                  ].map(step => (
                    <div key={step.n} className="lp-step-detail">
                      <div className="lp-step-detail-num" style={{background:`${step.color}18`,borderColor:`${step.color}44`,color:step.color}}>{step.n}</div>
                      <div className="lp-step-detail-body">
                        <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap',marginBottom:14}}>
                          <h3 style={{margin:0,fontSize:18,fontWeight:700,color:'#0f172a'}}>{step.title}</h3>
                          <span className="lp-step-tag" style={{borderColor:`${step.color}55`,color:step.color,background:`${step.color}10`}}>{step.tag}</span>
                        </div>
                        <ul className="lp-step-bullets">
                          {step.bullets.map(b => <li key={b}><span style={{color:step.color,fontWeight:700}}>✓</span>{b}</li>)}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Results stats */}
            <section className="lp-section lp-how-bg">
              <div className="lp-container" style={{position:'relative',zIndex:1}}>
                <div className="lp-section-head">
                  <p className="lp-eyebrow lp-eyebrow-cyan">Resultados reales</p>
                  <h2 className="lp-section-title" style={{color:'#0a1d4e'}}>Lo que logran nuestros usuarios</h2>
                  <p className="lp-section-sub" style={{color:'#64748b'}}>Numeros basados en usuarios activos de la plataforma en los ultimos 6 meses.</p>
                </div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:20}}>
                  {[
                    {value:'3×', label:'mas llamadas a entrevista', color:'#0097a7'},
                    {value:'78%', label:'reduccion en tiempo de busqueda laboral', color:'#7c3aed'},
                    {value:'< 2 min', label:'para un analisis completo de CV', color:'#059669'},
                    {value:'94%', label:'consiguen entrevista en menos de 30 dias', color:'#d97706'},
                  ].map(stat => (
                    <div key={stat.label} style={{textAlign:'center',padding:'28px 20px',background:'rgba(255,255,255,0.85)',border:'1px solid rgba(21,101,192,0.12)',borderRadius:16,boxShadow:'0 2px 12px rgba(21,101,192,0.07)'}}>
                      <strong style={{display:'block',fontSize:'clamp(2rem,4vw,2.8rem)',fontWeight:900,color:stat.color,letterSpacing:'-0.03em',lineHeight:1}}>{stat.value}</strong>
                      <span style={{display:'block',fontSize:13,color:'#64748b',marginTop:10,lineHeight:1.6}}>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="lp-section lp-features-bg">
              <div className="lp-container">
                <div className="lp-section-head">
                  <p className="lp-eyebrow">Testimonios</p>
                  <h2 className="lp-section-title">Historias reales de exito</h2>
                </div>
                <div className="lp-feature-grid">
                  {[
                    { name:'Maria G.', role:'Diseñadora UX · Lima', quote:'Subi mi CV un lunes. El viernes ya tenia 3 entrevistas agendadas. Jamas habia pasado los filtros ATS tan rapido.' },
                    { name:'Carlos R.', role:'Desarrollador Backend · Bogota', quote:'El simulador de entrevistas me preparo para preguntas tecnicas que jamas hubiera anticipado. Consegui el trabajo en Google.' },
                    { name:'Ana P.', role:'Marketing Manager · Santiago', quote:'En 20 minutos tenia mi CV optimizado y un score de 91. Lo que antes me tomaba dias ahora lo hago en minutos.' },
                  ].map(t => (
                    <article key={t.name} className="lp-feature-card" style={{display:'flex',flexDirection:'column',gap:16}}>
                      <p style={{fontSize:15,color:'#475569',lineHeight:1.7,margin:0,fontStyle:'italic'}}>"{t.quote}"</p>
                      <div style={{display:'flex',alignItems:'center',gap:10,marginTop:'auto'}}>
                        <div style={{width:36,height:36,borderRadius:'50%',background:'linear-gradient(135deg,#2563eb,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontSize:13,fontWeight:700,flexShrink:0}}>{t.name[0]}</div>
                        <div>
                          <strong style={{display:'block',fontSize:13,color:'#0f172a'}}>{t.name}</strong>
                          <span style={{fontSize:12,color:'#476280'}}>{t.role}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="lp-cta-banner">
              <div className="lp-cta-banner-glow" />
              <div className="lp-container" style={{position:'relative',zIndex:1,textAlign:'center'}}>
                <p className="lp-eyebrow lp-eyebrow-cyan">Sin excusas</p>
                <h2 className="lp-cta-banner-title">En menos de 5 minutos tienes tu CV listo</h2>
                <p className="lp-cta-banner-sub">Sin tarjeta de credito. Sin compromisos. Solo resultados reales.</p>
                <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap',marginTop:32}}>
                  <button type="button" className="lp-btn-primary lp-btn-lg" onClick={() => openAuth('register')}>✦ Empezar gratis ahora</button>
                  <button type="button" className="lp-btn-ghost lp-btn-lg" onClick={() => setLandingPage('funciones')}>Ver funciones →</button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* PLANES sub-page header */}
        {isPlanes && (
          <div className="lp-subpage-hero">
            <div className="lp-subpage-hero-content">
              <p className="lp-eyebrow">Planes</p>
              <h1 className="lp-subpage-title">Empieza gratis,<br />escala cuando postules en serio</h1>
              <p className="lp-subpage-sub">Planes para cada etapa de tu busqueda laboral. Sin compromisos, cancela cuando quieras.</p>
            </div>
          </div>
        )}

        {/* PRICING — home or planes */}
        {(isHome || isPlanes) && (
          <section className="lp-section lp-features-bg" id="planes">
            <div className="lp-container">
              {isHome && (
                <div className="lp-section-head" style={{textAlign:'center'}}>
                  <p className="lp-eyebrow">Planes</p>
                  <h2 className="lp-section-title">Empieza gratis, escala cuando postules en serio</h2>
                </div>
              )}
              <div className="lp-plan-grid">
                {plans.slice(0, 3).map((plan) => (
                  <article key={plan.name} className={`lp-plan-card ${plan.featured ? 'lp-plan-featured' : ''}`}>
                    {plan.featured && <span className="lp-plan-badge">Popular</span>}
                    <p className="lp-plan-name">{plan.name}</p>
                    <div className="lp-plan-price">
                      <strong>{plan.price}</strong>
                      {plan.price !== 'S/ 0' && <small>/mes</small>}
                    </div>
                    <p className="lp-plan-detail">{plan.detail}</p>
                    <ul className="lp-plan-feats">
                      {plan.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    <button type="button" className={`lp-plan-cta ${plan.featured ? 'lp-plan-cta-primary' : ''}`} onClick={() => openAuth('register')}>
                      {plan.price === 'S/ 0' ? 'Empezar gratis' : 'Elegir plan'}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* PLANES — extra content */}
        {isPlanes && (
          <>
            {/* Feature comparison table */}
            <section className="lp-section lp-features-bg" style={{paddingTop:0}}>
              <div className="lp-container">
                <div className="lp-section-head">
                  <p className="lp-eyebrow">Comparacion completa</p>
                  <h2 className="lp-section-title">Que incluye cada plan</h2>
                </div>
                <div className="lp-plan-table">
                  <div className="lp-plan-table-head">
                    <span>Funcion</span>
                    {['Gratuito','Profesional','Premium'].map(p => <span key={p}>{p}</span>)}
                  </div>
                  {[
                    ['CVs por mes','1','Ilimitados','Ilimitados'],
                    ['Analisis IA de CV','✓','✓','✓'],
                    ['Plantillas ATS','3','Todas','Todas'],
                    ['Optimizacion por oferta','1 / mes','Ilimitada','Ilimitada'],
                    ['Simulador de entrevistas','3 / mes','Ilimitado','Ilimitado'],
                    ['Entrevistas por voz','—','—','✓'],
                    ['Analisis de comunicacion','—','—','✓'],
                    ['Mentor IA personalizado','—','—','✓'],
                    ['Exportar PDF y Word','—','✓','✓'],
                    ['Soporte prioritario','—','—','✓'],
                  ].map(([feat, ...vals], i) => (
                    <div key={feat} className={`lp-plan-table-row${i%2===0?' lp-plan-table-row-alt':''}`}>
                      <span className="lp-plan-table-feat">{feat}</span>
                      {vals.map((v,j) => (
                        <span key={j} style={{textAlign:'center',color:v==='✓'?'#16a34a':v==='—'?'#cbd5e1':'#0f172a',fontWeight:v==='✓'?700:400}}>{v}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="lp-section lp-how-bg">
              <div className="lp-container" style={{position:'relative',zIndex:1}}>
                <div className="lp-section-head">
                  <p className="lp-eyebrow lp-eyebrow-cyan">FAQ</p>
                  <h2 className="lp-section-title" style={{color:'#0a1d4e'}}>Preguntas frecuentes</h2>
                  <p className="lp-section-sub" style={{color:'#64748b'}}>Todo lo que necesitas saber antes de empezar.</p>
                </div>
                <div className="lp-faq-grid">
                  {[
                    {q:'¿Puedo cancelar en cualquier momento?', a:'Si, sin penalizaciones. Cancela cuando quieras desde tu perfil y mantendras el acceso hasta el final del periodo pagado.'},
                    {q:'¿Hay una prueba gratuita?', a:'Si. El plan Gratuito es permanente e incluye 1 CV al mes, 3 entrevistas y feedback basico. Sin tarjeta de credito.'},
                    {q:'¿En cuantos idiomas funciona la IA?', a:'Actualmente optimizamos CVs en espanol e ingles con la misma precision. Mas idiomas proximamente.'},
                    {q:'¿Mis datos estan seguros?', a:'100%. Cifrado extremo a extremo. Jamas compartimos tu informacion con terceros ni la usamos para entrenar modelos.'},
                    {q:'¿Puedo cambiar de plan cuando quiera?', a:'Si. Puedes subir o bajar de plan en cualquier momento. El cambio se aplica inmediatamente y se proratea el cobro.'},
                    {q:'¿Las plantillas pasan los filtros ATS de empresas grandes?', a:'Si. Disenadas para sistemas ATS de empresas como Google, Amazon, BCP, Interbank, Falabella y mas.'},
                  ].map(faq => (
                    <div key={faq.q} className="lp-faq-item">
                      <h4 className="lp-faq-q">{faq.q}</h4>
                      <p className="lp-faq-a">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Trust + CTA */}
            <section className="lp-cta-banner">
              <div className="lp-cta-banner-glow" />
              <div className="lp-container" style={{position:'relative',zIndex:1,textAlign:'center'}}>
                <div style={{display:'flex',gap:28,justifyContent:'center',flexWrap:'wrap',marginBottom:40}}>
                  {['Sin tarjeta de credito','Cancela cuando quieras','Soporte 24/7','Datos 100% seguros'].map(t => (
                    <div key={t} style={{display:'flex',alignItems:'center',gap:8,color:'#334e5a',fontSize:14}}>
                      <span style={{color:'#22c55e',fontWeight:700}}>✓</span>{t}
                    </div>
                  ))}
                </div>
                <h2 className="lp-cta-banner-title">Empieza gratis, sin riesgos</h2>
                <p className="lp-cta-banner-sub">Mas de 12,000 profesionales ya mejoraron su carrera con JobMentor AI.</p>
                <div style={{display:'flex',gap:14,justifyContent:'center',flexWrap:'wrap',marginTop:32}}>
                  <button type="button" className="lp-btn-primary lp-btn-lg" onClick={() => openAuth('register')}>✦ Crear cuenta gratis</button>
                  <button type="button" className="lp-btn-ghost lp-btn-lg" onClick={() => setLandingPage('funciones')}>Ver funciones →</button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* FOOTER */}
        <footer className="lp-footer">
          <div className="lp-footer-main">
            <div className="lp-footer-brand">
              <div className="lp-footer-brand-name">
                <span>JobMentor</span><span className="lp-footer-brand-ai">AI</span>
              </div>
              <p className="lp-footer-tagline">Tu CV perfecto, potenciado por inteligencia artificial. Mas entrevistas, mas oportunidades.</p>
              <div className="lp-footer-badge">
                <span className="lp-footer-badge-dot" />
                Disponible 24/7
              </div>
            </div>

            <div className="lp-footer-cols">
              <div className="lp-footer-col">
                <h4>Producto</h4>
                <button type="button" onClick={() => setLandingPage('funciones')}>Funciones</button>
                <button type="button" onClick={() => setLandingPage('planes')}>Planes</button>
                <button type="button" onClick={() => setLandingPage('proceso')}>Como funciona</button>
              </div>
              <div className="lp-footer-col">
                <h4>Cuenta</h4>
                <button type="button" onClick={() => openAuth('register')}>Crear cuenta gratis</button>
                <button type="button" onClick={() => openAuth('login')}>Iniciar sesion</button>
              </div>
              <div className="lp-footer-col">
                <h4>Soporte</h4>
                <span>hola@jobmentor.ai</span>
                <span>Soporte 24/7</span>
                <span>Centro de ayuda</span>
              </div>
            </div>
          </div>

          <div className="lp-footer-bottom">
            <p>© 2026 JobMentor AI. Todos los derechos reservados.</p>
            <div className="lp-footer-legal">
              <span>Privacidad</span>
              <span>Terminos</span>
              <span>Cookies</span>
            </div>
          </div>
        </footer>
      </main>
    )
  }

  /* ── AUTH ── */
  if (appStage === 'auth') {
    return (
      <main className="auth-page">
        <section className="auth-left">
          <div className="auth-left-top">
            <button type="button" className="auth-back" onClick={() => setAppStage('landing')}>
              ← Inicio
            </button>
            <div className="auth-brand-text">
              <span>JobMentor</span><span>AI</span>
            </div>
          </div>

          <div className="auth-left-body">
            <div className="ai-badge">
              <span />
              Plataforma IA de empleabilidad
            </div>
            <h1>Tu carrera, optimizada con inteligencia artificial.</h1>
            <ul className="auth-features">
              {[
                'CVs profesionales generados en minutos y optimizados para ATS.',
                'Analiza tu compatibilidad con cualquier oferta laboral al instante.',
                'Simula entrevistas con IA y recibe feedback detallado por respuesta.',
              ].map((feat) => (
                <li key={feat}>
                  <span className="auth-feat-check">✓</span>
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="auth-stats">
            {[
              { value: '12,400+', label: 'CVs creados' },
              { value: '98%', label: 'Satisfaccion' },
              { value: '4.8 ★', label: 'Rating promedio' },
            ].map((stat, i, arr) => (
              <>
                <div key={stat.label} className="auth-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
                {i < arr.length - 1 && <div key={`sep-${i}`} className="auth-stat-sep" />}
              </>
            ))}
          </div>
        </section>

        <section className="auth-right" aria-label="Autenticacion">
          <div className="auth-card">
            <div className="auth-tabs">
              <button type="button" className={authMode === 'login' ? 'selected' : ''} onClick={() => setAuthMode('login')}>
                Iniciar sesion
              </button>
              <button type="button" className={authMode === 'register' ? 'selected' : ''} onClick={() => setAuthMode('register')}>
                Crear cuenta
              </button>
            </div>

            <div className="auth-card-head">
              <h2>{authMode === 'login' ? 'Bienvenido de nuevo' : 'Empieza hoy gratis'}</h2>
              <p>
                {authMode === 'login'
                  ? 'Accede a tu dashboard y continua donde lo dejaste.'
                  : 'Configura tu perfil y genera tu primer CV en minutos.'}
              </p>
            </div>

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              {authMode === 'register' && (
                <label className="auth-field">
                  <span>Nombre completo</span>
                  <input value={authForm.name} onChange={(e) => setAuthForm(c => ({ ...c, name: e.target.value }))} placeholder="Tu nombre" />
                </label>
              )}
              <label className="auth-field">
                <span>Correo electronico</span>
                <input type="email" value={authForm.email} onChange={(e) => setAuthForm(c => ({ ...c, email: e.target.value }))} placeholder="nombre@correo.com" required />
              </label>
              <label className="auth-field">
                <span>Contrasena</span>
                <input type="password" value={authForm.password} onChange={(e) => setAuthForm(c => ({ ...c, password: e.target.value }))} placeholder="Minimo 8 caracteres" minLength={8} required />
              </label>
              <button type="submit" className="auth-submit">
                {authMode === 'login' ? 'Entrar al dashboard →' : 'Crear cuenta y entrar →'}
              </button>
            </form>

            <p className="auth-switch">
              {authMode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
              <button type="button" onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>
                {authMode === 'login' ? 'Registrate gratis' : 'Inicia sesion'}
              </button>
            </p>
          </div>
        </section>
      </main>
    )
  }

  /* ── DASHBOARD ── */
  return (
    <main className="app-shell">

      {/* ── TOP NAV ── */}
      <header className="topnav">
        {/* Brand */}
        <div className="tn-brand">
          <span>JobMentor</span><span className="tn-brand-ai">AI</span>
        </div>

        {/* Center nav */}
        <nav className="tn-nav" aria-label="Secciones principales">
          {navItems.map(item => (
            <button
              key={item.key}
              type="button"
              className={`tn-item${activeSection === item.key ? ' tn-active' : ''}`}
              onClick={() => setActiveSection(item.key)}
            >
              <Icon path={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right: plan badge + user + logout */}
        <div className="tn-right">
          <button type="button" className="tn-plan-badge" onClick={() => setActiveSection('plans')}>
            <span className="tn-plan-dot" />
            {selectedPlan ?? 'Gratuito'}
          </button>

          <button type="button" className={`tn-user-btn${activeSection === 'profile' ? ' tn-user-active' : ''}`} onClick={() => setActiveSection('profile')}>
            <div className="tn-avatar">
              {profileImage
                ? <img src={profileImage} alt="avatar" className="tn-avatar-img" />
                : <span>{profile.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}</span>}
            </div>
            <span className="tn-user-name">{profile.name.split(' ')[0]}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12" style={{opacity:0.4}}><path d="M6 9l6 6 6-6"/></svg>
          </button>

          <button type="button" className="tn-logout" title="Cerrar sesion" onClick={() => { setAppStage('auth'); setActiveSection('dashboard'); }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          </button>
        </div>
      </header>

      <section className="workspace">
        <header className="topbar">
          <div>
            <h1 className="topbar-title">
              {activeSection === 'dashboard' ? `Hola, ${profile.name.split(' ')[0]} 👋` : activeSection === 'profile' ? 'Mi Perfil' : navItems.find((n) => n.key === activeSection)?.label}
            </h1>
          </div>
          <div className="topbar-actions">
          </div>
        </header>

        {activeSection === 'dashboard' && (
          <div className="db-layout">

            {/* ── LEFT ── */}
            <aside className="db-left">
              <div className="db-profile-card">
                <div className="db-pcard-bg" />
                <div className="db-pcard-avatar">
                  {profileImage ? <img src={profileImage} alt="avatar" /> : <span>{profile.name.split(' ').map(n => n[0]).join('').slice(0,2)}</span>}
                </div>
                <div className="db-pcard-info">
                  <strong>{profile.name}</strong>
                  <span>{profile.targetRole}</span>
                  <small>{profile.education.split(',')[1]?.trim() || 'Universidad del Pacifico'}</small>
                </div>
                <div className="db-pcard-divider" />
                <div className="db-pcard-stats">
                  <div><span>CVs</span><strong>12</strong></div>
                  <div><span>Entrevistas</span><strong>28</strong></div>
                  <div><span>Match</span><strong>82%</strong></div>
                </div>
                <div className="db-pcard-divider" />
                <div className="db-pcard-plan"><span>Plan activo</span><strong>{selectedPlan ?? 'Gratuito'}</strong></div>
              </div>
              <div className="db-quick-links">
                {([
                  { icon:'M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5M9 12h6M9 16h6', label:'Mis CVs', key:'cv' },
                  { icon:'M11 19a8 8 0 1 1 5.66-2.34L21 21l-1.4 1.4-4.34-4.34A7.96 7.96 0 0 1 11 19Z', label:'Ofertas laborales', key:'matching' },
                  { icon:'M4 5h16v10H7l-3 3V5Zm5 3h6M9 12h8', label:'Entrevistas IA', key:'interview' },
                  { icon:'M12 2 2 7l10 5 10-5-10-5Zm-8 9 8 4 8-4v6l-8 4-8-4v-6Z', label:'Planes', key:'plans' },
                ] as {icon:string;label:string;key:SectionKey}[]).map(l => (
                  <button key={l.key} type="button" className="db-ql-btn" onClick={() => setActiveSection(l.key)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="17" height="17"><path d={l.icon}/></svg>
                    {l.label}
                  </button>
                ))}
              </div>
            </aside>

            {/* ── CENTER FEED ── */}
            <main className="db-feed">
              {/* Action bar */}
              <div className="db-action-bar">
                <div className="db-ab-avatar">
                  {profileImage ? <img src={profileImage} alt="" /> : <span>{profile.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</span>}
                </div>
                <button type="button" className="db-ab-input" onClick={() => setActiveSection('cv')}>
                  Genera tu proximo CV con IA...
                </button>
              </div>
              <div className="db-action-btns">
                {([
                  { icon:'M6 2h8l4 4v16H6V2Z', label:'Crear CV', key:'cv' },
                  { icon:'M11 19a8 8 0 1 1 5.66-2.34L21 21-4.35-4.35', label:'Buscar trabajo', key:'matching' },
                  { icon:'M4 5h16v10H7l-3 3V5Z', label:'Practicar entrevista', key:'interview' },
                ] as {icon:string;label:string;key:SectionKey}[]).map(a => (
                  <button key={a.key} type="button" className="db-abt" onClick={() => setActiveSection(a.key)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15"><path d={a.icon}/></svg>
                    {a.label}
                  </button>
                ))}
              </div>

              {/* Weekly summary card */}
              <div className="db-feed-card">
                <div className="db-fc-header">
                  <div className="db-fc-avatar db-fc-av-brand">JM</div>
                  <div>
                    <strong className="db-fc-who">JobMentor AI</strong>
                    <span className="db-fc-when">Tu resumen semanal · ahora</span>
                  </div>
                </div>
                <p className="db-fc-text">Tu puntaje de preparacion subio <strong>+5 puntos</strong> esta semana. Llevas <strong>7 dias de racha</strong> de practica. Estas en el top 12% de usuarios activos.</p>
                <div className="db-score-strip">
                  {metricCards.map(m => (
                    <div key={m.label} className="db-score-chip">
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                      <small className="db-trend-tag">{m.trend}</small>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart card */}
              <div className="db-feed-card">
                <div className="db-fc-header">
                  <div className="db-fc-avatar db-fc-av-teal">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                  </div>
                  <div>
                    <strong className="db-fc-who">Evolucion de puntajes</strong>
                    <span className="db-fc-when">Ultimas 6 sesiones de practica</span>
                  </div>
                </div>
                <div className="db-chart-bars">
                  {[{v:54,l:'S1'},{v:62,l:'S2'},{v:71,l:'S3'},{v:76,l:'S4'},{v:84,l:'S5'},{v:88,l:'S6'}].map((b,i) => (
                    <div key={i} className="db-bar-col">
                      <div className="db-bar-inner" style={{height:`${b.v}%`}}>
                        <span className="db-bar-val">{b.v}</span>
                      </div>
                      <span className="db-bar-lbl">{b.l}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations card */}
              <div className="db-feed-card">
                <div className="db-fc-header">
                  <div className="db-fc-avatar db-fc-av-gold">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  </div>
                  <div>
                    <strong className="db-fc-who">Recomendaciones IA</strong>
                    <span className="db-fc-when">Prioridad alta · personalizado para ti</span>
                  </div>
                </div>
                <ul className="db-rec-list">
                  {['Agrega metricas concretas en tu experiencia de operaciones.',
                    'Practica respuestas STAR para liderazgo sin autoridad formal.',
                    'Adapta palabras clave para Product Manager Junior.'].map((r,i) => (
                    <li key={i}><span className="db-rec-num">{i+1}</span><span>{r}</span></li>
                  ))}
                </ul>
              </div>

              {/* Tip card */}
              <div className="db-feed-card db-fc-tip">
                <div className="db-fc-tip-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22"><path d="M4 5h16v10H7l-3 3V5Zm5 3h6M9 12h8"/></svg>
                </div>
                <div>
                  <strong className="db-fc-tip-title">Consejo del dia</strong>
                  <p className="db-fc-tip-text">En entrevistas de Product Manager usa la estructura <strong>Situacion → Tarea → Accion → Resultado</strong> (STAR) para responder preguntas conductuales. Muestra impacto con numeros reales.</p>
                  <button type="button" className="db-fc-tip-btn" onClick={() => setActiveSection('interview')}>Practicar ahora →</button>
                </div>
              </div>
            </main>

            {/* ── RIGHT ── */}
            <aside className="db-right">
              {/* Score ring */}
              <div className="db-right-card">
                <p className="db-rc-title">Preparacion global</p>
                <div className="db-mini-ring-wrap">
                  <svg viewBox="0 0 80 80" className="db-mini-ring-svg">
                    <circle cx="40" cy="40" r="32" className="db-mini-ring-track"/>
                    <circle cx="40" cy="40" r="32" className="db-mini-ring-fill" style={{strokeDashoffset:`${Math.round(201*(1-0.87))}`}}/>
                  </svg>
                  <div className="db-mini-ring-inner"><strong>87%</strong></div>
                </div>
                <p className="db-rc-sub">Excelente base para roles de producto y operaciones.</p>
              </div>

              {/* Job matches */}
              <div className="db-right-card">
                <p className="db-rc-title">Mejores coincidencias</p>
                <div className="db-job-matches">
                  {filteredJobs.slice(0,3).map(job => (
                    <button key={job.id} type="button" className="db-jm-item" onClick={() => setActiveSection('matching')}>
                      <div className="db-jm-logo" style={{background:job.color}}>{job.company[0]}</div>
                      <div className="db-jm-info">
                        <strong>{job.role}</strong>
                        <span>{job.company} · {job.modality}</span>
                      </div>
                      <span className="db-jm-score">{job.score}%</span>
                    </button>
                  ))}
                </div>
                <button type="button" className="db-rc-more" onClick={() => setActiveSection('matching')}>Ver todas las ofertas →</button>
              </div>

              {/* Quick access */}
              <div className="db-right-card">
                <p className="db-rc-title">Acceso rapido</p>
                {([
                  {label:'Generar nuevo CV', key:'cv', color:'#1565c0'},
                  {label:'Analizar una oferta', key:'matching', color:'#00b8a9'},
                  {label:'Simular entrevista', key:'interview', color:'#7c3aed'},
                  {label:'Ver mis planes', key:'plans', color:'#d97706'},
                ] as {label:string;key:SectionKey;color:string}[]).map(a => (
                  <button key={a.key} type="button" className="db-qa-btn" style={{borderLeftColor:a.color}} onClick={() => setActiveSection(a.key)}>{a.label}</button>
                ))}
              </div>
            </aside>

          </div>
        )}

        {activeSection === 'cv' && (
          <section className="cg-layout">

            {/* ── LEFT: Form ── */}
            <aside className="cg-form-col">
              {/* Header */}
              <div className="cg-form-header">
                <div className="cg-form-hicon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5M9 12h6M9 16h6M9 20h4"/></svg>
                </div>
                <div style={{flex:1}}>
                  <h2 className="cg-form-htitle">Perfil base</h2>
                  <p className="cg-form-hsub">Edita tu informacion para el CV</p>
                </div>
                <div className="cg-ats-score">
                  <span>ATS</span>
                  <strong>94%</strong>
                </div>
              </div>

              {/* Identificacion */}
              <div className="cg-field-group">
                <span className="cg-group-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Identificacion
                </span>
                {(['name','targetRole'] as (keyof Profile)[]).map(f => (
                  <div key={f} className="cg-field">
                    <span className="cg-label">{fieldLabels[f]}</span>
                    <input className="cg-input" value={profile[f]} onChange={e => handleProfileChange(f, e.target.value)} />
                  </div>
                ))}
              </div>

              {/* Experiencia */}
              <div className="cg-field-group">
                <span className="cg-group-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                  Experiencia laboral
                </span>
                <div className="cg-field">
                  <span className="cg-label">{fieldLabels.experience}</span>
                  <textarea className="cg-textarea" value={profile.experience} onChange={e => handleProfileChange('experience', e.target.value)} />
                </div>
              </div>

              {/* Formacion */}
              <div className="cg-field-group">
                <span className="cg-group-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  Formacion
                </span>
                {(['education','certifications','languages'] as (keyof Profile)[]).map(f => (
                  <div key={f} className="cg-field">
                    <span className="cg-label">{fieldLabels[f]}</span>
                    <textarea className="cg-textarea" value={profile[f]} onChange={e => handleProfileChange(f, e.target.value)} />
                  </div>
                ))}
              </div>

              {/* Habilidades */}
              <div className="cg-field-group">
                <span className="cg-group-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                  Habilidades
                </span>
                {(['technicalSkills','softSkills'] as (keyof Profile)[]).map(f => (
                  <div key={f} className="cg-field">
                    <span className="cg-label">{fieldLabels[f]}</span>
                    <textarea className="cg-textarea" value={profile[f]} onChange={e => handleProfileChange(f, e.target.value)} />
                  </div>
                ))}
              </div>

              {/* Proyectos */}
              <div className="cg-field-group">
                <span className="cg-group-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                  Proyectos
                </span>
                <div className="cg-field">
                  <span className="cg-label">{fieldLabels.projects}</span>
                  <textarea className="cg-textarea" value={profile.projects} onChange={e => handleProfileChange('projects', e.target.value)} />
                </div>
              </div>
            </aside>

            {/* ── RIGHT: Template + Preview ── */}
            <div className="cg-preview-col">
              <div className="cg-template-card">
                <div className="cg-tc-header">
                  <div>
                    <h3 className="cg-tc-title">Plantilla</h3>
                    <p className="cg-tc-sub">Selecciona el estilo de tu CV</p>
                  </div>
                  <button type="button" className="cg-export-btn" onClick={handleExportCV}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Exportar PDF
                  </button>
                </div>
                <div className="cg-template-grid">
                  {templates.map(t => (
                    <button key={t} type="button" className={`cg-tpl-btn${selectedTemplate === t ? ' cg-tpl-active' : ''}`} onClick={() => setSelectedTemplate(t)}>
                      <span className="cg-tpl-preview"><span/><span/><span/></span>
                      <span className="cg-tpl-name">{t}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="cg-ats-bar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" style={{flexShrink:0,color:'#059669'}}><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                <p className="cg-ats-text">Tu CV tiene un <strong>94% de compatibilidad ATS</strong>. Agrega mas palabras clave del puesto objetivo para llegar al 100%.</p>
              </div>

              {renderCV()}
            </div>
          </section>
        )}

        {activeSection === 'matching' && (
          <section className="jb-section">

            {/* ── Header ── */}
            <div className="jb-header">
              <div className="jb-header-left">
                <h2 className="jb-header-title">Ofertas para ti</h2>
                <span className="jb-count-badge">{filteredJobs.length} oportunidades</span>
              </div>
              <div className="jb-tabs">
                <button type="button" className={`jb-tab${matchingTab === 'search' ? ' jb-tab-active' : ''}`} onClick={() => setMatchingTab('search')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                  Explorar ofertas
                </button>
                <button type="button" className={`jb-tab${matchingTab === 'analyze' ? ' jb-tab-active' : ''}`} onClick={() => setMatchingTab('analyze')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                  Analizar oferta
                </button>
              </div>
            </div>

            {/* ── Search view ── */}
            {matchingTab === 'search' && (
              <div className="jb-search-view">

                {/* Filter bar */}
                <div className="jb-filter-bar">
                  <div className="jb-filter-left">
                    <span className="jb-filter-label">Modalidad</span>
                    {['Todos','Remoto','Hibrido','Presencial'].map(f => (
                      <button key={f} type="button"
                        className={`jb-filter-chip${jobModalityFilter === f ? ' jb-chip-active' : ''}`}
                        onClick={() => setJobModalityFilter(f)}>{f}</button>
                    ))}
                  </div>
                  <div className="jb-filter-right">
                    <span className="jb-sk-label">Skills detectados:</span>
                    {profile.technicalSkills.split(',').slice(0,5).filter(Boolean).map(s => (
                      <span key={s} className="jb-sk-pill">{s.trim()}</span>
                    ))}
                  </div>
                </div>

                {/* Job list */}
                <div className="jb-list">
                  {filteredJobs.map(job => {
                    const scoreColor = job.score >= 80 ? '#059669' : job.score >= 60 ? '#d97706' : '#dc2626'
                    const scoreBg   = job.score >= 80 ? 'rgba(5,150,105,0.08)'  : job.score >= 60 ? 'rgba(245,158,11,0.08)'  : 'rgba(220,38,38,0.07)'
                    const scoreBd   = job.score >= 80 ? 'rgba(5,150,105,0.22)'  : job.score >= 60 ? 'rgba(245,158,11,0.22)'  : 'rgba(220,38,38,0.18)'
                    const barBg     = job.score >= 80 ? 'linear-gradient(90deg,#059669,#34d399)' : job.score >= 60 ? 'linear-gradient(90deg,#d97706,#fbbf24)' : 'linear-gradient(90deg,#dc2626,#f87171)'
                    const modClass  = job.modality === 'Remoto' ? 'jb-mod-r' : job.modality === 'Hibrido' ? 'jb-mod-h' : 'jb-mod-p'
                    return (
                      <article key={job.id} className="jb-card">

                        {/* Score zone */}
                        <div className="jb-score-zone" style={{background: scoreBg, borderRight:`1px solid ${scoreBd}`}}>
                          <strong className="jb-score-pct" style={{color: scoreColor}}>{job.score}%</strong>
                          <div className="jb-score-bar-wrap">
                            <div className="jb-score-bar-fill" style={{height:`${job.score}%`, background: barBg}} />
                          </div>
                          <span className="jb-score-label">match</span>
                        </div>

                        {/* Main info */}
                        <div className="jb-card-body">
                          <div className="jb-card-row1">
                            <div className="jb-logo" style={{background: job.color}}>{job.company.slice(0,2).toUpperCase()}</div>
                            <div className="jb-company-col">
                              <strong className="jb-company-name">{job.company}</strong>
                              <span className="jb-posted">Publicado hace {job.postedDays} {job.postedDays === 1 ? 'dia' : 'dias'}</span>
                            </div>
                          </div>

                          <h3 className="jb-role">{job.role}</h3>

                          <div className="jb-meta-row">
                            <span className="jb-meta-loc">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                              {job.location}
                            </span>
                            <span className={`jb-mod-badge ${modClass}`}>{job.modality}</span>
                            <span className="jb-salary">{job.salary}</span>
                            <span className="jb-type-badge">{job.type}</span>
                          </div>

                          <p className="jb-desc">{job.description}</p>

                          <div className="jb-skills-row">
                            {job.matched.map(s => <span key={s} className="jb-sk-ok">{s}</span>)}
                            {job.missing.map(s => <span key={s} className="jb-sk-miss">{s}</span>)}
                          </div>
                        </div>

                        {/* Actions zone */}
                        <div className="jb-card-actions">
                          <button type="button" className="jb-apply-btn" onClick={() => {
                            setApplyingJob(job); setApplySubmitted(false)
                            setCoverLetter(`Estimado equipo de ${job.company},\n\nMe dirijo a ustedes con gran entusiasmo para postular al puesto de ${job.role}. Cuento con experiencia relevante en las areas requeridas y mis habilidades se alinean con lo que buscan.\n\nAdjunto mi CV con mas detalles sobre mi trayectoria. Quedo a su entera disposicion para coordinar una entrevista.\n\nAtentamente,\n${profile.name || 'Tu nombre'}`)
                          }}>
                            Aplicar ahora
                          </button>
                          <button type="button" className="jb-analyze-btn" onClick={() => { setOffer(job.description); setMatchingTab('analyze') }}>
                            Ver match
                          </button>
                          <div className="jb-mini-bar">
                            <div className="jb-mini-fill" style={{width:`${job.score}%`, background: barBg}} />
                          </div>
                        </div>

                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            {/* ── Analyze view ── */}
            {matchingTab === 'analyze' && (
              <div className="jb-analyze-view">

                {/* Left: paste offer */}
                <div className="jb-an-col">
                  <div className="jb-an-card">
                    <div className="jb-an-card-head">
                      <div className="jb-an-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><path d="M11 19a8 8 0 1 1 5.66-2.34L21 21l-1.4 1.4-4.34-4.34A7.96 7.96 0 0 1 11 19Zm0-2a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"/></svg>
                      </div>
                      <div>
                        <h3 className="jb-an-title">Pega la oferta laboral</h3>
                        <p className="jb-an-sub">Analizamos el match con tu perfil en tiempo real</p>
                      </div>
                    </div>
                    <textarea
                      className="jb-an-textarea"
                      value={offer}
                      onChange={e => setOffer(e.target.value)}
                      placeholder="Pega aqui el texto completo de la oferta laboral..."
                    />
                    <div className="jb-an-score-row">
                      <div className="jb-an-score-ring" style={{borderColor: matchScore >= 80 ? '#059669' : matchScore >= 60 ? '#d97706' : '#dc2626'}}>
                        <strong style={{color: matchScore >= 80 ? '#059669' : matchScore >= 60 ? '#d97706' : '#dc2626'}}>{matchScore}%</strong>
                        <span>match</span>
                      </div>
                      <div className="jb-an-score-info">
                        <p className="jb-an-score-label">Compatibilidad con tu perfil actual</p>
                        <div className="jb-an-bar">
                          <div className="jb-an-bar-fill" style={{width:`${matchScore}%`, background: matchScore >= 80 ? 'linear-gradient(90deg,#059669,#34d399)' : matchScore >= 60 ? 'linear-gradient(90deg,#d97706,#fbbf24)' : 'linear-gradient(90deg,#dc2626,#f87171)'}} />
                        </div>
                        <p className="jb-an-score-note">
                          {matchScore >= 80 ? 'Perfil muy alineado. Postula con confianza.' : matchScore >= 60 ? 'Buen match. Agrega mas keywords para mejorar.' : 'Match bajo. Revisa las sugerencias.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: improvements */}
                <div className="jb-an-col">
                  <div className="jb-an-card">
                    <div className="jb-an-card-head">
                      <div className="jb-an-icon jb-an-icon-warn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                      </div>
                      <div>
                        <h3 className="jb-an-title">Keywords faltantes</h3>
                        <p className="jb-an-sub">Agregalas a tu CV para subir el match</p>
                      </div>
                    </div>
                    <div className="jb-keywords">
                      {missingWords.map(w => <span key={w} className="jb-kw">{w}</span>)}
                    </div>
                  </div>

                  <div className="jb-an-card">
                    <div className="jb-an-card-head">
                      <div className="jb-an-icon jb-an-icon-ok">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                      </div>
                      <div>
                        <h3 className="jb-an-title">Como mejorar tu match</h3>
                        <p className="jb-an-sub">Acciones concretas para tu CV</p>
                      </div>
                    </div>
                    <ul className="jb-insights">
                      <li>
                        <span className="jb-ins-num">1</span>
                        <span>Incluye una linea sobre investigacion de usuarios y priorizacion de roadmap en tu experiencia.</span>
                      </li>
                      <li>
                        <span className="jb-ins-num">2</span>
                        <span>Cuantifica resultados con metricas de adopcion, eficiencia o conversion.</span>
                      </li>
                      <li>
                        <span className="jb-ins-num">3</span>
                        <span>Reordena tus habilidades para que SQL y metodologias agiles aparezcan primero.</span>
                      </li>
                    </ul>
                    <button type="button" className="jb-fix-cv-btn" onClick={() => setActiveSection('cv')}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5M9 12h6M9 16h6"/></svg>
                      Mejorar mi CV ahora
                    </button>
                  </div>
                </div>

              </div>
            )}

          </section>
        )}

        {activeSection === 'interview' && interviewPhase === 'setup' && (
          <section className="iv-setup-root">
            {/* LEFT: Config */}
            <article className="iv-config-card">
              <div className="iv-config-header">
                <div className="iv-config-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M4 5h16v10H7l-3 3V5Zm5 3h6M9 12h8"/></svg>
                </div>
                <div className="iv-config-header-text">
                  <h2 className="iv-config-title">Configurar entrevista</h2>
                  <p className="iv-config-sub">Personaliza tu simulacion con IA</p>
                </div>
                <span className="iv-config-badge">{interviewMode}</span>
              </div>

              <label className="iv-role-label">
                <span>Puesto al que aplicas</span>
                <input className="iv-role-input" value={interviewRole} onChange={(e) => setInterviewRole(e.target.value)} placeholder="ej. Product Manager Junior, Frontend Developer..."/>
              </label>

              <div className="iv-mode-block">
                <span className="iv-mode-label">Tipo de entrevista</span>
                <div className="iv-chips-wrap">
                  {interviewModes.map(m => (
                    <button key={m} type="button" className={`iv-chip${interviewMode === m ? ' iv-chip-active' : ''}`} onClick={() => setInterviewMode(m)}>{m}</button>
                  ))}
                </div>
              </div>

              <button type="button" className="iv-start-btn" onClick={startInterview}>
                <span className="iv-start-dot" />
                Iniciar simulacion
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
            </article>

            {/* RIGHT: CV upload + preview */}
            <div className="iv-right-col">
              <div
                className={`iv-cv-drop${uploadedCV ? ' iv-cv-done' : ''}${isDraggingCV ? ' iv-cv-drag' : ''}`}
                onClick={() => !uploadedCV && cvUploadRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setIsDraggingCV(true) }}
                onDragLeave={() => setIsDraggingCV(false)}
                onDrop={(e) => { e.preventDefault(); setIsDraggingCV(false); const file = e.dataTransfer.files?.[0]; if (file && file.type === 'application/pdf') handleCVUpload(file) }}
              >
                <input ref={cvUploadRef} type="file" accept=".pdf" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCVUpload(f) }} />
                {uploadedCV ? (
                  <div className="iv-cv-done-inner">
                    <div className="iv-cv-file-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg>
                    </div>
                    <div className="iv-cv-info">
                      <strong>{uploadedCV.name}</strong>
                      <span>CV cargado — la IA personalizara tu entrevista</span>
                    </div>
                    <button type="button" className="iv-cv-remove" onClick={(e) => { e.stopPropagation(); setUploadedCV(null) }}>×</button>
                  </div>
                ) : (
                  <>
                    <div className="iv-cv-upload-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    </div>
                    <strong className="iv-cv-upload-title">{isDraggingCV ? 'Suelta aqui...' : 'Sube tu CV en PDF'}</strong>
                    <p className="iv-cv-upload-sub">La IA personalizara las preguntas con tu experiencia real</p>
                    <span className="iv-cv-upload-btn">Seleccionar archivo</span>
                  </>
                )}
              </div>

              <div className="iv-preview-card">
                <div className="iv-preview-header">
                  <div className="iv-preview-hicon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
                  </div>
                  <div>
                    <h4 className="iv-preview-title">Vista previa de preguntas</h4>
                    <span className="iv-preview-tag">{interviewMode} · {interviewRole || profile.targetRole}</span>
                  </div>
                </div>
                <ul className="iv-preview-list">
                  {currentQuestions.slice(0, 4).map((q, i) => (
                    <li key={i} className="iv-preview-item">
                      <span className="iv-preview-num">P{i + 1}</span>
                      <p className="iv-preview-q">{q}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'interview' && interviewPhase === 'live' && (
          <div className="vc-screen">
            {/* AI video panel */}
            <div className="vc-main-panel">
              <div className="vc-ai-glow" />
              <div className="vc-ai-avatar-wrap">
                <div className="vc-ai-avatar">IA</div>
                <div className="vc-ai-waves"><span/><span/><span/></div>
              </div>
              <div className="vc-ai-label">Reclutador IA · {interviewMode}</div>

              {/* Current question overlay */}
              <div className="vc-question-overlay">
                <div className="vc-q-progress">{liveQuestionIdx + 1} / {currentQuestions.length}</div>
                <p className="vc-q-text">
                  {isTyping ? <span className="vc-thinking">Analizando tu respuesta...</span> : currentQuestions[liveQuestionIdx]}
                </p>
              </div>

              {/* Self cam */}
              <div className="vc-self-cam">
                {cameraStream
                  ? <video ref={cameraVideoRef} autoPlay playsInline muted className="vc-self-video" />
                  : <div className="vc-self-initials">{profile.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                }
                <span className="vc-self-label">Tu · EN VIVO</span>
                {cameraStream && <span className="vc-self-live-dot" />}
              </div>

              {/* AI appearance tip */}
              {appearanceTip && (
                <div className={`vc-apt-tip vc-apt-${appearanceTip.type}`}>
                  <span className="vc-apt-icon">{appearanceTip.type === 'ok' ? '✓' : '⚑'}</span>
                  <span className="vc-apt-text">IA Presencia: {appearanceTip.text}</span>
                </div>
              )}

              {/* Timer + end */}
              <div className="vc-topbar">
                <div className="vc-timer"><span className="call-dot" />{formatCallTime(callSeconds)}</div>
                <button type="button" className="vc-end-btn" onClick={() => finishInterview(interviewAnswers)}>Finalizar entrevista</button>
              </div>
            </div>

            {/* Chat + input */}
            <div className="vc-chat-panel">
              <div className="vc-chat-scroll">
                {chatHistory.map((msg, i) => (
                  <div key={i} className={`call-bubble ${msg.role}`}>
                    {msg.role === 'ai' && <div className="bubble-avatar">IA</div>}
                    <p>{msg.text}</p>
                  </div>
                ))}
                {isTyping && (
                  <div className="call-bubble ai">
                    <div className="bubble-avatar">IA</div>
                    <div className="typing-dots"><span /><span /><span /></div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="vc-input-area">
                <textarea
                  className="vc-textarea"
                  value={liveInput}
                  onChange={(e) => setLiveInput(e.target.value)}
                  placeholder={isTyping ? 'Reclutador IA esta escribiendo...' : 'Escribe tu respuesta aqui...'}
                  disabled={isTyping}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendLiveAnswer() } }}
                  rows={3}
                />
                <button type="button" className="vc-send-btn" onClick={sendLiveAnswer} disabled={isTyping || !liveInput.trim()}>
                  Responder →
                </button>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'interview' && interviewPhase === 'results' && interviewResults && (
          <div className="ir-screen">

            {/* ── BANNER ── */}
            <div className="ir-banner">
              <div className="ir-banner-left">
                <span className="ir-banner-eyebrow">✓ Entrevista completada</span>
                <h2 className="ir-banner-title">Resultado de tu simulacion</h2>
                <p className="ir-banner-meta">{interviewMode} · {interviewRole || profile.targetRole} · {currentQuestions.length} preguntas</p>
                <div className="ir-cats">
                  {Object.entries(interviewResults.categories).map(([cat, score]) => (
                    <div key={cat} className="ir-cat-row">
                      <span className="ir-cat-name">{cat}</span>
                      <div className="ir-cat-track"><div className="ir-cat-fill" style={{ width: `${score}%` }} /></div>
                      <strong className="ir-cat-val">{score}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ir-score-ring-wrap">
                <svg viewBox="0 0 120 120" className="ir-score-svg">
                  <circle cx="60" cy="60" r="50" className="ir-ring-track" />
                  <circle cx="60" cy="60" r="50" className="ir-ring-fill" style={{ strokeDashoffset: `${Math.round(314*(1-interviewResults.overall/100))}` }} />
                </svg>
                <div className="ir-score-inner">
                  <strong>{interviewResults.overall}</strong>
                  <small>/100</small>
                </div>
                <span className="ir-score-label">{interviewResults.overall >= 80 ? 'Excelente' : interviewResults.overall >= 65 ? 'Bueno' : 'A mejorar'}</span>
              </div>
            </div>

            {/* ── MID ROW: improvements + appearance ── */}
            <div className="ir-mid-row">
              <div className="ir-card">
                <div className="ir-card-header">
                  <div className="ir-card-icon ir-icon-warn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <h4 className="ir-card-title">Puntos a mejorar</h4>
                </div>
                <ul className="ir-imp-list">
                  {interviewResults.improvements.map((imp, i) => (
                    <li key={i}><span className="ir-imp-num">{i+1}</span><span>{imp}</span></li>
                  ))}
                </ul>
              </div>

              <div className="ir-card">
                <div className="ir-card-header">
                  <div className="ir-card-icon ir-icon-cam">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                  </div>
                  <h4 className="ir-card-title">Presencia y presentacion</h4>
                </div>
                <div className="ir-apt-rows">
                  {[
                    { label: 'Postura',        score: 74, note: 'Tendencia a encorvarse. Practica espalda recta.' },
                    { label: 'Vestimenta',     score: 85, note: 'Presentacion adecuada para el contexto.' },
                    { label: 'Iluminacion',    score: 70, note: 'Agrega luz frontal para mejor visibilidad.' },
                    { label: 'Contacto visual',score: 88, note: 'Buen enfoque hacia la camara.' },
                  ].map(item => {
                    const c = item.score >= 80 ? '#16a34a' : item.score >= 70 ? '#d97706' : '#dc2626'
                    const bg = item.score >= 80 ? 'linear-gradient(90deg,#16a34a,#4ade80)' : item.score >= 70 ? 'linear-gradient(90deg,#d97706,#fbbf24)' : 'linear-gradient(90deg,#dc2626,#f87171)'
                    return (
                      <div key={item.label} className="ir-apt-row">
                        <div className="ir-apt-row-head">
                          <span className="ir-apt-row-label">{item.label}</span>
                          <strong style={{ color: c, fontSize: 16, fontWeight: 900 }}>{item.score}</strong>
                        </div>
                        <div className="ir-apt-track"><div className="ir-apt-fill" style={{ width: `${item.score}%`, background: bg }} /></div>
                        <span className="ir-apt-row-note">{item.note}</span>
                      </div>
                    )
                  })}
                </div>
                {appearanceLog.length > 0 && (
                  <div className="ir-apt-obs-list">
                    {appearanceLog.map((obs, i) => <span key={i} className="ir-apt-obs-chip">{obs}</span>)}
                  </div>
                )}
              </div>
            </div>

            {/* ── PER QUESTION ── */}
            <div className="ir-pq-section">
              <div className="ir-card-header" style={{ marginBottom: 16 }}>
                <div className="ir-card-icon ir-icon-q">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M4 5h16v10H7l-3 3V5Zm5 3h6M9 12h4"/></svg>
                </div>
                <h4 className="ir-card-title">Revision por pregunta</h4>
              </div>
              <div className="ir-pq-grid">
                {interviewResults.perQuestion.map((pq, i) => {
                  const tier = pq.score >= 80 ? 'good' : pq.score >= 60 ? 'ok' : 'low'
                  const tc = tier === 'good' ? '#16a34a' : tier === 'ok' ? '#d97706' : '#dc2626'
                  const tbg = tier === 'good' ? 'rgba(22,163,74,0.07)' : tier === 'ok' ? 'rgba(217,119,6,0.07)' : 'rgba(220,38,38,0.07)'
                  const tb = tier === 'good' ? 'rgba(22,163,74,0.22)' : tier === 'ok' ? 'rgba(217,119,6,0.22)' : 'rgba(220,38,38,0.22)'
                  return (
                    <div key={i} className="ir-pq-card" style={{ borderColor: tb, background: tbg }}>
                      <div className="ir-pq-top">
                        <span className="ir-pq-num">P{i+1}</span>
                        <p className="ir-pq-q">{pq.question}</p>
                        <span className="ir-pq-score" style={{ color: tc }}>{pq.score}</span>
                      </div>
                      <p className="ir-pq-ans">"{pq.answer}"</p>
                      <div className="ir-pq-fb">
                        <span className="ir-pq-fb-label">Feedback IA</span>
                        <p className="ir-pq-fb-text">{pq.feedback}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* ── FOOTER ── */}
            <div className="ir-footer">
              <button type="button" className="primary-button" onClick={resetInterview}>↺ Repetir entrevista</button>
              <button type="button" className="ghost-button" onClick={() => { resetInterview(); setInterviewRole(profile.targetRole) }}>Cambiar puesto</button>
            </div>

          </div>
        )}

        {activeSection === 'plans' && (
          <section className="pl-section">

            {/* Header */}
            <div className="pl-header">
              <p className="pl-eyebrow">Planes</p>
              <h2 className="pl-title">Elige tu plan</h2>
              <p className="pl-sub">Empieza gratis. Escala cuando postular se vuelva serio.</p>
            </div>

            {/* 3-column grid: Gratuito / Profesional / Premium */}
            <div className="pl-grid">

              {/* Gratuito */}
              <div className={`pl-card${selectedPlan === 'Gratuito' ? ' pl-card-selected' : ''}`}>
                <div className="pl-card-top">
                  <span className="pl-name">Gratuito</span>
                  {selectedPlan === 'Gratuito' && <span className="pl-badge-current">Activo</span>}
                </div>
                <div className="pl-price-row">
                  <span className="pl-price">S/ 0</span>
                  <span className="pl-period">/mes</span>
                </div>
                <p className="pl-tagline">Para explorar sin compromisos.</p>
                <div className="pl-divider"/>
                <ul className="pl-features">
                  {[['ok','1 CV mensual'],['ok','3 entrevistas al mes'],['ok','Feedback basico'],['no','Exportacion PDF/Word'],['no','Optimizacion ATS'],['no','Plantillas premium']].map(([t,f])=>(
                    <li key={f}>
                      <span className={`pl-dot pl-dot-${t}`}>
                        {t==='ok'
                          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="10" height="10"><path d="M20 6 9 17l-5-5"/></svg>
                          : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="9" height="9"><path d="M18 6 6 18M6 6l12 12"/></svg>}
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button type="button" className={selectedPlan==='Gratuito' ? 'pl-btn-active' : 'pl-btn-outline'} onClick={()=>setSelectedPlan('Gratuito')}>
                  {selectedPlan==='Gratuito' ? 'Plan activo' : 'Empezar gratis'}
                </button>
              </div>

              {/* Profesional — FEATURED */}
              <div className={`pl-card pl-card-feat${selectedPlan==='Profesional' ? ' pl-card-feat-sel' : ''}`}>
                <div className="pl-ribbon">Mas popular</div>
                <div className="pl-card-top">
                  <span className="pl-name pl-name-f">Profesional</span>
                  {selectedPlan === 'Profesional' && <span className="pl-badge-current pl-badge-f">Activo</span>}
                </div>
                <div className="pl-price-row">
                  <span className="pl-price pl-price-f">S/ 39.90</span>
                  <span className="pl-period pl-period-f">/mes</span>
                </div>
                <p className="pl-tagline pl-tagline-f">Para cuando ya sabes que quieres el trabajo.</p>
                <div className="pl-divider pl-divider-f"/>
                <ul className="pl-features pl-features-f">
                  {['CVs ilimitados','Entrevistas ilimitadas','Optimizacion ATS completa','Exportacion PDF y Word','Analisis de keywords','Soporte por email'].map(f=>(
                    <li key={f}>
                      <span className="pl-dot pl-dot-f">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="10" height="10"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button type="button" className={selectedPlan==='Profesional' ? 'pl-btn-feat-active' : 'pl-btn-feat'} onClick={()=>setSelectedPlan('Profesional')}>
                  {selectedPlan==='Profesional' ? 'Plan activo' : 'Elegir Profesional'}
                </button>
              </div>

              {/* Premium */}
              <div className={`pl-card${selectedPlan==='Premium' ? ' pl-card-selected' : ''}`}>
                <div className="pl-card-top">
                  <span className="pl-name">Premium</span>
                  {selectedPlan === 'Premium' && <span className="pl-badge-current">Activo</span>}
                </div>
                <div className="pl-price-row">
                  <span className="pl-price">S/ 79.90</span>
                  <span className="pl-period">/mes</span>
                </div>
                <p className="pl-tagline">Para destacar en empresas top.</p>
                <div className="pl-divider"/>
                <ul className="pl-features">
                  {[['ok','Todo lo del Profesional'],['ok','Entrevistas por voz'],['ok','Analisis de comunicacion'],['ok','Mentor IA personalizado'],['ok','Simulacion por empresa'],['ok','Soporte prioritario 24h']].map(([t,f])=>(
                    <li key={f}>
                      <span className={`pl-dot pl-dot-${t}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="10" height="10"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button type="button" className={selectedPlan==='Premium' ? 'pl-btn-active' : 'pl-btn-outline'} onClick={()=>setSelectedPlan('Premium')}>
                  {selectedPlan==='Premium' ? 'Plan activo' : 'Elegir Premium'}
                </button>
              </div>
            </div>

            {/* Empresarial: horizontal banner */}
            <div className={`pl-enterprise${selectedPlan==='Empresarial' ? ' pl-ent-sel' : ''}`}>
              <div className="pl-ent-left">
                <div className="pl-ent-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <div>
                  <strong className="pl-ent-title">Empresarial</strong>
                  <p className="pl-ent-sub">Para universidades, bootcamps y equipos de RRHH. Precio a medida.</p>
                </div>
              </div>
              <div className="pl-ent-right">
                <div className="pl-ent-tags">
                  {['Multiples usuarios','Dashboard institucional','API','Soporte dedicado'].map(t=>(
                    <span key={t} className="pl-ent-tag">{t}</span>
                  ))}
                </div>
                <button type="button" className={selectedPlan==='Empresarial' ? 'pl-btn-active' : 'pl-btn-ent'} onClick={()=>setSelectedPlan('Empresarial')}>
                  {selectedPlan==='Empresarial' ? 'Plan activo' : 'Contactar ventas →'}
                </button>
              </div>
            </div>

          </section>
        )}

        {activeSection === 'profile' && (
          <section className="profile-section">

            {/* Left: Avatar card */}
            <div className="profile-left">
              <div className="profile-avatar-card panel">
                <div
                  className="pf-avatar-wrap"
                  onClick={() => avatarInputRef.current?.click()}
                  title="Cambiar foto"
                >
                  {profileImage
                    ? <img src={profileImage} alt="avatar" className="pf-avatar-img" />
                    : <div className="pf-avatar-initials">{profile.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}</div>}
                  <div className="pf-avatar-overlay">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                    <span>Cambiar foto</span>
                  </div>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (!file) return
                      const reader = new FileReader()
                      reader.onload = (ev) => setProfileImage(ev.target?.result as string)
                      reader.readAsDataURL(file)
                    }}
                  />
                </div>

                <div className="pf-identity">
                  <strong>{profile.name}</strong>
                  <span>{profile.targetRole}</span>
                  <span className="pf-email">{editForm.email}</span>
                </div>

                <div className="pf-plan-badge">
                  <span className="pf-plan-dot" />
                  Plan {selectedPlan ?? 'Gratuito'}
                </div>

                <button type="button" className="ghost-button pf-change-plan" onClick={() => setActiveSection('plans')}>
                  Cambiar plan →
                </button>

                {profileImage && (
                  <button type="button" className="pf-remove-photo" onClick={() => setProfileImage(null)}>
                    Eliminar foto
                  </button>
                )}
              </div>

              <div className="panel pf-stats-card">
                <p className="eyebrow">Actividad</p>
                <div className="pf-stats">
                  <div><strong>12</strong><span>CVs creados</span></div>
                  <div><strong>28</strong><span>Entrevistas</span></div>
                  <div><strong>82%</strong><span>Match prom.</span></div>
                </div>
              </div>
            </div>

            {/* Right: Settings form */}
            <div className="profile-right">

              {profileSaved && (
                <div className="pf-saved-banner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg>
                  Cambios guardados correctamente
                </div>
              )}

              {/* Personal info */}
              <article className="panel pf-form-card">
                <h3 className="pf-form-title">Informacion personal</h3>
                <div className="pf-form-grid">
                  <label className="pf-field">
                    <span>Nombre completo</span>
                    <input
                      value={editForm.name}
                      onChange={(e) => setEditForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Tu nombre completo"
                    />
                  </label>
                  <label className="pf-field">
                    <span>Correo electronico</span>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="tu@correo.com"
                    />
                  </label>
                  <label className="pf-field pf-field-full">
                    <span>Puesto deseado</span>
                    <input
                      value={editForm.targetRole}
                      onChange={(e) => setEditForm(f => ({ ...f, targetRole: e.target.value }))}
                      placeholder="ej. Product Manager Junior"
                    />
                  </label>
                </div>
              </article>

              {/* Security */}
              <article className="panel pf-form-card">
                <h3 className="pf-form-title">Seguridad</h3>
                <div className="pf-form-grid">
                  <label className="pf-field">
                    <span>Contrasena actual</span>
                    <div className="pf-pass-wrap">
                      <input
                        type={showCurrentPass ? 'text' : 'password'}
                        value={editForm.currentPassword}
                        onChange={(e) => setEditForm(f => ({ ...f, currentPassword: e.target.value }))}
                        placeholder="••••••••"
                      />
                      <button type="button" className="pf-pass-toggle" onClick={() => setShowCurrentPass(v => !v)}>
                        {showCurrentPass
                          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                          : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                      </button>
                    </div>
                  </label>
                  <label className="pf-field">
                    <span>Nueva contrasena</span>
                    <div className="pf-pass-wrap">
                      <input
                        type={showNewPass ? 'text' : 'password'}
                        value={editForm.newPassword}
                        onChange={(e) => setEditForm(f => ({ ...f, newPassword: e.target.value }))}
                        placeholder="Min. 8 caracteres"
                      />
                      <button type="button" className="pf-pass-toggle" onClick={() => setShowNewPass(v => !v)}>
                        {showNewPass
                          ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                          : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>}
                      </button>
                    </div>
                  </label>
                  <label className="pf-field pf-field-full">
                    <span>Confirmar nueva contrasena</span>
                    <input
                      type="password"
                      value={editForm.confirmPassword}
                      onChange={(e) => setEditForm(f => ({ ...f, confirmPassword: e.target.value }))}
                      placeholder="Repite la nueva contrasena"
                    />
                    {editForm.newPassword && editForm.confirmPassword && editForm.newPassword !== editForm.confirmPassword && (
                      <span className="pf-field-error">Las contrasenas no coinciden</span>
                    )}
                  </label>
                </div>
              </article>

              {/* CV upload */}
              <article className="panel pf-form-card">
                <h3 className="pf-form-title">Tu CV</h3>
                <div
                  className={`cv-up-zone${uploadedCV ? ' cv-up-zone--done' : ''}${isDraggingCV ? ' cv-up-zone--drag' : ''}`}
                  onClick={() => !uploadedCV && cvUploadRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setIsDraggingCV(true) }}
                  onDragLeave={() => setIsDraggingCV(false)}
                  onDrop={(e) => {
                    e.preventDefault(); setIsDraggingCV(false)
                    const file = e.dataTransfer.files?.[0]
                    if (file && file.type === 'application/pdf') handleCVUpload(file)
                  }}
                >
                  <input ref={cvUploadRef} type="file" accept=".pdf" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCVUpload(f) }} />
                  {uploadedCV ? (
                    <div className="cv-up-done">
                      <div className="cv-up-file-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg></div>
                      <div className="cv-up-info"><strong>{uploadedCV.name}</strong><span>{uploadedCV.size} · CV cargado</span></div>
                      <button type="button" className="cv-up-remove" onClick={(e) => { e.stopPropagation(); setUploadedCV(null) }}>×</button>
                    </div>
                  ) : (
                    <div className="cv-up-prompt">
                      <div className="cv-up-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg></div>
                      <div className="cv-up-text"><strong>Sube tu CV en PDF</strong><span>Usado en analisis de ofertas y simulaciones de entrevista</span></div>
                      <span className="cv-up-btn">Subir PDF</span>
                    </div>
                  )}
                </div>
              </article>

              {/* Save button */}
              <div className="pf-save-row">
                <button
                  type="button"
                  className="primary-button pf-save-btn"
                  onClick={() => {
                    setProfile(p => ({ ...p, name: editForm.name, targetRole: editForm.targetRole }))
                    setAuthForm(f => ({ ...f, email: editForm.email }))
                    setProfileSaved(true)
                    setTimeout(() => setProfileSaved(false), 3500)
                  }}
                >
                  Guardar cambios
                </button>
                <button type="button" className="ghost-button" onClick={() => {
                  setEditForm(f => ({ ...f, name: profile.name, email: authForm.email, targetRole: profile.targetRole, currentPassword: '', newPassword: '', confirmPassword: '' }))
                }}>
                  Cancelar
                </button>
              </div>
            </div>
          </section>
        )}
      </section>

      {/* ── Apply Modal ───────────────────────────────────────── */}
      {applyingJob && (
        <div className="apply-overlay" onClick={e => { if (e.target === e.currentTarget) setApplyingJob(null) }}>
          <div className="apply-modal">

            {/* Close */}
            <button className="apply-close" type="button" onClick={() => setApplyingJob(null)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>

            {applySubmitted ? (
              /* ── Success screen ── */
              <div className="apply-success">
                <div className="apply-success-ring">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="36" height="36"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h2 className="apply-success-title">Postulacion enviada</h2>
                <p className="apply-success-sub">
                  Tu aplicacion para <strong>{applyingJob.role}</strong> en <strong>{applyingJob.company}</strong> fue enviada exitosamente.
                </p>
                <div className="apply-success-meta">
                  <div className="apply-success-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                    Respuesta en 3-5 dias habiles
                  </div>
                  <div className="apply-success-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    Confirmacion enviada a tu correo
                  </div>
                </div>
                <div className="apply-success-actions">
                  <button type="button" className="apply-cta" onClick={() => setApplyingJob(null)}>Seguir buscando</button>
                  <button type="button" className="apply-cta-ghost" onClick={() => { setApplyingJob(null); setActiveSection('interview') }}>Practicar entrevista</button>
                </div>
              </div>
            ) : (
              <div className="apply-body">

                {/* ── LEFT: Job Info ── */}
                <div className="apply-job-col">
                  <div className="apply-job-header">
                    <div className="apply-logo" style={{ background: applyingJob.color }}>{applyingJob.company.slice(0,2).toUpperCase()}</div>
                    <div>
                      <h3 className="apply-job-title">{applyingJob.role}</h3>
                      <p className="apply-job-company">{applyingJob.company}</p>
                    </div>
                  </div>

                  <div className="apply-badges">
                    <span className="apply-badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {applyingJob.location}
                    </span>
                    <span className="apply-badge">{applyingJob.salary}</span>
                    <span className={`apply-badge apply-mod ${applyingJob.modality === 'Remoto' ? 'mod-r' : applyingJob.modality === 'Hibrido' ? 'mod-h' : 'mod-p'}`}>{applyingJob.modality}</span>
                    <span className="apply-badge">{applyingJob.type}</span>
                  </div>

                  <div className="apply-match-row">
                    <span className="apply-match-label">Compatibilidad con tu perfil</span>
                    <span className="apply-match-pct" style={{ color: applyingJob.score >= 80 ? '#059669' : '#d97706' }}>{applyingJob.score}%</span>
                  </div>
                  <div className="apply-track">
                    <div className="apply-fill" style={{ width: `${applyingJob.score}%`, background: applyingJob.score >= 80 ? 'linear-gradient(90deg,#059669,#34d399)' : 'linear-gradient(90deg,#d97706,#fbbf24)' }} />
                  </div>

                  <div className="apply-skills-row">
                    {applyingJob.matched.map(s => <span key={s} className="apply-sk-ok">{s}</span>)}
                    {applyingJob.missing.map(s => <span key={s} className="apply-sk-miss">{s}</span>)}
                  </div>

                  <p className="apply-desc">{applyingJob.description}</p>

                  {applyingJob.missing.length > 0 && (
                    <div className="apply-tip">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
                      <span>Te faltan <strong>{applyingJob.missing.length} habilidades</strong>. Agrega {applyingJob.missing[0]} a tu CV para aumentar tu match.</span>
                    </div>
                  )}
                </div>

                {/* ── RIGHT: Form ── */}
                <div className="apply-form-col">
                  <h3 className="apply-form-title">Tu postulacion</h3>

                  {/* Selected CV */}
                  <div className="apply-cv-card">
                    <div className="apply-cv-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><path d="M6 2h8l4 4v16H6V2Zm7 1.5V7h3.5M9 12h6M9 16h6"/></svg>
                    </div>
                    <div className="apply-cv-info">
                      <strong>{profile.name || 'Tu CV'}</strong>
                      <span>Plantilla {selectedTemplate} · listo para enviar</span>
                    </div>
                    <div className="apply-cv-ats">
                      <span>ATS</span>
                      <strong>94%</strong>
                    </div>
                  </div>

                  {/* Cover letter */}
                  <label className="apply-field-label">Carta de presentacion</label>
                  <textarea
                    className="apply-textarea"
                    value={coverLetter}
                    onChange={e => setCoverLetter(e.target.value)}
                    rows={7}
                    placeholder="Escribe tu carta de presentacion..."
                  />

                  {/* Submit */}
                  <button type="button" className="apply-submit-btn" onClick={() => setApplySubmitted(true)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                    Enviar postulacion
                  </button>

                  <p className="apply-privacy">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    Tu informacion sera compartida unicamente con {applyingJob.company}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </main>
  )
}

const fieldLabels: Record<keyof Profile, string> = {
  name: 'Nombre completo',
  targetRole: 'Puesto deseado',
  experience: 'Experiencia laboral',
  education: 'Educacion',
  technicalSkills: 'Habilidades tecnicas',
  softSkills: 'Habilidades blandas',
  certifications: 'Certificaciones',
  languages: 'Idiomas',
  projects: 'Proyectos realizados',
}

export default App
