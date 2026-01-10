# Step 1: Prerequisites Installation

## ⚠️ Required Before Starting Angular Development

### 1. Install Node.js (Required)

**Download:**
- Go to: https://nodejs.org/
- Download the **LTS version** (Long Term Support)
- Current LTS: v20.x or v22.x

**Installation Steps:**
1. Run the downloaded installer
2. Accept the license agreement
3. Keep default installation path: `C:\Program Files\nodejs\`
4. ✅ Check "Automatically install necessary tools" (includes npm)
5. Click "Install"
6. Restart your terminal/PowerShell after installation

**Verify Installation:**
```powershell
# Open a NEW PowerShell window and run:
node --version
# Should show: v20.x.x or v22.x.x

npm --version
# Should show: v10.x.x
```

---

### 2. Install Angular CLI (Required)

**After Node.js is installed:**
```powershell
# Install Angular CLI globally
npm install -g @angular/cli@latest

# Verify installation
ng version
# Should show Angular CLI version
```

---

### 3. Install Git (Optional but Recommended)

**Download:**
- Go to: https://git-scm.com/download/win
- Download and install

---

## ✅ Once Prerequisites are Installed

**Come back and let me know, then I'll proceed with:**

1. ✅ Create Angular workspace
2. ✅ Add ESLint + Prettier
3. ✅ Setup global styles (spacing, typography, breakpoints)
4. ✅ Create environment files
5. ✅ Enforce coding standards

---

## 🎯 What We'll Create (Step 1)

```
inventory-management-ui/
├── .eslintrc.json              # Linting rules
├── .prettierrc                 # Code formatting
├── angular.json                # Angular config
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── src/
│   ├── app/
│   │   ├── app.component.ts
│   │   ├── app.module.ts
│   │   └── app-routing.module.ts
│   ├── assets/
│   │   └── styles/
│   │       ├── _variables.scss     # Design tokens
│   │       ├── _spacing.scss       # 4/8/12/16/24/32
│   │       ├── _typography.scss    # Font system
│   │       └── _breakpoints.scss   # Responsive
│   ├── environments/
│   │   ├── environment.ts          # Dev config
│   │   └── environment.prod.ts     # Prod config
│   └── styles.scss                 # Global styles
└── README.md
```

---

## 📋 Standards We'll Enforce

### Code Quality Rules:
- ✅ No business logic in components
- ✅ No direct HttpClient calls from components
- ✅ No feature-to-feature imports (only shared/core)
- ✅ ESLint fails CI on errors
- ✅ Prettier auto-formats on save
- ✅ Consistent spacing scale
- ✅ Mobile-first breakpoints

---

## ⏱️ Time Estimate

- Node.js installation: 5 minutes
- Angular CLI installation: 2 minutes
- Angular project creation: 3 minutes
- Standards setup: 5 minutes
- **Total: ~15 minutes**

---

## 🚀 Next Steps

**Please install:**
1. Node.js from https://nodejs.org/
2. Run `npm install -g @angular/cli@latest`
3. Let me know when done, and I'll continue with the workspace creation!

---

**Current Status:** ⏳ Waiting for Node.js and Angular CLI installation
