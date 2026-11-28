# Plan de Calidad: Calculador de Notas

## 1. Política de calidad
Entregamos software mantenible, probado y documentado.

## 2. Objetivos medibles
- O1: Cobertura de ramas ≥ 80 % al final del taller.
- O2: 0 advertencias de ESLint en la rama main.
- O3: Todo cambio entra por Pull Request revisado.

## 3. Estrategias
- Análisis estático automático (ESLint + SonarQube for IDE).
- Pruebas automatizadas con Jest en cada commit.
- Revisión por pares antes de integrar.

## 4. Roles y responsabilidades
| Rol | Responsabilidad |
|---|---|
| Líder de calidad (QA) | Define estándares, checklists y audita el proceso |
| Desarrollador | Escribe código y pruebas unitarias |
| Tester (QC) | Diseña y ejecuta casos de prueba, reporta defectos |
| Revisor | Inspecciona Pull Requests |
| Product Owner / Cliente | Acepta el producto |

## 5. Clasificación de actividades QA vs. QC
Actividad	¿QA o QC?	Justificación
Definir el estándar de código	QA	Previene defectos al guiar el proceso de desarrollo.
Ejecutar npm test	QC	Detecta defectos en el funcionamiento del producto.
Capacitar al equipo en revisión de código	QA	Mejora las habilidades del equipo y previene errores.
Ejecutar npm run lint	QC	Detecta problemas de calidad y estilo en el código.
Auditar si se cumple el flujo de Pull Requests	QA	Verifica que el proceso establecido se esté cumpliendo.

## 