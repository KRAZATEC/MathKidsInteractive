import { pgTable, text, serial, integer, boolean, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name"),
  role: text("role").notNull().default("student"), // student, teacher, parent
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const lessonProgress = pgTable("lesson_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  lessonId: integer("lesson_id").notNull(),
  completed: boolean("completed").default(false).notNull(),
  completedAt: timestamp("completed_at"),
});

export const quizScores = pgTable("quiz_scores", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  score: integer("score").notNull(),
  totalQuestions: integer("total_questions").notNull(),
  difficultyLevel: text("difficulty_level").default("beginner").notNull(), // beginner, intermediate, advanced
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

export const studentProgress = pgTable("student_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  currentDifficulty: text("current_difficulty").default("beginner").notNull(),
  totalScore: integer("total_score").default(0).notNull(),
  lessonsCompleted: integer("lessons_completed").default(0).notNull(),
  quizzesCompleted: integer("quizzes_completed").default(0).notNull(),
  lastActive: timestamp("last_active").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  displayName: true,
  role: true,
});

export const insertLessonProgressSchema = createInsertSchema(lessonProgress);
export const insertQuizScoreSchema = createInsertSchema(quizScores);
export const insertStudentProgressSchema = createInsertSchema(studentProgress);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type LessonProgress = typeof lessonProgress.$inferSelect;
export type QuizScore = typeof quizScores.$inferSelect;
export type StudentProgress = typeof studentProgress.$inferSelect;
