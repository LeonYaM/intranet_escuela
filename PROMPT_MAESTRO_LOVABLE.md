# Prompt Maestro Optimizado para Lovable & Supabase
## Intranet Educativa Escuela Nuevo Porvenir (Chile v2.0)

> Este archivo contiene las instrucciones maestras de arquitectura y especificación técnica para desplegar o sincronizar la aplicación en **Lovable**, **Supabase** y **Vite**.

---

### Resumen del Proyecto

* **Nombre de la Aplicación:** Intranet Educativa Escuela Nuevo Porvenir
* **País y Contexto:** Chile (RBD 12345-6, San Bernardo, Región Metropolitana)
* **Stack Tecnológico:**
  * **Frontend:** React 18, TypeScript, Tailwind CSS, Lucide React
  * **Backend / Base de Datos:** Supabase (PostgreSQL, Row Level Security, Auth, Storage)
  * **Paleta Institucional:**
    * Azul Petróleo: `#0f4c5c` / `#0a3642`
    * Azul Marino Oscuro: `#0f172a` / `#1e293b`
    * Grafito / Slate: `#334155` / `#64748b`
    * Superficie Clara: `#f8fafc` / `#f1f5f9`
    * Blanco Puro: `#ffffff`

---

### Estructura de Roles (RBAC) y Accesos

| Código de Rol | Perfil Escolar | Nivel de Acceso y Funcionalidad |
|---|---|---|
| `SUPERADMIN` | Superadministrador TI | Control total del sistema, auditoría, parámetros y seguridad. |
| `ADMINISTRADOR` | Administrador Institucional | Gestión de usuarios, matrícula, cursos y configuración. |
| `DIRECTOR` | Directora | Dashboard ejecutivo, indicadores KPI, alertas, circulares. |
| `UTP` | Jefe Unidad Técnico Pedagógica | Planes de estudio, coberturas curriculares, evaluaciones. |
| `DOCENTE` | Docente de Aula | Gestión de cursos, asignaturas, asistencia, notas y tareas. |
| `EDUCADOR_PARVULOS` | Educadora de Párvulos | Pre-Kínder y Kínder, informes pedagógicos parvularios. |
| `EDUCADOR_DIFERENCIAL` | Educadora Diferencial | Fichas PIE, diagnósticos NEE, adecuaciones PACI, sesiones. |
| `PROFESIONAL_PIE` | Fonoaudiólogo / Psicólogo PIE | Intervenciones multidisciplinarias con reserva de confidencialidad. |
| `CONVIVENCIA_ESCOLAR` | Encargada Convivencia | Protocolos RICE, Ley Aula Segura, mediación formativa. |
| `ASISTENTE_EDUCACION` | Asistente de la Educación | Comunidad de funcionarios, avisos internos y solicitudes. |
| `PROFESIONAL_APOYO` | Psicóloga / Trabajadora Social | Derivaciones a redes de salud, apoyo psicosocial. |
| `APODERADO` | Apoderado Titular | **Exclusivamente sus pupilos**. Selector interactivo entre hijos (ej: María en 4° Básico y Pedro en 7° Básico). |
| `ESTUDIANTE` | Estudiante | Su horario, sus notas (escala 1.0 a 7.0), tareas y material. |

---

### Módulos Principales Implementados

1. **Identidad Institucional Configurable:** Nombre, RBD, teléfono, correo, director/a, sostenedor, dependencia administrativa.
2. **Estructura Académica Separada:**
   * Educación Parvularia: Pre-Kínder A, Kínder A.
   * Educación Básica: 1° a 8° Básico (1 curso por nivel).
   * Taller Laboral: Taller Laboral 1.
   * **Programa Opción 4:** 1° a 8° Opción 4 (completamente separado de básica regular).
3. **Libro de Clases Digital (Notas 1.0 a 7.0):** Ponderación, historial de modificaciones y retroalimentación pedagógica.
4. **Control Diario de Asistencia:** Presente, Ausente, Atrasado, Justificado con cálculo porcentual automático (meta 85% MINEDUC).
5. **Tareas y Trabajos:** Subida de archivos, instrucciones y revisión con estado (Pendiente, Entregada, Revisada).
6. **Comunicados con Confirmación de Lectura:** Firma electrónica y métricas de recepción por audiencia.
7. **Módulo PIE Confidencial:** Diagnósticos clínicos (TEA, TDAH, TEL), acuerdos PACI, sesiones y bloqueo estricto a roles no autorizados.
8. **Convivencia Escolar:** Bitácora de mediación formativa conforme al Reglamento Interno (RICE).
9. **Asistente Educativo IA:** Consultas de normativa escolar (Decreto 67, RICE, PEI) con resguardo ético de datos sensibles.
10. **Reportes y Auditoría:** Exportación en CSV e impresión en PDF de nóminas, notas y asistencias.
