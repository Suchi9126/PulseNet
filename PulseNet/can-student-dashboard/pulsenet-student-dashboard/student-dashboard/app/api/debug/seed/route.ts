import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hash } from "bcryptjs";

// Helper function to get Monday of current week
function getMondayOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is Sunday
  return new Date(d.setDate(diff));
}

async function seedDatabase() {
  try {
    // Clear existing data (in development only)
    console.log("Clearing existing data...");
    await prisma.studyRecommendation.deleteMany({});
    await prisma.weeklySummary.deleteMany({});
    await prisma.badgeProgress.deleteMany({});
    await prisma.noteEntry.deleteMany({});
    await prisma.questionEntry.deleteMany({});
    await prisma.feedbackEntry.deleteMany({});
    await prisma.moodEntry.deleteMany({});
    await prisma.session.deleteMany({});
    await prisma.studentProfile.deleteMany({});
    await prisma.user.deleteMany({});

    console.log("Creating sample users...");
    
    // Create sample users
    const hashedPassword = await hash("password123", 10);
    
    const user1 = await prisma.user.create({
      data: {
        email: "alice.student@example.com",
        name: "Alice Johnson",
        password: hashedPassword,
        studentProfile: {
          create: {
            grade: "10th",
            school: "Central High School",
            focusAreas: ["Mathematics", "Science", "English"],
            totalStudyHours: 42.5,
            averageAttention: 0.82,
            bio: "Dedicated student focused on STEM subjects",
          },
        },
      },
    });

    const user2 = await prisma.user.create({
      data: {
        email: "bob.student@example.com",
        name: "Bob Smith",
        password: hashedPassword,
        studentProfile: {
          create: {
            grade: "11th",
            school: "Central High School",
            focusAreas: ["History", "Literature", "Art"],
            totalStudyHours: 38.0,
            averageAttention: 0.75,
            bio: "Passionate about humanities and creative subjects",
          },
        },
      },
    });

    console.log("Creating sample sessions...");
    
    // Create sample sessions for user1
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);

    const session1 = await prisma.session.create({
      data: {
        userId: user1.id,
        title: "Calculus - Derivatives",
        description: "Session on derivative rules and applications",
        sessionType: "study",
        subject: "Mathematics",
        startTime: twoDaysAgo,
        endTime: new Date(twoDaysAgo.getTime() + 60 * 60 * 1000),
        duration: 60,
        attentionScore: 0.88,
        comprehensionScore: 0.85,
        notes: "Covered chain rule, product rule, and quotient rule",
      },
    });

    const session2 = await prisma.session.create({
      data: {
        userId: user1.id,
        title: "Biology - Cell Structure",
        description: "Understanding cellular organelles",
        sessionType: "class",
        subject: "Science",
        startTime: yesterday,
        endTime: new Date(yesterday.getTime() + 45 * 60 * 1000),
        duration: 45,
        attentionScore: 0.79,
        comprehensionScore: 0.81,
      },
    });

    const session3 = await prisma.session.create({
      data: {
        userId: user1.id,
        title: "English - Essay Writing",
        description: "Practice writing persuasive essays",
        sessionType: "study",
        subject: "English",
        startTime: now,
        endTime: null, // Ongoing session
        duration: null,
        attentionScore: null,
        comprehensionScore: null,
      },
    });

    console.log("Creating mood entries...");
    
    // Create mood entries
    await prisma.moodEntry.create({
      data: {
        userId: user1.id,
        sessionId: session1.id,
        mood: "focused",
        energy: 8,
        stress: 3,
        motivation: 9,
        notes: "Felt very motivated during this session",
      },
    });

    await prisma.moodEntry.create({
      data: {
        userId: user1.id,
        sessionId: session2.id,
        mood: "attentive",
        energy: 7,
        stress: 4,
        motivation: 7,
      },
    });

    console.log("Creating feedback entries...");
    
    // Create feedback entries
    await prisma.feedbackEntry.create({
      data: {
        userId: user1.id,
        sessionId: session1.id,
        rating: 5,
        difficultyLevel: "challenging",
        engagement: "high",
        pacing: "just_right",
        comments: "Great session, challenging but well-paced",
      },
    });

    console.log("Creating question entries...");
    
    // Create question entries
    await prisma.questionEntry.create({
      data: {
        userId: user1.id,
        sessionId: session1.id,
        question: "What is the derivative of sin(x)?",
        category: "concept",
        isAnswered: true,
        answer: "cos(x)",
        responseTime: 45,
        answeredAt: new Date(),
      },
    });

    await prisma.questionEntry.create({
      data: {
        userId: user1.id,
        sessionId: session2.id,
        question: "What are the main functions of mitochondria?",
        category: "concept",
        isAnswered: true,
        answer: "ATP production and energy metabolism",
        responseTime: 120,
        answeredAt: new Date(),
      },
    });

    console.log("Creating note entries...");
    
    // Create note entries
    await prisma.noteEntry.create({
      data: {
        userId: user1.id,
        sessionId: session1.id,
        title: "Derivative Rules",
        content:
          "Power Rule: d/dx(x^n) = n*x^(n-1)\nProduct Rule: (fg)' = f'g + fg'\nChain Rule: (f(g(x)))' = f'(g(x)) * g'(x)",
        tags: ["formulas", "important", "review"],
        isPinned: true,
      },
    });

    console.log("Creating badge progress...");
    
    // Create badge progress
    await prisma.badgeProgress.create({
      data: {
        userId: user1.id,
        badgeName: "streak_7_days",
        badgeType: "streak",
        progress: 1.0,
        unlocked: true,
        unlockedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
    });

    await prisma.badgeProgress.create({
      data: {
        userId: user1.id,
        badgeName: "100_questions",
        badgeType: "milestone",
        progress: 0.45,
        unlocked: false,
      },
    });

    console.log("Creating weekly summary...");
    
    // Create weekly summary
    const mondayOfWeek = getMondayOfWeek(now);
    await prisma.weeklySummary.create({
      data: {
        userId: user1.id,
        weekStartDate: mondayOfWeek,
        totalStudyHours: 12.5,
        sessionsCount: 8,
        averageAttention: 0.82,
        averageMood: "focused",
        topicsStudied: ["Mathematics", "Science", "English"],
        questionsAsked: 12,
        notesCreated: 15,
        badgesUnlocked: 1,
      },
    });

    console.log("Creating study recommendations...");
    
    // Create study recommendations
    await prisma.studyRecommendation.create({
      data: {
        userId: user1.id,
        title: "Review Biology Concepts",
        description:
          "Your comprehension score in Biology dropped this week. Consider reviewing cell structure and organelles.",
        category: "review_topic",
        urgency: "high",
        actionUrl: "/study/biology",
      },
    });

    await prisma.studyRecommendation.create({
      data: {
        userId: user1.id,
        title: "Take a Break",
        description: "You've studied for 4 hours without a break. Taking short breaks improves retention!",
        category: "rest_break",
        urgency: "normal",
      },
    });

    console.log("✅ Seeding complete!");
    return {
      message: "Database seeded successfully",
      users: [user1.id, user2.id],
      sessions: 3,
      recommendations: 2,
    };
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    throw error;
  }
}

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Seeding is not allowed in production" },
      { status: 403 }
    );
  }

  try {
    const result = await seedDatabase();
    return NextResponse.json(
      {
        ok: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Seed endpoint error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Seeding failed",
      },
      { status: 500 }
    );
  }
}
