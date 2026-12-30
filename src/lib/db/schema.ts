import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";
import { user } from "./auth-schema";

export { account, session, user, verification } from "./auth-schema";

export const serviceInquiryStatus = pgEnum("service_inquiry_status", [
  "new",
  "contacted",
  "closed",
]);

export const serviceInquiries = pgTable(
  "service_inquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    serviceRole: varchar("service_role", { length: 160 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    message: text("message").notNull(),
    status: serviceInquiryStatus("status").default("new").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("service_inquiries_status_created_at_idx").on(table.status, table.createdAt)],
);

export const classes = pgTable(
  "classes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 120 }).notNull(),
    codeHash: text("code_hash").notNull(),
    roomName: varchar("room_name", { length: 80 }).notNull().unique(),
    active: boolean("active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [index("classes_active_created_at_idx").on(table.active, table.createdAt)],
);

export const classMemberships = pgTable(
  "class_memberships",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    assignedBy: text("assigned_by").references(() => user.id, { onDelete: "set null" }),
    active: boolean("active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("class_memberships_class_user_idx").on(table.classId, table.userId),
    index("class_memberships_user_active_idx").on(table.userId, table.active),
  ],
);

export const classCodeAttempts = pgTable(
  "class_code_attempts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
    attempts: integer("attempts").default(0).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("class_code_attempts_user_class_window_idx").on(
      table.userId,
      table.classId,
      table.windowStart,
    ),
    index("class_code_attempts_updated_at_idx").on(table.updatedAt),
  ],
);
