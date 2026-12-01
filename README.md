# Cypress Proof of Concept (PoC)

Este repositorio contiene una Prueba de Concepto (PoC) de automatización de pruebas utilizando **Cypress**. Su objetivo principal es demostrar buenas prácticas, estructura de código y estrategias de pruebas automatizadas (End-to-End / Componentes) para aplicaciones web.

---

## Tabla de Contenidos

- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Ejecución de Pruebas](#ejecución-de-pruebas)
- [CI/CD - GitHub Actions](#cicd---github-actions)
- [Autor](#autor)

---

## Requisitos Previos

Asegúrate de tener instalado en tu entorno local:

- **Node.js** (versión 18.x o superior recomendada)
- **npm**

---

## Instalación

1. Clona este repositorio:

   ```bash
   git clone https://github.com/Qa-OscarSalasMaluff/cypress-poc.git
   cd cypress-poc
   ```

2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```

---

## Estructura del Proyecto

La estructura de directorios sigue las recomendaciones estándar de Cypress:

```text
cypress-poc/
├── .github/
│   └── workflows/
│       └── cypress.yml       # Pipeline de GitHub Actions
├── cypress/
│   ├── e2e/                  # Tests End-to-End
│   ├── fixtures/             # Datos de prueba
│   ├── pages/                # Page Object Model
│   └── support/              # Configuración y comandos
├── docs/                     # Documentación de test cases
├── cypress.config.js
├── eslint.config.js
├── package.json
├── package-lock.json
├── CHANGELOG.md
└── README.md
```

---

## Ejecución de Pruebas

Puedes ejecutar las pruebas de las siguientes maneras:

### 1. Modo Interactivo (Cypress Test Runner)

Ideal para el desarrollo y depuración de pruebas con interfaz gráfica:

```bash
npx cypress open
```

### 2. Modo Headless (Línea de comandos)

Ideal para ejecución rápida o integración en pipelines de CI/CD:

```bash
npx cypress run
```

### 3. Ejecutar un archivo o navegador específico

- **Ejecutar un archivo de prueba en particular:**
  ```bash
  npx cypress run --spec "cypress/e2e/login/login.cy.js"
  ```
- **Ejecutar utilizando un navegador específico (ej. Chrome):**
  ```bash
  npx cypress run --browser chrome
  ```

---

## CI/CD - GitHub Actions

Este proyecto cuenta con integración continua (CI) mediante **GitHub Actions**, permitiendo ejecutar automáticamente las pruebas automatizadas cada vez que se realiza un `push` o se abre un Pull Request.

### Pipeline Workflow

El pipeline está definido en:

```text
.github/workflows/cypress.yml
```

### Etapas de ejecución

El workflow realiza las siguientes tareas:

1. **Checkout Repository:** descarga el código fuente del repositorio.
2. **Setup Node.js:** configura el entorno de ejecución de Node.js.
3. **Install Dependencies:** instala las dependencias utilizando `npm ci`.
4. **Run ESLint:** ejecuta el análisis estático para verificar la calidad del código.
5. **Run Cypress Tests:** ejecuta la suite de pruebas E2E en modo headless utilizando Chrome.
6. **Upload Screenshots:** almacena las capturas de pantalla cuando ocurre un error durante la ejecución.

### Triggers

El pipeline se ejecuta automáticamente ante los siguientes eventos:

- `push`: cuando se suben cambios al repositorio.
- `pull_request`: cuando se crea o actualiza un Pull Request.

### Execution Results

Los resultados de cada ejecución pueden consultarse desde la pestaña **Actions** del repositorio de GitHub.

Desde allí es posible visualizar:

- Estado de ejecución del pipeline.
- Resultado de cada etapa.
- Logs de ejecución.
- Capturas de pantalla de pruebas fallidas, cuando estén disponibles.

## Autor

Desarrollado por **Oscar Salas Maluff** ([@Qa-OscarSalasMaluff](https://github.com/Qa-OscarSalasMaluff)).
