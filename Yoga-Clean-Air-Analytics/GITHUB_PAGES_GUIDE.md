# 🚀 GitHub Pages Deployment Guide

## Step-by-Step Instructions

### Step 1: Create GitHub Account & Repository

1. Go to [github.com](https://github.com)
2. Sign up (if you don't have an account) or sign in
3. Click **"+"** icon → **New Repository**
4. Fill in:
   - **Repository name**: `Yoga-Clean-Air-Analytics`
   - **Description**: Analytics Dashboard for Yoga Clean Air
   - **Public** (so it's accessible)
   - Click **Create Repository**

### Step 2: Initialize Git & Push Code

#### Option A: Using Git Command Line (Recommended)

```bash
# Navigate to your project folder
cd /path/to/Yoga-Clean-Air-Analytics

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Yoga Clean Air Analytics Dashboard"

# Add remote repository (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/Yoga-Clean-Air-Analytics.git

# Push to GitHub
git branch -M main
git push -u origin main
```

#### Option B: Using GitHub Desktop (GUI)

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Sign in with your GitHub account
3. Click **File** → **Clone Repository**
4. Paste: `https://github.com/USERNAME/Yoga-Clean-Air-Analytics.git`
5. Choose local path
6. Drag your project files into this folder
7. Click **Publish Repository**

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (gear icon at top right)
3. Scroll down to **"Pages"** section
4. Under **"Source"**:
   - Select: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**
6. Wait 1-2 minutes for deployment

### Step 4: Access Your Dashboard

Your dashboard will be live at:
```
https://USERNAME.github.io/Yoga-Clean-Air-Analytics
```

Example (replace USERNAME):
```
https://johndoe.github.io/Yoga-Clean-Air-Analytics
```

## ✅ Verify Deployment

1. Open the URL in your browser
2. You should see the dashboard with all charts
3. Try loading the demo data (it should load automatically)
4. Test filters to ensure interactivity works

## 🔄 Updating Your Dashboard

### To Update Demo Data

1. Replace `data/yoga_clean_air_data.csv` with your new CSV
2. Use Git to commit changes:
   ```bash
   git add data/yoga_clean_air_data.csv
   git commit -m "Update: New customer data"
   git push origin main
   ```
3. Refresh your GitHub Pages URL (wait 30 seconds for deployment)

### To Update Charts or Features

1. Edit the relevant files (`index.html`, `js/main.js`, `css/style.css`)
2. Commit and push:
   ```bash
   git add .
   git commit -m "Feature: Added new chart"
   git push origin main
   ```
3. GitHub Pages will auto-update (usually within 30 seconds)

## 🛠️ Troubleshooting

### Dashboard doesn't load
- **Solution**: 
  1. Check browser console (F12)
  2. Verify CSV file is in `/data/` folder
  3. Clear cache: `Ctrl+Shift+Delete`
  4. Try different browser

### Styles/Colors look wrong
- **Solution**:
  1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
  2. Check CSS file is loaded (in Developer Tools)

### Charts show "undefined"
- **Solution**:
  1. Check CSV file format matches expected columns
  2. Verify CSV has no extra blank rows
  3. Check for special characters in data

### Changes not reflecting
- **Solution**:
  1. Wait 2-3 minutes for GitHub Pages to rebuild
  2. Check if push was successful: `git log` should show your commit
  3. Go to repository **Actions** tab to see build status

## 📊 CSV Format Requirements

Your CSV **must** have these exact column names:

```csv
customer_id,customer_name,company_name,contact_email,contact_phone,created_date,city,industry,poc_name,assigned_salesperson,product_type,product_price,current_stage,stage_date,installation_status,installation_date,installation_notes,onboarding_status,onboarding_date,maintenance_status,maintenance_start_date,maintenance_tier,renewal_date,days_active
```

### Valid Values for Stages:
- **current_stage**: Active, Discussion, Payment Received, Inspection Done, Inspection Awaiting
- **installation_status**: Completed, Work In Progress, Proposal Shared, Inspection Done, Inspection Awaiting, Discussion, Payment Received
- **maintenance_status**: Active, Pending
- **maintenance_tier**: Premium, Standard
- **onboarding_status**: Active, Pending

## 🎨 Customization Tips

### Change Dashboard Colors

Edit `css/style.css` (first 20 lines):
```css
:root {
    --primary-color: #00a86b;      /* Green - main theme */
    --secondary-color: #2c3e50;    /* Dark blue - secondary */
    --accent-color: #3498db;       /* Light blue - accents */
    --warning-color: #f39c12;      /* Orange - warnings */
    --danger-color: #e74c3c;       /* Red - danger */
    --success-color: #27ae60;      /* Green - success */
}
```

### Change Dashboard Title

Edit `index.html`:
```html
<title>Your New Title Here</title>
```

### Add Your Logo

Add to `assets/` folder and reference in `index.html`:
```html
<img src="assets/your-logo.png" alt="Logo" style="height: 40px;">
```

## 📈 Performance Tips

1. **Compress CSV**: Keep data file under 1MB for faster loading
2. **Optimize Images**: Use PNG/WebP for logos (if added)
3. **Cache**: GitHub Pages caches static content, so force refresh if needed

## 🔐 Data Security

- ✅ All data processing happens in browser (client-side)
- ✅ Your CSV is served over HTTPS
- ✅ No data sent to external servers
- ✅ Perfect for internal company analytics

## 📱 Share Dashboard

Once deployed, you can share the link:
- Email: Share the GitHub Pages URL with team
- Embed: Embed in internal portals using iframe
- QR Code: Generate QR code pointing to dashboard

## 🆘 Still Having Issues?

1. **Check GitHub Status**: https://www.githubstatus.com
2. **View Build Logs**: Go to repository → Actions tab
3. **Common Fix**: 
   - Remove spaces from filenames
   - Use only lowercase folder names
   - Ensure no special characters in paths

## 📚 Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Basics Guide](https://git-scm.com/book/en/v2)
- [CSV Format Guide](https://en.wikipedia.org/wiki/Comma-separated_values)

---

**Your dashboard is now live on GitHub Pages!** 🎉

Share the URL with your team and start analyzing customer data in real-time.
