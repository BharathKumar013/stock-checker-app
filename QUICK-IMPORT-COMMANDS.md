# 🚀 Quick Import Commands - GitHub

## 📋 Prerequisites
- Git installed: [git-scm.com](https://git-scm.com/download/win)
- GitHub account (you already have this)

## 🎯 Step-by-Step Commands

### 1. Configure Git (First Time Only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 2. Initialize Repository
```bash
cd F:\web
git init
git add .
git commit -m "Initial commit: Stock Checker App with admin registration"
```

### 3. Create GitHub Repository
- Go to [github.com](https://github.com)
- Click "+" → "New repository"
- Name: `stock-checker-app`
- Make it **Public**
- **Don't** initialize with README
- Click "Create repository"

### 4. Connect and Push
```bash
git remote add origin https://github.com/YOUR_USERNAME/stock-checker-app.git
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages
- Go to repository → Settings → Pages
- Source: "Deploy from a branch"
- Branch: "main"
- Folder: "/ (root)"
- Click "Save"

## 🌐 Your App URLs
- **GitHub Pages**: `https://YOUR_USERNAME.github.io/stock-checker-app`
- **Repository**: `https://github.com/YOUR_USERNAME/stock-checker-app`

## 🔄 Future Updates
```bash
git add .
git commit -m "Description of changes"
git push
```

## 🎉 Success!
Your Stock Checker App is now live and accessible from anywhere!
