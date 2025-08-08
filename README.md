# Stock Checker App

A modern, responsive Single Page Application for stock management with admin authentication and guest access.

## ✨ Features

- 🏠 **Home Page** - Welcome landing page with navigation to stock and admin areas
- 📊 **Stock Management** - View, add, edit, and delete stock items
- 🔐 **Admin Authentication** - Secure admin login with role-based access
- 👥 **Guest Access** - View-only access for guests (no editing capabilities)
- 📈 **Dashboard** - Admin dashboard with statistics and quick actions
- 🎨 **Modern UI** - Beautiful gradients, animations, and responsive design
- 📱 **Mobile-Friendly** - Fully responsive design for all devices
- 💾 **Data Persistence** - Local storage for stock data and user sessions
- 📄 **Export Functionality** - Export stock data to CSV format
- 🔔 **Notifications** - Toast notifications for user feedback

## 🌐 Hosting Options

### Option 1: GitHub Pages (Free & Easy)

1. **Create a GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/stock-checker-app.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

3. **Access your app**: `https://yourusername.github.io/stock-checker-app`

### Option 2: Netlify (Free & Professional)

1. **Deploy via Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "New site from Git"
   - Connect your GitHub repository
   - Select the repository and branch
   - Click "Deploy site"

2. **Custom domain** (optional):
   - Go to "Site settings" → "Domain management"
   - Add your custom domain

### Option 3: Vercel (Free & Fast)

1. **Deploy via Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

### Option 4: Local Network Sharing

1. **Using Python (Windows/Mac/Linux)**:
   ```bash
   # Navigate to your project folder
   cd /path/to/your/stock-checker-app
   
   # Start Python server
   python -m http.server 8000
   ```

2. **Using Node.js**:
   ```bash
   # Install http-server globally
   npm install -g http-server
   
   # Navigate to your project folder
   cd /path/to/your/stock-checker-app
   
   # Start server
   http-server -p 8000 --cors
   ```

3. **Access from other devices**:
   - Find your computer's IP address:
     - **Windows**: `ipconfig` in CMD
     - **Mac/Linux**: `ifconfig` or `ip addr` in Terminal
   - Share the URL: `http://YOUR_IP_ADDRESS:8000`

### Option 5: Firebase Hosting (Free)

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**:
   ```bash
   firebase login
   firebase init hosting
   # Select your project and set public directory to current folder
   ```

3. **Deploy**:
   ```bash
   firebase deploy
   ```

### Option 6: Surge.sh (Free)

1. **Install Surge**:
   ```bash
   npm install -g surge
   ```

2. **Deploy**:
   ```bash
   cd /path/to/your/stock-checker-app
   surge
   # Follow the prompts to create account and deploy
   ```

## 🔧 Quick Start for Local Development

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x or Node.js (for local server)

### Local Setup
1. **Clone or download** the project files
2. **Open terminal/command prompt** in the project directory
3. **Start local server**:
   ```bash
   # Option A: Python
   python -m http.server 8000
   
   # Option B: Node.js
   npx http-server -p 8000 --cors
   ```
4. **Open browser** and go to `http://localhost:8000`

## 📱 Mobile Access

### From Mobile Devices
- **Same WiFi**: Use your computer's IP address (e.g., `http://192.168.1.100:8000`)
- **Different network**: Use one of the hosting options above
- **QR Code**: Generate QR code for easy mobile access

### QR Code Generation
```bash
# Install qrcode-terminal
npm install -g qrcode-terminal

# Generate QR code for your app URL
qrcode-terminal "http://YOUR_APP_URL"
```

## 🔒 Security Considerations

### For Production Use
- **HTTPS**: Always use HTTPS for production deployments
- **Environment Variables**: Store sensitive data in environment variables
- **CORS**: Configure CORS properly for cross-origin requests
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Implement rate limiting for API endpoints

### Current Limitations
- **Client-side Storage**: Data is stored in browser's localStorage
- **No Backend**: This is a frontend-only application
- **Demo Credentials**: Default admin/admin credentials for demo

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Test all features thoroughly
- [ ] Update admin credentials
- [ ] Configure custom domain (if needed)
- [ ] Set up HTTPS
- [ ] Test on multiple devices
- [ ] Check mobile responsiveness
- [ ] Verify data persistence
- [ ] Test export functionality

## 📞 Support

### Common Issues
1. **CORS errors**: Use a local server instead of opening HTML directly
2. **Data not persisting**: Check if localStorage is enabled in browser
3. **Mobile issues**: Ensure responsive design is working
4. **Deployment issues**: Check hosting platform documentation

### Getting Help
- Check browser console for errors
- Verify all files are in the correct directory
- Ensure all file paths are correct
- Test with different browsers

## 🎯 Next Steps

### Potential Enhancements
- [ ] Backend API integration
- [ ] Database storage
- [ ] User management system
- [ ] Advanced reporting
- [ ] Email notifications
- [ ] Barcode scanning
- [ ] Multi-language support
- [ ] Dark mode theme

---

**Happy Stock Managing! 📊**
