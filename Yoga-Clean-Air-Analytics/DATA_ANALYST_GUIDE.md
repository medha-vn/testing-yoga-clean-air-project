# 📊 Yoga Clean Air Analytics - Data Analyst Guide

*A friendly guide for Senior Data Analysts with zero coding knowledge*

## 🎯 What You Have

A fully interactive, professional analytics dashboard that automatically visualizes your customer data from a simple CSV file.

**Zero coding required!** Just update the CSV and the dashboard updates automatically.

## 📁 Project Files Explained

```
Yoga-Clean-Air-Analytics/
├── index.html              → The dashboard (main file - open this in browser)
├── css/style.css          → Visual styling (colors, layout)
├── js/main.js             → Visualization logic (don't edit if unsure)
├── data/
│   └── yoga_clean_air_data.csv  → YOUR DATA GOES HERE
├── README.md              → Technical documentation
├── GITHUB_PAGES_GUIDE.md  → How to deploy on GitHub
└── .gitignore             → Git configuration (ignore this)
```

## 🖥️ How to Use the Dashboard

### Opening the Dashboard

**Local (on your computer):**
1. Go to the project folder
2. Double-click `index.html`
3. Your dashboard opens in browser

**Online (on GitHub Pages):**
1. After setup, visit: `https://yourusername.github.io/Yoga-Clean-Air-Analytics`
2. Works from anywhere, anytime

### Dashboard Features

**Filters** (Top right of Overview):
- Stage Filter: View customers in specific sales stages
- Industry Filter: Analyze specific industries
- Charts update automatically!

**Export Data**:
- Click "Export CSV" button to download filtered data
- Perfect for deeper Excel analysis

**Navigation**:
- Click section headers to jump to different analyses
- All sections: Overview → Sales Pipeline → Installation → Maintenance

## 📊 Dashboard Sections Explained

### 1. Overview Dashboard

**KPI Cards** (Top 4 boxes):
- **Active Customers**: Systems currently in use
- **In Pipeline**: Customers not yet activated
- **Pipeline Value**: Total ₹ potential from pipeline
- **Under Maintenance**: Active service contracts

**Charts**:
- Sales Pipeline Funnel: Shows customer progression
- Revenue by Product: Which products make most money
- Customers by Industry: Market segments
- Geographic Distribution: City-wise spread

### 2. Sales Pipeline Analysis

**Purpose**: Track sales team performance

**Charts**:
- Sales Rep Performance: Each salesperson's customer count & revenue
- POC Distribution: Which Point of Contact brings most customers
- Sales Progression Timeline: How many customers acquired per month

**Use Cases**:
- Identify top-performing sales reps
- Track customer acquisition trends
- Compare POC effectiveness

### 3. Installation Analytics

**Purpose**: Track installation progress and timelines

**Charts**:
- Installation Status: How many in each status (8 possible statuses)
- Days to Completion: How long systems take to go fully active

**Table**: Recent installation details

**Use Cases**:
- Identify bottlenecks in installation process
- Track which installations are delayed
- Measure installation speed

### 4. Maintenance & Service Analytics

**Purpose**: Track long-term customer value and renewals

**Charts**:
- Maintenance Tier: Premium vs Standard contracts
- Renewal Status: How many renewals coming up
- Customer Uptime: Average days systems stay active

**Table**: Active maintenance contracts

**Use Cases**:
- Plan renewal campaigns
- Identify upsell opportunities
- Monitor service quality

## 📋 How to Update Your Data

### Step 1: Prepare Your CSV File

Use Excel, Google Sheets, or any CSV editor.

**Required Columns** (these MUST exist):

| Column | What it means | Example |
|--------|---------------|---------|
| customer_id | Unique ID | C001 |
| customer_name | Full name | Rajesh Kumar |
| company_name | Company | TechCorp India |
| contact_email | Email | rajesh@techcorp.com |
| contact_phone | Phone | 9876543210 |
| created_date | Date added | 2025-01-05 |
| city | City | Mumbai |
| industry | Sector | Technology |
| poc_name | Point of Contact | Amit Singh |
| assigned_salesperson | Sales rep | Priya Sharma |
| product_type | Product model | AirPro-3000 |
| product_price | Price in ₹ | 45000 |
| current_stage | Sales stage | Active |
| stage_date | When moved to stage | 2025-08-12 |
| installation_status | Installation state | Completed |
| installation_date | Install date | 2025-08-15 |
| installation_notes | Notes | Installation successful |
| onboarding_status | Onboarding state | Active |
| onboarding_date | Onboarding date | 2025-08-20 |
| maintenance_status | Maintenance state | Active |
| maintenance_start_date | Maintenance began | 2025-08-20 |
| maintenance_tier | Service level | Premium |
| renewal_date | Renewal date | 2026-08-20 |
| days_active | Days in use | 226 |

### Step 2: Valid Values to Use

**For current_stage** (pick one):
- `Active` - Customer using the product
- `Discussion` - Negotiating with customer
- `Payment Received` - Payment done, waiting installation
- `Inspection Done` - Site inspection completed
- `Inspection Awaiting` - Inspection scheduled

**For installation_status** (pick one):
- `Completed` - Installation done
- `Work In Progress` - Installation ongoing
- `Proposal Shared` - Sent proposal
- `Inspection Done` - Inspection finished
- `Inspection Awaiting` - Scheduled inspection
- `Discussion` - Still discussing
- `Payment Received` - Payment received

**For maintenance_status** (pick one):
- `Active` - Maintenance contract active
- `Pending` - Not yet active

**For maintenance_tier** (pick one):
- `Premium` - Premium maintenance
- `Standard` - Basic maintenance

**For onboarding_status** (pick one):
- `Active` - Onboarding completed
- `Pending` - Still onboarding

### Step 3: Replace the CSV File

1. Save your CSV as: `yoga_clean_air_data.csv`
2. Replace the file in folder: `data/`
3. Refresh the dashboard in your browser
4. **Done!** All charts update automatically

**Example CSV Preview:**
```csv
customer_id,customer_name,company_name,contact_email,contact_phone,created_date,city,industry,poc_name,assigned_salesperson,product_type,product_price,current_stage,stage_date,installation_status,installation_date,installation_notes,onboarding_status,onboarding_date,maintenance_status,maintenance_start_date,maintenance_tier,renewal_date,days_active
C001,Rajesh Kumar,TechCorp India,rajesh@techcorp.com,9876543210,2025-01-05,Mumbai,Technology,Amit Singh,Priya Sharma,AirPro-3000,45000,Active,2025-08-12,Completed,2025-08-15,Installation successful,Active,2025-08-20,Active,2025-08-20,Premium,2026-08-20,226
C002,Neha Patel,GreenBuilders,neha@greenbuilders.com,9876543211,2025-01-10,Bangalore,Construction,Vikram Rao,Arjun Verma,AirPro-5000,65000,Active,2025-07-25,Completed,2025-07-28,Installation successful,Active,2025-08-05,Active,2025-08-05,Premium,2026-08-05,241
```

## 🎨 Quick Customizations (No Coding)

### Change Dashboard Colors

**If you know a bit of HTML/text editing:**

1. Open `css/style.css` in any text editor
2. Find lines 3-11 (they say `--primary-color:` etc)
3. Change color codes:
   - `#00a86b` → Green (main color)
   - `#3498db` → Blue
   - `#f39c12` → Orange

**Color Resources:**
- Google "color picker" and use hex codes
- Example: `#FF0000` = Red, `#000000` = Black

### Change Dashboard Title

1. Open `index.html`
2. Find line 6: `<title>Yoga Clean Air Analytics Dashboard</title>`
3. Change "Yoga Clean Air Analytics Dashboard" to your preferred title

## 📈 Key Insights You Can Draw

From this dashboard, answer business questions like:

✅ **Sales Performance**
- "How many customers are in each sales stage?"
- "Which sales rep has highest active revenue?"
- "Which POC brings most customers?"

✅ **Pipeline Health**
- "What's our total pipeline value?"
- "How many customers are ready to convert?"
- "What's the sales cycle length?"

✅ **Installation Efficiency**
- "Average days from installation to active?"
- "How many installations in progress?"
- "Any installations stuck?"

✅ **Market Intelligence**
- "Which industries buy most?"
- "Which cities are our stronghold?"
- "Which products are most popular?"

✅ **Maintenance Revenue**
- "Which maintenance tier is preferred?"
- "How many renewals coming next month?"
- "What's our customer retention rate?"

✅ **Customer Metrics**
- "Average product lifetime?"
- "Total system uptime?"
- "Active customer base?"

## 🚀 Next Steps

### For Immediate Use:
1. ✅ Open `index.html` in browser - see demo data
2. ✅ Explore all charts and filters
3. ✅ Export filtered data to CSV

### For Real Data:
1. Prepare your CSV with actual customer data
2. Replace `data/yoga_clean_air_data.csv`
3. Refresh dashboard
4. Start analyzing!

### For GitHub Pages Hosting:
1. Follow `GITHUB_PAGES_GUIDE.md`
2. Push to GitHub
3. Share URL with team
4. Everyone can access dashboard online!

## ⚠️ Common Mistakes

❌ **Wrong Date Format**
- ✅ Correct: `2025-01-15` (YYYY-MM-DD)
- ❌ Wrong: `01/15/2025` or `15-Jan-2025`

❌ **Spaces in Stage Names**
- ✅ Correct: `Work In Progress`
- ❌ Wrong: `WorkInProgress` or `work in progress`

❌ **Missing NULL Value**
- ✅ For empty dates: type `NULL`
- ❌ Don't leave empty or use `N/A`

❌ **Numbers as Text**
- ✅ Correct: `45000` (no quotes)
- ❌ Wrong: `"45000"` or `₹45000`

❌ **Special Characters**
- ✅ Correct: `O'Reilly` or `Smith & Co`
- ❌ Might have issues: `"O,Reilly"` (commas break CSV)

## 💡 Pro Tips

1. **Keep Backup**: Save original CSV before making changes
2. **Test Locally**: Always test with updated CSV on your computer first
3. **Version Control**: Date your CSV files: `yoga_clean_air_2025_05.csv`
4. **Filter Testing**: After update, test all filters to ensure data makes sense
5. **Export Monthly**: Export data at month-end for archival

## 🆘 Troubleshooting

### Dashboard shows "No data"
- ✅ Check CSV column names match exactly
- ✅ Verify CSV is in `data/` folder
- ✅ Clear browser cache (Ctrl+Shift+Delete)

### Charts look empty
- ✅ Check CSV has at least one complete row
- ✅ Verify date formats are correct (YYYY-MM-DD)
- ✅ Hard refresh: Ctrl+Shift+R

### Numbers don't look right
- ✅ Check stage names match exactly (case-sensitive: `Active` not `active`)
- ✅ Verify product prices are numbers only

### Export button doesn't work
- ✅ Try different browser
- ✅ Check if CSV has special characters
- ✅ Reduce data size

## 📞 Getting Help

1. **Check CSV format**: Most issues are CSV-related
2. **Browser console**: Press F12 and check for red errors
3. **Compare with demo**: Check your data against provided demo CSV
4. **Try demo data**: If unsure, test with original demo first

## 🎓 Learning More

This dashboard uses:
- **CSV**: Standard data format (just Excel files saved as .csv)
- **Charts.js**: Popular charting library
- **HTML/CSS**: Web page structure and styling
- **JavaScript**: Makes things interactive

You don't need to know these to use the dashboard, but understanding CSV format is helpful!

---

## 📊 Sample Analysis Workflow

1. **Week 1**: Load current customer data
2. **Week 2**: Apply Stage filter → "Active" → See all active customers
3. **Week 3**: Apply Industry filter → "Healthcare" → Analyze healthcare segment
4. **Week 4**: Export filtered data → Further analysis in Excel
5. **Month End**: Update with new data → See trends

---

**You're all set!** Start exploring your customer data with beautiful, interactive visualizations. 📈

*Remember: The power is in the data. Quality data in = Quality insights out!*
