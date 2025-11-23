# ⚡ Referencia Rápida - Comandos Git y Estructura

## 🚀 Comandos Más Usados

\`\`\`bash
# Crear nueva rama feature
git checkout develop
git pull origin develop
git checkout -b feature/nombre-feature

# Trabajar y hacer commits
git add archivo.tsx
git commit -m "feat(scope): description"

# Subir cambios
git push origin feature/nombre-feature

# Mergear localmente
git checkout develop
git pull origin develop
git merge feature/nombre-feature --no-ff
git push origin develop

# Ver estado
git status
git log --oneline

# Limpiar ramas
git branch -d feature/nombre-feature
git push origin --delete feature/nombre-feature
\`\`\`

## 📁 Estructura de Carpetas

\`\`\`
portfolio-react/
├── src/
│   ├── components/        # Componentes React
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/                # Imágenes y assets
├── scrum/                 # Documentación Scrum
│   ├── dailies.md
│   ├── retrospective.md
│   └── git-workflow.md
├── README.md
├── IMPLEMENTACION.md
├── REFERENCIA_RAPIDA.md
├── .gitignore
├── package.json
├── tsconfig.json
└── vite.config.ts
\`\`\`

## 🎨 Colores del Diseño

\`\`\`css
--background: #0a0e27;              /* Fondo principal */
--background-secondary: #111829;    /* Fondo secundario */
--foreground: #e8eef5;              /* Texto principal */
--accent-primary: #00d9ff;          /* Cyan (botones, links) */
--accent-secondary: #7c3aed;        /* Púrpura (gradientes) */
--accent-tertiary: #ec4899;         /* Rosa (detalles) */
--text-muted: #a0aec0;              /* Texto tenue */
--border: #1e293b;                  /* Bordes */
\`\`\`

## 📋 Historias de Usuario

| ID | Historia | Prioridad | Puntos | Estado |
|----|----------|-----------|--------|--------|
| US01 | Header responsivo | Alta | 3 | ✅ |
| US02 | Hero section | Alta | 5 | ✅ |
| US03 | About section | Media | 3 | ✅ |
| US04 | Projects gallery | Alta | 8 | ✅ |
| US05 | Skills display | Media | 3 | ✅ |
| US06 | Contact form | Alta | 3 | ✅ |
| US07 | Footer | Baja | 1 | ✅ |
| US08 | Responsive design | Alta | 8 | ✅ |
| US09 | Animations | Baja | 2 | ✅ |

## 🔀 Ramas Principales

\`\`\`
main (producción)
  ↓
develop (integración)
  ↓
feature/header
feature/hero
feature/about
feature/projects
feature/skills
feature/contact
feature/footer
\`\`\`

## 📝 Convención de Commits

- **feat**: Nueva funcionalidad
- **fix**: Arreglo de bug
- **docs**: Documentación
- **style**: Estilos CSS
- **refactor**: Refactorización
- **chore**: Dependencias/configuración

Ejemplo: \`feat(header): add mobile menu navigation\`

## 🧪 Testing

\`\`\`bash
npm run dev          # Desarrollo
npm run build        # Build producción
npm run preview      # Preview del build
npm run lint         # Verificar código
\`\`\`

## 🎯 Daily Checklist

- [ ] Revisar tareas del día
- [ ] Crear rama feature si es nueva tarea
- [ ] Hacer commits atómicos
- [ ] Push a remoto
- [ ] Crear PR si está lista
- [ ] Mergear después de revisar
- [ ] Documentar en dailies.md

## 🚨 Errores Comunes

| Error | Solución |
|-------|----------|
| "Branch develop not found" | \`git checkout -b develop\` |
| "Cannot push" | \`git pull origin [rama]\` primero |
| Conflictos al mergear | Resolver conflictos, add, commit |
| Perdí cambios | \`git reflog\` para recuperar |
| Commit en rama equivocada | \`git reset HEAD~1\`, cambiar rama, commit de nuevo |

## 📚 Recursos

- [Git Documentation](https://git-scm.com/doc)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)

---

**Última actualización**: Diciembre 2024
**Versión**: 1.0.0
**Sprint**: 14 días - Metodología Scrum
\`\`\`
