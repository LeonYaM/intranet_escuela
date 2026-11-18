// ==============================================================================
// TYPES - INTRANET EDUCATIVA ESCUELA NUEVO PORVENIR CHILE
// ==============================================================================

export type UserRole =
  | 'SUPERADMIN'
  | 'ADMINISTRADOR'
  | 'DIRECTOR'
  | 'UTP'
  | 'DOCENTE'
  | 'EDUCADOR_PARVULOS'
  | 'EDUCADOR_DIFERENCIAL'
  | 'PROFESIONAL_PIE'
  | 'CONVIVENCIA_ESCOLAR'
  | 'ASISTENTE_EDUCACION'
  | 'PROFESIONAL_APOYO'
  | 'APODERADO'
  | 'ESTUDIANTE';

export type CourseCategory =
  | 'PARVULARIA'
  | 'BASICA'
  | 'TALLER_LABORAL'
  | 'OPCION_4';

export type AttendanceStatus =
  | 'PRESENTE'
  | 'AUSENTE'
  | 'ATRASADO'
  | 'JUSTIFICADO';

export type EvaluationType =
  | 'Prueba'
  | 'Trabajo'
  | 'Proyecto'
  | 'Exposición'
  | 'Control'
  | 'Evaluación Práctica'
  | 'Otro';

export type AssignmentStatus =
  | 'Pendiente'
  | 'Entregada'
  | 'Revisada'
  | 'Atrasada';

export type EnrollmentStatus =
  | 'Matriculado'
  | 'Retirado'
  | 'Trasladado'
  | 'Egresado';

export interface SchoolSettings {
  name: string;
  rbd: string;
  commune: string;
  region: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logo: string;
  banner: string;
  academicYear: number;
  principalName: string;
  sostenedor: string;
  administrativeDependency: string;
  primaryColor: string;
  secondaryColor: string;
}

export interface User {
  id: string;
  run: string;
  firstName: string;
  lastNamePaternal: string;
  lastNameMaternal: string;
  email: string;
  phone: string;
  avatar: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  lastLogin: string;
  courseId?: string;
  // Solo para estudiantes
  birthDate?: string;
  primaryGuardianId?: string;
  secondaryGuardianId?: string;
  enrollmentStatus?: EnrollmentStatus;
  isPie?: boolean;
}

export interface Course {
  id: string;
  name: string; // ej. "1° Básico", "8° Opción 4", "Pre-Kínder"
  level: string; // "Pre-Kínder", "1°", "Taller Laboral", etc.
  letter: string; // "A"
  category: CourseCategory;
  headTeacherId: string;
  studentCount: number;
  classroom: string;
}

export interface Subject {
  id: string;
  name: string;
  courseId: string;
  teacherId: string;
  code: string;
  color: string;
  hoursPerWeek: number;
  description: string;
}

export interface ScheduleBlock {
  id: string;
  courseId: string;
  subjectId: string;
  day: number; // 1: Lunes, 2: Martes, 3: Miércoles, 4: Jueves, 5: Viernes
  startTime: string; // "08:15"
  endTime: string; // "09:45"
  room: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  courseId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  notes?: string;
}

export interface Evaluation {
  id: string;
  subjectId: string;
  courseId: string;
  title: string;
  description: string;
  date: string;
  type: EvaluationType;
  weight: number; // 1-100%
  status: 'Programada' | 'Realizada' | 'Calificada';
}

export interface Grade {
  id: string;
  evaluationId: string;
  studentId: string;
  score: number; // 1.0 - 7.0
  feedback?: string;
  modifiedAt?: string;
}

export interface Assignment {
  id: string;
  subjectId: string;
  courseId: string;
  title: string;
  instructions: string;
  dueDate: string;
  attachmentName?: string;
  teacherId: string;
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  submissionText: string;
  fileName?: string;
  submittedAt: string;
  status: AssignmentStatus;
  score?: number;
  feedback?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  targetAudience: 'TODOS' | 'FUNCIONARIOS' | 'DOCENTES' | 'APODERADOS' | 'ESTUDIANTES' | 'CURSO';
  courseId?: string;
  authorName: string;
  authorRole: string;
  date: string;
  expiryDate?: string;
  requiresConfirmation: boolean;
  confirmedUserIds: string[];
  bannerUrl?: string;
  attachments?: string[];
}

export interface InternalMessage {
  id: string;
  senderId: string;
  receiverId: string;
  subject: string;
  body: string;
  timestamp: string;
  isRead: boolean;
}

export interface Meeting {
  id: string;
  title: string;
  type: 'Reunión de Apoderados' | 'Entrevista' | 'Reunión Docente' | 'Reunión UTP' | 'Reunión Directiva' | 'Reunión PIE';
  date: string;
  time: string;
  location: string;
  participants: string;
  reason: string;
  minutes?: string;
  status: 'Programada' | 'Finalizada' | 'Cancelada';
}

export interface PieRecord {
  id: string;
  studentId: string;
  diagnosis: string; // ej. TEA, TDAH, TEL, FIL
  paciStatus: 'Vigente' | 'En Elaboración' | 'Reevaluación';
  educatorId: string;
  specialistId: string;
  interventions: {
    date: string;
    specialist: string;
    summary: string;
  }[];
  confidentialNotes: string;
}

export interface BehaviorRecord {
  id: string;
  studentId: string;
  date: string;
  protocol: string;
  incidentType: string;
  summary: string;
  agreements: string;
  derivations?: string;
  responsible: string;
  status: 'Abierto' | 'En Mediación' | 'Cerrado';
}

export interface InstitutionalDocument {
  id: string;
  title: string;
  category: 'Institucional' | 'Apoderados' | 'Estudiantes' | 'Funcionarios' | 'PIE' | 'Convivencia' | 'Administración';
  description: string;
  fileSize: string;
  version: string;
  uploadDate: string;
  downloadUrl: string;
}

export interface EducationalResource {
  id: string;
  title: string;
  category: 'Guía' | 'Video' | 'Presentación' | 'PDF' | 'Enlace' | 'Libro Digital';
  subjectId: string;
  courseCategory?: CourseCategory;
  author: string;
  url: string;
  isLibraryItem?: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  category: 'Institucional' | 'Curso' | 'Evaluaciones' | 'Funcionarios';
  description?: string;
  color: string;
}

export interface CustomForm {
  id: string;
  title: string;
  description: string;
  targetRole: string;
  fields: {
    id: string;
    label: string;
    type: 'text' | 'number' | 'date' | 'select' | 'checkbox' | 'confirmation';
    options?: string[];
    required: boolean;
  }[];
  responsesCount: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  timestamp: string;
  ip: string;
}
