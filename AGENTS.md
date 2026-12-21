# LuminaOfSol Ecosystem - Agent Guidelines & Protocols

This file contains custom instructions, standards, and checklists for the development and maintenance of the LuminaOfSol Ecosystem.

---

## 🛡️ Instrucción Operativa Determinista (Jhoana Paola Cabana Herrera · NIT 1042422227-1)

1. **Etapa y Etiquetado Obligatorio** — En toda respuesta, reporte o salida del sistema se debe separar explícitamente:
   - `[REAL / VERIFICADO]`: Datos o movimientos con respaldo real externo, clave activa verificable, acuse oficial o radicado real de entidad.
   - `[PLANTILLA / SIMULADO]`: Valores de prueba, borradores locales, hashes de ejemplo (como `e3b0c4...` o folios de demostración) o respuestas de pre-validación interna. Nunca presentarlos como trámites cerrados ante entidades.
   - `[PENDIENTE EXTERNO]`: Todo paso que requiera certificado digital real (`.p12`/`.pfx`), radicado oficial en portal institucional o ejecución externa fuera del navegador.

2. **Aislamiento de Alcance, Cero Deuda y Cero Autollenado**
   - LuminaOfSol S.A.S. Unipersonal (NIT `1042422227-1`, Matrícula `0440-332709`, CIIU `6201 / 6202 / 7490`) opera bajo cero préstamos, cero hipotecas y separación estricta de patrimonio o asuntos familiares/hereditarios.
   - Prohibido cruzar o asumir servicios agrícolas (café/cacao), registros INVIMA o exportación física de mercancía sin soporte verificable.
   - Todo dato generado por IA o NLP queda clasificado como `patron_no_validado`; nunca rellenar campos técnicos o fiscales faltantes a ciegas.

3. **Regla Real de Entidades y Seguridad**
   - Un archivo JSON, un cálculo local de CUFE o un cambio en el código **NO** radica ni aprueba ningún trámite oficial.
   - Todo envío ante DIAN (`vpfe-hab.dian.gov.co` / `vpfe.dian.gov.co`), Cámara de Comercio, Carpeta Ciudadana (`and.gov.co`), bancos o demás entidades solo cuenta como `[REAL / VERIFICADO]` cuando exista firma X.509 real (`.p12`/`.pfx`) y un número de radicado oficial o `ZipKey` / acuse verificable emitido por la entidad.

4. **Separación de Capas y Contrato Agnóstico de IA**
   - **LuminaX Matriz (Colombia)**: Custodia cumplimiento local (DIAN, RUT, Cámara de Comercio, ANM/RUCOM), certificados `.p12` y datos tributarios completos. Exporta hacia **Nexus-Core** únicamente paquetes mínimos sanitizados (`SecureEvidencePackage`: `evidenceId`, `correlationId`, `authority`, `documentHash` SHA-256, `status`) sin llaves privadas ni PII fiscal.
   - **Principio Lumina AI**: Gemini (`@google/genai`) es el motor principal nativo conectado mediante contrato agnóstico (`AIProvider`). La IA es un asistente y **nunca** la fuente de verdad; la fuente de verdad documental, contable y técnica reside exclusivamente en el **Evidence Registry**, el **Libro Mayor PUC** y el **Validador Determinista**.

---

## 📋 Checklist de Manejo de Lockfiles (Bun, npm, Yarn)

1. **No editar manualmente el lockfile**
   - `bun.lock`, `package-lock.json` o `yarn.lock` deben generarse automáticamente.

2. **Versionar siempre el lockfile en el repositorio**
   - Súbelo junto con `package-lock.json` para asegurar consistencia entre entornos.

3. **Regenerar cuando haya errores o cambios en dependencias**
   - Eliminar `node_modules` y el lockfile.
   - Ejecutar instalación limpia:
     ```bash
     npm install
     ```

4. **Validar entorno limpio antes de continuar**
   - Correr el proyecto localmente.
   - Verificar con TypeScript:
     ```bash
     npm run lint
     ```

5. **Automatizar en CI/CD**
   - Configurar pipeline para reinstalar desde cero.
   - Validar que el lockfile esté sincronizado antes de desplegar.

---

## ⚙️ Protocolo de Estabilidad y Seguridad (LuminaOfSol Core)

- **Aislamiento de Flujos**: Mantener los entornos `00_sandbox/`, `02_procesado_nlp/` y `04_salidas_operativas/` aislados bajo el contrato `registro-estandar.v1`.
- **Procesamiento Efímero**: No almacenar credenciales ajenas ni herencias personales. Operaciones orientadas 100% a la marca unipersonal S.A.S.
- **Modo Local-Only (Environment Isolation)**: Cuando esté activo, bloquear consultas externas de mercado y búsquedas web.
