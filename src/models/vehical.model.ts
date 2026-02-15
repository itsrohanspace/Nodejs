import {
  pgTable,
  serial,
  varchar,
  integer,
  boolean,
  timestamp,
  numeric,
  text
} from "drizzle-orm/pg-core";

import { db } from "../config/db";
import { eq } from "drizzle-orm";

/* =====================================================
   VEHICLE SCHEMA
===================================================== */

export const vehicles = pgTable("vehicles", {
  id: serial("id").primaryKey(),

  driverId: integer("driver_id").notNull(),

  registrationNumber: varchar("registration_number", { length: 20 })
    .notNull()
    .unique(),

  vehicleType: varchar("vehicle_type", { length: 50 }).notNull(),
  vehicleCategory: varchar("vehicle_category", { length: 50 }),
  brand: varchar("brand", { length: 50 }).notNull(),
  model: varchar("model", { length: 50 }).notNull(),
  color: varchar("color", { length: 30 }).notNull(),
  modelYear: integer("model_year").notNull(),
  seatingCapacity: integer("seating_capacity").notNull(),

  fuelType: varchar("fuel_type", { length: 30 }),
  transmissionType: varchar("transmission_type", { length: 30 }),

  rcNumber: varchar("rc_number", { length: 50 }).notNull(),
  insuranceNumber: varchar("insurance_number", { length: 50 }),
  insuranceExpiry: timestamp("insurance_expiry"),

  vehicleImageUrl: text("vehicle_image_url"),

  currentLatitude: numeric("current_latitude", { precision: 10, scale: 7 }),
  currentLongitude: numeric("current_longitude", { precision: 10, scale: 7 }),

  isActive: boolean("is_active").default(true),
  isVerified: boolean("is_verified").default(false),
  isOnline: boolean("is_online").default(false),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

/* =====================================================
   VEHICLE FUNCTIONS (CRUD + BUSINESS LOGIC)
===================================================== */

// 1️⃣ Create Vehicle
export async function createVehicle(
  data: typeof vehicles.$inferInsert
) {
  return await db.insert(vehicles).values(data).returning();
}

// 2️⃣ Get Vehicle By ID
export async function getVehicleById(id: number) {
  return await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.id, id));
}

// 3️⃣ Get Vehicles By Driver
export async function getVehiclesByDriver(driverId: number) {
  return await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.driverId, driverId));
}

// 4️⃣ Update Vehicle
export async function updateVehicle(
  id: number,
  data: Partial<typeof vehicles.$inferInsert>
) {
  return await db
    .update(vehicles)
    .set({
      ...data,
      updatedAt: new Date()
    })
    .where(eq(vehicles.id, id))
    .returning();
}

// 5️⃣ Delete Vehicle
export async function deleteVehicle(id: number) {
  return await db
    .delete(vehicles)
    .where(eq(vehicles.id, id))
    .returning();
}

// 6️⃣ Set Online / Offline
export async function setVehicleOnlineStatus(
  id: number,
  status: boolean
) {
  return await db
    .update(vehicles)
    .set({
      isOnline: status,
      updatedAt: new Date()
    })
    .where(eq(vehicles.id, id))
    .returning();
}

// 7️⃣ Update Location
export async function updateVehicleLocation(
  id: number,
  latitude: string,
  longitude: string
) {
  return await db
    .update(vehicles)
    .set({
      currentLatitude: latitude,
      currentLongitude: longitude,
      updatedAt: new Date()
    })
    .where(eq(vehicles.id, id))
    .returning();
}

// 8️⃣ Verify Vehicle (Admin)
export async function verifyVehicle(id: number) {
  return await db
    .update(vehicles)
    .set({
      isVerified: true,
      updatedAt: new Date()
    })
    .where(eq(vehicles.id, id))
    .returning();
}
