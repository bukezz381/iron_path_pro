import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// --- USERS TABLE ---
export const users = sqliteTable('users', {
  id: text('id').primaryKey(), // UUID
  email: text('email').notNull().unique(),
  fullName: text('full_name').notNull(),
  role: text('role').notNull().default('client'), // 'trainer' | 'client'
  passwordHash: text('password_hash').notNull(), // In real app, hash this!
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});

// --- WORKOUT PLANS ---
export const workoutPlans = sqliteTable('workout_plans', {
  id: text('id').primaryKey(),
  trainerId: text('trainer_id').notNull().references(() => users.id),
  title: text('title').notNull(),
  description: text('description'),
  difficulty: text('difficulty').default('beginner'), // beginner, intermediate, advanced
  createdAt: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});

// --- EXERCISES (The Content of a Plan) ---
export const exercises = sqliteTable('exercises', {
  id: text('id').primaryKey(),
  planId: text('plan_id').notNull().references(() => workoutPlans.id),
  name: text('name').notNull(),
  sets: integer('sets').notNull(),
  reps: text('reps').notNull(), // String like "8-12"
  restSeconds: integer('rest_seconds').notNull(),
  order: integer('order').notNull(),
});

// --- ASSIGNMENTS (Connecting Clients to Plans) ---
export const assignments = sqliteTable('assignments', {
  id: text('id').primaryKey(),
  clientId: text('client_id').notNull().references(() => users.id),
  planId: text('plan_id').notNull().references(() => workoutPlans.id),
  assignedAt: text('assigned_at').default(sql`CURRENT_TIMESTAMP`),
  status: text('status').default('active'), // active, completed
});