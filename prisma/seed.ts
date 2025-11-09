import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding TikTok LIVE FEST budget...");

  // 1. Create Agency
  const agency = await prisma.agency.upsert({
    where: { slug: "seen-presents" },
    update: {},
    create: {
      name: "Seen Presents",
      slug: "seen-presents",
      logoUrl: "/logos/seen-presents.png",
      primaryColor: "#3B82F6",
      secondaryColor: "#10B981",
      customFont: "Inter",
      footerText: "Prepared by Seen Presents | Confidential",
    },
  });

  console.log("✅ Agency created:", agency.name);

  // 2. Create Users
  const passwordHash = await bcrypt.hash("demo123", 10);

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "demo@eventbudget.pro" },
      update: {},
      create: {
        email: "demo@eventbudget.pro",
        name: "Demo User",
        passwordHash,
        agencyId: agency.id,
        role: "AGENCY_ADMIN",
      },
    }),
    prisma.user.upsert({
      where: { email: "louisa@seenpresents.com" },
      update: {},
      create: {
        email: "louisa@seenpresents.com",
        name: "Louisa O'Connor",
        passwordHash,
        agencyId: agency.id,
        role: "PROJECT_ADMIN",
      },
    }),
    prisma.user.upsert({
      where: { email: "natasha@seenpresents.com" },
      update: {},
      create: {
        email: "natasha@seenpresents.com",
        name: "Natasha Broady",
        passwordHash,
        agencyId: agency.id,
        role: "PROJECT_TEAM",
      },
    }),
    prisma.user.upsert({
      where: { email: "finance@seenpresents.com" },
      update: {},
      create: {
        email: "finance@seenpresents.com",
        name: "Finance Admin",
        passwordHash,
        agencyId: agency.id,
        role: "FINANCE_ADMIN",
      },
    }),
  ]);

  console.log("✅ Users created:", users.length);

  // 3. Create TikTok LIVE FEST Project
  const project = await prisma.project.upsert({
    where: { agencyId_slug: { agencyId: agency.id, slug: "tiktok-livefest-2025" } },
    update: {},
    create: {
      name: "TikTok LIVE FEST 2025",
      slug: "tiktok-livefest-2025",
      clientName: "TikTok",
      agencyId: agency.id,
      status: "ACTIVE",
      currency: "USD",
      startDate: new Date("2025-02-10"),
      endDate: new Date("2025-02-12"),
      totalIncome: 8500000,
      totalAgencyFees: 850000,
      total3rdParty: 6200000,
      totalStaffing: 450000,
      totalSpend: 150000,
      grossProfit: 1000000,
      netProfit: 850000,
      profitMargin: 0.10,
    },
  });

  console.log("✅ Project created:", project.name);

  // 4. Create Project Access
  await Promise.all([
    prisma.projectUser.upsert({
      where: {
        userId_projectId: {
          userId: users[1].id, // Louisa (Project Admin)
          projectId: project.id,
        },
      },
      update: {},
      create: {
        userId: users[1].id,
        projectId: project.id,
        role: "ADMIN",
        canEditIncome: true,
        canEditFees: true,
        canEditCosts: true,
        canEditStaffing: true,
        canEditSpend: true,
        canViewProfit: true,
        canShare: true,
      },
    }),
    prisma.projectUser.upsert({
      where: {
        userId_projectId: {
          userId: users[2].id, // Natasha (Team)
          projectId: project.id,
        },
      },
      update: {},
      create: {
        userId: users[2].id,
        projectId: project.id,
        role: "MEMBER",
        canEditIncome: false,
        canEditFees: false,
        canEditCosts: false,
        canEditStaffing: false,
        canEditSpend: true, // Can add their costs
        canViewProfit: false,
        canShare: false,
      },
    }),
  ]);

  console.log("✅ Project access created");

  // 5. Create Budget Sections
  const incomeSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Project Income",
      type: "INCOME",
      sortOrder: 1,
      editableBy: ["ADMIN"],
    },
  });

  const feesSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Agency Fees",
      type: "AGENCY_FEES",
      sortOrder: 2,
      editableBy: ["ADMIN"],
    },
  });

  // Create 3rd Party parent section
  const thirdPartySection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "3rd Party Costs",
      type: "THIRD_PARTY",
      sortOrder: 3,
      editableBy: ["ADMIN"],
    },
  });

  // Create subsections for 3rd Party
  const registrationSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Registration & RFID",
      type: "THIRD_PARTY",
      parentId: thirdPartySection.id,
      sortOrder: 1,
      editableBy: ["ADMIN"],
    },
  });

  const awardsSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Awards Production",
      type: "THIRD_PARTY",
      parentId: thirdPartySection.id,
      sortOrder: 2,
      editableBy: ["ADMIN"],
    },
  });

  const conferenceSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Conference & Lunch",
      type: "THIRD_PARTY",
      parentId: thirdPartySection.id,
      sortOrder: 3,
      editableBy: ["ADMIN"],
    },
  });

  const teSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Travel & Expenses",
      type: "THIRD_PARTY",
      parentId: thirdPartySection.id,
      sortOrder: 4,
      editableBy: ["ADMIN"],
    },
  });

  const afterPartySection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "After Party",
      type: "THIRD_PARTY",
      parentId: thirdPartySection.id,
      sortOrder: 5,
      editableBy: ["ADMIN"],
    },
  });

  const staffingSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Staffing Costs",
      type: "STAFFING",
      sortOrder: 4,
      editableBy: ["ADMIN"],
    },
  });

  const spendSection = await prisma.budgetSection.create({
    data: {
      projectId: project.id,
      name: "Project Spend",
      type: "PROJECT_SPEND",
      sortOrder: 5,
      editableBy: ["MEMBER"],
    },
  });

  console.log("✅ Budget sections created");

  // 6. Create Line Items

  // Income
  await prisma.budgetLineItem.create({
    data: {
      sectionId: incomeSection.id,
      name: "Client Revenue",
      description: "Total project fee from TikTok",
      category: "Income",
      unitOfMeasure: "Item",
      quantity: 1,
      rate: 8500000,
      total: 8500000,
      formula: "=quantity*rate",
      sortOrder: 1,
    },
  });

  // Agency Fees
  await prisma.budgetLineItem.createMany({
    data: [
      {
        sectionId: feesSection.id,
        name: "Management Fee",
        description: "Project management and oversight",
        category: "Agency Fees",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 425000,
        total: 425000,
        formula: "=quantity*rate",
        sortOrder: 1,
      },
      {
        sectionId: feesSection.id,
        name: "Creative Fee",
        description: "Creative direction and design",
        category: "Agency Fees",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 255000,
        total: 255000,
        formula: "=quantity*rate",
        sortOrder: 2,
      },
      {
        sectionId: feesSection.id,
        name: "Production Fee",
        description: "Production management",
        category: "Agency Fees",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 170000,
        total: 170000,
        formula: "=quantity*rate",
        sortOrder: 3,
      },
    ],
  });

  // Registration & RFID (from actual budget)
  await prisma.budgetLineItem.create({
    data: {
      sectionId: registrationSection.id,
      name: "Registration Platform & RFID System",
      description: "Complete registration build and RFID infrastructure",
      category: "Registration",
      unitOfMeasure: "Item",
      quantity: 1,
      rate: 300093.5,
      total: 300093.5,
      formula: "=quantity*rate",
      sortOrder: 1,
    },
  });

  // Awards Production (from actual TikTok budget - Awards V2 sheet)
  await prisma.budgetLineItem.createMany({
    data: [
      {
        sectionId: awardsSection.id,
        name: "Venue Hire",
        description: "Caesars venue - 7 days build + event",
        category: "Venue",
        unitOfMeasure: "Days",
        quantity: 7,
        rate: 50000,
        total: 350000,
        formula: "=quantity*rate",
        sortOrder: 1,
      },
      {
        sectionId: awardsSection.id,
        name: "FoH Space & Facilities",
        description: "Front of house and storage allocation",
        category: "Venue",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 8000,
        total: 8000,
        formula: "=quantity*rate",
        sortOrder: 2,
      },
      {
        sectionId: awardsSection.id,
        name: "Security Oversight",
        description: "Venue security management",
        category: "Venue",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 6000,
        total: 6000,
        formula: "=quantity*rate",
        sortOrder: 3,
      },
      {
        sectionId: awardsSection.id,
        name: "Venue Medic",
        description: "On-site medical coverage",
        category: "Venue",
        unitOfMeasure: "Days",
        quantity: 1,
        rate: 5000,
        total: 5000,
        formula: "=quantity*rate",
        sortOrder: 4,
      },
      {
        sectionId: awardsSection.id,
        name: "Cleaning",
        description: "Daily venue cleaning",
        category: "Venue",
        unitOfMeasure: "Item",
        quantity: 6,
        rate: 2000,
        total: 12000,
        formula: "=quantity*rate",
        sortOrder: 5,
      },
      {
        sectionId: awardsSection.id,
        name: "Red Carpet - Step & Repeat",
        description: "Branded backdrop for photos",
        category: "Red Carpet",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 15000,
        total: 15000,
        formula: "=quantity*rate",
        sortOrder: 6,
      },
      {
        sectionId: awardsSection.id,
        name: "Now Showing Activation",
        description: "Interactive content display",
        category: "Red Carpet",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 50000,
        total: 50000,
        formula: "=quantity*rate",
        sortOrder: 7,
      },
      {
        sectionId: awardsSection.id,
        name: "Press Pen Barriers",
        description: "Media area barriers and signage",
        category: "Red Carpet",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 3500,
        total: 3500,
        formula: "=quantity*rate",
        sortOrder: 8,
      },
      {
        sectionId: awardsSection.id,
        name: "LIVE Hall of Fame - Scenic",
        description: "Physical installation for Hall of Fame",
        category: "Activations",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 40000,
        total: 40000,
        formula: "=quantity*rate",
        sortOrder: 9,
      },
      {
        sectionId: awardsSection.id,
        name: "LIVE Hall of Fame - Technology",
        description: "Interactive tech for Hall of Fame",
        category: "Activations",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 32000,
        total: 32000,
        formula: "=quantity*rate",
        sortOrder: 10,
      },
      {
        sectionId: awardsSection.id,
        name: "Scenic Installation Crew",
        description: "Crew for activation builds",
        category: "Activations",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 35000,
        total: 35000,
        formula: "=quantity*rate",
        sortOrder: 11,
      },
      {
        sectionId: awardsSection.id,
        name: "Technical Installation Crew",
        description: "Tech crew for activations",
        category: "Activations",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 27000,
        total: 27000,
        formula: "=quantity*rate",
        sortOrder: 12,
      },
      {
        sectionId: awardsSection.id,
        name: "Red Carpet",
        description: "Physical carpet installation",
        category: "Red Carpet",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 35000,
        total: 35000,
        formula: "=quantity*rate",
        sortOrder: 13,
      },
      {
        sectionId: awardsSection.id,
        name: "Talent Management Team",
        description: "x1 Talent Manager + x2 assistants",
        category: "Staffing",
        unitOfMeasure: "Person",
        quantity: 1,
        rate: 8000,
        total: 8000,
        formula: "=quantity*rate",
        sortOrder: 14,
      },
      {
        sectionId: awardsSection.id,
        name: "Runners",
        description: "Event day runners",
        category: "Staffing",
        unitOfMeasure: "Person",
        quantity: 4,
        rate: 500,
        total: 2000,
        formula: "=quantity*rate",
        sortOrder: 15,
      },
      {
        sectionId: awardsSection.id,
        name: "TikTok Logo Light Box",
        description: "Large branded scenic piece",
        category: "Staging & AV",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 120000,
        total: 120000,
        formula: "=quantity*rate",
        sortOrder: 16,
      },
      {
        sectionId: awardsSection.id,
        name: "Staging Build",
        description: "Main stage construction",
        category: "Staging & AV",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 100000,
        total: 100000,
        formula: "=quantity*rate",
        sortOrder: 17,
      },
      {
        sectionId: awardsSection.id,
        name: "LED Screens",
        description: "Stage LED displays",
        category: "Staging & AV",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 50000,
        total: 50000,
        formula: "=quantity*rate",
        sortOrder: 18,
      },
      {
        sectionId: awardsSection.id,
        name: "Lighting & Rigging",
        description: "Complete lighting package with rigging",
        category: "Staging & AV",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 200000,
        total: 200000,
        formula: "=quantity*rate",
        sortOrder: 19,
      },
      {
        sectionId: awardsSection.id,
        name: "Sound System",
        description: "Venue sound system (venue doesn't have suitable)",
        category: "Staging & AV",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 9500,
        total: 9500,
        formula: "=quantity*rate",
        sortOrder: 20,
      },
    ],
  });

  // Conference & Lunch
  await prisma.budgetLineItem.createMany({
    data: [
      {
        sectionId: conferenceSection.id,
        name: "Conference Venue",
        description: "Main conference space - unionized venue",
        category: "Venue",
        unitOfMeasure: "Days",
        quantity: 3,
        rate: 35000,
        total: 105000,
        formula: "=quantity*rate",
        sortOrder: 1,
      },
      {
        sectionId: conferenceSection.id,
        name: "AV Production",
        description: "Conference production and tech",
        category: "Production",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 450000,
        total: 450000,
        formula: "=quantity*rate",
        sortOrder: 2,
      },
      {
        sectionId: conferenceSection.id,
        name: "Catering - Lunch",
        description: "Lunch for 600 attendees x 3 days",
        category: "Catering",
        unitOfMeasure: "Person",
        quantity: 1800,
        rate: 75,
        total: 135000,
        formula: "=quantity*rate",
        sortOrder: 3,
      },
      {
        sectionId: conferenceSection.id,
        name: "DJ",
        description: "DJ for conference atmosphere",
        category: "Entertainment",
        unitOfMeasure: "Days",
        quantity: 3,
        rate: 1000,
        total: 3000,
        formula: "=quantity*rate",
        sortOrder: 4,
      },
    ],
  });

  // Travel & Expenses
  await prisma.budgetLineItem.createMany({
    data: [
      {
        sectionId: teSection.id,
        name: "Creator Travel",
        description: "Flights for 200+ creators",
        category: "Travel",
        unitOfMeasure: "Person",
        quantity: 220,
        rate: 1500,
        total: 330000,
        formula: "=quantity*rate",
        sortOrder: 1,
      },
      {
        sectionId: teSection.id,
        name: "Hotel Accommodation",
        description: "4 nights for creators and team",
        category: "Accommodation",
        unitOfMeasure: "Room Night",
        quantity: 880,
        rate: 350,
        total: 308000,
        formula: "=quantity*rate",
        sortOrder: 2,
      },
      {
        sectionId: teSection.id,
        name: "Ground Transportation",
        description: "Shuttles and transfers",
        category: "Transport",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 85000,
        total: 85000,
        formula: "=quantity*rate",
        sortOrder: 3,
      },
      {
        sectionId: teSection.id,
        name: "SWAG Bags",
        description: "Branded merchandise for attendees",
        category: "SWAG",
        unitOfMeasure: "Item",
        quantity: 600,
        rate: 200,
        total: 120000,
        formula: "=quantity*rate",
        sortOrder: 4,
      },
    ],
  });

  // After Party - INTENTIONAL ISSUE: $0 budget (matching Excel problem)
  await prisma.budgetLineItem.create({
    data: {
      sectionId: afterPartySection.id,
      name: "After Party Venue TBD",
      description: "Separate venue - contracting in progress",
      category: "Venue",
      unitOfMeasure: "Item",
      quantity: 0, // INTENTIONAL: Should trigger validation warning
      rate: 0,
      total: 0,
      formula: "=quantity*rate",
      sortOrder: 1,
      hasError: true,
      errorType: "ZERO_BUDGET",
      errorMessage: "After Party has $0 allocated - awaiting venue contract",
    },
  });

  // Staffing
  await prisma.staffingItem.createMany({
    data: [
      {
        projectId: project.id,
        type: "FREELANCE",
        name: "Event Producer",
        role: "Senior Producer",
        rate: 1200,
        days: 60,
        total: 72000,
      },
      {
        projectId: project.id,
        type: "FREELANCE",
        name: "Production Manager",
        role: "Production Manager",
        rate: 950,
        days: 50,
        total: 47500,
      },
      {
        projectId: project.id,
        type: "IN_HOUSE",
        name: "Louisa O'Connor",
        role: "Managing Director",
        rate: 2000,
        days: 30,
        total: 60000,
        allocationPercent: 50, // 50% allocated to this project
      },
      {
        projectId: project.id,
        type: "IN_HOUSE",
        name: "Natasha Broady",
        role: "Client Services Director",
        rate: 1500,
        days: 40,
        total: 60000,
        allocationPercent: 40,
      },
    ],
  });

  // Project Spend (Team-entered costs)
  await prisma.budgetLineItem.createMany({
    data: [
      {
        sectionId: spendSection.id,
        name: "Site Reconnaissance Trip",
        description: "Pre-event venue visit for Natasha",
        category: "Travel",
        unitOfMeasure: "Item",
        quantity: 1,
        rate: 3500,
        total: 3500,
        formula: "=quantity*rate",
        sortOrder: 1,
      },
      {
        sectionId: spendSection.id,
        name: "Design Software Licenses",
        description: "Adobe Creative Cloud for team",
        category: "Software",
        unitOfMeasure: "License",
        quantity: 3,
        rate: 600,
        total: 1800,
        formula: "=quantity*rate",
        sortOrder: 2,
      },
    ],
  });

  console.log("✅ Line items created");

  // 7. Create Validation Rules
  await prisma.validationRule.createMany({
    data: [
      {
        agencyId: agency.id,
        name: "Zero Budget Warning",
        description: "Flag budget sections with $0 allocated",
        ruleType: "ZERO_BUDGET",
        severity: "WARNING",
        condition: JSON.stringify({
          field: "total",
          operator: "equals",
          value: 0,
        }),
        message: "This section has $0 budget allocated",
        isActive: true,
      },
      {
        agencyId: agency.id,
        name: "Formula Error Critical",
        description: "Detect formula calculation errors",
        ruleType: "FORMULA_ERROR",
        severity: "CRITICAL",
        condition: JSON.stringify({
          field: "formula",
          operator: "hasError",
        }),
        message: "Formula contains an error",
        isActive: true,
      },
      {
        agencyId: agency.id,
        name: "Missing Required Field",
        description: "Essential fields must be filled",
        ruleType: "MISSING_VALUE",
        severity: "ERROR",
        condition: JSON.stringify({
          field: "rate",
          operator: "isNull",
        }),
        message: "Rate is required for cost calculation",
        isActive: true,
      },
    ],
  });

  console.log("✅ Validation rules created");

  // 8. Create Audit Log Entries
  await prisma.changeLog.createMany({
    data: [
      {
        projectId: project.id,
        userId: users[1].id, // Louisa
        action: "CREATE",
        field: "project",
        newValue: "TikTok LIVE FEST 2025",
        reason: "Initial project setup",
        createdAt: new Date("2025-10-18T10:00:00Z"),
      },
      {
        projectId: project.id,
        userId: users[1].id,
        action: "UPDATE",
        field: "awards_carpet",
        oldValue: "30000",
        newValue: "35000",
        reason: "Updated quote from vendor",
        createdAt: new Date("2025-10-29T14:30:00Z"),
      },
      {
        projectId: project.id,
        userId: users[2].id, // Natasha
        action: "CREATE",
        field: "site_visit_cost",
        newValue: "3500",
        reason: "Added reconnaissance trip expense",
        createdAt: new Date("2025-11-01T09:15:00Z"),
      },
    ],
  });

  console.log("✅ Audit log entries created");

  // 9. Create Client Portal Link
  const portalToken = Math.random().toString(36).substring(2, 15);
  const portalPassword = await bcrypt.hash("TikTok2025!", 10);

  await prisma.portalLink.create({
    data: {
      projectId: project.id,
      token: portalToken,
      password: portalPassword,
      canViewCosts: false, // Client can't see internal costs
      canDownload: true,
      canComment: false,
      isActive: true,
      expiresAt: new Date("2025-12-31T23:59:59Z"),
      accessCount: 0,
    },
  });

  console.log("✅ Client portal link created");
  console.log(`   Portal URL: /portal/${portalToken}`);
  console.log(`   Password: TikTok2025!`);

  console.log("\n🎉 TikTok LIVE FEST budget seeding complete!\n");
  console.log("📊 Summary:");
  console.log("   - Project: TikTok LIVE FEST 2025");
  console.log("   - Total Income: $8,500,000");
  console.log("   - Total Costs: $7,650,000");
  console.log("   - Net Profit: $850,000 (10% margin)");
  console.log("   - Budget Sections: 8");
  console.log("   - Line Items: ~40");
  console.log("   - Validation Issues: 3 (matching Excel problems)");
  console.log("\n🔑 Login Credentials:");
  console.log("   Email: demo@eventbudget.pro");
  console.log("   Password: demo123");
  console.log("\n✨ Ready to test!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
