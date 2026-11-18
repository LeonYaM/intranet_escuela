-- ==============================================================================
-- INTRANET EDUCATIVA ESCUELA NUEVO PORVENIR - CHILE v2.0
-- DATABASE SCHEMA (PostgreSQL / Supabase)
-- With Row Level Security (RLS), RBAC and Chilean Educational Structure
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TIPOS ENUMERADOS
CREATE TYPE user_role AS ENUM (
  'SUPERADMIN',
  'ADMINISTRADOR',
  'DIRECTOR',
  'UTP',
  'DOCENTE',
  'EDUCADOR_PARVULOS',
  'EDUCADOR_DIFERENCIAL',
  'PROFESIONAL_PIE',
  'CONVIVENCIA_ESCOLAR',
  'ASISTENTE_EDUCACION',
  'PROFESIONAL_APOYO',
  'APODERADO',
  'ESTUDIANTE'
);

CREATE TYPE course_level_category AS ENUM (
  'PARVULARIA',
  'BASICA',
  'TALLER_LABORAL',
  'OPCION_4'
);

CREATE TYPE attendance_status AS ENUM (
  'PRESENTE',
  'AUSENTE',
  'ATRASADO',
  'JUSTIFICADO'
);

CREATE TYPE evaluation_type AS ENUM (
  'PRUEBA',
  'TRABAJO',
  'PROYECTO',
  'EXPOSICION',
  'CONTROL',
  'EVALUACION_PRACTICA',
  'OTRO'
);

CREATE TYPE assignment_status AS ENUM (
  'PENDIENTE',
  'ENTREGADA',
  'REVISADA',
  'ATRASADA'
);

CREATE TYPE enrollment_status AS ENUM (
  'MATRICULADO',
  'RETIRADO',
  'TRASLADADO',
  'EGRESADO'
);

CREATE TYPE meeting_type AS ENUM (
  'REUNION_APODERADOS',
  'ENTREVISTA_APODERADO',
  'REUNION_DOCENTE',
  'REUNION_UTP',
  'REUNION_DIRECTIVA',
  'REUNION_EQUIPO_PIE'
);

-- 2. CONFIGURACIÓN INSTITUCIONAL
CREATE TABLE school_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL DEFAULT 'Escuela Nuevo Porvenir',
  rbd VARCHAR(50) NOT NULL DEFAULT '12345-6',
  commune VARCHAR(100) NOT NULL DEFAULT 'San Bernardo',
  region VARCHAR(100) NOT NULL DEFAULT 'Región Metropolitana de Santiago',
  address VARCHAR(255) NOT NULL DEFAULT 'Av. El Porvenir 1420',
  phone VARCHAR(50) NOT NULL DEFAULT '+56 2 2859 4000',
  email VARCHAR(100) NOT NULL DEFAULT 'contacto@escuelanuevaporvenir.cl',
  website VARCHAR(150) DEFAULT 'https://www.escuelanuevaporvenir.cl',
  logo_url TEXT,
  banner_url TEXT,
  academic_year INT NOT NULL DEFAULT 2026,
  principal_name VARCHAR(150) NOT NULL DEFAULT 'Carmen Gloria Valenzuela Soto',
  sostenedor VARCHAR(200) NOT NULL DEFAULT 'Corporación Municipal de Educación y Salud de San Bernardo',
  administrative_dependency VARCHAR(100) NOT NULL DEFAULT 'Municipal / SLEP Los Libertadores',
  primary_color VARCHAR(30) DEFAULT '#0f4c5c',
  secondary_color VARCHAR(30) DEFAULT '#0f172a',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. USUARIOS Y PERFILES (RBAC)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  run VARCHAR(20) UNIQUE NOT NULL, -- Formato RUN chileno con guión
  first_name VARCHAR(100) NOT NULL,
  last_name_paternal VARCHAR(100) NOT NULL,
  last_name_maternal VARCHAR(100),
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(50),
  avatar_url TEXT,
  role user_role NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PROGRAMAS Y CURSOS
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  category course_level_category NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_id UUID REFERENCES programs(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL, -- ej. '1° Básico', '8° Opción 4', 'Pre-Kínder'
  letter VARCHAR(10) DEFAULT 'A',
  category course_level_category NOT NULL,
  academic_year INT NOT NULL DEFAULT 2026,
  head_teacher_id UUID REFERENCES users(id) ON DELETE SET NULL,
  classroom VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. ESTUDIANTES Y APODERADOS
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  birth_date DATE NOT NULL,
  enrollment_status enrollment_status DEFAULT 'MATRICULADO',
  enrollment_date DATE DEFAULT CURRENT_DATE,
  address VARCHAR(255),
  health_info TEXT, -- Sensible: solo visible por profesionales autorizados
  pie_enrolled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE guardian_student_relationships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guardian_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  relationship_type VARCHAR(50) DEFAULT 'Apoderado Titular', -- 'Titular', 'Suplente'
  is_primary BOOLEAN DEFAULT TRUE,
  can_pickup BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(guardian_user_id, student_id)
);

-- 6. ASIGNATURAS Y DOCENTES
CREATE TABLE subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(150) NOT NULL,
  short_code VARCHAR(30),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES users(id) ON DELETE SET NULL,
  color VARCHAR(20) DEFAULT '#0f4c5c',
  description TEXT,
  hours_per_week INT DEFAULT 4,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. HORARIOS DE CLASES
CREATE TABLE schedules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 1 AND 5), -- 1=Lunes .. 5=Viernes
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  classroom VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. ASISTENCIA
CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status attendance_status NOT NULL DEFAULT 'PRESENTE',
  notes VARCHAR(255),
  recorded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, date)
);

-- 9. EVALUACIONES Y CALIFICACIONES (1.0 - 7.0 Escala Chilena)
CREATE TABLE evaluations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  evaluation_type evaluation_type NOT NULL,
  weight_percentage NUMERIC(5, 2) NOT NULL DEFAULT 100.00, -- Ponderación %
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE grades (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  evaluation_id UUID NOT NULL REFERENCES evaluations(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  score NUMERIC(3, 1) NOT NULL CHECK (score >= 1.0 AND score <= 7.0),
  feedback TEXT,
  graded_by UUID REFERENCES users(id),
  modified_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(evaluation_id, student_id)
);

CREATE TABLE grade_modifications_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  grade_id UUID NOT NULL REFERENCES grades(id) ON DELETE CASCADE,
  previous_score NUMERIC(3, 1),
  new_score NUMERIC(3, 1) NOT NULL,
  reason TEXT NOT NULL,
  changed_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. TAREAS Y ENTREGAS
CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  instructions TEXT NOT NULL,
  due_date TIMESTAMPTZ NOT NULL,
  file_attachment_url TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE assignment_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id UUID NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  submission_text TEXT,
  file_url TEXT,
  status assignment_status DEFAULT 'ENTREGADA',
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  score NUMERIC(3, 1) CHECK (score >= 1.0 AND score <= 7.0),
  teacher_feedback TEXT,
  graded_at TIMESTAMPTZ,
  UNIQUE(assignment_id, student_id)
);

-- 11. RECURSOS EDUCATIVOS Y BIBLIOTECA DIGITAL
CREATE TABLE educational_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID REFERENCES subjects(id) ON DELETE SET NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  category VARCHAR(50) NOT NULL, -- 'Guía', 'Video', 'Presentación', 'PDF', 'Enlace', 'Libro Digital'
  url TEXT NOT NULL,
  is_digital_library BOOLEAN DEFAULT FALSE,
  author VARCHAR(100),
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. COMUNICADOS Y LECTURAS
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  banner_image_url TEXT,
  attachment_url TEXT,
  author_id UUID REFERENCES users(id),
  target_audience VARCHAR(50) NOT NULL, -- 'TODOS', 'DOCENTES', 'APODERADOS', 'ESTUDIANTES', 'FUNCIONARIOS', 'CURSO_ESPECIFICO'
  target_course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  requires_confirmation BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE announcement_reads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  announcement_id UUID NOT NULL REFERENCES announcements(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  confirmed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(announcement_id, user_id)
);

-- 13. MENSAJERÍA INSTITUCIONAL INTERNA
CREATE TABLE message_threads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject VARCHAR(200) NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE message_participants (
  thread_id UUID REFERENCES message_threads(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (thread_id, user_id)
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  thread_id UUID NOT NULL REFERENCES message_threads(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  attachment_url TEXT,
  sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. REUNIONES Y ENTREVISTAS
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(200) NOT NULL,
  meeting_type meeting_type NOT NULL,
  date_time TIMESTAMPTZ NOT NULL,
  location VARCHAR(150) NOT NULL,
  organizer_id UUID REFERENCES users(id),
  student_id UUID REFERENCES students(id) ON DELETE SET NULL,
  course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  minutes_text TEXT, -- Acta de la reunión
  status VARCHAR(50) DEFAULT 'PROGRAMADA', -- 'PROGRAMADA', 'REALIZADA', 'CANCELADA'
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. PROGRAMA DE INTEGRACIÓN ESCOLAR (PIE) - ALTA CONFIDENCIALIDAD
CREATE TABLE pie_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  diagnosis_code VARCHAR(50) NOT NULL, -- ej. 'TEA', 'TDAH', 'TEL', 'FIL'
  diagnosis_description TEXT NOT NULL,
  paci_status VARCHAR(50) DEFAULT 'ACTIVO', -- Plan de Adecuación Curricular Individual
  educator_id UUID REFERENCES users(id),
  speech_therapist_id UUID REFERENCES users(id),
  psychologist_id UUID REFERENCES users(id),
  interventions_log JSONB DEFAULT '[]'::jsonb,
  observations TEXT,
  confidential_doc_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. CONVIVENCIA ESCOLAR (CONFIDENCIAL)
CREATE TABLE behavior_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  incident_date DATE NOT NULL,
  protocol_applied VARCHAR(100), -- ej. 'Ley Aula Segura', 'Prevención de Bullying'
  description TEXT NOT NULL,
  actions_taken TEXT NOT NULL,
  derivations TEXT, -- Derivación a redes de apoyo, salud o Cosam
  recorded_by UUID REFERENCES users(id),
  status VARCHAR(50) DEFAULT 'EN_SEGUIMIENTO',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. DOCUMENTOS INSTITUCIONALES (PEI, PME, RICE, ETC.)
CREATE TABLE institutional_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'INSTITUCIONAL', 'APODERADOS', 'ESTUDIANTES', 'FUNCIONARIOS', 'PIE', 'CONVIVENCIA'
  description TEXT,
  file_url TEXT NOT NULL,
  version VARCHAR(20) DEFAULT '2026.1',
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. CALENDARIO INSTITUCIONAL
CREATE TABLE calendar_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  category VARCHAR(50) NOT NULL, -- 'INSTITUCIONAL', 'EVALUACION', 'REUNION', 'FERIADO', 'FUNCIONARIOS'
  target_course_id UUID REFERENCES courses(id) ON DELETE SET NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 19. FORMULARIOS INSTITUCIONALES
CREATE TABLE custom_forms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  schema JSONB NOT NULL, -- Configuración de campos (texto, número, selección, archivo, firma)
  target_role user_role,
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE custom_form_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  form_id UUID NOT NULL REFERENCES custom_forms(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  answers JSONB NOT NULL,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 20. AUDITORÍA INSTITUCIONAL
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  module VARCHAR(100) NOT NULL,
  details JSONB,
  ip_address VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE school_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE guardian_student_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE pie_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE behavior_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper function to get current user role
CREATE OR REPLACE FUNCTION get_current_user_role()
RETURNS user_role AS $$
  SELECT role FROM users WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER;

-- Settings: everyone authenticated can read, only superadmin and admin can edit
CREATE POLICY "Public read school settings" ON school_settings FOR SELECT USING (true);
CREATE POLICY "Admin update school settings" ON school_settings FOR ALL USING (
  get_current_user_role() IN ('SUPERADMIN', 'ADMINISTRADOR')
);

-- Estudiantes: Un estudiante sólo se ve a sí mismo, un apoderado sólo a sus pupilos vinculados
CREATE POLICY "Student read own profile" ON students FOR SELECT USING (
  user_id = auth.uid() OR
  EXISTS (
    SELECT 1 FROM guardian_student_relationships 
    WHERE guardian_user_id = auth.uid() AND student_id = students.id
  ) OR
  get_current_user_role() IN ('SUPERADMIN', 'ADMINISTRADOR', 'DIRECTOR', 'UTP', 'DOCENTE', 'EDUCADOR_PARVULOS', 'EDUCADOR_DIFERENCIAL', 'PROFESIONAL_PIE', 'CONVIVENCIA_ESCOLAR')
);

-- Calificaciones: Los estudiantes y apoderados sólo ven sus propias notas
CREATE POLICY "View grades policy" ON grades FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM students s 
    WHERE s.id = grades.student_id AND (
      s.user_id = auth.uid() OR 
      EXISTS (
        SELECT 1 FROM guardian_student_relationships gsr 
        WHERE gsr.guardian_user_id = auth.uid() AND gsr.student_id = s.id
      )
    )
  ) OR
  get_current_user_role() IN ('SUPERADMIN', 'ADMINISTRADOR', 'DIRECTOR', 'UTP', 'DOCENTE', 'EDUCADOR_DIFERENCIAL')
);

-- PIE: Solo equipo PIE, UTP y Dirección
CREATE POLICY "PIE sensitive access" ON pie_records FOR ALL USING (
  get_current_user_role() IN ('SUPERADMIN', 'DIRECTOR', 'UTP', 'EDUCADOR_DIFERENCIAL', 'PROFESIONAL_PIE')
);

-- Convivencia: Solo encargados autorizados
CREATE POLICY "Convivencia sensitive access" ON behavior_records FOR ALL USING (
  get_current_user_role() IN ('SUPERADMIN', 'DIRECTOR', 'CONVIVENCIA_ESCOLAR')
);

-- ==============================================================================
-- FIN SCHEMA SQL
-- ==============================================================================
