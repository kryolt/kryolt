// ==========================================
// KRYOLT SERVICE CATEGORIES
// ==========================================

export const projectCategories = [
    {
        id: "analytics",
        number: "01",
        title: "Data Analytics & BI",
        description:
            "Interactive Power BI and SQL dashboards to track revenue, margins, and regional performance.",
        image: "/images/projects/analytics/category-cover.jpg",
    },
    {
        id: "excel",
        number: "02",
        title: "Excel & MIS Reporting",
        description:
            "Automated Excel MIS workbooks, P&L trackers, and executive review templates.",
        image: "/images/projects/excel/category-cover.jpg",
    },
    {
        id: "data-management",
        number: "03",
        title: "Data Cleaning & Management",
        description:
            "Deduplicated, standardized, and audit-ready CRM, inventory, and customer datasets.",
        image: "/images/projects/data-management/category-cover.jpg",
    },
    {
        id: "automation",
        number: "04",
        title: "Data & Workflow Automation",
        description:
            "Scheduled Python and Power Query pipelines that replace repetitive spreadsheet exports.",
        image: "/images/projects/automation/category-cover.jpg",
    },
];

// ==========================================
// KRYOLT PROJECTS & PACKAGES
// ==========================================

export const projects = [
    {
        id: "kry-analytics-01",
        slug: "sales-performance-dashboard",
        category: "analytics",
        title: "Sales Performance Dashboard",
        description:
            "Live revenue, order volume, margin, and territory tracking built for founders and sales heads.",
        overview:
            "Designed for retail, distribution, and B2B teams that want one source of truth across daily orders, product mix, discount impact, and regional targets.",
        thumbnail: "/images/projects/analytics/sales-dashboard.jpg",
        images: [
            "/images/projects/analytics/sales-dashboard.jpg",
            "/images/projects/analytics/category-cover.jpg",
        ],
        technologies: ["Power BI", "SQL", "DAX", "Power Query"],
        features: [
            "Net revenue, gross margin, and AOV KPIs",
            "Month-over-month and year-over-year trend views",
            "SKU and category contribution breakdown",
            "Zone, city, and rep-level target tracking",
            "Role-ready filters and exportable summaries",
        ],
        demoType: "powerbi",
        demoLabel: "Power BI Dashboard Walkthrough",
        videoUrl: "",
        demoUrl: "",
        sampleFileUrl: "",
        workflowSteps: [
            "Audit source exports and KPI definitions",
            "Clean and model sales, product, and calendar tables",
            "Build DAX measures and drill-down views",
            "Verify numbers against finance totals",
            "Hand over PBIX file and team walkthrough",
        ],
        price: {
            amount: 2500,
            currency: "INR",
            label: "Starting From",
            note: "Final scope depends on data sources, row volume, and custom visuals.",
        },
        deliveryTime: "3–5 Working Days",
        featured: true,
        isPublished: true,
    },
    {
        id: "kry-excel-01",
        slug: "monthly-business-mis-report",
        category: "excel",
        title: "Monthly Business MIS Report",
        description:
            "Structured Excel MIS pack combining revenue, operating expenses, receivables, and budget variance.",
        overview:
            "Replaces scattered monthly sheets with a locked template where raw entries feed clean summary tabs, variance checks, and board-ready charts.",
        thumbnail: "/images/projects/excel/monthly-mis.jpg",
        images: [
            "/images/projects/excel/monthly-mis.jpg",
            "/images/projects/excel/category-cover.jpg",
        ],
        technologies: ["Microsoft Excel", "Pivot Tables", "Power Query", "XLOOKUP"],
        features: [
            "Consolidated monthly P&L and expense summary",
            "Budget vs. actual variance indicators",
            "Aging and receivables snapshot",
            "Dynamic charts for leadership reviews",
            "Protected formula sheets with input guide",
        ],
        demoType: "excel",
        demoLabel: "Excel MIS Template Preview",
        videoUrl: "",
        demoUrl: "",
        sampleFileUrl: "",
        workflowSteps: [
            "Review current MIS sheets and pain points",
            "Separate raw inputs from calculation layers",
            "Configure XLOOKUP, SUMIFS, and Pivot summaries",
            "Add reconciliation and error checks",
            "Deliver workbook with SOP notes",
        ],
        price: {
            amount: 1500,
            currency: "INR",
            label: "Starting From",
            note: "Final scope depends on entity count and custom accounting mappings.",
        },
        deliveryTime: "2–4 Working Days",
        featured: true,
        isPublished: true,
    },
    {
        id: "kry-data-01",
        slug: "customer-data-cleaning",
        category: "data-management",
        title: "Customer Data Cleaning",
        description:
            "Deduplication, phone/email standardization, and field validation for CRM and billing lists.",
        overview:
            "Prepares messy exports from ERP, WhatsApp leads, and legacy spreadsheets so campaigns, invoicing, and analytics run without bounce or mismatch errors.",
        thumbnail: "/images/projects/data-management/customer-data.jpg",
        images: [
            "/images/projects/data-management/customer-data.jpg",
            "/images/projects/data-management/category-cover.jpg",
        ],
        technologies: ["Excel", "SQL", "Python", "Pandas"],
        features: [
            "Fuzzy and exact duplicate merging",
            "Country code, phone, and email formatting",
            "Missing-field flagging and company mapping",
            "Before/after reconciliation audit log",
            "Clean CSV, XLSX, and SQL-ready outputs",
        ],
        demoType: "data-cleaning",
        demoLabel: "Data Hygiene Audit & Sample",
        videoUrl: "",
        demoUrl: "",
        sampleFileUrl: "",
        workflowSteps: [
            "Profile raw records and error patterns",
            "Define merge rules with your team",
            "Normalize contacts, addresses, and IDs",
            "Run QA checks and export audit report",
            "Deliver clean master file and ruleset",
        ],
        price: {
            amount: 1000,
            currency: "INR",
            label: "Starting From",
            note: "Final scope depends on total record count and custom matching rules.",
        },
        deliveryTime: "1–3 Working Days",
        featured: true,
        isPublished: true,
    },
    {
        id: "kry-auto-01",
        slug: "automated-sales-reporting",
        category: "automation",
        title: "Automated Sales Reporting",
        description:
            "Repeatable pipeline that merges daily exports, validates columns, and builds scheduled reports.",
        overview:
            "Built for operations teams spending hours every week stitching CSVs together—turning a multi-step manual chore into a single refresh or script run.",
        thumbnail: "/images/projects/automation/sales-automation.jpg",
        images: [
            "/images/projects/automation/sales-automation.jpg",
            "/images/projects/automation/category-cover.jpg",
        ],
        technologies: ["Python", "Pandas", "Power Query", "Excel"],
        features: [
            "Multi-file folder ingestion and schema checks",
            "Automated SKU and tax/region enrichment",
            "Standardized output workbook generation",
            "Failure alerts for missing columns",
            "Documentation for easy maintenance",
        ],
        demoType: "automation",
        demoLabel: "Pipeline Architecture Overview",
        videoUrl: "",
        demoUrl: "",
        sampleFileUrl: "",
        workflowSteps: [
            "Map current manual steps and file formats",
            "Build transformation and validation logic",
            "Test against edge-case exports",
            "Schedule run or one-click refresh",
            "Deliver code, config, and handoff guide",
        ],
        price: {
            amount: 2500,
            currency: "INR",
            label: "Starting From",
            note: "Final scope depends on integrations, APIs, and hosting setup.",
        },
        deliveryTime: "3–5 Working Days",
        featured: true,
        isPublished: true,
    },
];

// ==========================================
// HELPERS
// ==========================================

export const getProjectsByCategory = (categoryId) => {
    return projects.filter((project) => project.category === categoryId);
};

export const getProjectBySlug = (slug) => {
    return projects.find((project) => project.slug === slug);
};

export const getCategoryProjectCount = (categoryId) => {
    return getProjectsByCategory(categoryId).length;
};