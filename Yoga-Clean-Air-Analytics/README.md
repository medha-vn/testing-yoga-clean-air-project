# Yoga Clean Air Analytics Dashboard

A comprehensive, interactive analytics dashboard for Yoga Clean Air (Air Purifier Company) tracking the complete customer lifecycle from sales through maintenance.

## 📊 Features

### Dashboard Sections

1. **Overview Dashboard**
   - Key Performance Indicators (KPIs): Active Customers, Pipeline Value, Revenue
   - Sales Pipeline Funnel Analysis
   - Revenue Distribution by Product
   - Geographic Distribution (City-wise)
   - Industry Segmentation

2. **Sales Pipeline Analysis**
   - Sales Rep Performance (Customer Count & Revenue)
   - POC (Point of Contact) Distribution
   - Sales Progression Timeline

3. **Installation Analytics**
   - Installation Status Breakdown (8 different statuses)
   - Days to Completion Analysis
   - Installation Details Table

4. **Maintenance & Service Analytics**
   - Maintenance Tier Distribution (Premium/Standard)
   - Renewal Status (Active/Renewing Soon/Expired)
   - Customer Uptime Statistics
   - Active Customers Maintenance Details

5. **Complete Dataset**
   - Full data table with all customer information
   - CSV Export Functionality

## 🎯 Business Flow Covered

```
Client → POC → Sales Person → Discussion/Proposal → Installation
         ↓
Installation States: [Work in Progress | Completed | Proposal Shared | 
                      Inspection Done | Inspection Awaiting | Discussion | 
                      Payment Received]
         ↓
      Onboarding Team → Activation
         ↓
      Maintenance Service (Year 1) → Year 2+ Service Team
```

## 📁 Project Structure

```
Yoga-Clean-Air-Analytics/
├── index.html              # Main dashboard HTML
├── css/
│   └── style.css          # All styling and responsive design
├── js/
│   └── main.js            # All visualization and functionality logic
├── data/
│   └── yoga_clean_air_data.csv  # Demo dataset (30 customers)
├── assets/                # Future assets folder
└── README.md             # This file
```

## 📊 Demo Data

The `yoga_clean_air_data.csv` contains 30 realistic customer records covering:

- **All Business Stages**: Active, Discussion, Payment Received, Inspection Done, Inspection Awaiting
- **8 Products**: AirPro-3000, AirPro-5000, AirPro-7000 with varying prices
- **Multiple Industries**: Technology, Healthcare, Retail, Manufacturing, Corporate, etc.
- **Geographic Distribution**: 15+ Indian cities
- **Multiple Sales Representatives**: Tracks individual performance
- **Complete Journey Data**: From creation to maintenance status

### Sample Data Fields
- Customer Information (ID, Name, Company, Contact)
- Sales Details (POC, Sales Rep, Created Date)
- Product Information (Type, Price)
- Pipeline Status (Current Stage with dates)
- Installation Data (Status, Date, Notes)
- Onboarding Status
- Maintenance (Status, Tier, Renewal Date)
- Performance Metrics (Days Active)

## 🚀 Quick Start

### Option 1: Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Yoga-Clean-Air-Analytics.git
   cd Yoga-Clean-Air-Analytics
   ```

2. **Open locally**
   - Simply open `index.html` in any modern web browser
   - Or use a local server:
   ```bash
   python -m http.server 8000
   # Visit: http://localhost:8000
   ```

### Option 2: GitHub Pages (Recommended for Deployment)

1. **Create GitHub Repository**
   - Go to github.com and create a new repository named `Yoga-Clean-Air-Analytics`
   - Clone it locally

2. **Add Project Files**
   ```bash
   cp -r * Yoga-Clean-Air-Analytics/
   cd Yoga-Clean-Air-Analytics
   ```

3. **Commit and Push**
   ```bash
   git add .
   git commit -m "Initial commit: Yoga Clean Air Analytics Dashboard"
   git push origin main
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select source: main branch
   - Save
   - Your dashboard will be available at: `https://your-username.github.io/Yoga-Clean-Air-Analytics`

## 🎨 Interactive Features

### Filters
- **Stage Filter**: View data for specific pipeline stages
- **Industry Filter**: Analyze by industry segments
- Real-time chart updates with filtered data

### Visualizations
- **Bar Charts**: Pipeline stages, industry distribution, geographic spread
- **Doughnut Charts**: Revenue distribution, POC distribution, maintenance tiers
- **Line Charts**: Sales progression timeline
- **Distribution Charts**: Days to completion analysis

### Export
- Download filtered dataset as CSV
- Print-friendly dashboard design

## 📈 Analytics Capabilities

Answer questions like:
- How many customers are in each sales stage?
- Which sales rep is performing best?
- What's the geographic concentration?
- Which industries are we targeting most?
- What's the average time from installation to full activity?
- How many maintenance contracts are due for renewal?
- What's our active revenue by product?
- Distribution of maintenance tiers?

## 🔧 Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Data Visualization**: Chart.js 4.4.0
- **Data Processing**: Papa Parse (CSV parsing)
- **UI Framework**: Bootstrap 5.3
- **Icons**: Font Awesome 6.4
- **Hosting**: GitHub Pages (Static Site)
- **Browser Compatible**: All modern browsers (Chrome, Firefox, Safari, Edge)

## 📱 Responsive Design

- Desktop: Full dashboard with all features
- Tablet: Optimized layout for mid-size screens
- Mobile: Single-column responsive layout

## 🔐 Data Privacy

- No backend server required
- All processing happens client-side
- Data file stored locally in repository
- No external API calls for data

## 📊 How to Use

### For Data Analysts

1. **Update Demo Data**
   - Replace `data/yoga_clean_air_data.csv` with your actual data
   - Maintain the same column structure
   - Dashboard will automatically update

2. **Add New Fields**
   - Edit CSV with new columns
   - Update `main.js` to create visualizations for new fields
   - No need to change HTML/CSS

3. **Export Filtered Views**
   - Use the export button to get filtered datasets
   - Perfect for further analysis in Excel/Python

### For Developers

1. **Customize Colors**
   - Edit `:root` variables in `css/style.css`
   - All colors defined centrally

2. **Add New Charts**
   - Create new `<canvas>` element in `index.html`
   - Add chart creation function in `main.js`
   - Follow existing chart patterns

3. **Modify Filters**
   - Edit filter select elements in HTML
   - Update filter logic in `applyFilters()` function

## 🎓 Learning Resources

### CSV Format
Your CSV must include these columns (you can add more):
```
customer_id, customer_name, company_name, contact_email, contact_phone,
created_date, city, industry, poc_name, assigned_salesperson, 
product_type, product_price, current_stage, stage_date, 
installation_status, installation_date, installation_notes,
onboarding_status, onboarding_date, maintenance_status, 
maintenance_start_date, maintenance_tier, renewal_date, days_active
```

### Adding Custom Visualizations

Example of adding a new bar chart:
```javascript
function createCustomChart() {
    const ctx = document.getElementById('customChart').getContext('2d');
    charts.customChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Label1', 'Label2'],
            datasets: [{
                label: 'My Dataset',
                data: [10, 20],
                backgroundColor: '#00a86b'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
}
```

## 🚀 Future Enhancements

- [ ] Real-time data loading from database
- [ ] Advanced filtering capabilities
- [ ] Drill-down analytics
- [ ] Predictive analytics
- [ ] Custom report generation
- [ ] Role-based access control
- [ ] Mobile app version
- [ ] API integration

## 📞 Support

For issues or questions:
1. Check the existing data CSV format
2. Verify CSV file is in `/data/` folder
3. Clear browser cache and refresh
4. Check browser console for errors (F12)

## 📄 License

This project is open source and available for use by Yoga Clean Air.

## 📧 Contact

For feedback and suggestions, please contact the development team.

---

**Version**: 1.0  
**Last Updated**: May 5, 2025  
**Status**: Production Ready  
**Hosting**: GitHub Pages
