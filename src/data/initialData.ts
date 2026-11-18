// ==============================================================================
// INITIAL MOCK DATA - ESCUELA NUEVO PORVENIR CHILE
// Complete Chilean school datasets for all 13 roles and all educational structures
// ==============================================================================

import {
  SchoolSettings,
  User,
  Course,
  Subject,
  ScheduleBlock,
  AttendanceRecord,
  Evaluation,
  Grade,
  Assignment,
  AssignmentSubmission,
  Announcement,
  InternalMessage,
  Meeting,
  PieRecord,
  BehaviorRecord,
  InstitutionalDocument,
  EducationalResource,
  CalendarEvent,
  CustomForm,
  AuditLog
} from '../types';

export const INITIAL_SCHOOL_SETTINGS: SchoolSettings = {
  name: 'Escuela Básica Nuevo Porvenir',
  rbd: '12345-6',
  commune: 'San Bernardo',
  region: 'Región Metropolitana de Santiago',
  address: 'Av. El Porvenir 1420',
  phone: '+56 2 2859 4000',
  email: 'contacto@escuelanuevaporvenir.cl',
  website: 'https://www.escuelanuevaporvenir.cl',
  logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=150&auto=format&fit=crop&q=80',
  banner: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&auto=format&fit=crop&q=80',
  academicYear: 2026,
  principalName: 'Carmen Gloria Valenzuela Soto',
  sostenedor: 'Corporación Municipal de Educación de San Bernardo',
  administrativeDependency: 'Municipal / SLEP Los Libertadores',
  primaryColor: '#0f4c5c', // Azul petróleo
  secondaryColor: '#0f172a' // Azul marino oscuro
};

export const INITIAL_USERS: User[] = [
  {
    id: 'usr_superadmin',
    run: '14.238.991-K',
    firstName: 'Ignacio',
    lastNamePaternal: 'Valenzuela',
    lastNameMaternal: 'Rojas',
    email: 'ivalenzuela@escuelanuevaporvenir.cl',
    phone: '+56 9 8123 4567',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'SUPERADMIN',
    isActive: true,
    createdAt: '2024-01-10',
    lastLogin: '2026-10-22 10:15'
  },
  {
    id: 'usr_admin',
    run: '12.876.543-2',
    firstName: 'Marta',
    lastNamePaternal: 'Gómez',
    lastNameMaternal: 'Rivas',
    email: 'mgomez@escuelanuevaporvenir.cl',
    phone: '+56 9 7654 3210',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'ADMINISTRADOR',
    isActive: true,
    createdAt: '2024-01-15',
    lastLogin: '2026-10-22 08:30'
  },
  {
    id: 'usr_director',
    run: '11.456.789-3',
    firstName: 'Carmen Gloria',
    lastNamePaternal: 'Valenzuela',
    lastNameMaternal: 'Soto',
    email: 'directora@escuelanuevaporvenir.cl',
    phone: '+56 9 9123 4567',
    avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=150&auto=format&fit=crop&q=80',
    role: 'DIRECTOR',
    isActive: true,
    createdAt: '2023-11-01',
    lastLogin: '2026-10-22 07:55'
  },
  {
    id: 'usr_utp',
    run: '13.987.654-1',
    firstName: 'Marcelo',
    lastNamePaternal: 'Gallardo',
    lastNameMaternal: 'Silva',
    email: 'utp@escuelanuevaporvenir.cl',
    phone: '+56 9 8234 5678',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'UTP',
    isActive: true,
    createdAt: '2023-12-05',
    lastLogin: '2026-10-22 08:45'
  },
  {
    id: 'usr_docente',
    run: '15.678.901-4',
    firstName: 'Carolina',
    lastNamePaternal: 'Méndez',
    lastNameMaternal: 'Díaz',
    email: 'cmendez@escuelanuevaporvenir.cl',
    phone: '+56 9 6543 2198',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    role: 'DOCENTE',
    isActive: true,
    createdAt: '2024-02-01',
    lastLogin: '2026-10-22 08:10'
  },
  {
    id: 'usr_parvulos',
    run: '16.234.567-8',
    firstName: 'Claudia',
    lastNamePaternal: 'Morales',
    lastNameMaternal: 'Fuenzalida',
    email: 'cmorales@escuelanuevaporvenir.cl',
    phone: '+56 9 7890 1234',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    role: 'EDUCADOR_PARVULOS',
    isActive: true,
    createdAt: '2024-02-15',
    lastLogin: '2026-10-22 08:20'
  },
  {
    id: 'usr_diferencial',
    run: '17.345.678-9',
    firstName: 'Daniela',
    lastNamePaternal: 'Reyes',
    lastNameMaternal: 'Poblete',
    email: 'dreyes@escuelanuevaporvenir.cl',
    phone: '+56 9 5432 1098',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
    role: 'EDUCADOR_DIFERENCIAL',
    isActive: true,
    createdAt: '2024-02-10',
    lastLogin: '2026-10-22 09:00'
  },
  {
    id: 'usr_prof_pie',
    run: '18.456.789-0',
    firstName: 'Tomás',
    lastNamePaternal: 'Aránguiz',
    lastNameMaternal: 'Peña',
    email: 'taranguiz@escuelanuevaporvenir.cl',
    phone: '+56 9 4321 0987',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    role: 'PROFESIONAL_PIE',
    isActive: true,
    createdAt: '2024-03-01',
    lastLogin: '2026-10-22 09:15'
  },
  {
    id: 'usr_convivencia',
    run: '14.890.123-5',
    firstName: 'Valeria',
    lastNamePaternal: 'Espinoza',
    lastNameMaternal: 'Troncoso',
    email: 'convivencia@escuelanuevaporvenir.cl',
    phone: '+56 9 3210 9876',
    avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=150&auto=format&fit=crop&q=80',
    role: 'CONVIVENCIA_ESCOLAR',
    isActive: true,
    createdAt: '2024-01-20',
    lastLogin: '2026-10-22 09:30'
  },
  {
    id: 'usr_asistente',
    run: '13.456.789-7',
    firstName: 'Jorge',
    lastNamePaternal: 'Pino',
    lastNameMaternal: 'Vergara',
    email: 'jpino@escuelanuevaporvenir.cl',
    phone: '+56 9 2109 8765',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    role: 'ASISTENTE_EDUCACION',
    isActive: true,
    createdAt: '2024-01-25',
    lastLogin: '2026-10-22 07:45'
  },
  {
    id: 'usr_apoyo',
    run: '16.789.012-3',
    firstName: 'Macarena',
    lastNamePaternal: 'Vera',
    lastNameMaternal: 'Cárdenas',
    email: 'mvera@escuelanuevaporvenir.cl',
    phone: '+56 9 1098 7654',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    role: 'PROFESIONAL_APOYO',
    isActive: true,
    createdAt: '2024-03-05',
    lastLogin: '2026-10-21 16:40'
  },
  {
    id: 'usr_apoderado',
    run: '12.345.678-9',
    firstName: 'Juan',
    lastNamePaternal: 'Pérez',
    lastNameMaternal: 'Soto',
    email: 'juan.perez@gmail.com',
    phone: '+56 9 9876 5432',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    role: 'APODERADO',
    isActive: true,
    createdAt: '2024-02-28',
    lastLogin: '2026-10-22 10:00'
  },
  {
    id: 'usr_estudiante_pedro',
    run: '24.567.890-1',
    firstName: 'Pedro',
    lastNamePaternal: 'Pérez',
    lastNameMaternal: 'Castillo',
    email: 'pedro.perez@estudiante.escuelanuevaporvenir.cl',
    phone: '+56 9 9876 5432',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    role: 'ESTUDIANTE',
    isActive: true,
    createdAt: '2024-03-01',
    lastLogin: '2026-10-22 09:40',
    courseId: 'crs_7_basico',
    birthDate: '2012-07-14',
    primaryGuardianId: 'usr_apoderado',
    enrollmentStatus: 'Matriculado',
    isPie: true
  },
  {
    id: 'usr_estudiante_maria',
    run: '26.123.456-7',
    firstName: 'María',
    lastNamePaternal: 'Pérez',
    lastNameMaternal: 'Castillo',
    email: 'maria.perez@estudiante.escuelanuevaporvenir.cl',
    phone: '+56 9 9876 5432',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'ESTUDIANTE',
    isActive: true,
    createdAt: '2024-03-01',
    lastLogin: '2026-10-21 14:20',
    courseId: 'crs_4_basico',
    birthDate: '2015-04-20',
    primaryGuardianId: 'usr_apoderado',
    enrollmentStatus: 'Matriculado',
    isPie: false
  }
];

export const INITIAL_COURSES: Course[] = [
  // Educación Parvularia
  { id: 'crs_prekinder', name: 'Pre-Kínder A', level: 'Pre-Kínder', letter: 'A', category: 'PARVULARIA', headTeacherId: 'usr_parvulos', studentCount: 22, classroom: 'Pabellón Parvulario 1' },
  { id: 'crs_kinder', name: 'Kínder A', level: 'Kínder', letter: 'A', category: 'PARVULARIA', headTeacherId: 'usr_parvulos', studentCount: 24, classroom: 'Pabellón Parvulario 2' },
  
  // Educación Básica Tradicional
  { id: 'crs_1_basico', name: '1° Básico A', level: '1° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 30, classroom: 'Sala 101' },
  { id: 'crs_2_basico', name: '2° Básico A', level: '2° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 31, classroom: 'Sala 102' },
  { id: 'crs_3_basico', name: '3° Básico A', level: '3° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 28, classroom: 'Sala 103' },
  { id: 'crs_4_basico', name: '4° Básico A', level: '4° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 32, classroom: 'Sala 104' },
  { id: 'crs_5_basico', name: '5° Básico A', level: '5° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 29, classroom: 'Sala 201' },
  { id: 'crs_6_basico', name: '6° Básico A', level: '6° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 33, classroom: 'Sala 202' },
  { id: 'crs_7_basico', name: '7° Básico A', level: '7° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 34, classroom: 'Sala 203' },
  { id: 'crs_8_basico', name: '8° Básico A', level: '8° Básico', letter: 'A', category: 'BASICA', headTeacherId: 'usr_docente', studentCount: 30, classroom: 'Sala 204' },

  // Taller Laboral
  { id: 'crs_taller_laboral', name: 'Taller Laboral 1', level: 'Taller Laboral', letter: 'A', category: 'TALLER_LABORAL', headTeacherId: 'usr_diferencial', studentCount: 14, classroom: 'Taller Polivalente' },

  // Programa Opción 4 (Totalmente separado según especificación)
  { id: 'crs_op4_1', name: '1° Opción 4', level: '1°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 8, classroom: 'Módulo Inclusivo 1' },
  { id: 'crs_op4_2', name: '2° Opción 4', level: '2°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 9, classroom: 'Módulo Inclusivo 2' },
  { id: 'crs_op4_3', name: '3° Opción 4', level: '3°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 8, classroom: 'Módulo Inclusivo 3' },
  { id: 'crs_op4_4', name: '4° Opción 4', level: '4°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 10, classroom: 'Módulo Inclusivo 4' },
  { id: 'crs_op4_5', name: '5° Opción 4', level: '5°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 7, classroom: 'Módulo Inclusivo 5' },
  { id: 'crs_op4_6', name: '6° Opción 4', level: '6°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 9, classroom: 'Módulo Inclusivo 6' },
  { id: 'crs_op4_7', name: '7° Opción 4', level: '7°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 8, classroom: 'Módulo Inclusivo 7' },
  { id: 'crs_op4_8', name: '8° Opción 4', level: '8°', letter: 'A', category: 'OPCION_4', headTeacherId: 'usr_diferencial', studentCount: 11, classroom: 'Módulo Inclusivo 8' }
];

export const INITIAL_SUBJECTS: Subject[] = [
  { id: 'sbj_lenguaje_7', name: 'Lengua y Literatura', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'LENG-7', color: '#0284c7', hoursPerWeek: 6, description: 'Comprensión lectora, escritura creativa, análisis crítico y gramática.' },
  { id: 'sbj_matematica_7', name: 'Matemática', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'MAT-7', color: '#0f766e', hoursPerWeek: 6, description: 'Álgebra, geometría, proporciones y estadística descriptiva.' },
  { id: 'sbj_ciencias_7', name: 'Ciencias Naturales', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'CNAT-7', color: '#16a34a', hoursPerWeek: 4, description: 'Biología celular, física del movimiento y química de la materia.' },
  { id: 'sbj_historia_7', name: 'Historia, Geografía y Ciencias Sociales', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'HIST-7', color: '#d97706', hoursPerWeek: 4, description: 'Primeras civilizaciones, geografía americana y formación ciudadana.' },
  { id: 'sbj_ingles_7', name: 'Idioma Extranjero Inglés', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'ING-7', color: '#7c3aed', hoursPerWeek: 3, description: 'Habilidades comunicativas orales y escritas en inglés nivel A2.' },
  { id: 'sbj_edfisica_7', name: 'Educación Física y Salud', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'EDFIS-7', color: '#dc2626', hoursPerWeek: 2, description: 'Acondicionamiento físico, deportes colectivos y hábitos de vida activa.' },
  { id: 'sbj_artes_7', name: 'Artes Visuales', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'ART-7', color: '#ec4899', hoursPerWeek: 2, description: 'Expresión plástica, grabado y apreciación artística chilena.' },
  { id: 'sbj_musica_7', name: 'Música', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'MUS-7', color: '#8b5cf6', hoursPerWeek: 2, description: 'Interpretación instrumental, teoría rítmica y folclor latinoamericano.' },
  { id: 'sbj_tecnologia_7', name: 'Tecnología', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'TEC-7', color: '#0891b2', hoursPerWeek: 2, description: 'Diseño de soluciones tecnológicas, sustentabilidad y programación.' },
  { id: 'sbj_orientacion_7', name: 'Orientación', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'ORI-7', color: '#f59e0b', hoursPerWeek: 1, description: 'Crecimiento personal, habilidades socioemocionales y convivencia escolar.' },
  { id: 'sbj_religion_7', name: 'Religión', courseId: 'crs_7_basico', teacherId: 'usr_docente', code: 'REL-7', color: '#64748b', hoursPerWeek: 2, description: 'Valores universales, ética y diversidad cultural.' },

  // Asignaturas para 4° Básico (donde está María)
  { id: 'sbj_lenguaje_4', name: 'Lenguaje y Comunicación', courseId: 'crs_4_basico', teacherId: 'usr_docente', code: 'LENG-4', color: '#0284c7', hoursPerWeek: 6, description: 'Lectura comprensiva de textos narrativos, vocabulario y ortografía.' },
  { id: 'sbj_matematica_4', name: 'Matemática', courseId: 'crs_4_basico', teacherId: 'usr_docente', code: 'MAT-4', color: '#0f766e', hoursPerWeek: 6, description: 'Multiplicación, división, fracciones y resolución de problemas cotidianos.' },
  { id: 'sbj_ciencias_4', name: 'Ciencias Naturales', courseId: 'crs_4_basico', teacherId: 'usr_docente', code: 'CNAT-4', color: '#16a34a', hoursPerWeek: 4, description: 'Ecosistemas, adaptaciones de los seres vivos y materia.' }
];

export const INITIAL_SCHEDULES: ScheduleBlock[] = [
  { id: 'sch_1', courseId: 'crs_7_basico', subjectId: 'sbj_lenguaje_7', day: 1, startTime: '08:15', endTime: '09:45', room: 'Sala 203' },
  { id: 'sch_2', courseId: 'crs_7_basico', subjectId: 'sbj_matematica_7', day: 1, startTime: '10:00', endTime: '11:30', room: 'Sala 203' },
  { id: 'sch_3', courseId: 'crs_7_basico', subjectId: 'sbj_ciencias_7', day: 1, startTime: '11:45', endTime: '13:15', room: 'Laboratorio de Ciencias' },
  { id: 'sch_4', courseId: 'crs_7_basico', subjectId: 'sbj_ingles_7', day: 2, startTime: '08:15', endTime: '09:45', room: 'Sala de Idiomas' },
  { id: 'sch_5', courseId: 'crs_7_basico', subjectId: 'sbj_historia_7', day: 2, startTime: '10:00', endTime: '11:30', room: 'Sala 203' },
  { id: 'sch_6', courseId: 'crs_7_basico', subjectId: 'sbj_edfisica_7', day: 3, startTime: '08:15', endTime: '09:45', room: 'Gimnasio Techado' },
  { id: 'sch_7', courseId: 'crs_7_basico', subjectId: 'sbj_artes_7', day: 4, startTime: '10:00', endTime: '11:30', room: 'Taller de Arte' },
  { id: 'sch_8', courseId: 'crs_7_basico', subjectId: 'sbj_tecnologia_7', day: 5, startTime: '08:15', endTime: '09:45', room: 'Laboratorio Enlaces' }
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att_1', studentId: 'usr_estudiante_pedro', courseId: 'crs_7_basico', date: '2026-10-22', status: 'PRESENTE', notes: 'Puntual' },
  { id: 'att_2', studentId: 'usr_estudiante_pedro', courseId: 'crs_7_basico', date: '2026-10-21', status: 'PRESENTE' },
  { id: 'att_3', studentId: 'usr_estudiante_pedro', courseId: 'crs_7_basico', date: '2026-10-20', status: 'PRESENTE' },
  { id: 'att_4', studentId: 'usr_estudiante_pedro', courseId: 'crs_7_basico', date: '2026-10-19', status: 'JUSTIFICADO', notes: 'Cita médica dental presentada' },
  { id: 'att_5', studentId: 'usr_estudiante_pedro', courseId: 'crs_7_basico', date: '2026-10-16', status: 'PRESENTE' },
  { id: 'att_6', studentId: 'usr_estudiante_maria', courseId: 'crs_4_basico', date: '2026-10-22', status: 'PRESENTE' },
  { id: 'att_7', studentId: 'usr_estudiante_maria', courseId: 'crs_4_basico', date: '2026-10-21', status: 'PRESENTE' },
  { id: 'att_8', studentId: 'usr_estudiante_maria', courseId: 'crs_4_basico', date: '2026-10-20', status: 'ATRASADO', notes: 'Llegada 08:35 por locomoción' }
];

export const INITIAL_EVALUATIONS: Evaluation[] = [
  { id: 'ev_1', subjectId: 'sbj_lenguaje_7', courseId: 'crs_7_basico', title: 'Lectura Domiciliaria: "Subterra" de Baldomero Lillo', description: 'Evaluación escrita sobre contexto social, personajes y vocabulario contextual.', date: '2026-10-28', type: 'Prueba', weight: 25, status: 'Programada' },
  { id: 'ev_2', subjectId: 'sbj_matematica_7', courseId: 'crs_7_basico', title: 'Control Sumativo: Ecuaciones de Primer Grado', description: 'Resolución de problemas con incógnitas simples en el conjunto Z.', date: '2026-10-15', type: 'Control', weight: 20, status: 'Calificada' },
  { id: 'ev_3', subjectId: 'sbj_ciencias_7', courseId: 'crs_7_basico', title: 'Informe de Laboratorio: Membrana Celular y Ósmosis', description: 'Trabajo grupal con experimento en laboratorio de ciencias.', date: '2026-10-08', type: 'Trabajo', weight: 25, status: 'Calificada' },
  { id: 'ev_4', subjectId: 'sbj_historia_7', courseId: 'crs_7_basico', title: 'Disertación: Legado de la Civilización Griega', description: 'Exposición oral con apoyo visual (máximo 8 minutos).', date: '2026-11-04', type: 'Exposición', weight: 20, status: 'Programada' },
  { id: 'ev_5', subjectId: 'sbj_lenguaje_4', courseId: 'crs_4_basico', title: 'Prueba de Comprensión Lectora: Mitos y Leyendas', description: 'Identificación de ideas principales y estructura de leyendas chilenas.', date: '2026-10-12', type: 'Prueba', weight: 30, status: 'Calificada' }
];

export const INITIAL_GRADES: Grade[] = [
  { id: 'grd_1', evaluationId: 'ev_2', studentId: 'usr_estudiante_pedro', score: 6.5, feedback: 'Excelente dominio del despeje de incógnitas. Cuidar la formalidad al registrar los pasos.' },
  { id: 'grd_2', evaluationId: 'ev_3', studentId: 'usr_estudiante_pedro', score: 6.8, feedback: 'Informe impecable, conclusiones muy bien fundamentadas.' },
  { id: 'grd_3', evaluationId: 'ev_5', studentId: 'usr_estudiante_maria', score: 6.2, feedback: 'Muy buena comprensión, profundizar en la descripción psicológica del mito.' }
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg_1',
    subjectId: 'sbj_lenguaje_7',
    courseId: 'crs_7_basico',
    title: 'Guía de Análisis Crítico: Texto Informativo y Medios',
    instructions: 'Lee la noticia adjunta sobre la sustentabilidad hídrica en la cuenca del Maipo y responde las 5 preguntas en formato PDF o documento word.',
    dueDate: '2026-10-25 23:59',
    attachmentName: 'guia_noticia_cuenca_maipo.pdf',
    teacherId: 'usr_docente'
  },
  {
    id: 'asg_2',
    subjectId: 'sbj_ciencias_7',
    courseId: 'crs_7_basico',
    title: 'Bitácora de Observación Celular en Casa',
    instructions: 'Dibuja y describe las estructuras observables en la muestra de cebolla realizada en la última clase práctica.',
    dueDate: '2026-10-27 18:00',
    attachmentName: 'pauta_observacion_celular.pdf',
    teacherId: 'usr_docente'
  }
];

export const INITIAL_SUBMISSIONS: AssignmentSubmission[] = [
  {
    id: 'sub_1',
    assignmentId: 'asg_1',
    studentId: 'usr_estudiante_pedro',
    submissionText: 'Profesor, envío las respuestas de la guía de la cuenca del Maipo. Adjunto mis conclusiones sobre el cuidado del agua.',
    fileName: 'respuestas_pedro_perez_guia1.pdf',
    submittedAt: '2026-10-21 17:30',
    status: 'Revisada',
    score: 6.5,
    feedback: 'Buen trabajo Pedro, reflexiones muy atingentes.'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'anc_1',
    title: 'Simulacro de Evacuación Operación Deyse / Integral de Seguridad Escolar',
    content: 'Estimada comunidad educativa: Este jueves 24 de octubre a las 10:30 hrs se llevará a cabo el simulacro preventivo según el Plan Integral de Seguridad Escolar (PISE). Solicitamos mantener la calma y seguir estrictamente las indicaciones de los monitores de cada pabellón.',
    targetAudience: 'TODOS',
    authorName: 'Carmen Gloria Valenzuela Soto',
    authorRole: 'Directora',
    date: '2026-10-21',
    requiresConfirmation: true,
    confirmedUserIds: ['usr_apoderado', 'usr_docente', 'usr_utp'],
    bannerUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'anc_2',
    title: 'Segunda Reunión de Apoderados Segundo Semestre 2026',
    content: 'Informamos a las familias de 1° a 8° Básico que la próxima reunión de apoderados presencial se desarrollará el martes 29 de octubre a las 18:30 hrs. Se entregarán informes de notas parciales y orientaciones para el cierre de año.',
    targetAudience: 'APODERADOS',
    authorName: 'Marcelo Gallardo Silva',
    authorRole: 'Jefe UTP',
    date: '2026-10-18',
    requiresConfirmation: true,
    confirmedUserIds: ['usr_apoderado']
  },
  {
    id: 'anc_3',
    title: 'Consejo Técnico Extraordinario de Profesores',
    content: 'Se cita a todo el cuerpo docente y asistentes profesionales a sesión técnica el viernes 25 de octubre a las 15:30 hrs en el Aula Magna para revisión de coberturas curriculares priorizadas.',
    targetAudience: 'DOCENTES',
    authorName: 'Marcelo Gallardo Silva',
    authorRole: 'Jefe UTP',
    date: '2026-10-19',
    requiresConfirmation: false,
    confirmedUserIds: []
  }
];

export const INITIAL_MESSAGES: InternalMessage[] = [
  {
    id: 'msg_1',
    senderId: 'usr_docente',
    receiverId: 'usr_apoderado',
    subject: 'Felicitaciones por rendimiento en Matemática de Pedro',
    body: 'Estimado don Juan, le escribo para felicitarlo por el notable progreso de Pedro en la unidad de ecuaciones. Mantiene una actitud muy participativa.',
    timestamp: '2026-10-21 11:20',
    isRead: true
  },
  {
    id: 'msg_2',
    senderId: 'usr_apoderado',
    receiverId: 'usr_docente',
    subject: 'Re: Felicitaciones por rendimiento en Matemática de Pedro',
    body: 'Muchas gracias profesora Carolina. En casa hemos estado repasando todos los días media hora. Saludos cordiales.',
    timestamp: '2026-10-21 13:45',
    isRead: true
  },
  {
    id: 'msg_3',
    senderId: 'usr_utp',
    receiverId: 'usr_docente',
    subject: 'Revisión Planificación Unidad 4',
    body: 'Estimada colega, sus planificaciones de 7° Básico se encuentran aprobadas conforme a las bases curriculares vigentes.',
    timestamp: '2026-10-22 09:10',
    isRead: false
  }
];

export const INITIAL_MEETINGS: Meeting[] = [
  {
    id: 'mtg_1',
    title: 'Entrevista Individual con Apoderado de Pedro Pérez',
    type: 'Entrevista',
    date: '2026-10-24',
    time: '15:30 - 16:00',
    location: 'Oficina de Orientación / Sala 108',
    participants: 'Carolina Méndez (Docente) y Juan Pérez (Apoderado)',
    reason: 'Seguimiento de metas del segundo semestre y proyección para 8° Básico.',
    status: 'Programada'
  },
  {
    id: 'mtg_2',
    title: 'Reunión General de Apoderados 7° Básico A',
    type: 'Reunión de Apoderados',
    date: '2026-10-29',
    time: '18:30 - 20:00',
    location: 'Sala 203',
    participants: 'Apoderados 7° Básico A',
    reason: 'Entrega de informes, metas formativas y organización de licenciatura 2027.',
    status: 'Programada'
  },
  {
    id: 'mtg_3',
    title: 'Comité de Convivencia Escolar y Resguardo',
    type: 'Reunión Directiva',
    date: '2026-10-25',
    time: '09:00 - 10:30',
    location: 'Sala de Consejo Directivo',
    participants: 'Directora, Encargada Convivencia, Psicóloga, Inspector General',
    reason: 'Revisión de protocolos aplicados durante el mes de octubre.',
    status: 'Programada'
  }
];

export const INITIAL_PIE_RECORDS: PieRecord[] = [
  {
    id: 'pie_1',
    studentId: 'usr_estudiante_pedro',
    diagnosis: 'Trastorno del Espectro Autista (TEA Grado 1) + Habilidades Destacadas',
    paciStatus: 'Vigente',
    educatorId: 'usr_diferencial',
    specialistId: 'usr_prof_pie',
    interventions: [
      { date: '2026-10-18', specialist: 'Daniela Reyes (Educadora Diferencial)', summary: 'Acompañamiento en aula común durante clase de Lenguaje. Adaptación de tiempos de respuesta.' },
      { date: '2026-10-11', specialist: 'Dr. Tomás Aránguiz (Fonoaudiólogo)', summary: 'Sesión en aula de recursos sobre pragmática de la conversación y modulación prosódica.' }
    ],
    confidentialNotes: 'El estudiante responde de manera sobresaliente a instrucciones estructuradas visualmente. No sobreestimular en cambios de hora con timbres fuertes.'
  }
];

export const INITIAL_BEHAVIOR_RECORDS: BehaviorRecord[] = [
  {
    id: 'beh_1',
    studentId: 'usr_estudiante_pedro',
    date: '2026-09-14',
    protocol: 'Protocolo de Mediación Escolar Formativa (RICE Art. 42)',
    incidentType: 'Conflicto entre pares durante recreo',
    summary: 'Discrepancia durante partido de fútbol que generó discusión verbal con un compañero de curso.',
    agreements: 'Ambos estudiantes acordaron resolver discrepancias mediante diálogo con el monitor de patio y turnar la capitanía del equipo.',
    responsible: 'Valeria Espinoza (Convivencia Escolar)',
    status: 'Cerrado'
  }
];

export const INITIAL_DOCUMENTS: InstitutionalDocument[] = [
  { id: 'doc_1', title: 'Proyecto Educativo Institucional (PEI 2024-2027)', category: 'Institucional', description: 'Ideario, visión, misión y sellos educativos de la Escuela Nuevo Porvenir.', fileSize: '4.8 MB', version: '2024.3', uploadDate: '2024-03-01', downloadUrl: '#' },
  { id: 'doc_2', title: 'Reglamento Interno y Convivencia Escolar (RICE 2026)', category: 'Institucional', description: 'Derechos, deberes, protocolos de actuación y medidas formativas.', fileSize: '6.2 MB', version: '2026.1', uploadDate: '2026-03-01', downloadUrl: '#' },
  { id: 'doc_3', title: 'Reglamento de Evaluación y Promoción Escolar (Decreto 67)', category: 'Institucional', description: 'Criterios de evaluación formativa y sumativa conforme al Decreto 67/2018.', fileSize: '3.1 MB', version: '2026.2', uploadDate: '2026-03-01', downloadUrl: '#' },
  { id: 'doc_4', title: 'Plan Integral de Seguridad Escolar (PISE)', category: 'Institucional', description: 'Protocolos de emergencia, sismos, incendios y zonas seguras.', fileSize: '2.5 MB', version: '2026.1', uploadDate: '2026-04-15', downloadUrl: '#' },
  { id: 'doc_5', title: 'Protocolo de Atención Estudiantes con NEE / PIE', category: 'PIE', description: 'Lineamientos técnico-pedagógicos para adecuaciones curriculares y Decreto 83.', fileSize: '3.8 MB', version: '2026.1', uploadDate: '2026-03-10', downloadUrl: '#' },
  { id: 'doc_6', title: 'Autorización Salidas Pedagógicas y Consentimiento', category: 'Apoderados', description: 'Formulario oficial para salidas educativas fuera del establecimiento.', fileSize: '1.1 MB', version: '2026.1', uploadDate: '2026-03-15', downloadUrl: '#' },
  { id: 'doc_7', title: 'Instructivo Licencias Médicas y Permisos Funcionarios', category: 'Funcionarios', description: 'Guía de trámites internos para personal docente y asistentes de la educación.', fileSize: '1.4 MB', version: '2026.1', uploadDate: '2026-01-20', downloadUrl: '#' }
];

export const INITIAL_RESOURCES: EducationalResource[] = [
  { id: 'res_1', title: 'Colección Clásicos Chilenos: Baldomero Lillo y Manuel Rojas', category: 'Libro Digital', subjectId: 'sbj_lenguaje_7', author: 'Editorial MINEDUC', url: 'https://bdescolar.mineduc.cl', isLibraryItem: true },
  { id: 'res_2', title: 'Guía Interactiva GeoGebra: Ecuaciones y Gráficos Lineales', category: 'Enlace', subjectId: 'sbj_matematica_7', author: 'Prof. Carolina Méndez', url: 'https://geogebra.org' },
  { id: 'res_3', title: 'Video Didáctico: La Célula y sus Organelos en 3D', category: 'Video', subjectId: 'sbj_ciencias_7', author: 'Canal Ciencia Escolar', url: 'https://youtube.com' },
  { id: 'res_4', title: 'Atlas Histórico y Geográfico de Chile Digital', category: 'Libro Digital', subjectId: 'sbj_historia_7', author: 'Instituto Geográfico Militar', url: 'https://igm.cl', isLibraryItem: true },
  { id: 'res_5', title: 'Diccionario Visual Cambridge A2 en PDF', category: 'PDF', subjectId: 'sbj_ingles_7', author: 'Departamento de Idiomas', url: '#' }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  { id: 'evc_1', title: 'Simulacro General de Evacuación PISE', date: '2026-10-24', time: '10:30', category: 'Institucional', color: '#e11d48' },
  { id: 'evc_2', title: 'Consejo Técnico Docente', date: '2026-10-25', time: '15:30', category: 'Funcionarios', color: '#0f766e' },
  { id: 'evc_3', title: 'Evaluación Sumativa Lectura "Subterra"', date: '2026-10-28', time: '08:15', category: 'Evaluaciones', color: '#0284c7' },
  { id: 'evc_4', title: 'Reunión de Apoderados 2° Semestre', date: '2026-10-29', time: '18:30', category: 'Institucional', color: '#7c3aed' },
  { id: 'evc_5', title: 'Día de la Convivencia Escolar y Recreos Entretenidos', date: '2026-11-06', time: '09:00', category: 'Institucional', color: '#f59e0b' }
];

export const INITIAL_FORMS: CustomForm[] = [
  {
    id: 'frm_1',
    title: 'Autorización Salida Pedagógica al Museo de Historia Natural',
    description: 'Solicitud de autorización formal para salida educativa de 7° Básico el 12 de noviembre de 2026.',
    targetRole: 'APODERADO',
    responsesCount: 28,
    fields: [
      { id: 'f1', label: 'Nombre completo del apoderado', type: 'text', required: true },
      { id: 'f2', label: 'Nombre del estudiante', type: 'text', required: true },
      { id: 'f3', label: '¿Autoriza la participación de su pupilo/a?', type: 'select', options: ['Sí, autorizo', 'No autorizo por motivos personales'], required: true },
      { id: 'f4', label: 'Indique si el estudiante tiene alguna alergia o indicación médica para el día del viaje', type: 'text', required: false },
      { id: 'f5', label: 'Declaro conocer los protocolos de seguridad del establecimiento', type: 'confirmation', required: true }
    ]
  },
  {
    id: 'frm_2',
    title: 'Encuesta de Satisfacción y Clima Escolar Familias 2026',
    description: 'Consulta comunitaria para retroalimentar el Plan de Mejoramiento Educativo (PME).',
    targetRole: 'APODERADO',
    responsesCount: 142,
    fields: [
      { id: 'f2_1', label: 'Nivel de satisfacción con la comunicación escuela-familia (1 a 5)', type: 'select', options: ['1 - Muy insatisfecho', '2 - Insatisfecho', '3 - Neutral', '4 - Satisfecho', '5 - Muy satisfecho'], required: true },
      { id: 'f2_2', label: 'Sugerencias para actividades extraprogramáticas 2027', type: 'text', required: false }
    ]
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'aud_1', userId: 'usr_docente', userName: 'Carolina Méndez', action: 'Ingreso de Calificación 6.5 (Pedro Pérez)', module: 'Calificaciones', timestamp: '2026-10-21 15:42:10', ip: '192.168.1.45' },
  { id: 'aud_2', userId: 'usr_docente', userName: 'Carolina Méndez', action: 'Registro de Asistencia 7° Básico A (34 presentes)', module: 'Asistencia', timestamp: '2026-10-22 08:25:01', ip: '192.168.1.45' },
  { id: 'aud_3', userId: 'usr_director', userName: 'Carmen Gloria Valenzuela', action: 'Publicación de Comunicado PISE', module: 'Comunicados', timestamp: '2026-10-21 14:10:00', ip: '192.168.1.10' },
  { id: 'aud_4', userId: 'usr_diferencial', userName: 'Daniela Reyes', action: 'Actualización Informe PACI (Pedro Pérez)', module: 'PIE', timestamp: '2026-10-18 11:30:22', ip: '192.168.1.62' },
  { id: 'aud_5', userId: 'usr_superadmin', userName: 'Ignacio Valenzuela', action: 'Copia de Respaldo Base de Datos', module: 'Seguridad', timestamp: '2026-10-22 04:00:00', ip: '127.0.0.1' }
];
