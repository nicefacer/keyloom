import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Clean existing data
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.buyerHealthScore.deleteMany();
  await prisma.document.deleteMany();
  await prisma.beneficiary.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.agreement.deleteMany();
  await prisma.offer.deleteMany();
  await prisma.message.deleteMany();
  await prisma.property.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 12);

  // ─── Create Users ───────────────────────────────────────────────

  const seller1 = await prisma.user.create({
    data: {
      email: "margaret@example.com",
      name: "Margaret Thompson",
      passwordHash,
      role: "SELLER",
      phone: "(512) 555-0101",
      identityVerified: "VERIFIED",
      incomeVerified: "VERIFIED",
      profile: {
        create: {
          dateOfBirth: new Date("1958-03-15"),
          address: "4521 Oak Ridge Dr",
          city: "Austin",
          state: "TX",
          zip: "78745",
          bio: "Retired school teacher looking to turn my home equity into retirement income.",
        },
      },
    },
  });

  const seller2 = await prisma.user.create({
    data: {
      email: "robert@example.com",
      name: "Robert & Linda Chen",
      passwordHash,
      role: "SELLER",
      phone: "(602) 555-0202",
      identityVerified: "VERIFIED",
      incomeVerified: "VERIFIED",
      profile: {
        create: {
          dateOfBirth: new Date("1955-07-22"),
          address: "7890 Sunset Blvd",
          city: "Scottsdale",
          state: "AZ",
          zip: "85251",
          bio: "Retired couple with two properties. Want predictable monthly income for our golden years.",
        },
      },
    },
  });

  const seller3 = await prisma.user.create({
    data: {
      email: "james@example.com",
      name: "James Williams",
      passwordHash,
      role: "SELLER",
      phone: "(813) 555-0303",
      identityVerified: "VERIFIED",
      incomeVerified: "UNVERIFIED",
      profile: {
        create: {
          dateOfBirth: new Date("1960-11-08"),
          address: "2345 Palm Harbor Dr",
          city: "Tampa",
          state: "FL",
          zip: "33609",
          bio: "Recently retired engineer. Own my home free and clear.",
        },
      },
    },
  });

  const buyer1 = await prisma.user.create({
    data: {
      email: "sarah@example.com",
      name: "Sarah Martinez",
      passwordHash,
      role: "BUYER",
      phone: "(512) 555-0401",
      identityVerified: "VERIFIED",
      incomeVerified: "VERIFIED",
      profile: {
        create: {
          address: "1010 Congress Ave Apt 4B",
          city: "Austin",
          state: "TX",
          zip: "78701",
          bio: "Self-employed graphic designer looking for my first home.",
        },
      },
    },
  });

  const buyer2 = await prisma.user.create({
    data: {
      email: "david@example.com",
      name: "David Okafor",
      passwordHash,
      role: "BUYER",
      phone: "(602) 555-0502",
      identityVerified: "VERIFIED",
      incomeVerified: "VERIFIED",
      profile: {
        create: {
          address: "555 Camelback Rd Apt 12",
          city: "Phoenix",
          state: "AZ",
          zip: "85014",
          bio: "Real estate investor building a portfolio of seller-financed properties.",
        },
      },
    },
  });

  const buyer3 = await prisma.user.create({
    data: {
      email: "emily@example.com",
      name: "Emily Nguyen",
      passwordHash,
      role: "BUYER",
      phone: "(813) 555-0603",
      identityVerified: "VERIFIED",
      incomeVerified: "PENDING",
      profile: {
        create: {
          address: "890 Bay Shore Blvd",
          city: "Tampa",
          state: "FL",
          zip: "33606",
          bio: "Young professional looking for affordable homeownership.",
        },
      },
    },
  });

  const buyer4 = await prisma.user.create({
    data: {
      email: "michael@example.com",
      name: "Michael Johnson",
      passwordHash,
      role: "BUYER",
      phone: "(214) 555-0704",
      identityVerified: "PENDING",
      incomeVerified: "UNVERIFIED",
      profile: {
        create: {
          city: "Dallas",
          state: "TX",
          zip: "75201",
          bio: "First-time buyer, self-employed contractor.",
        },
      },
    },
  });

  const buyer5 = await prisma.user.create({
    data: {
      email: "jessica@example.com",
      name: "Jessica Park",
      passwordHash,
      role: "BUYER",
      phone: "(480) 555-0805",
      identityVerified: "VERIFIED",
      incomeVerified: "VERIFIED",
      profile: {
        create: {
          city: "Mesa",
          state: "AZ",
          zip: "85201",
          bio: "Nurse looking for a stable place to call home.",
        },
      },
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: "admin@keyloom.xyz",
      name: "Keyloom Admin",
      passwordHash,
      role: "ADMIN",
      identityVerified: "VERIFIED",
      incomeVerified: "VERIFIED",
      profile: { create: {} },
    },
  });

  // ─── Create Properties ──────────────────────────────────────────

  const prop1 = await prisma.property.create({
    data: {
      sellerId: seller1.id,
      title: "Charming 3BR Ranch in South Austin",
      description:
        "Beautiful single-story ranch home in a quiet South Austin neighborhood. Recently updated kitchen with granite countertops, hardwood floors throughout, large backyard with mature trees. Perfect for a family. Close to schools, parks, and shopping.",
      address: "4521 Oak Ridge Dr",
      city: "Austin",
      state: "TX",
      zip: "78745",
      price: 285000,
      downPayment: 15000,
      monthlyPayment: 1450,
      termYears: 20,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1650,
      yearBuilt: 1985,
      lotSize: 0.25,
      propertyType: "SINGLE_FAMILY",
      status: "ACTIVE",
      verificationStatus: "VERIFIED",
      estimatedRent: 1800,
      propertyTax: 4200,
      insurance: 1400,
      maintenanceEst: 2400,
      images: [
        "/images/properties/house1-front.jpg",
        "/images/properties/house1-kitchen.jpg",
        "/images/properties/house1-backyard.jpg",
      ],
    },
  });

  const prop2 = await prisma.property.create({
    data: {
      sellerId: seller1.id,
      title: "Cozy 2BR Bungalow Near Downtown",
      description:
        "Adorable bungalow just minutes from downtown Austin. Original charm with modern updates. Open floor plan, updated bathroom, covered front porch. Great starter home or investment property.",
      address: "1234 S 1st St",
      city: "Austin",
      state: "TX",
      zip: "78704",
      price: 195000,
      downPayment: 10000,
      monthlyPayment: 1100,
      termYears: 15,
      bedrooms: 2,
      bathrooms: 1,
      sqft: 1100,
      yearBuilt: 1960,
      lotSize: 0.15,
      propertyType: "SINGLE_FAMILY",
      status: "ACTIVE",
      verificationStatus: "VERIFIED",
      estimatedRent: 1500,
      propertyTax: 3200,
      insurance: 1100,
      maintenanceEst: 2000,
      images: ["/images/properties/house2-front.jpg"],
    },
  });

  const prop3 = await prisma.property.create({
    data: {
      sellerId: seller2.id,
      title: "Spacious 4BR Family Home with Pool",
      description:
        "Stunning 4-bedroom home in desirable Scottsdale neighborhood. Features a sparkling pool, 3-car garage, gourmet kitchen with island, master suite with walk-in closet. Desert landscaping for low maintenance.",
      address: "7890 Sunset Blvd",
      city: "Scottsdale",
      state: "AZ",
      zip: "85251",
      price: 425000,
      downPayment: 25000,
      monthlyPayment: 2200,
      termYears: 20,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2400,
      yearBuilt: 2005,
      lotSize: 0.35,
      propertyType: "SINGLE_FAMILY",
      status: "ACTIVE",
      verificationStatus: "VERIFIED",
      estimatedRent: 2800,
      propertyTax: 4800,
      insurance: 1800,
      maintenanceEst: 3000,
      images: [
        "/images/properties/house3-front.jpg",
        "/images/properties/house3-pool.jpg",
      ],
    },
  });

  const prop4 = await prisma.property.create({
    data: {
      sellerId: seller2.id,
      title: "Modern Condo in Downtown Scottsdale",
      description:
        "Sleek 2-bedroom condo in the heart of Old Town Scottsdale. Floor-to-ceiling windows, high-end finishes, community pool and fitness center. Walk to restaurants, galleries, and nightlife.",
      address: "456 E Camelback Rd Unit 302",
      city: "Scottsdale",
      state: "AZ",
      zip: "85251",
      price: 310000,
      downPayment: 18000,
      monthlyPayment: 1650,
      termYears: 18,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      yearBuilt: 2018,
      propertyType: "CONDO",
      status: "ACTIVE",
      verificationStatus: "VERIFIED",
      estimatedRent: 2100,
      propertyTax: 3600,
      insurance: 900,
      maintenanceEst: 1200,
      images: ["/images/properties/condo1-front.jpg"],
    },
  });

  const prop5 = await prisma.property.create({
    data: {
      sellerId: seller3.id,
      title: "Waterfront 3BR Home in Tampa Bay",
      description:
        "Beautiful waterfront property with stunning bay views. Open floor plan, updated kitchen, screened-in lanai overlooking the water. Private dock. Minutes from downtown Tampa.",
      address: "2345 Palm Harbor Dr",
      city: "Tampa",
      state: "FL",
      zip: "33609",
      price: 380000,
      downPayment: 20000,
      monthlyPayment: 1950,
      termYears: 20,
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 2100,
      yearBuilt: 1995,
      lotSize: 0.3,
      propertyType: "SINGLE_FAMILY",
      status: "ACTIVE",
      verificationStatus: "PENDING",
      estimatedRent: 2500,
      propertyTax: 5200,
      insurance: 2800,
      maintenanceEst: 3500,
      images: ["/images/properties/house5-front.jpg"],
    },
  });

  const prop6 = await prisma.property.create({
    data: {
      sellerId: seller3.id,
      title: "Duplex Investment Opportunity",
      description:
        "Well-maintained duplex in growing Tampa neighborhood. Each unit has 2 bedrooms, 1 bath. Great cash flow potential — one side currently rented at $1,200/month. Live in one, rent the other.",
      address: "678 N Howard Ave",
      city: "Tampa",
      state: "FL",
      zip: "33606",
      price: 275000,
      downPayment: 15000,
      monthlyPayment: 1400,
      termYears: 18,
      bedrooms: 4,
      bathrooms: 2,
      sqft: 1800,
      yearBuilt: 1975,
      lotSize: 0.2,
      propertyType: "MULTI_FAMILY",
      status: "ACTIVE",
      verificationStatus: "VERIFIED",
      estimatedRent: 2400,
      propertyTax: 3800,
      insurance: 1600,
      maintenanceEst: 2800,
      images: ["/images/properties/duplex1-front.jpg"],
    },
  });

  const prop7 = await prisma.property.create({
    data: {
      sellerId: seller1.id,
      title: "Hill Country Townhouse",
      description: "Beautiful 3BR townhouse in the Texas Hill Country. HOA maintained exterior and landscaping.",
      address: "901 Hill Country Blvd Unit 7",
      city: "Austin",
      state: "TX",
      zip: "78738",
      price: 245000,
      downPayment: 12000,
      monthlyPayment: 1300,
      termYears: 18,
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 1500,
      yearBuilt: 2010,
      propertyType: "TOWNHOUSE",
      status: "UNDER_AGREEMENT",
      verificationStatus: "VERIFIED",
      estimatedRent: 1700,
      propertyTax: 3500,
      insurance: 1000,
      maintenanceEst: 800,
      images: ["/images/properties/townhouse1-front.jpg"],
    },
  });

  const prop8 = await prisma.property.create({
    data: {
      sellerId: seller2.id,
      title: "Commercial Retail Space",
      description: "Prime retail space on busy commercial corridor. 1,500 sqft with parking. Currently vacant.",
      address: "1200 N Scottsdale Rd",
      city: "Scottsdale",
      state: "AZ",
      zip: "85257",
      price: 350000,
      downPayment: 30000,
      monthlyPayment: 2000,
      termYears: 15,
      sqft: 1500,
      yearBuilt: 2000,
      propertyType: "COMMERCIAL",
      status: "DRAFT",
      verificationStatus: "UNVERIFIED",
      images: [],
    },
  });

  // ─── Create Offers ──────────────────────────────────────────────

  const offer1 = await prisma.offer.create({
    data: {
      propertyId: prop1.id,
      buyerId: buyer1.id,
      downPaymentOffered: 15000,
      monthlyPaymentOffered: 1450,
      termYears: 20,
      message:
        "I love this home! I'm a self-employed designer with steady income. I can provide 3 years of tax returns.",
      status: "ACCEPTED",
    },
  });

  await prisma.offer.create({
    data: {
      propertyId: prop3.id,
      buyerId: buyer2.id,
      downPaymentOffered: 25000,
      monthlyPaymentOffered: 2200,
      termYears: 20,
      message: "I'm building a portfolio of quality properties. Excellent payment history on my existing agreements.",
      status: "ACCEPTED",
    },
  });

  const offer3 = await prisma.offer.create({
    data: {
      propertyId: prop7.id,
      buyerId: buyer5.id,
      downPaymentOffered: 12000,
      monthlyPaymentOffered: 1300,
      termYears: 18,
      message: "Looking for a stable home for my family. I work as a nurse with steady income.",
      status: "ACCEPTED",
    },
  });

  await prisma.offer.create({
    data: {
      propertyId: prop2.id,
      buyerId: buyer3.id,
      downPaymentOffered: 8000,
      monthlyPaymentOffered: 1050,
      termYears: 15,
      message: "Would love to make this my first home. Can we discuss the down payment?",
      status: "PENDING",
    },
  });

  await prisma.offer.create({
    data: {
      propertyId: prop2.id,
      buyerId: buyer4.id,
      downPaymentOffered: 10000,
      monthlyPaymentOffered: 1100,
      termYears: 15,
      message: "Full asking price. Ready to proceed immediately.",
      status: "PENDING",
    },
  });

  await prisma.offer.create({
    data: {
      propertyId: prop5.id,
      buyerId: buyer2.id,
      downPaymentOffered: 18000,
      monthlyPaymentOffered: 1850,
      termYears: 20,
      message: "Great investment property. Can we negotiate the monthly payment?",
      status: "COUNTERED",
    },
  });

  await prisma.offer.create({
    data: {
      propertyId: prop6.id,
      buyerId: buyer1.id,
      downPaymentOffered: 15000,
      monthlyPaymentOffered: 1400,
      termYears: 18,
      message: "Love the duplex. Live in one, rent the other — perfect strategy!",
      status: "PENDING",
    },
  });

  // ─── Create Agreements ──────────────────────────────────────────

  const now = new Date();
  const sixMonthsAgo = new Date(now);
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const agreement1 = await prisma.agreement.create({
    data: {
      propertyId: prop1.id,
      sellerId: seller1.id,
      buyerId: buyer1.id,
      offerId: offer1.id,
      downPayment: 15000,
      monthlyPayment: 1450,
      termYears: 20,
      interestRate: 5.5,
      lateFee: 75,
      gracePeriodDays: 15,
      insuranceObligations: "Buyer must maintain homeowners insurance with minimum $285,000 coverage.",
      maintenanceObligations: "Buyer responsible for all routine maintenance. Seller responsible for structural issues during first 2 years.",
      terms: {
        type: "contract_for_deed",
        state: "TX",
        propertyAddress: "4521 Oak Ridge Dr, Austin, TX 78745",
        purchasePrice: 285000,
        downPayment: 15000,
        monthlyPayment: 1450,
        termYears: 20,
        interestRate: 5.5,
        lateFee: 75,
        gracePeriodDays: 15,
      },
      status: "ACTIVE",
      signingStatus: "SIGNED",
      startDate: sixMonthsAgo,
      endDate: new Date(sixMonthsAgo.getFullYear() + 20, sixMonthsAgo.getMonth()),
      escrowAmount: 15000,
      escrowStatus: "RELEASED",
    },
  });

  const threeMonthsAgo = new Date(now);
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

  const agreement2 = await prisma.agreement.create({
    data: {
      propertyId: prop7.id,
      sellerId: seller1.id,
      buyerId: buyer5.id,
      offerId: offer3.id,
      downPayment: 12000,
      monthlyPayment: 1300,
      termYears: 18,
      interestRate: 5.0,
      lateFee: 65,
      gracePeriodDays: 15,
      insuranceObligations: "Buyer must maintain homeowners insurance.",
      maintenanceObligations: "Buyer responsible for all maintenance.",
      terms: {
        type: "contract_for_deed",
        state: "TX",
        propertyAddress: "901 Hill Country Blvd Unit 7, Austin, TX 78738",
        purchasePrice: 245000,
        downPayment: 12000,
        monthlyPayment: 1300,
        termYears: 18,
        interestRate: 5.0,
      },
      status: "ACTIVE",
      signingStatus: "SIGNED",
      startDate: threeMonthsAgo,
      endDate: new Date(threeMonthsAgo.getFullYear() + 18, threeMonthsAgo.getMonth()),
      escrowAmount: 12000,
      escrowStatus: "RELEASED",
    },
  });

  // ─── Create Payments ────────────────────────────────────────────

  // Agreement 1: 6 months of payments (all paid)
  for (let i = 0; i < 6; i++) {
    const dueDate = new Date(sixMonthsAgo);
    dueDate.setMonth(dueDate.getMonth() + i);
    dueDate.setDate(1);

    const paidDate = new Date(dueDate);
    paidDate.setDate(i === 3 ? 18 : Math.floor(Math.random() * 3) + 1); // one late payment

    await prisma.payment.create({
      data: {
        agreementId: agreement1.id,
        sellerId: seller1.id,
        buyerId: buyer1.id,
        amount: 1450,
        lateFee: i === 3 ? 75 : 0,
        dueDate,
        paidDate,
        status: i === 3 ? "LATE" : "PAID",
        transactionId: `txn_${agreement1.id}_${i + 1}`,
      },
    });
  }

  // Next month payment (scheduled)
  const nextMonth = new Date(now);
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  nextMonth.setDate(1);

  await prisma.payment.create({
    data: {
      agreementId: agreement1.id,
      sellerId: seller1.id,
      buyerId: buyer1.id,
      amount: 1450,
      dueDate: nextMonth,
      status: "SCHEDULED",
    },
  });

  // Agreement 2: 3 months of payments
  for (let i = 0; i < 3; i++) {
    const dueDate = new Date(threeMonthsAgo);
    dueDate.setMonth(dueDate.getMonth() + i);
    dueDate.setDate(1);

    const paidDate = new Date(dueDate);
    paidDate.setDate(Math.floor(Math.random() * 3) + 1);

    await prisma.payment.create({
      data: {
        agreementId: agreement2.id,
        sellerId: seller1.id,
        buyerId: buyer5.id,
        amount: 1300,
        dueDate,
        paidDate,
        status: "PAID",
        transactionId: `txn_${agreement2.id}_${i + 1}`,
      },
    });
  }

  await prisma.payment.create({
    data: {
      agreementId: agreement2.id,
      sellerId: seller1.id,
      buyerId: buyer5.id,
      amount: 1300,
      dueDate: nextMonth,
      status: "SCHEDULED",
    },
  });

  // ─── Buyer Health Scores ────────────────────────────────────────

  await prisma.buyerHealthScore.createMany({
    data: [
      {
        buyerId: buyer1.id,
        score: "A",
        paymentHistory: 92,
        incomeVerification: 100,
        employmentStability: 85,
        platformBehavior: 95,
      },
      {
        buyerId: buyer2.id,
        score: "A+",
        paymentHistory: 100,
        incomeVerification: 100,
        employmentStability: 95,
        platformBehavior: 98,
      },
      {
        buyerId: buyer3.id,
        score: "B",
        paymentHistory: 0,
        incomeVerification: 80,
        employmentStability: 70,
        platformBehavior: 85,
      },
      {
        buyerId: buyer4.id,
        score: "C",
        paymentHistory: 0,
        incomeVerification: 0,
        employmentStability: 60,
        platformBehavior: 70,
      },
      {
        buyerId: buyer5.id,
        score: "A+",
        paymentHistory: 100,
        incomeVerification: 100,
        employmentStability: 98,
        platformBehavior: 100,
      },
    ],
  });

  // ─── Beneficiaries ──────────────────────────────────────────────

  await prisma.beneficiary.createMany({
    data: [
      {
        userId: seller1.id,
        name: "Thomas Thompson",
        relationship: "SPOUSE",
        email: "thomas@example.com",
        phone: "(512) 555-0102",
        isPrimary: true,
      },
      {
        userId: seller1.id,
        name: "Jennifer Thompson",
        relationship: "CHILD",
        email: "jennifer@example.com",
        isPrimary: false,
      },
      {
        userId: seller2.id,
        name: "Linda Chen",
        relationship: "SPOUSE",
        email: "linda@example.com",
        isPrimary: true,
      },
    ],
  });

  // ─── Documents ──────────────────────────────────────────────────

  await prisma.document.createMany({
    data: [
      {
        userId: seller1.id,
        propertyId: prop1.id,
        type: "TITLE",
        name: "Title Deed - 4521 Oak Ridge Dr",
        url: "/documents/title-oakridge.pdf",
        fileSize: 245000,
        mimeType: "application/pdf",
      },
      {
        userId: seller1.id,
        propertyId: prop1.id,
        type: "INSPECTION",
        name: "Home Inspection Report",
        url: "/documents/inspection-oakridge.pdf",
        fileSize: 1200000,
        mimeType: "application/pdf",
      },
      {
        userId: seller1.id,
        propertyId: prop1.id,
        type: "DISCLOSURE",
        name: "Seller Disclosure Statement",
        url: "/documents/disclosure-oakridge.pdf",
        fileSize: 180000,
        mimeType: "application/pdf",
      },
      {
        userId: seller1.id,
        propertyId: prop1.id,
        type: "CONTRACT",
        name: "Contract for Deed - Thompson/Martinez",
        url: "/documents/contract-oakridge.pdf",
        fileSize: 350000,
        mimeType: "application/pdf",
      },
      {
        userId: buyer1.id,
        propertyId: prop1.id,
        type: "CONTRACT",
        name: "Contract for Deed - Thompson/Martinez",
        url: "/documents/contract-oakridge.pdf",
        fileSize: 350000,
        mimeType: "application/pdf",
      },
      {
        userId: buyer1.id,
        propertyId: prop1.id,
        type: "TAX",
        name: "Property Tax Statement 2025",
        url: "/documents/tax-oakridge-2025.pdf",
        fileSize: 95000,
        mimeType: "application/pdf",
      },
    ],
  });

  // ─── Messages ───────────────────────────────────────────────────

  const msgTimes = Array.from({ length: 8 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (8 - i));
    d.setHours(9 + i, Math.floor(Math.random() * 60));
    return d;
  });

  await prisma.message.createMany({
    data: [
      {
        senderId: buyer1.id,
        receiverId: seller1.id,
        propertyId: prop1.id,
        content: "Hi Margaret! I'm very interested in your Oak Ridge property. I saw it on Keyloom and it looks perfect for me.",
        read: true,
        createdAt: msgTimes[0],
      },
      {
        senderId: seller1.id,
        receiverId: buyer1.id,
        propertyId: prop1.id,
        content: "Hello Sarah! Thank you for your interest. The house has been very well maintained. Would you like to discuss terms?",
        read: true,
        createdAt: msgTimes[1],
      },
      {
        senderId: buyer1.id,
        receiverId: seller1.id,
        propertyId: prop1.id,
        content: "Yes! I can do $15,000 down and $1,450/month. I'm self-employed but have consistent income for the past 5 years.",
        read: true,
        createdAt: msgTimes[2],
      },
      {
        senderId: seller1.id,
        receiverId: buyer1.id,
        propertyId: prop1.id,
        content: "That works for me. Your verification looks good on the platform. Let's proceed with the agreement!",
        read: true,
        createdAt: msgTimes[3],
      },
      {
        senderId: buyer3.id,
        receiverId: seller1.id,
        propertyId: prop2.id,
        content: "Hi! I'm interested in the bungalow on S 1st St. Is the down payment negotiable?",
        read: true,
        createdAt: msgTimes[4],
      },
      {
        senderId: seller1.id,
        receiverId: buyer3.id,
        propertyId: prop2.id,
        content: "Hi Emily! I'm open to discussing it. What did you have in mind?",
        read: false,
        createdAt: msgTimes[5],
      },
      {
        senderId: buyer2.id,
        receiverId: seller3.id,
        propertyId: prop5.id,
        content: "James, I'd like to discuss the waterfront property. I have excellent payment history and am building a portfolio.",
        read: true,
        createdAt: msgTimes[6],
      },
      {
        senderId: seller3.id,
        receiverId: buyer2.id,
        propertyId: prop5.id,
        content: "David, thanks for reaching out. I countered your offer — would you be able to do $1,950/month instead of $1,850?",
        read: false,
        createdAt: msgTimes[7],
      },
    ],
  });

  // ─── Reviews ────────────────────────────────────────────────────

  await prisma.review.createMany({
    data: [
      {
        reviewerId: seller1.id,
        revieweeId: buyer1.id,
        propertyId: prop1.id,
        rating: 4,
        comment: "Sarah has been a great buyer. Always pays on time with one exception. Good communication.",
        factors: { paymentHistory: 4, maintenance: 5, communication: 5, verification: 5 },
      },
      {
        reviewerId: buyer1.id,
        revieweeId: seller1.id,
        propertyId: prop1.id,
        rating: 5,
        comment: "Margaret was wonderful to work with. Transparent about the property condition. Highly recommend.",
        factors: { honesty: 5, responsiveness: 5, propertyCondition: 5, fairTerms: 5 },
      },
      {
        reviewerId: seller1.id,
        revieweeId: buyer5.id,
        propertyId: prop7.id,
        rating: 5,
        comment: "Jessica is a model buyer. Perfect payment record, takes great care of the property.",
        factors: { paymentHistory: 5, maintenance: 5, communication: 5, verification: 5 },
      },
    ],
  });

  // ─── Notifications ──────────────────────────────────────────────

  await prisma.notification.createMany({
    data: [
      {
        userId: seller1.id,
        type: "PAYMENT_RECEIVED",
        title: "Payment Received",
        message: "Sarah Martinez paid $1,450 for 4521 Oak Ridge Dr.",
        read: true,
        createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        userId: seller1.id,
        type: "OFFER_RECEIVED",
        title: "New Offer Received",
        message: "Emily Nguyen submitted an offer of $1,050/mo on 1234 S 1st St.",
        read: false,
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: seller1.id,
        type: "OFFER_RECEIVED",
        title: "New Offer Received",
        message: "Michael Johnson submitted an offer of $1,100/mo on 1234 S 1st St.",
        read: false,
        createdAt: new Date(now.getTime() - 4 * 60 * 60 * 1000),
      },
      {
        userId: buyer1.id,
        type: "PAYMENT_DUE",
        title: "Payment Due Soon",
        message: "Your payment of $1,450 for 4521 Oak Ridge Dr is due on the 1st.",
        read: false,
      },
      {
        userId: buyer1.id,
        type: "OFFER_ACCEPTED",
        title: "Offer Accepted!",
        message: "James Williams is interested in discussing your offer on 678 N Howard Ave.",
        read: false,
      },
      {
        userId: buyer3.id,
        type: "MESSAGE_RECEIVED",
        title: "New Message",
        message: "Margaret Thompson replied to your message about 1234 S 1st St.",
        read: false,
      },
    ],
  });

  console.log("Seed complete!");
  console.log(`Created: 9 users, 8 properties, 7 offers, 2 agreements, 10 payments`);
  console.log(`Also: 5 health scores, 3 beneficiaries, 6 documents, 8 messages, 3 reviews, 6 notifications`);
  console.log(`\nLogin credentials (all accounts): password123`);
  console.log(`  Seller: margaret@example.com, robert@example.com, james@example.com`);
  console.log(`  Buyer: sarah@example.com, david@example.com, emily@example.com, michael@example.com, jessica@example.com`);
  console.log(`  Admin: admin@keyloom.xyz`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
