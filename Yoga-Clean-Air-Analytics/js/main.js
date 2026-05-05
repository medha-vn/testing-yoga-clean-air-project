// Global Variables
let allData = [];
let filteredData = [];
let charts = {};

// Demo Data - Embedded directly (no fetch needed)
const demoData = `customer_id,customer_name,company_name,contact_email,contact_phone,created_date,city,industry,poc_name,assigned_salesperson,product_type,product_price,current_stage,stage_date,installation_status,installation_date,installation_notes,onboarding_status,onboarding_date,maintenance_status,maintenance_start_date,maintenance_tier,renewal_date,days_active
C001,Rajesh Kumar,TechCorp India,rajesh@techcorp.com,9876543210,2025-01-05,Mumbai,Technology,Amit Singh,Priya Sharma,AirPro-3000,45000,Active,2025-08-12,Completed,2025-08-15,Installation successful - roof mounted,Active,2025-08-20,Active,2025-08-20,Premium,2026-08-20,226
C002,Neha Patel,GreenBuilders,neha@greenbuilders.com,9876543211,2025-01-10,Bangalore,Construction,Vikram Rao,Arjun Verma,AirPro-5000,65000,Active,2025-07-25,Completed,2025-07-28,Installation successful - wall mounted,Active,2025-08-05,Active,2025-08-05,Premium,2026-08-05,241
C003,Amit Desai,HealthHub Clinic,amit@healthhub.com,9876543212,2025-01-15,Pune,Healthcare,Priya Nair,Rahul Iyer,AirPro-3000,45000,Active,2025-06-10,Completed,2025-06-12,Installation successful - floor unit,Active,2025-06-20,Active,2025-06-20,Standard,2026-06-20,319
C004,Sunita Gupta,ManufactureLabs,sunita@labs.com,9876543213,2025-02-01,Delhi,Manufacturing,Rohan Singh,Priya Sharma,AirPro-7000,85000,Active,2025-05-22,Completed,2025-05-25,Installation with modifications,Active,2025-06-01,Active,2025-06-01,Premium,2026-06-01,335
C005,Vikram Desai,RetailHub,vikram@retailhub.com,9876543214,2025-02-08,Chennai,Retail,Anita Kumar,Ajay Patel,AirPro-3000,45000,Discussion,2025-04-15,Proposal Shared,2025-04-20,Awaiting client confirmation,Pending,NULL,Pending,NULL,NULL,NULL,0
C006,Priya Malhotra,CorporateOffices,priya@corp.com,9876543215,2025-02-12,Hyderabad,Corporate,Ravi Kumar,Rohit Singh,AirPro-5000,65000,Discussion,2025-04-10,Inspection Awaiting,2025-04-18,Technical assessment in queue,Pending,NULL,Pending,NULL,NULL,NULL,0
C007,Karan Chopra,FitnessPlus,karan@fitness.com,9876543216,2025-02-20,Kolkata,Wellness,Nitin Verma,Arjun Verma,AirPro-3000,45000,Active,2025-05-08,Completed,2025-05-10,Standard installation,Active,2025-05-18,Active,2025-05-18,Standard,2026-05-18,352
C008,Divya Singh,EduInstitute,divya@edu.com,9876543217,2025-03-01,Jaipur,Education,Meera Sharma,Priya Sharma,AirPro-5000,65000,Inspection Done,2025-04-05,Inspection Done,2025-04-08,Site inspection completed - ready for installation,Pending,NULL,Pending,NULL,NULL,NULL,0
C009,Ashok Verma,OfficeSpace,ashok@office.com,9876543218,2025-03-05,Lucknow,Corporate,Deepak Nair,Rahul Iyer,AirPro-7000,85000,Payment Received,2025-03-25,Work In Progress,2025-03-28,Installation team scheduled,Pending,NULL,Pending,NULL,NULL,NULL,0
C010,Mohit Gupta,TechStartup,mohit@startup.com,9876543219,2025-03-10,Gurgaon,Technology,Sanjay Rao,Ajay Patel,AirPro-3000,45000,Discussion,2025-03-20,Proposal Shared,2025-03-22,Initial proposal awaiting feedback,Pending,NULL,Pending,NULL,NULL,NULL,0
C011,Shreya Reddy,MediaHouse,shreya@media.com,9876543220,2025-03-15,Bangalore,Media,Anita Kumar,Priya Sharma,AirPro-5000,65000,Active,2025-07-10,Completed,2025-07-12,Successful installation,Active,2025-07-20,Active,2025-07-20,Premium,2026-07-20,256
C012,Prakash Nair,HospitalChain,prakash@hospital.com,9876543221,2025-03-20,Kochi,Healthcare,Ravi Kumar,Rohit Singh,AirPro-7000,85000,Active,2025-06-05,Completed,2025-06-08,Critical care unit installation,Active,2025-06-15,Active,2025-06-15,Premium,2026-06-15,292
C013,Rita Bhargava,RetailStore,rita@retail.com,9876543222,2025-03-25,Ahmedabad,Retail,Deepak Nair,Arjun Verma,AirPro-3000,45000,Inspection Awaiting,2025-04-02,Inspection Awaiting,2025-04-05,Inspection scheduled for next week,Pending,NULL,Pending,NULL,NULL,NULL,0
C014,Sameer Khan,PharmacyCorp,sameer@pharma.com,9876543223,2025-04-01,Pune,Pharmaceutical,Meera Sharma,Priya Sharma,AirPro-5000,65000,Active,2025-06-20,Completed,2025-06-22,Completed with modifications,Active,2025-07-01,Active,2025-07-01,Standard,2026-07-01,309
C015,Isha Desai,LegalFirm,isha@legal.com,9876543224,2025-04-05,Mumbai,Legal,Nitin Verma,Ajay Patel,AirPro-7000,85000,Discussion,2025-04-22,Discussion,2025-04-25,Ongoing price negotiations,Pending,NULL,Pending,NULL,NULL,NULL,0
C016,Arun Pillai,ConsultancyFirm,arun@consult.com,9876543225,2025-04-10,Bangalore,Consulting,Sanjay Rao,Rohit Singh,AirPro-3000,45000,Active,2025-05-30,Completed,2025-06-01,Quick installation,Active,2025-06-08,Active,2025-06-08,Standard,2026-06-08,334
C017,Kavya Sharma,RestaurantChain,kavya@restaurant.com,9876543226,2025-04-15,Delhi,Food & Beverage,Anita Kumar,Arjun Verma,AirPro-5000,65000,Active,2025-06-12,Completed,2025-06-15,Multiple units installation,Active,2025-06-25,Active,2025-06-25,Premium,2026-06-25,315
C018,Rahul Saxena,AutoShowroom,rahul@auto.com,9876543227,2025-04-20,Hyderabad,Automotive,Ravi Kumar,Priya Sharma,AirPro-3000,45000,Payment Received,2025-05-02,Payment Received,2025-05-05,Awaiting installation team,Pending,NULL,Pending,NULL,NULL,NULL,0
C019,Pooja Mishra,LogisticsHub,pooja@logistics.com,9876543228,2025-04-25,Chennai,Logistics,Deepak Nair,Rahul Iyer,AirPro-7000,85000,Active,2025-05-15,Completed,2025-05-18,Warehouse installation,Active,2025-05-26,Active,2025-05-26,Premium,2026-05-26,352
C020,Nikhil Patel,FinanceOffice,nikhil@finance.com,9876543229,2025-05-01,Kolkata,Finance,Meera Sharma,Ajay Patel,AirPro-5000,65000,Discussion,2025-05-15,Proposal Shared,2025-05-18,Revised proposal with discounts,Pending,NULL,Pending,NULL,NULL,NULL,0
C021,Deepika Singh,SchoolBuilding,deepika@school.com,9876543230,2025-05-05,Jaipur,Education,Nitin Verma,Priya Sharma,AirPro-3000,45000,Active,2025-07-02,Completed,2025-07-05,Classroom installations,Active,2025-07-15,Active,2025-07-15,Standard,2026-07-15,295
C022,Arjun Reddy,DentalClinic,arjun@dental.com,9876543231,2025-05-10,Lucknow,Healthcare,Sanjay Rao,Rohit Singh,AirPro-5000,65000,Inspection Done,2025-05-28,Inspection Done,2025-05-30,Ready for installation phase,Pending,NULL,Pending,NULL,NULL,NULL,0
C023,Neetu Verma,GymChain,neetu@gym.com,9876543232,2025-05-15,Gurgaon,Wellness,Anita Kumar,Arjun Verma,AirPro-3000,45000,Active,2025-06-25,Completed,2025-06-28,Multi-floor installation,Active,2025-07-05,Active,2025-07-05,Standard,2026-07-05,336
C024,Siddharth Nair,CoWorkingSpace,siddharth@cowork.com,9876543233,2025-05-20,Bangalore,Corporate,Ravi Kumar,Priya Sharma,AirPro-7000,85000,Discussion,2025-06-02,Discussion,2025-06-05,Terms and conditions under discussion,Pending,NULL,Pending,NULL,NULL,NULL,0
C025,Anjali Gupta,BeautyStudio,anjali@beauty.com,9876543234,2025-05-25,Mumbai,Retail,Deepak Nair,Ajay Patel,AirPro-3000,45000,Active,2025-06-30,Completed,2025-07-02,Quick install completed,Active,2025-07-10,Active,2025-07-10,Standard,2026-07-10,330
C026,Varun Singh,ITPark,varun@itpark.com,9876543235,2025-06-01,Hyderabad,Technology,Meera Sharma,Rahul Iyer,AirPro-5000,65000,Active,2025-08-08,Completed,2025-08-10,Enterprise installation,Active,2025-08-18,Active,2025-08-18,Premium,2026-08-18,262
C027,Seema Reddy,HospitalWing,seema@hospital.com,9876543236,2025-06-05,Chennai,Healthcare,Nitin Verma,Priya Sharma,AirPro-7000,85000,Payment Received,2025-06-20,Payment Received,2025-06-22,Scheduled for installation,Pending,NULL,Pending,NULL,NULL,NULL,0
C028,Gaurav Sharma,ShoppingMall,gaurav@mall.com,9876543237,2025-06-10,Delhi,Retail,Sanjay Rao,Rohit Singh,AirPro-5000,65000,Inspection Awaiting,2025-06-28,Inspection Awaiting,2025-07-01,Technical team assigned,Pending,NULL,Pending,NULL,NULL,NULL,0
C029,Hema Joshi,DaycareCentre,hema@daycare.com,9876543238,2025-06-15,Kolkata,Education,Anita Kumar,Arjun Verma,AirPro-3000,45000,Active,2025-07-18,Completed,2025-07-20,Installation complete,Active,2025-07-28,Active,2025-07-28,Standard,2026-07-28,312
C030,Ishan Verma,PrintingPress,ishan@printing.com,9876543239,2025-06-20,Jaipur,Manufacturing,Ravi Kumar,Ajay Patel,AirPro-7000,85000,Active,2025-08-02,Completed,2025-08-05,Heavy machinery area setup,Active,2025-08-12,Active,2025-08-12,Premium,2026-08-12,268`;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboardData();
    setupEventListeners();
    updateTimestamp();
});

// Load Dashboard Data - Simple & Robust
function initializeDashboardData() {
    console.log('[START] Dashboard initialization starting...');
    showLoadingSpinner(true);
    
    try {
        // Always use embedded data for instant loading
        setTimeout(() => {
            try {
                console.log('[PARSE] Parsing CSV data...');
                parseCSVData(demoData);
                console.log('[SUCCESS] Dashboard loaded successfully!');
                showLoadingSpinner(false);
            } catch(e) {
                console.error('[ERROR] Error parsing data:', e);
                showLoadingSpinner(false);
                alert('Error initializing dashboard: ' + e.message + '\n\nPlease check browser console (F12) for details.');
            }
        }, 100);
    } catch(e) {
        console.error('[FATAL] Fatal error:', e);
        showLoadingSpinner(false);
        alert('Fatal error: ' + e.message);
    }
}

// Simple CSV Parser (no Papa Parse dependency)
function parseCSVData(csvText) {
    console.log('Parsing CSV data...');
    
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());
    
    allData = [];
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const values = parseCSVLine(line);
        const row = {};
        
        headers.forEach((header, index) => {
            row[header] = values[index] ? values[index].trim() : '';
        });
        
        if (row.customer_id) {
            allData.push(row);
        }
    }
    
    filteredData = [...allData];
    console.log(`Successfully loaded ${allData.length} customers`);
    
    // Initialize dashboard
    initializeDashboard();
}

// Helper: Parse CSV line with comma handling
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let insideQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === ',' && !insideQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    
    result.push(current);
    return result;
}

// Setup Event Listeners
function setupEventListeners() {
    try {
        const stageFilter = document.getElementById('stageFilter');
        const industryFilter = document.getElementById('industryFilter');
        
        if (stageFilter) {
            stageFilter.addEventListener('change', applyFilters);
        }
        if (industryFilter) {
            industryFilter.addEventListener('change', applyFilters);
        }
        console.log('Event listeners set up');
    } catch(e) {
        console.error('Error setting up event listeners:', e);
    }
}

// Apply Filters
function applyFilters() {
    const stageFilter = document.getElementById('stageFilter').value;
    const industryFilter = document.getElementById('industryFilter').value;

    filteredData = allData.filter(row => {
        const stageMatch = !stageFilter || row.current_stage === stageFilter;
        const industryMatch = !industryFilter || row.industry === industryFilter;
        return stageMatch && industryMatch;
    });

    updateDashboard();
}

// Initialize Dashboard
// Initialize Dashboard with Error Handling
function initializeDashboard() {
    try {
        console.log('Initializing dashboard...');
        
        updateKPIs();
        console.log('Updated KPIs');
        
        createPipelineChart();
        console.log('Created pipeline chart');
        
        createRevenueChart();
        createIndustryChart();
        createGeoChart();
        createSalesRepChart();
        createPOCChart();
        createTimelineChart();
        createInstallationStatusChart();
        createDaysToCompletionChart();
        createInstallationTable();
        createMaintenanceTierChart();
        createRenewalChart();
        createUptimeStats();
        createMaintenanceTable();
        createDataTable();
        
        console.log('Dashboard initialization complete!');
    } catch(error) {
        console.error('Error during dashboard initialization:', error);
        console.error('Error stack:', error.stack);
        alert('Error initializing dashboard: ' + error.message);
    }
}

// Update Dashboard
function updateDashboard() {
    updateKPIs();
    
    // Update Charts
    if (charts.pipelineChart) {
        updatePipelineChart();
        updateRevenueChart();
        updateIndustryChart();
        updateGeoChart();
        updateSalesRepChart();
        updatePOCChart();
        updateTimelineChart();
        updateInstallationStatusChart();
        updateDaysToCompletionChart();
        createInstallationTable();
        updateMaintenanceTierChart();
        updateRenewalChart();
        createUptimeStats();
        createMaintenanceTable();
        createDataTable();
    }
}

// Update KPIs
function updateKPIs() {
    try {
        const activeCount = filteredData.filter(d => d.current_stage === 'Active').length;
        const pipelineCount = filteredData.filter(d => 
            ['Discussion', 'Inspection Awaiting', 'Inspection Done', 'Payment Received'].includes(d.current_stage)
        ).length;
        const pipelineValue = filteredData
            .filter(d => ['Discussion', 'Inspection Awaiting', 'Inspection Done', 'Payment Received'].includes(d.current_stage))
            .reduce((sum, d) => sum + (parseInt(d.product_price) || 0), 0);
        const maintenanceCount = filteredData.filter(d => d.maintenance_status === 'Active').length;

        const setElementText = (id, value) => {
            const elem = document.getElementById(id);
            if (elem) elem.textContent = value;
        };

        setElementText('activeCount', activeCount);
        setElementText('pipelineCount', pipelineCount);
        setElementText('pipelineValue', '₹' + pipelineValue.toLocaleString('en-IN'));
        setElementText('maintenanceCount', maintenanceCount);
        
        console.log('KPIs updated:', {activeCount, pipelineCount, pipelineValue, maintenanceCount});
    } catch(e) {
        console.error('Error updating KPIs:', e);
    }
}

// Chart Creation Functions
function createPipelineChart() {
    try {
        if (!Chart) {
            console.warn('Chart.js not loaded yet');
            return;
        }
        
        const ctx = document.getElementById('pipelineChart');
        if (!ctx) {
            console.warn('pipelineChart canvas not found');
            return;
        }
        
        const stages = ['Active', 'Discussion', 'Payment Received', 'Inspection Done', 'Inspection Awaiting'];
        const stageCounts = stages.map(stage => 
            allData.filter(d => d.current_stage === stage).length
        );

        charts.pipelineChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: stages,
                datasets: [{
                    label: 'Number of Customers',
                    data: stageCounts,
                    backgroundColor: [
                        '#27ae60',
                        '#3498db',
                        '#f39c12',
                        '#9b59b6',
                        '#e74c3c'
                    ],
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
        console.log('Pipeline chart created');
    } catch(e) {
        console.error('Error creating pipeline chart:', e);
    }
}

function updatePipelineChart() {
    const stages = ['Active', 'Discussion', 'Payment Received', 'Inspection Done', 'Inspection Awaiting'];
    const stageCounts = stages.map(stage => 
        filteredData.filter(d => d.current_stage === stage).length
    );
    charts.pipelineChart.data.datasets[0].data = stageCounts;
    charts.pipelineChart.update();
}

function createRevenueChart() {
    const productTypes = [...new Set(allData.map(d => d.product_type))];
    const revenues = productTypes.map(product => 
        allData
            .filter(d => d.product_type === product && d.current_stage === 'Active')
            .reduce((sum, d) => sum + (parseInt(d.product_price) || 0), 0)
    );

    const ctx = document.getElementById('revenueChart').getContext('2d');
    charts.revenueChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: productTypes,
            datasets: [{
                data: revenues,
                backgroundColor: [
                    '#00a86b',
                    '#3498db',
                    '#f39c12',
                    '#e74c3c',
                    '#9b59b6'
                ],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

function updateRevenueChart() {
    const productTypes = [...new Set(filteredData.map(d => d.product_type))];
    const revenues = productTypes.map(product => 
        filteredData
            .filter(d => d.product_type === product && d.current_stage === 'Active')
            .reduce((sum, d) => sum + (parseInt(d.product_price) || 0), 0)
    );
    charts.revenueChart.data.labels = productTypes;
    charts.revenueChart.data.datasets[0].data = revenues;
    charts.revenueChart.update();
}

function createIndustryChart() {
    const industries = [...new Set(allData.map(d => d.industry))];
    const industryCounts = industries.map(industry => 
        allData.filter(d => d.industry === industry).length
    );

    const ctx = document.getElementById('industryChart').getContext('2d');
    charts.industryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: industries,
            datasets: [{
                label: 'Customers',
                data: industryCounts,
                backgroundColor: '#00a86b',
                borderRadius: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function updateIndustryChart() {
    const industries = [...new Set(filteredData.map(d => d.industry))];
    const industryCounts = industries.map(industry => 
        filteredData.filter(d => d.industry === industry).length
    );
    charts.industryChart.data.labels = industries;
    charts.industryChart.data.datasets[0].data = industryCounts;
    charts.industryChart.update();
}

function createGeoChart() {
    const cities = [...new Set(allData.map(d => d.city))];
    const cityCounts = cities.map(city => 
        allData.filter(d => d.city === city).length
    );

    const ctx = document.getElementById('geoChart').getContext('2d');
    charts.geoChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: cities,
            datasets: [{
                label: 'Customers',
                data: cityCounts,
                backgroundColor: '#3498db',
                borderRadius: 8,
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function updateGeoChart() {
    const cities = [...new Set(filteredData.map(d => d.city))];
    const cityCounts = cities.map(city => 
        filteredData.filter(d => d.city === city).length
    );
    charts.geoChart.data.labels = cities;
    charts.geoChart.data.datasets[0].data = cityCounts;
    charts.geoChart.update();
}

function createSalesRepChart() {
    const reps = [...new Set(allData.map(d => d.assigned_salesperson))];
    const repCounts = reps.map(rep => 
        allData.filter(d => d.assigned_salesperson === rep).length
    );
    const activeRevenue = reps.map(rep => 
        allData
            .filter(d => d.assigned_salesperson === rep && d.current_stage === 'Active')
            .reduce((sum, d) => sum + (parseInt(d.product_price) || 0), 0)
    );

    const ctx = document.getElementById('salesRepChart').getContext('2d');
    charts.salesRepChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: reps,
            datasets: [
                {
                    label: 'Total Customers',
                    data: repCounts,
                    backgroundColor: '#3498db',
                    borderRadius: 8,
                    yAxisID: 'y'
                },
                {
                    label: 'Active Revenue (₹)',
                    data: activeRevenue,
                    backgroundColor: '#00a86b',
                    borderRadius: 8,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Customer Count'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Revenue (₹)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

function updateSalesRepChart() {
    const reps = [...new Set(filteredData.map(d => d.assigned_salesperson))];
    const repCounts = reps.map(rep => 
        filteredData.filter(d => d.assigned_salesperson === rep).length
    );
    const activeRevenue = reps.map(rep => 
        filteredData
            .filter(d => d.assigned_salesperson === rep && d.current_stage === 'Active')
            .reduce((sum, d) => sum + (parseInt(d.product_price) || 0), 0)
    );
    charts.salesRepChart.data.labels = reps;
    charts.salesRepChart.data.datasets[0].data = repCounts;
    charts.salesRepChart.data.datasets[1].data = activeRevenue;
    charts.salesRepChart.update();
}

function createPOCChart() {
    const pocs = [...new Set(allData.map(d => d.poc_name))];
    const pocCounts = pocs.map(poc => 
        allData.filter(d => d.poc_name === poc).length
    );

    const ctx = document.getElementById('pocChart').getContext('2d');
    charts.pocChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: pocs,
            datasets: [{
                data: pocCounts,
                backgroundColor: [
                    '#00a86b',
                    '#3498db',
                    '#f39c12',
                    '#e74c3c',
                    '#9b59b6',
                    '#1abc9c',
                    '#34495e',
                    '#e67e22'
                ],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

function updatePOCChart() {
    const pocs = [...new Set(filteredData.map(d => d.poc_name))];
    const pocCounts = pocs.map(poc => 
        filteredData.filter(d => d.poc_name === poc).length
    );
    charts.pocChart.data.labels = pocs;
    charts.pocChart.data.datasets[0].data = pocCounts;
    charts.pocChart.update();
}

function createTimelineChart() {
    const monthData = {};
    
    allData.forEach(row => {
        const date = new Date(row.created_date);
        const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        
        if (!monthData[monthKey]) {
            monthData[monthKey] = { total: 0, active: 0 };
        }
        monthData[monthKey].total++;
        if (row.current_stage === 'Active') {
            monthData[monthKey].active++;
        }
    });

    const months = Object.keys(monthData).sort();
    const totalCounts = months.map(m => monthData[m].total);
    const activeCounts = months.map(m => monthData[m].active);

    const ctx = document.getElementById('timelineChart').getContext('2d');
    charts.timelineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Total Customers',
                    data: totalCounts,
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#3498db',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'Active Customers',
                    data: activeCounts,
                    borderColor: '#00a86b',
                    backgroundColor: 'rgba(0, 168, 107, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#00a86b',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                filler: {
                    propagate: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function updateTimelineChart() {
    const monthData = {};
    
    filteredData.forEach(row => {
        const date = new Date(row.created_date);
        const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        
        if (!monthData[monthKey]) {
            monthData[monthKey] = { total: 0, active: 0 };
        }
        monthData[monthKey].total++;
        if (row.current_stage === 'Active') {
            monthData[monthKey].active++;
        }
    });

    const months = Object.keys(monthData).sort();
    const totalCounts = months.map(m => monthData[m].total);
    const activeCounts = months.map(m => monthData[m].active);

    charts.timelineChart.data.labels = months;
    charts.timelineChart.data.datasets[0].data = totalCounts;
    charts.timelineChart.data.datasets[1].data = activeCounts;
    charts.timelineChart.update();
}

function createInstallationStatusChart() {
    const statuses = ['Completed', 'Work In Progress', 'Proposal Shared', 'Inspection Done', 'Inspection Awaiting', 'Discussion', 'Payment Received'];
    const statusCounts = statuses.map(status => 
        allData.filter(d => d.installation_status === status).length
    );

    const ctx = document.getElementById('installationStatusChart').getContext('2d');
    charts.installationStatusChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: statuses,
            datasets: [{
                label: 'Count',
                data: statusCounts,
                backgroundColor: [
                    '#27ae60',
                    '#3498db',
                    '#f39c12',
                    '#9b59b6',
                    '#e74c3c',
                    '#1abc9c',
                    '#34495e'
                ],
                borderRadius: 8,
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function updateInstallationStatusChart() {
    const statuses = ['Completed', 'Work In Progress', 'Proposal Shared', 'Inspection Done', 'Inspection Awaiting', 'Discussion', 'Payment Received'];
    const statusCounts = statuses.map(status => 
        filteredData.filter(d => d.installation_status === status).length
    );
    charts.installationStatusChart.data.datasets[0].data = statusCounts;
    charts.installationStatusChart.update();
}

function createDaysToCompletionChart() {
    const activeCustomers = allData.filter(d => d.current_stage === 'Active');
    const daysData = activeCustomers.map(d => parseInt(d.days_active) || 0).sort((a, b) => a - b);

    const bins = [0, 50, 100, 150, 200, 250, 300, 350, 400];
    const binCounts = [];
    
    for (let i = 0; i < bins.length - 1; i++) {
        binCounts.push(daysData.filter(d => d >= bins[i] && d < bins[i + 1]).length);
    }

    const ctx = document.getElementById('daysToCompletionChart').getContext('2d');
    charts.daysToCompletionChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: bins.slice(0, -1).map((b, i) => b + '-' + bins[i + 1] + ' days'),
            datasets: [{
                label: 'Active Customers',
                data: binCounts,
                backgroundColor: '#00a86b',
                borderRadius: 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function updateDaysToCompletionChart() {
    const activeCustomers = filteredData.filter(d => d.current_stage === 'Active');
    const daysData = activeCustomers.map(d => parseInt(d.days_active) || 0).sort((a, b) => a - b);

    const bins = [0, 50, 100, 150, 200, 250, 300, 350, 400];
    const binCounts = [];
    
    for (let i = 0; i < bins.length - 1; i++) {
        binCounts.push(daysData.filter(d => d >= bins[i] && d < bins[i + 1]).length);
    }

    charts.daysToCompletionChart.data.datasets[0].data = binCounts;
    charts.daysToCompletionChart.update();
}

function createInstallationTable() {
    const tableData = filteredData
        .filter(d => d.current_stage === 'Active')
        .slice(0, 10)
        .map(d => ({
            customerId: d.customer_id,
            customerName: d.customer_name,
            installationDate: d.installation_date,
            status: d.installation_status,
            daysActive: d.days_active,
            notes: d.installation_notes
        }));

    let html = '<div class="table-responsive"><table class="table table-hover"><thead><tr>';
    html += '<th>Customer ID</th><th>Customer Name</th><th>Installation Date</th><th>Status</th><th>Days Active</th><th>Notes</th>';
    html += '</tr></thead><tbody>';

    tableData.forEach(row => {
        const statusBadge = getStatusBadge(row.status);
        html += `<tr>
            <td>${row.customerId}</td>
            <td>${row.customerName}</td>
            <td>${row.installationDate}</td>
            <td>${statusBadge}</td>
            <td>${row.daysActive}</td>
            <td><small>${row.notes}</small></td>
        </tr>`;
    });

    html += '</tbody></table></div>';
    document.getElementById('installationTable').innerHTML = html;
}

function createMaintenanceTierChart() {
    const tiers = [...new Set(allData.filter(d => d.maintenance_status === 'Active').map(d => d.maintenance_tier))].filter(t => t);
    const tierCounts = tiers.map(tier => 
        allData.filter(d => d.maintenance_status === 'Active' && d.maintenance_tier === tier).length
    );

    const ctx = document.getElementById('maintenanceTierChart').getContext('2d');
    charts.maintenanceTierChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: tiers,
            datasets: [{
                data: tierCounts,
                backgroundColor: [
                    '#FFD700',
                    '#C0C0C0',
                    '#CD7F32'
                ],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

function updateMaintenanceTierChart() {
    const tiers = [...new Set(filteredData.filter(d => d.maintenance_status === 'Active').map(d => d.maintenance_tier))].filter(t => t);
    const tierCounts = tiers.map(tier => 
        filteredData.filter(d => d.maintenance_status === 'Active' && d.maintenance_tier === tier).length
    );
    charts.maintenanceTierChart.data.labels = tiers;
    charts.maintenanceTierChart.data.datasets[0].data = tierCounts;
    charts.maintenanceTierChart.update();
}

function createRenewalChart() {
    const currentDate = new Date();
    const soon = filteredData.filter(d => {
        if (!d.renewal_date || d.renewal_date === 'NULL') return false;
        const renewalDate = new Date(d.renewal_date);
        const daysUntilRenewal = (renewalDate - currentDate) / (1000 * 60 * 60 * 24);
        return daysUntilRenewal <= 30 && daysUntilRenewal > 0;
    }).length;

    const active = filteredData.filter(d => {
        if (!d.renewal_date || d.renewal_date === 'NULL') return false;
        const renewalDate = new Date(d.renewal_date);
        const daysUntilRenewal = (renewalDate - currentDate) / (1000 * 60 * 60 * 24);
        return daysUntilRenewal > 30;
    }).length;

    const expired = filteredData.filter(d => {
        if (!d.renewal_date || d.renewal_date === 'NULL') return false;
        const renewalDate = new Date(d.renewal_date);
        return renewalDate < currentDate;
    }).length;

    const ctx = document.getElementById('renewalChart').getContext('2d');
    charts.renewalChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Active', 'Renewing Soon', 'Expired'],
            datasets: [{
                data: [active, soon, expired],
                backgroundColor: ['#27ae60', '#f39c12', '#e74c3c'],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updateRenewalChart() {
    const currentDate = new Date();
    const soon = filteredData.filter(d => {
        if (!d.renewal_date || d.renewal_date === 'NULL') return false;
        const renewalDate = new Date(d.renewal_date);
        const daysUntilRenewal = (renewalDate - currentDate) / (1000 * 60 * 60 * 24);
        return daysUntilRenewal <= 30 && daysUntilRenewal > 0;
    }).length;

    const active = filteredData.filter(d => {
        if (!d.renewal_date || d.renewal_date === 'NULL') return false;
        const renewalDate = new Date(d.renewal_date);
        const daysUntilRenewal = (renewalDate - currentDate) / (1000 * 60 * 60 * 24);
        return daysUntilRenewal > 30;
    }).length;

    const expired = filteredData.filter(d => {
        if (!d.renewal_date || d.renewal_date === 'NULL') return false;
        const renewalDate = new Date(d.renewal_date);
        return renewalDate < currentDate;
    }).length;

    charts.renewalChart.data.datasets[0].data = [active, soon, expired];
    charts.renewalChart.update();
}

function createUptimeStats() {
    const activeCustomers = filteredData.filter(d => d.current_stage === 'Active');
    const avgDaysActive = activeCustomers.length > 0 
        ? Math.round(activeCustomers.reduce((sum, d) => sum + (parseInt(d.days_active) || 0), 0) / activeCustomers.length)
        : 0;
    
    const totalSystemUptime = activeCustomers.reduce((sum, d) => sum + (parseInt(d.days_active) || 0), 0);
    const systemsCount = activeCustomers.length;

    let html = `
        <div class="stat-item">
            <div class="stat-label"><i class="fas fa-clock"></i> Average Uptime</div>
            <div class="stat-value">${avgDaysActive}<span class="stat-unit">days</span></div>
        </div>
        <div class="stat-item">
            <div class="stat-label"><i class="fas fa-cube"></i> Total Systems</div>
            <div class="stat-value">${systemsCount}<span class="stat-unit">active</span></div>
        </div>
        <div class="stat-item">
            <div class="stat-label"><i class="fas fa-chart-line"></i> Total Uptime Days</div>
            <div class="stat-value">${totalSystemUptime.toLocaleString()}<span class="stat-unit">cumulative</span></div>
        </div>
    `;

    document.getElementById('uptimeStats').innerHTML = html;
}

function createMaintenanceTable() {
    const tableData = filteredData
        .filter(d => d.current_stage === 'Active')
        .slice(0, 10)
        .map(d => ({
            customerId: d.customer_id,
            customerName: d.customer_name,
            maintenanceStart: d.maintenance_start_date,
            tier: d.maintenance_tier,
            renewalDate: d.renewal_date,
            daysActive: d.days_active
        }));

    let html = '<div class="table-responsive"><table class="table table-hover"><thead><tr>';
    html += '<th>Customer ID</th><th>Customer Name</th><th>Maintenance Start</th><th>Tier</th><th>Renewal Date</th><th>Days Active</th>';
    html += '</tr></thead><tbody>';

    tableData.forEach(row => {
        const tierBadge = row.tier === 'Premium' 
            ? '<span class="badge badge-success">Premium</span>' 
            : '<span class="badge badge-info">Standard</span>';
        html += `<tr>
            <td>${row.customerId}</td>
            <td>${row.customerName}</td>
            <td>${row.maintenanceStart}</td>
            <td>${tierBadge}</td>
            <td>${row.renewalDate}</td>
            <td>${row.daysActive}</td>
        </tr>`;
    });

    html += '</tbody></table></div>';
    document.getElementById('maintenanceTable').innerHTML = html;
}

function createDataTable() {
    let html = '<div class="table-responsive"><table class="table table-hover table-striped"><thead><tr>';
    html += '<th>Customer ID</th><th>Name</th><th>Company</th><th>Industry</th><th>City</th><th>Stage</th><th>Product</th><th>Price</th></tr>';
    html += '</thead><tbody>';

    filteredData.slice(0, 20).forEach(row => {
        const stageBadge = getStatusBadge(row.current_stage);
        html += `<tr>
            <td><strong>${row.customer_id}</strong></td>
            <td>${row.customer_name}</td>
            <td>${row.company_name}</td>
            <td>${row.industry}</td>
            <td>${row.city}</td>
            <td>${stageBadge}</td>
            <td>${row.product_type}</td>
            <td>₹${parseInt(row.product_price).toLocaleString('en-IN')}</td>
        </tr>`;
    });

    html += '</tbody></table></div>';
    document.getElementById('dataTableContainer').innerHTML = html;
}

// Helper Functions
function getStatusBadge(status) {
    const badges = {
        'Active': '<span class="badge badge-success">Active</span>',
        'Discussion': '<span class="badge badge-info">Discussion</span>',
        'Payment Received': '<span class="badge badge-warning">Payment Received</span>',
        'Inspection Done': '<span class="badge badge-info">Inspection Done</span>',
        'Inspection Awaiting': '<span class="badge badge-warning">Inspection Awaiting</span>',
        'Completed': '<span class="badge badge-success">Completed</span>',
        'Work In Progress': '<span class="badge badge-info">WIP</span>',
        'Proposal Shared': '<span class="badge badge-info">Proposal Shared</span>'
    };
    return badges[status] || status;
}

// Show/Hide Loading Spinner
function showLoadingSpinner(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = show ? 'flex' : 'none';
    }
}

function updateTimestamp() {
    try {
        const now = new Date();
        const dateStr = now.toLocaleDateString('en-IN') + ' ' + now.toLocaleTimeString('en-IN');
        const timeElement = document.getElementById('updateTime');
        if (timeElement) {
            timeElement.textContent = dateStr;
        }
    } catch(e) {
        console.error('Error updating timestamp:', e);
    }
}

function exportToCSV() {
    let csv = 'Customer ID,Name,Company,Email,Phone,Created Date,City,Industry,POC,Sales Person,Product,Price,Stage,Installation Status,Days Active\n';
    
    filteredData.forEach(row => {
        csv += `"${row.customer_id}","${row.customer_name}","${row.company_name}","${row.contact_email}","${row.contact_phone}","${row.created_date}","${row.city}","${row.industry}","${row.poc_name}","${row.assigned_salesperson}","${row.product_type}","${row.product_price}","${row.current_stage}","${row.installation_status}","${row.days_active}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'yoga_clean_air_data.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}
