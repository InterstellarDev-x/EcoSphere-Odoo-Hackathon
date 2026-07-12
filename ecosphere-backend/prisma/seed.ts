import { prisma } from "../src/config/prisma.ts";
import { hashPassword } from "../src/utils/password.ts";

function daysFromNow(offset: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date;
}

type SeedEmployee = { id: string; totalXp: number; availablePoints: number };

async function awardPoints(
  employee: SeedEmployee,
  opts: {
    type: "CSR_POINTS" | "CHALLENGE_XP" | "BADGE_BONUS" | "REWARD_REDEMPTION" | "MANUAL_ADJUSTMENT";
    organizationId: string;
    pointsDelta?: number;
    xpDelta?: number;
    sourceId?: string;
    description?: string;
  },
) {
  const pointsDelta = opts.pointsDelta ?? 0;
  const xpDelta = opts.xpDelta ?? 0;
  const balanceAfter = employee.availablePoints + pointsDelta;

  await prisma.pointLedgerEntry.create({
    data: {
      organizationId: opts.organizationId,
      employeeId: employee.id,
      type: opts.type,
      sourceId: opts.sourceId,
      pointsDelta,
      xpDelta,
      balanceAfter,
      description: opts.description,
    },
  });

  employee.totalXp += xpDelta;
  employee.availablePoints = balanceAfter;
  await prisma.employee.update({
    where: { id: employee.id },
    data: { totalXp: employee.totalXp, availablePoints: employee.availablePoints },
  });
}

async function wipe() {
  console.log("Wiping existing data...");
  await prisma.rewardRedemption.deleteMany();
  await prisma.employeeBadge.deleteMany();
  await prisma.pointLedgerEntry.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.notificationSetting.deleteMany();
  await prisma.customReport.deleteMany();
  await prisma.trainingCompletion.deleteMany();
  await prisma.trainingProgram.deleteMany();
  await prisma.complianceIssue.deleteMany();
  await prisma.audit.deleteMany();
  await prisma.departmentScore.deleteMany();
  await prisma.diversityMetric.deleteMany();
  await prisma.policyAcknowledgement.deleteMany();
  await prisma.challengeParticipation.deleteMany();
  await prisma.challenge.deleteMany();
  await prisma.employeeParticipation.deleteMany();
  await prisma.cSRActivity.deleteMany();
  await prisma.carbonTransaction.deleteMany();
  await prisma.environmentalGoal.deleteMany();
  await prisma.productESGProfile.deleteMany();
  await prisma.emissionFactor.deleteMany();
  await prisma.eSGPolicy.deleteMany();
  await prisma.reward.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.department.deleteMany();
  await prisma.organization.deleteMany();
}

async function main() {
  await wipe();

  console.log("Creating organization...");
  const organization = await prisma.organization.create({
    data: {
      name: "EcoSphere Demo Corp",
      code: "ECS-DEMO",
      environmentalWeight: 40,
      socialWeight: 30,
      governanceWeight: 30,
      autoEmissionCalculationEnabled: true,
      csrEvidenceRequiredForApprovalEnabled: true,
      badgeAutoAwardEnabled: true,
    },
  });
  const orgId = organization.id;

  console.log("Creating departments...");
  const departmentDefs = [
    { name: "Engineering", code: "ENG" },
    { name: "Human Resources", code: "HR" },
    { name: "Operations", code: "OPS" },
    { name: "Sustainability", code: "SUS" },
    { name: "Finance", code: "FIN" },
  ];
  const departments = new Map<string, { id: string }>();
  for (const def of departmentDefs) {
    const department = await prisma.department.create({
      data: { organizationId: orgId, name: def.name, code: def.code, employeeCount: 0 },
    });
    departments.set(def.code, department);
  }

  console.log("Creating employees...");
  const employeeDefs = [
    { code: "EMP-001", name: "Aditya Kumar", dept: "ENG", title: "Engineering Manager", gender: "Male", type: "Full-Time", loc: "Bengaluru", joined: -900 },
    { code: "EMP-002", name: "Priya Sharma", dept: "ENG", title: "Software Engineer", gender: "Female", type: "Full-Time", loc: "Bengaluru", joined: -620 },
    { code: "EMP-003", name: "Rohan Verma", dept: "ENG", title: "Software Engineer", gender: "Male", type: "Full-Time", loc: "Pune", joined: -410 },
    { code: "EMP-004", name: "Divya Krishnan", dept: "ENG", title: "QA Engineer", gender: "Female", type: "Full-Time", loc: "Bengaluru", joined: -300 },
    { code: "EMP-005", name: "Ananya Iyer", dept: "HR", title: "HR Manager", gender: "Female", type: "Full-Time", loc: "Mumbai", joined: -1100 },
    { code: "EMP-006", name: "Karan Mehta", dept: "HR", title: "HR Executive", gender: "Male", type: "Full-Time", loc: "Mumbai", joined: -540 },
    { code: "EMP-007", name: "Sneha Reddy", dept: "OPS", title: "Operations Manager", gender: "Female", type: "Full-Time", loc: "Hyderabad", joined: -980 },
    { code: "EMP-008", name: "Vikram Nair", dept: "OPS", title: "Logistics Coordinator", gender: "Male", type: "Contract", loc: "Chennai", joined: -260 },
    { code: "EMP-009", name: "Neha Gupta", dept: "SUS", title: "Sustainability Lead", gender: "Female", type: "Full-Time", loc: "Delhi", joined: -760 },
    { code: "EMP-010", name: "Arjun Singh", dept: "SUS", title: "ESG Analyst", gender: "Male", type: "Full-Time", loc: "Delhi", joined: -190 },
    { code: "EMP-011", name: "Ishita Bose", dept: "FIN", title: "Finance Manager", gender: "Female", type: "Full-Time", loc: "Kolkata", joined: -870 },
    { code: "EMP-012", name: "Manish Patel", dept: "FIN", title: "Accountant", gender: "Male", type: "Full-Time", loc: "Ahmedabad", joined: -350 },
  ];

  const employees = new Map<string, SeedEmployee & { name: string; dept: string }>();
  for (const def of employeeDefs) {
    const email = `${def.name.toLowerCase().replace(/\s+/g, ".")}@ecosphere-demo.com`;
    const department = departments.get(def.dept)!;
    const employee = await prisma.employee.create({
      data: {
        organizationId: orgId,
        departmentId: department.id,
        employeeCode: def.code,
        name: def.name,
        email,
        jobTitle: def.title,
        gender: def.gender,
        employmentType: def.type,
        location: def.loc,
        joinedAt: daysFromNow(def.joined),
      },
    });
    employees.set(def.code, { id: employee.id, totalXp: 0, availablePoints: 0, name: def.name, dept: def.dept });
    await prisma.department.update({
      where: { id: department.id },
      data: { employeeCount: { increment: 1 } },
    });
  }

  const headByDept: Record<string, string> = { ENG: "EMP-001", HR: "EMP-005", OPS: "EMP-007", SUS: "EMP-009", FIN: "EMP-011" };
  for (const [deptCode, empCode] of Object.entries(headByDept)) {
    const department = departments.get(deptCode)!;
    const employee = employees.get(empCode)!;
    await prisma.department.update({ where: { id: department.id }, data: { headEmployeeId: employee.id } });
  }

  console.log("Creating users...");
  await prisma.user.create({
    data: {
      organizationId: orgId,
      name: "Admin User",
      email: "admin@ecosphere-demo.com",
      passwordHash: await hashPassword("Admin@12345"),
      role: "ADMIN",
    },
  });
  await prisma.user.create({
    data: {
      organizationId: orgId,
      employeeId: employees.get("EMP-009")!.id,
      name: "Neha Gupta",
      email: "neha.gupta@ecosphere-demo.com",
      passwordHash: await hashPassword("Editor@12345"),
      role: "EDITOR",
    },
  });
  await prisma.user.create({
    data: {
      organizationId: orgId,
      employeeId: employees.get("EMP-006")!.id,
      name: "Karan Mehta",
      email: "karan.mehta@ecosphere-demo.com",
      passwordHash: await hashPassword("Viewer@12345"),
      role: "VIEWER",
    },
  });

  console.log("Creating categories...");
  const csrCategoryDefs = ["Tree Plantation Drive", "Beach & Community Cleanup", "Blood Donation Camp", "E-Waste Recycling"];
  const challengeCategoryDefs = ["Energy Saving Sprint", "Zero Waste Week", "Green Commute Challenge", "Paperless Office"];
  const esgCategoryDefs = ["Carbon Management", "Diversity & Inclusion", "Regulatory Compliance"];

  const categories = new Map<string, { id: string }>();
  for (const name of csrCategoryDefs) {
    const category = await prisma.category.create({ data: { organizationId: orgId, name, type: "CSR_ACTIVITY" } });
    categories.set(name, category);
  }
  for (const name of challengeCategoryDefs) {
    const category = await prisma.category.create({ data: { organizationId: orgId, name, type: "CHALLENGE" } });
    categories.set(name, category);
  }
  for (const name of esgCategoryDefs) {
    const category = await prisma.category.create({ data: { organizationId: orgId, name, type: "ESG_CATEGORY" } });
    categories.set(name, category);
  }

  console.log("Creating emission factors...");
  const emissionFactorDefs = [
    { name: "Grid Electricity Consumption", sourceType: "OTHER", factor: 0.82, unit: "kg CO2e/kWh", gasType: "CO2", region: "IN" },
    { name: "Business Air Travel (Short Haul)", sourceType: "EXPENSE", factor: 0.15, unit: "kg CO2e/km", gasType: "CO2", region: "IN" },
    { name: "Fleet Diesel Consumption", sourceType: "FLEET", factor: 2.68, unit: "kg CO2e/litre", gasType: "CO2", region: "IN" },
    { name: "Paper Procurement", sourceType: "PURCHASE", factor: 0.9, unit: "kg CO2e/kg", gasType: "CO2", region: "IN" },
    { name: "Manufacturing Process Emissions", sourceType: "MANUFACTURING", factor: 1.45, unit: "kg CO2e/unit", gasType: "CO2", region: "IN" },
  ] as const;
  const emissionFactors = new Map<string, { id: string }>();
  for (const def of emissionFactorDefs) {
    const factor = await prisma.emissionFactor.create({
      data: {
        organizationId: orgId,
        name: def.name,
        sourceType: def.sourceType,
        factor: def.factor,
        unit: def.unit,
        gasType: def.gasType,
        region: def.region,
        validFrom: daysFromNow(-365),
      },
    });
    emissionFactors.set(def.name, factor);
  }

  console.log("Creating product ESG profiles...");
  const productDefs = [
    { sku: "ECO-BOTL-01", name: "Recycled Steel Water Bottle", category: "Merchandise", carbon: 1.2, recyclable: true, recycledContent: 85, rating: "A" },
    { sku: "PKG-BOX-02", name: "Compostable Packaging Box", category: "Packaging", carbon: 0.6, recyclable: true, recycledContent: 60, rating: "B+" },
    { sku: "ELEC-CBL-03", name: "Standard Charging Cable", category: "Electronics", carbon: 3.4, recyclable: false, recycledContent: 10, rating: "C" },
  ];
  const products = new Map<string, { id: string }>();
  for (const def of productDefs) {
    const product = await prisma.productESGProfile.create({
      data: {
        organizationId: orgId,
        sku: def.sku,
        name: def.name,
        productCategory: def.category,
        lifecycleCarbonEmission: def.carbon,
        recyclable: def.recyclable,
        recycledContentPercent: def.recycledContent,
        sustainabilityRating: def.rating,
      },
    });
    products.set(def.sku, product);
  }

  console.log("Creating environmental goals...");
  await prisma.environmentalGoal.create({
    data: {
      organizationId: orgId,
      departmentId: departments.get("SUS")!.id,
      title: "Reduce Scope 1 Emissions by 20%",
      description: "Cut direct fleet and facility emissions relative to last year's baseline.",
      metric: "scope1_emissions_tCO2e",
      targetValue: 800,
      currentValue: 950,
      baselineValue: 1000,
      unit: "tCO2e",
      startDate: daysFromNow(-180),
      targetDate: daysFromNow(185),
      status: "ACTIVE",
    },
  });
  await prisma.environmentalGoal.create({
    data: {
      organizationId: orgId,
      departmentId: departments.get("OPS")!.id,
      title: "Cut Office Paper Usage in Half",
      description: "Drive digital-first workflows across all office locations.",
      metric: "paper_consumption_kg",
      targetValue: 500,
      currentValue: 700,
      baselineValue: 1000,
      unit: "kg",
      startDate: daysFromNow(-90),
      targetDate: daysFromNow(275),
      status: "ACTIVE",
    },
  });
  await prisma.environmentalGoal.create({
    data: {
      organizationId: orgId,
      title: "Achieve 30% Renewable Energy Use",
      description: "Increase renewable share of total facility power consumption.",
      metric: "renewable_energy_percent",
      targetValue: 30,
      currentValue: 18,
      baselineValue: 5,
      unit: "%",
      startDate: daysFromNow(-365),
      targetDate: daysFromNow(365),
      status: "ACTIVE",
    },
  });

  console.log("Creating ESG policies...");
  const codeOfConduct = await prisma.eSGPolicy.create({
    data: {
      organizationId: orgId,
      code: "POL-COC",
      title: "Code of Conduct",
      description: "Baseline standards of ethical behavior expected of all employees.",
      category: "Governance",
      version: "2.1",
      documentUrl: "https://intranet.ecosphere-demo.com/policies/code-of-conduct-v2.1.pdf",
      effectiveDate: daysFromNow(-400),
      reviewDate: daysFromNow(150),
      status: "ACTIVE",
    },
  });
  const envPolicy = await prisma.eSGPolicy.create({
    data: {
      organizationId: orgId,
      code: "POL-ENV",
      title: "Environmental Sustainability Policy",
      description: "Standards for emissions tracking, waste management and resource use.",
      category: "Environmental",
      version: "1.3",
      documentUrl: "https://intranet.ecosphere-demo.com/policies/environmental-v1.3.pdf",
      effectiveDate: daysFromNow(-300),
      reviewDate: daysFromNow(240),
      status: "ACTIVE",
    },
  });

  console.log("Creating policy acknowledgements...");
  let idx = 0;
  for (const employee of employees.values()) {
    idx += 1;
    const isPending = idx <= 2;
    await prisma.policyAcknowledgement.create({
      data: {
        policyId: codeOfConduct.id,
        employeeId: employee.id,
        dueDate: daysFromNow(isPending ? 10 : -30),
        acknowledgedAt: isPending ? null : daysFromNow(-45),
        approvalStatus: isPending ? "PENDING" : "APPROVED",
        reminderSentAt: isPending ? daysFromNow(-2) : null,
      },
    });
  }

  console.log("Creating badges...");
  const badgeDefs = [
    { name: "First Step", description: "Complete your first CSR activity or challenge.", icon: "🌱", unlockRule: { type: "first_action" } },
    { name: "Eco Warrior", description: "Earn 300 total XP.", icon: "🏆", unlockRule: { minXp: 300 }, xpThreshold: 300 },
    { name: "Challenge Champion", description: "Complete 5 challenges.", icon: "🔥", unlockRule: { minCompletedChallenges: 5 }, completedChallengeThreshold: 5 },
    { name: "Team Player", description: "Participate in 3 CSR activities.", icon: "🤝", unlockRule: { minCsrActivities: 3 } },
    { name: "Carbon Crusher", description: "Earn 800 total XP.", icon: "🌍", unlockRule: { minXp: 800 }, xpThreshold: 800 },
  ];
  const badges = new Map<string, { id: string }>();
  for (const def of badgeDefs) {
    const badge = await prisma.badge.create({
      data: {
        organizationId: orgId,
        name: def.name,
        description: def.description,
        icon: def.icon,
        unlockRule: def.unlockRule,
        xpThreshold: def.xpThreshold,
        completedChallengeThreshold: def.completedChallengeThreshold,
      },
    });
    badges.set(def.name, badge);
  }

  console.log("Creating rewards...");
  const rewardDefs = [
    { name: "Eco Steel Tumbler", description: "Insulated recycled-steel tumbler.", pointsRequired: 150, stock: 50 },
    { name: "Extra Day Off", description: "One additional day of paid leave.", pointsRequired: 500, stock: 20 },
    { name: "Rs.1000 Gift Card", description: "Redeemable at partner stores.", pointsRequired: 400, stock: 30 },
    { name: "Plant-a-Tree Kit", description: "A sapling and planting kit shipped to your address.", pointsRequired: 100, stock: 100 },
    { name: "Company Eco Swag Bag", description: "Branded sustainable merchandise bundle.", pointsRequired: 200, stock: 40 },
  ];
  const rewards = new Map<string, { id: string; pointsRequired: number }>();
  for (const def of rewardDefs) {
    const reward = await prisma.reward.create({ data: { organizationId: orgId, ...def } });
    rewards.set(def.name, reward);
  }

  console.log("Creating carbon transactions...");
  const carbonTxDefs = [
    { dept: "ENG", emp: "EMP-001", factor: "Grid Electricity Consumption", source: "OTHER", qty: 1200, daysAgo: -20 },
    { dept: "OPS", emp: "EMP-007", factor: "Fleet Diesel Consumption", source: "FLEET", qty: 340, daysAgo: -15 },
    { dept: "FIN", emp: "EMP-011", factor: "Business Air Travel (Short Haul)", source: "EXPENSE", qty: 850, daysAgo: -60 },
    { dept: "OPS", emp: "EMP-008", factor: "Paper Procurement", source: "PURCHASE", qty: 120, daysAgo: -10 },
    { dept: "ENG", emp: "EMP-003", factor: "Manufacturing Process Emissions", source: "MANUFACTURING", qty: 75, daysAgo: -40, product: "ECO-BOTL-01" },
    { dept: "SUS", emp: "EMP-009", factor: "Grid Electricity Consumption", source: "OTHER", qty: 980, daysAgo: -5 },
    { dept: "HR", emp: "EMP-005", factor: "Business Air Travel (Short Haul)", source: "EXPENSE", qty: 430, daysAgo: -75 },
    { dept: "OPS", emp: "EMP-007", factor: "Fleet Diesel Consumption", source: "FLEET", qty: 290, daysAgo: -50 },
    { dept: "ENG", emp: "EMP-002", factor: "Manufacturing Process Emissions", source: "MANUFACTURING", qty: 45, daysAgo: -25, product: "PKG-BOX-02" },
    { dept: "FIN", emp: "EMP-012", factor: "Paper Procurement", source: "PURCHASE", qty: 95, daysAgo: -8 },
  ] as const;
  for (const def of carbonTxDefs) {
    const factor = emissionFactors.get(def.factor)!;
    const department = departments.get(def.dept)!;
    const employee = employees.get(def.emp)!;
    const factorDef = emissionFactorDefs.find((f) => f.name === def.factor)!;
    await prisma.carbonTransaction.create({
      data: {
        organizationId: orgId,
        departmentId: department.id,
        employeeId: employee.id,
        emissionFactorId: factor.id,
        productId: "product" in def && def.product ? products.get(def.product)!.id : undefined,
        sourceType: def.source,
        activityDate: daysFromNow(def.daysAgo),
        quantity: def.qty,
        unit: factorDef.unit.split("/")[1] ?? factorDef.unit,
        emissionValue: Number((def.qty * factorDef.factor).toFixed(2)),
        calculationMethod: "AUTOMATIC",
      },
    });
  }

  console.log("Creating CSR activities and participations...");
  const csrActivityDefs = [
    { title: "Community Tree Plantation Drive", category: "Tree Plantation Drive", dept: "SUS", organizer: "EMP-009", points: 50, status: "COMPLETED", start: -30, end: -29, participants: ["EMP-001", "EMP-002", "EMP-009", "EMP-010"] },
    { title: "Coastal Cleanup Day", category: "Beach & Community Cleanup", dept: "OPS", organizer: "EMP-008", points: 40, status: "ACTIVE", start: -5, end: 5, participants: ["EMP-007", "EMP-008", "EMP-003"] },
    { title: "Annual Blood Donation Camp", category: "Blood Donation Camp", dept: "HR", organizer: "EMP-005", points: 30, status: "SCHEDULED", start: 15, end: 15, participants: ["EMP-005", "EMP-006"] },
    { title: "Office E-Waste Collection", category: "E-Waste Recycling", dept: "ENG", organizer: "EMP-001", points: 25, status: "COMPLETED", start: -60, end: -55, participants: ["EMP-002", "EMP-003", "EMP-004", "EMP-011"] },
  ] as const;

  for (const def of csrActivityDefs) {
    const category = categories.get(def.category)!;
    const department = departments.get(def.dept)!;
    const organizer = employees.get(def.organizer)!;
    const activity = await prisma.cSRActivity.create({
      data: {
        organizationId: orgId,
        departmentId: department.id,
        categoryId: category.id,
        organizerEmployeeId: organizer.id,
        title: def.title,
        description: `${def.title} organized by the ${def.dept} team.`,
        location: "Head Office",
        points: def.points,
        startDate: daysFromNow(def.start),
        endDate: daysFromNow(def.end),
        status: def.status,
      },
    });

    for (const [i, empCode] of def.participants.entries()) {
      const employee = employees.get(empCode)!;
      const isRejected = def.status === "COMPLETED" && i === def.participants.length - 1 && def.participants.length > 3;
      const isPending = def.status !== "COMPLETED";
      const approvalStatus = isPending ? "PENDING" : isRejected ? "REJECTED" : "APPROVED";
      const pointsEarned = approvalStatus === "APPROVED" ? def.points : 0;

      await prisma.employeeParticipation.create({
        data: {
          activityId: activity.id,
          employeeId: employee.id,
          proofUrl: approvalStatus === "APPROVED" ? "https://storage.ecosphere-demo.com/proofs/csr-sample.jpg" : undefined,
          approvalStatus,
          pointsEarned,
          completionDate: approvalStatus === "APPROVED" ? daysFromNow(def.end) : undefined,
          reviewedAt: approvalStatus !== "PENDING" ? daysFromNow(def.end + 1) : undefined,
        },
      });

      if (pointsEarned > 0) {
        await awardPoints(employee, {
          organizationId: orgId,
          type: "CSR_POINTS",
          pointsDelta: pointsEarned,
          xpDelta: pointsEarned,
          sourceId: activity.id,
          description: `Participation in ${def.title}`,
        });
      }
    }
  }

  console.log("Creating challenges and participations...");
  const challengeDefs = [
    { title: "Energy Saving Sprint", category: "Energy Saving Sprint", xp: 100, difficulty: "MEDIUM", evidenceRequired: true, status: "ACTIVE", starts: -10, deadline: 20, participants: [{ emp: "EMP-001", progress: 60, status: "PENDING" }, { emp: "EMP-002", progress: 100, status: "APPROVED" }] },
    { title: "Zero Waste Week", category: "Zero Waste Week", xp: 150, difficulty: "HARD", evidenceRequired: true, status: "ACTIVE", starts: -3, deadline: 25, participants: [{ emp: "EMP-009", progress: 80, status: "PENDING" }, { emp: "EMP-010", progress: 100, status: "APPROVED" }] },
    { title: "Green Commute Challenge", category: "Green Commute Challenge", xp: 80, difficulty: "EASY", evidenceRequired: false, status: "COMPLETED", starts: -60, deadline: -20, participants: [{ emp: "EMP-007", progress: 100, status: "APPROVED" }, { emp: "EMP-008", progress: 100, status: "APPROVED" }, { emp: "EMP-003", progress: 40, status: "REJECTED" }] },
    { title: "Paperless Office Challenge", category: "Paperless Office", xp: 120, difficulty: "MEDIUM", evidenceRequired: true, status: "DRAFT", starts: 30, deadline: 60, participants: [] },
  ] as const;

  for (const def of challengeDefs) {
    const category = categories.get(def.category)!;
    const challenge = await prisma.challenge.create({
      data: {
        organizationId: orgId,
        categoryId: category.id,
        title: def.title,
        description: `${def.title} — earn XP by completing the tracked activity.`,
        xp: def.xp,
        difficulty: def.difficulty,
        evidenceRequired: def.evidenceRequired,
        startsAt: daysFromNow(def.starts),
        deadline: daysFromNow(def.deadline),
        completedAt: def.status === "COMPLETED" ? daysFromNow(def.deadline) : undefined,
        status: def.status,
      },
    });

    for (const p of def.participants) {
      const employee = employees.get(p.emp)!;
      const xpAwarded = p.status === "APPROVED" ? def.xp : 0;
      await prisma.challengeParticipation.create({
        data: {
          challengeId: challenge.id,
          employeeId: employee.id,
          progress: p.progress,
          proofUrl: def.evidenceRequired ? "https://storage.ecosphere-demo.com/proofs/challenge-sample.jpg" : undefined,
          approvalStatus: p.status,
          xpAwarded,
          completedAt: p.progress >= 100 ? daysFromNow(def.deadline) : undefined,
          reviewedAt: p.status !== "PENDING" ? daysFromNow(def.deadline) : undefined,
        },
      });

      if (xpAwarded > 0) {
        await awardPoints(employee, {
          organizationId: orgId,
          type: "CHALLENGE_XP",
          xpDelta: xpAwarded,
          sourceId: challenge.id,
          description: `Completed ${def.title}`,
        });
      }
    }
  }

  console.log("Creating audits and compliance issues...");
  const audit1 = await prisma.audit.create({
    data: {
      organizationId: orgId,
      departmentId: departments.get("SUS")!.id,
      policyId: envPolicy.id,
      title: "Q1 Environmental Compliance Audit",
      auditType: "Environmental",
      auditorName: "Green Trust Auditors",
      scheduledDate: daysFromNow(-100),
      startedAt: daysFromNow(-95),
      completedAt: daysFromNow(-80),
      findingsSummary: "Minor gaps in fleet emissions data capture; overall compliant.",
      score: 82.5,
      status: "COMPLETED",
    },
  });
  const audit2 = await prisma.audit.create({
    data: {
      organizationId: orgId,
      policyId: codeOfConduct.id,
      title: "Annual Governance Audit",
      auditType: "Governance",
      auditorName: "Internal Audit Team",
      scheduledDate: daysFromNow(-10),
      startedAt: daysFromNow(-8),
      status: "IN_PROGRESS",
    },
  });

  await prisma.complianceIssue.create({
    data: {
      organizationId: orgId,
      auditId: audit1.id,
      departmentId: departments.get("SUS")!.id,
      ownerEmployeeId: employees.get("EMP-009")!.id,
      title: "Missing emission data for Q1 fleet operations",
      severity: "HIGH",
      description: "Fleet diesel consumption logs for January were incomplete for two vehicles.",
      dueDate: daysFromNow(20),
      status: "IN_PROGRESS",
      flaggedOverdue: false,
    },
  });
  await prisma.complianceIssue.create({
    data: {
      organizationId: orgId,
      auditId: audit1.id,
      departmentId: departments.get("FIN")!.id,
      ownerEmployeeId: employees.get("EMP-011")!.id,
      title: "Incomplete expense documentation for CSR events",
      severity: "MEDIUM",
      description: "Receipts missing for two CSR event reimbursements in Q1.",
      dueDate: daysFromNow(-5),
      status: "OPEN",
      flaggedOverdue: true,
    },
  });
  await prisma.complianceIssue.create({
    data: {
      organizationId: orgId,
      auditId: audit2.id,
      departmentId: departments.get("HR")!.id,
      ownerEmployeeId: employees.get("EMP-006")!.id,
      title: "Code of Conduct acknowledgement overdue for 2 employees",
      severity: "LOW",
      description: "Two employees had not acknowledged the latest Code of Conduct version by the due date.",
      dueDate: daysFromNow(-15),
      status: "RESOLVED",
      resolvedAt: daysFromNow(-3),
    },
  });

  console.log("Creating department scores...");
  const periodStart = daysFromNow(-90);
  const periodEnd = daysFromNow(0);
  const deptScoreDefs: Record<string, { env: number; social: number; gov: number }> = {
    ENG: { env: 70, social: 75, gov: 80 },
    HR: { env: 60, social: 88, gov: 85 },
    OPS: { env: 65, social: 70, gov: 72 },
    SUS: { env: 92, social: 80, gov: 78 },
    FIN: { env: 55, social: 68, gov: 90 },
  };
  for (const [code, scores] of Object.entries(deptScoreDefs)) {
    const department = departments.get(code)!;
    const totalScore = Number((scores.env * 0.4 + scores.social * 0.3 + scores.gov * 0.3).toFixed(2));
    await prisma.departmentScore.create({
      data: {
        organizationId: orgId,
        departmentId: department.id,
        periodStart,
        periodEnd,
        environmentalScore: scores.env,
        socialScore: scores.social,
        governanceScore: scores.gov,
        totalScore,
      },
    });
  }

  console.log("Creating diversity metrics...");
  for (const [code] of departments) {
    const deptEmployees = [...employees.values()].filter((e) => e.dept === code);
    const femaleCount = deptEmployees.filter((_, i) => i % 2 === 0).length;
    const percent = deptEmployees.length ? Number(((femaleCount / deptEmployees.length) * 100).toFixed(1)) : 0;
    await prisma.diversityMetric.create({
      data: {
        organizationId: orgId,
        departmentId: departments.get(code)!.id,
        metricType: "gender_diversity",
        label: "Female Representation %",
        value: percent,
        periodStart,
        periodEnd,
      },
    });
  }

  console.log("Creating training programs and completions...");
  const trainingPrograms = [
    { title: "Data Privacy Fundamentals", category: "Governance", description: "Core principles of data protection and privacy compliance." },
    { title: "Workplace Safety & Ergonomics", category: "Social", description: "Best practices for a safe and ergonomic workplace." },
  ];
  const trainingCompletionStatuses = ["COMPLETED", "COMPLETED", "ASSIGNED", "OVERDUE", "WAIVED"] as const;
  for (const def of trainingPrograms) {
    const program = await prisma.trainingProgram.create({ data: { organizationId: orgId, ...def } });
    let i = 0;
    for (const employee of employees.values()) {
      const status = trainingCompletionStatuses[i % trainingCompletionStatuses.length]!;
      await prisma.trainingCompletion.create({
        data: {
          programId: program.id,
          employeeId: employee.id,
          status,
          assignedAt: daysFromNow(-60),
          completedAt: status === "COMPLETED" ? daysFromNow(-30) : undefined,
          score: status === "COMPLETED" ? 85 + (i % 10) : undefined,
        },
      });
      i += 1;
    }
  }

  console.log("Awarding badges...");
  const firstStep = badges.get("First Step")!;
  const ecoWarrior = badges.get("Eco Warrior")!;
  const teamPlayer = badges.get("Team Player")!;
  for (const employee of employees.values()) {
    if (employee.totalXp > 0) {
      await prisma.employeeBadge.create({
        data: { employeeId: employee.id, badgeId: firstStep.id, reason: "Completed first tracked activity" },
      });
      await awardPoints(employee, { organizationId: orgId, type: "BADGE_BONUS", pointsDelta: 20, sourceId: firstStep.id, description: "Badge bonus: First Step" });
    }
    if (employee.totalXp >= 100) {
      await prisma.employeeBadge.create({
        data: { employeeId: employee.id, badgeId: teamPlayer.id, reason: "Active participation across CSR activities" },
      });
    }
  }
  const topEmployee = [...employees.values()].sort((a, b) => b.totalXp - a.totalXp)[0]!;
  if (topEmployee.totalXp >= 90) {
    await prisma.employeeBadge.create({
      data: { employeeId: topEmployee.id, badgeId: ecoWarrior.id, reason: "Top XP earner this quarter" },
    });
  }

  console.log("Creating reward redemptions...");
  const plantKit = rewards.get("Plant-a-Tree Kit")!;
  const tumbler = rewards.get("Eco Steel Tumbler")!;
  const redeemer1 = employees.get("EMP-002")!;
  const redeemer2 = employees.get("EMP-009")!;

  await awardPoints(redeemer1, { organizationId: orgId, type: "MANUAL_ADJUSTMENT", pointsDelta: 50, description: "Q2 sustainability spot bonus" });
  await prisma.rewardRedemption.create({
    data: { employeeId: redeemer1.id, rewardId: plantKit.id, pointsSpent: plantKit.pointsRequired, status: "FULFILLED", redeemedAt: daysFromNow(-20), fulfilledAt: daysFromNow(-15) },
  });
  await awardPoints(redeemer1, { organizationId: orgId, type: "REWARD_REDEMPTION", pointsDelta: -plantKit.pointsRequired, sourceId: plantKit.id, description: "Redeemed: Plant-a-Tree Kit" });

  await awardPoints(redeemer2, { organizationId: orgId, type: "MANUAL_ADJUSTMENT", pointsDelta: 100, description: "Q2 sustainability spot bonus" });
  await prisma.rewardRedemption.create({
    data: { employeeId: redeemer2.id, rewardId: tumbler.id, pointsSpent: tumbler.pointsRequired, status: "REQUESTED", redeemedAt: daysFromNow(-2) },
  });
  await awardPoints(redeemer2, { organizationId: orgId, type: "REWARD_REDEMPTION", pointsDelta: -tumbler.pointsRequired, sourceId: tumbler.id, description: "Redeemed: Eco Steel Tumbler" });

  console.log("Applying a manual point adjustment...");
  const adjustedEmployee = employees.get("EMP-004")!;
  await awardPoints(adjustedEmployee, {
    organizationId: orgId,
    type: "MANUAL_ADJUSTMENT",
    pointsDelta: 25,
    xpDelta: 25,
    description: "Manual bonus for onboarding buddy program",
  });

  console.log("Creating notification settings...");
  const notificationEvents = [
    "COMPLIANCE_ISSUE_RAISED",
    "CSR_APPROVAL_DECISION",
    "CHALLENGE_APPROVAL_DECISION",
    "POLICY_ACKNOWLEDGEMENT_REMINDER",
    "BADGE_UNLOCK",
    "REWARD_REDEMPTION",
  ] as const;
  for (const event of notificationEvents) {
    await prisma.notificationSetting.create({
      data: { organizationId: orgId, event, channel: "IN_APP", enabled: true },
    });
    await prisma.notificationSetting.create({
      data: { organizationId: orgId, event, channel: "EMAIL", enabled: event === "COMPLIANCE_ISSUE_RAISED" || event === "POLICY_ACKNOWLEDGEMENT_REMINDER" },
    });
  }

  console.log("Creating notifications...");
  await prisma.notification.create({
    data: {
      organizationId: orgId,
      recipientId: topEmployee.id,
      event: "BADGE_UNLOCK",
      channel: "IN_APP",
      title: "New badge unlocked!",
      message: "You've earned the Eco Warrior badge for reaching 300+ XP.",
      relatedEntityType: "Badge",
      relatedEntityId: ecoWarrior.id,
      status: "READ",
      sentAt: daysFromNow(-1),
      readAt: daysFromNow(-1),
    },
  });
  await prisma.notification.create({
    data: {
      organizationId: orgId,
      recipientId: redeemer1.id,
      event: "REWARD_REDEMPTION",
      channel: "IN_APP",
      title: "Reward fulfilled",
      message: "Your Plant-a-Tree Kit redemption has been fulfilled.",
      relatedEntityType: "Reward",
      relatedEntityId: plantKit.id,
      status: "SENT",
      sentAt: daysFromNow(-15),
    },
  });
  await prisma.notification.create({
    data: {
      organizationId: orgId,
      recipientId: employees.get("EMP-009")!.id,
      event: "COMPLIANCE_ISSUE_RAISED",
      channel: "EMAIL",
      title: "New compliance issue assigned",
      message: "A HIGH severity compliance issue has been assigned to you.",
      relatedEntityType: "ComplianceIssue",
      status: "SENT",
      sentAt: daysFromNow(-80),
    },
  });
  await prisma.notification.create({
    data: {
      organizationId: orgId,
      recipientId: employees.get("EMP-006")!.id,
      event: "POLICY_ACKNOWLEDGEMENT_REMINDER",
      channel: "EMAIL",
      title: "Policy acknowledgement due soon",
      message: "Please acknowledge the Code of Conduct before the due date.",
      relatedEntityType: "ESGPolicy",
      relatedEntityId: codeOfConduct.id,
      status: "QUEUED",
    },
  });

  console.log("Creating a custom report...");
  await prisma.customReport.create({
    data: {
      organizationId: orgId,
      createdByEmployeeId: employees.get("EMP-011")!.id,
      name: "Quarterly ESG Summary",
      type: "ESG_SUMMARY",
      module: "ALL",
      filters: { periodStart: periodStart.toISOString(), periodEnd: periodEnd.toISOString() },
      exportFormat: "PDF",
      lastGeneratedAt: daysFromNow(-5),
    },
  });

  console.log("Seed complete.");
  console.log(`Organization: ${organization.name} (${organization.code})`);
  console.log("Admin login: admin@ecosphere-demo.com / Admin@12345");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
