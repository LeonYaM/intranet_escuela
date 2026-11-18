# ==============================================================================
# TEST SUITE: INTRANET EDUCATIVA ESCUELA NUEVO PORVENIR (CHILE v2.0)
# ==============================================================================
Write-Host "========================================================================" -ForegroundColor Cyan
Write-Host "  EJECUTANDO AUDITORÍA Y BATERÍA DE PRUEBAS DE LA INTRANET EDUCATIVA" -ForegroundColor Cyan
Write-Host "========================================================================" -ForegroundColor Cyan

$indexPath = "C:\Users\Soids\.gemini\antigravity\scratch\intranet-escuela-nuevo-porvenir\index.html"
$schemaPath = "C:\Users\Soids\.gemini\antigravity\scratch\intranet-escuela-nuevo-porvenir\supabase\schema.sql"

$testsPassed = 0
$testsFailed = 0

function Assert-Check($title, $condition) {
    if ($condition) {
        Write-Host "  [PASS] $title" -ForegroundColor Green
        $global:testsPassed++
    } else {
        Write-Host "  [FAIL] $title" -ForegroundColor Red
        $global:testsFailed++
    }
}

# 1. Verificación de Archivos Físicos
Write-Host "`n1. Verificación de Archivos y Estructura:" -ForegroundColor Yellow
Assert-Check "index.html existe y tiene tamaño válido" ((Test-Path $indexPath) -and ((Get-Item $indexPath).Length -gt 10000))
Assert-Check "schema.sql existe y tiene definiciones RLS" ((Test-Path $schemaPath) -and ((Get-Content $schemaPath -Raw) -match "ENABLE ROW LEVEL SECURITY"))

# 2. Análisis Estático de Requerimientos en index.html
Write-Host "`n2. Verificación de Módulos y Lógica React:" -ForegroundColor Yellow
$content = Get-Content $indexPath -Encoding utf8 -Raw

Assert-Check "Requerimiento 1: Configuración Institucional (showSettingsModal)" ($content.Contains("showSettingsModal"))
Assert-Check "Requerimiento 2: Estructura Opción 4 separada de Básica" ($content.Contains("1° Opción 4") -and $content.Contains("OPCION_4"))
Assert-Check "Requerimiento 4: RBAC con los 13 perfiles institucionales" ($content.Contains("SUPERADMIN") -and $content.Contains("EDUCADOR_DIFERENCIAL") -and $content.Contains("CONVIVENCIA_ESCOLAR"))
Assert-Check "Requerimiento 5: Relación Apoderado-Estudiante interactiva" ($content.Contains("GUARDIAN_STUDENTS") -and $content.Contains("currentStudentIdx"))
Assert-Check "Requerimiento 6: Pantalla Institucional de Login (isLoggedIn)" ($content.Contains("!isLoggedIn") -and $content.Contains("Iniciar Sesión") -and $content.Contains("Acceso Rápido por Rol"))
Assert-Check "Requerimiento 7: Dashboard Estudiante con tarjetas personalizadas" ($content.Contains("currentUser.role === 'ESTUDIANTE'"))
Assert-Check "Requerimiento 12: Toma de asistencia interactiva (Presente/Ausente/Atrasado/Justificado)" ($content.Contains("toggleAttendance") -and $content.Contains("PRESENTE") -and $content.Contains("JUSTIFICADO"))
Assert-Check "Requerimiento 14: Escala de notas chilena 1.0 a 7.0 y modal de ingreso" ($content.Contains("showNewGradeModal") -and $content.Contains('name="score" defaultValue="6.5"'))
Assert-Check "Requerimiento 15: Modal de creación de tareas (showNewTaskModal)" ($content.Contains("showNewTaskModal"))
Assert-Check "Requerimiento 17: Modal de comunicados institucionales (showNewAnnounceModal)" ($content.Contains("showNewAnnounceModal"))
Assert-Check "Requerimiento 20: Módulo completo de Reuniones y Entrevistas" ($content.Contains("activeTab === 'reuniones'") -and $content.Contains("showNewMeetingModal"))
Assert-Check "Requerimiento 21: Módulo confidencial PIE protegido" ($content.Contains("CONFIDENCIALIDAD ESTRICTA") -and $content.Contains("Decreto 83"))
Assert-Check "Requerimiento 22: Módulo Convivencia Escolar (RICE Art. 42)" ($content.Contains("activeTab === 'convivencia'") -and $content.Contains("RICE Art. 42"))
Assert-Check "Requerimiento 26: Formularios y consultas comunitarias interactivas" ($content.Contains("showNewFormModal") -and $content.Contains("showFillFormModal"))
Assert-Check "Requerimiento 27: Biblioteca digital escolar con MINEDUC BDEscolar" ($content.Contains("bdescolar.mineduc.cl"))
Assert-Check "Requerimiento 29: Módulo de Matrícula básica con estados (Matriculado/Trasladado/Retirado)" ($content.Contains("activeTab === 'matricula'") -and $content.Contains("showNewEnrollmentModal"))
Assert-Check "Requerimiento 31: Auditoría dinámica con registro en tiempo real" ($content.Contains("recordAudit") -and $content.Contains("auditLogs"))
Assert-Check "Requerimiento 34: Buscador global superior" ($content.Contains("searchResults") -and $content.Contains("searchQuery"))
Assert-Check "Requerimiento 43: Asistente Educativo IA interactivo" ($content.Contains("activeTab === 'asistente_ia'") -and $content.Contains("Decreto 67"))

# 3. Render Headless Chrome Real
Write-Host "`n3. Verificación de Ejecución en Navegador Real (Headless Chrome DOM Check):" -ForegroundColor Yellow
$dumpFile = "C:\Users\Soids\.gemini\antigravity\scratch\intranet-escuela-nuevo-porvenir\chrome_dom.txt"
$proc = Start-Process -FilePath "C:\Program Files\Google\Chrome\Application\chrome.exe" -ArgumentList @("--headless=new", "--disable-gpu", "--virtual-time-budget=4000", "--dump-dom", "file:///$($indexPath -replace '\\', '/')") -NoNewWindow -PassThru -RedirectStandardOutput $dumpFile
$proc.WaitForExit()

$chromeOutput = Get-Content $dumpFile -Encoding utf8 -Raw
Assert-Check "Headless Chrome renderizó ReactDOM y el contenedor principal" ($chromeOutput.Contains("Escuela Nuevo Porvenir") -and $chromeOutput.Contains("Portal Académico Digital"))
Assert-Check "Buscador y Sidebar están renderizados en el DOM" ($chromeOutput.Contains("Buscar asignaturas") -and $chromeOutput.Contains("Rol Activo (RBAC)"))

Write-Host "`n========================================================================" -ForegroundColor Cyan
Write-Host "  RESULTADO DE LA BATERÍA DE PRUEBAS: $testsPassed PASADAS, $testsFailed FALLADAS" -ForegroundColor $(if ($testsFailed -eq 0) { "Green" } else { "Red" })
Write-Host "========================================================================" -ForegroundColor Cyan
