# Git Workflow - Guía Paso a Paso

## 🔧 Setup Inicial (Día 1)

\`\`\`bash
# 1. Crear proyecto React con Vite
npm create vite@latest portfolio-react -- --template react-ts

# 2. Navegar al proyecto
cd portfolio-react

# 3. Instalar dependencias
npm install
npm install -D tailwindcss postcss autoprefixer
npm install react-icons framer-motion axios
npx tailwindcss init -p

# 4. Inicializar Git
git init
git add .
git commit -m "chore: initial project setup with Vite and TypeScript"

# 5. Crear rama main
git branch -M main

# 6. Agregar repositorio remoto
git remote add origin https://github.com/RosaTorrez/portfolio-react.git

# 7. Push a main
git push -u origin main
\`\`\`

## 🌿 Crear Ramas de Trabajo

\`\`\`bash
# Crear rama develop
git checkout -b develop
git push -u origin develop

# Ahora crear ramas feature
git checkout -b feature/header
git checkout -b feature/hero
git checkout -b feature/about
git checkout -b feature/projects
git checkout -b feature/skills
git checkout -b feature/contact
git checkout -b feature/footer
\`\`\`

## 📝 Flujo de Trabajo por Feature (Ejemplo: Header)

### 1. Crear rama feature
\`\`\`bash
git checkout develop
git pull origin develop
git checkout -b feature/header
\`\`\`

### 2. Trabajar localmente
\`\`\`bash
# Editar archivos
# Por ejemplo: crear src/components/Header.tsx
\`\`\`

### 3. Commits atomizados
\`\`\`bash
# Commit 1: Estructura básica
git add src/components/Header.tsx
git commit -m "feat(header): create header component structure"

# Commit 2: Estilos
git add src/components/Header.tsx
git commit -m "style(header): add responsive styling with Tailwind"

# Commit 3: Funcionalidad móvil
git add src/components/Header.tsx
git commit -m "feat(header): implement mobile hamburger menu"
\`\`\`

### 4. Push a remoto
\`\`\`bash
git push origin feature/header
\`\`\`

### 5. Crear Pull Request (desde GitHub)
- Ir a GitHub > Pull Requests > New PR
- Seleccionar base: develop, compare: feature/header
- Describir cambios
- Crear PR

### 6. Merge (después de revisar)
\`\`\`bash
# Option 1: Merge desde GitHub (recomendado)
# Hacer clic en "Merge pull request"

# Option 2: Merge local
git checkout develop
git pull origin develop
git merge feature/header --no-ff
git push origin develop

# Option 3: Squash merge (limpia historia)
git merge --squash feature/header
git commit -m "feat: add header component with responsive navigation"
\`\`\`

### 7. Limpiar rama local
\`\`\`bash
git branch -d feature/header
git push origin --delete feature/header
\`\`\`

## 📋 Convención de Commits

Formato: `type(scope): description`

### Tipos
- **feat**: Nueva funcionalidad
- **fix**: Arreglo de bug
- **docs**: Cambios en documentación
- **style**: Cambios de formato, sin cambiar lógica
- **refactor**: Refactorizar código sin cambiar funcionalidad
- **perf**: Mejoras de performance
- **chore**: Cambios en dependencias, config, etc.

### Ejemplos
\`\`\`bash
git commit -m "feat(header): implement responsive navigation"
git commit -m "fix(hero): correct scroll animation timing"
git commit -m "style(projects): improve card hover effects"
git commit -m "docs(readme): add installation instructions"
git commit -m "refactor(skills): extract progress bar component"
git commit -m "chore(deps): update React to 18.3"
\`\`\`

## 📊 Ver Historial

\`\`\`bash
# Log simple
git log --oneline

# Log con ramas
git log --all --graph --oneline --decorate

# Ver cambios específicos
git show <commit-hash>

# Diferencias entre ramas
git diff develop..feature/header
\`\`\`

## 🔄 Resolver Conflictos

\`\`\`bash
# 1. Intentar merge
git merge feature/header

# 2. Si hay conflictos, ver estado
git status

# 3. Resolver conflictos en el editor
# Buscar: <<<<<<< HEAD, =======, >>>>>>>

# 4. Marcar como resuelto
git add <archivo-resuelto>

# 5. Completar merge
git commit -m "Merge feature/header into develop"
\`\`\`

## 🚀 Flujo Completo de Sprint

\`\`\`bash
# Día 1: Setup
git init && git commit -m "chore: init" && git push -u origin main

# Día 2-3: Feature 1
git checkout -b feature/header
# ... trabajar ...
git push origin feature/header
# ... crear y mergear PR ...

# Día 4-5: Feature 2
git checkout develop && git pull
git checkout -b feature/hero
# ... trabajar ...
git push origin feature/hero
# ... crear y mergear PR ...

# Repitir para cada feature

# Final: Deploy
git checkout main && git pull
git merge develop --no-ff
git push origin main
\`\`\`

## 💡 Tips Útiles

\`\`\`bash
# Ver rama actual
git branch

# Cambiar de rama
git checkout <nombre-rama>

# Crear y cambiar en uno
git checkout -b <nombre-rama>

# Ver estado
git status

# Descartar cambios locales
git checkout -- <archivo>

# Revertir commit (crea nuevo commit)
git revert <commit-hash>

# Resetear a commit anterior (peligroso)
git reset --hard <commit-hash>

# Stash (guardar cambios temporales)
git stash
git stash pop
