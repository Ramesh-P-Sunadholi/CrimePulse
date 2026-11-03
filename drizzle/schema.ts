import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const offences = pgTable("offences", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  act: text("act").notNull(),
  section: text("section").notNull(),
  summary: text("summary").notNull(),
  keywords: text("keywords").notNull().default(""),
  punishment: text("punishment").notNull(),
  isPunishable: boolean("is_punishable").notNull().default(true),
  cognizable: boolean("cognizable").notNull().default(false),
  bailable: boolean("bailable").notNull().default(false),
  courtCanConsider: boolean("court_can_consider").notNull().default(true),
  category: text("category").notNull().default("criminal"),
});

export const filingDocuments = pgTable("filing_documents", {
  id: text("id").primaryKey(),
  offenceId: text("offence_id")
    .notNull()
    .references(() => offences.id),
  name: text("name").notNull(),
  purpose: text("purpose").notNull(),
  filingRoute: text("filing_route").notNull(),
});

export const incidentCases = pgTable("incident_cases", {
  id: text("id").primaryKey(),
  ownerEmail: text("owner_email").notNull(),
  description: text("description").notNull(),
  offenceIds: text("offence_ids").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const lawyers = pgTable("lawyers", {
  email: text("email").primaryKey(),
  addedByEmail: text("added_by_email").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const profilePhotos = pgTable("profile_photos", {
  email: text("email").primaryKey(),
  imageData: text("image_data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const caseFilings = pgTable("case_filings", {
  id: text("id").primaryKey(),
  ownerEmail: text("owner_email").notNull(),
  offenceId: text("offence_id").notNull(),
  complainantName: text("complainant_name").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  incidentDate: text("incident_date").notNull(),
  policeStation: text("police_station").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
