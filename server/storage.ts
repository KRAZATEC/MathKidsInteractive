import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, desc } from "drizzle-orm";
import {
  users,
  lessonProgress,
  quizScores,
  studentProgress,
  type User,
  type InsertUser,
  type LessonProgress,
  type QuizScore,
  type StudentProgress,
} from "@shared/schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Lesson progress methods
  getLessonProgress(userId: number): Promise<LessonProgress[]>;
  markLessonComplete(userId: number, lessonId: number): Promise<LessonProgress>;
  
  // Quiz score methods
  saveQuizScore(userId: number, score: number, totalQuestions: number, difficulty: string): Promise<QuizScore>;
  getQuizScores(userId: number): Promise<QuizScore[]>;
  
  // Student progress methods
  getStudentProgress(userId: number): Promise<StudentProgress | undefined>;
  updateStudentProgress(userId: number, updates: Partial<StudentProgress>): Promise<StudentProgress>;
  createStudentProgress(userId: number): Promise<StudentProgress>;
}

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    const user = result[0];
    
    // Create initial student progress record
    await this.createStudentProgress(user.id);
    
    return user;
  }

  // Lesson progress methods
  async getLessonProgress(userId: number): Promise<LessonProgress[]> {
    return await db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId));
  }

  async markLessonComplete(userId: number, lessonId: number): Promise<LessonProgress> {
    // Check if already exists
    const existing = await db
      .select()
      .from(lessonProgress)
      .where(eq(lessonProgress.userId, userId));

    const existingLesson = existing.find(lp => lp.lessonId === lessonId);

    if (existingLesson) {
      const updated = await db
        .update(lessonProgress)
        .set({ completed: true, completedAt: new Date() })
        .where(eq(lessonProgress.id, existingLesson.id))
        .returning();
      return updated[0];
    }

    const result = await db
      .insert(lessonProgress)
      .values({
        userId,
        lessonId,
        completed: true,
        completedAt: new Date(),
      })
      .returning();

    // Update student progress
    const progress = await this.getStudentProgress(userId);
    if (progress) {
      await this.updateStudentProgress(userId, {
        lessonsCompleted: progress.lessonsCompleted + 1,
        lastActive: new Date(),
      });
    }

    return result[0];
  }

  // Quiz score methods
  async saveQuizScore(userId: number, score: number, totalQuestions: number, difficulty: string): Promise<QuizScore> {
    const result = await db
      .insert(quizScores)
      .values({
        userId,
        score,
        totalQuestions,
        difficultyLevel: difficulty,
      })
      .returning();

    // Update student progress
    const progress = await this.getStudentProgress(userId);
    if (progress) {
      await this.updateStudentProgress(userId, {
        totalScore: progress.totalScore + score,
        quizzesCompleted: progress.quizzesCompleted + 1,
        lastActive: new Date(),
      });
    }

    return result[0];
  }

  async getQuizScores(userId: number): Promise<QuizScore[]> {
    return await db
      .select()
      .from(quizScores)
      .where(eq(quizScores.userId, userId))
      .orderBy(desc(quizScores.completedAt));
  }

  // Student progress methods
  async getStudentProgress(userId: number): Promise<StudentProgress | undefined> {
    const result = await db
      .select()
      .from(studentProgress)
      .where(eq(studentProgress.userId, userId));
    return result[0];
  }

  async updateStudentProgress(userId: number, updates: Partial<StudentProgress>): Promise<StudentProgress> {
    const result = await db
      .update(studentProgress)
      .set({ ...updates, lastActive: new Date() })
      .where(eq(studentProgress.userId, userId))
      .returning();
    return result[0];
  }

  async createStudentProgress(userId: number): Promise<StudentProgress> {
    const result = await db
      .insert(studentProgress)
      .values({
        userId,
        currentDifficulty: "beginner",
        totalScore: 0,
        lessonsCompleted: 0,
        quizzesCompleted: 0,
      })
      .returning();
    return result[0];
  }
}

export const storage = new DbStorage();
