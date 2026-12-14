import "dotenv/config";
import mongoose from "mongoose";
import { connectDB, disconnectDB } from "../config/db.js";
import { User } from "../models/User.js";
import { Puja } from "../models/Puja.js";
import { PujaStep } from "../models/PujaStep.js";
import { PujaSamagri } from "../models/PujaSamagri.js";
import { Festival } from "../models/Festival.js";
import { CalendarEvent } from "../models/CalendarEvent.js";
import { Rashifal } from "../models/Rashifal.js";
import { Panchang } from "../models/Panchang.js";
import { UserPujaProgress } from "../models/UserPujaProgress.js";
import { UserFavorite } from "../models/UserFavorite.js";
import { Kundli } from "../models/Kundli.js";
import { festivalRules, vratRules } from "../services/calendar/festivalRules.js";
import { pujaSeed, samagriCatalog } from "./seedData/pujas.js";
import { rashifalSeed } from "./seedData/rashifal.js";

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

async function clearDatabase() {
  await Promise.all([
    Puja.deleteMany({}),
    PujaStep.deleteMany({}),
    PujaSamagri.deleteMany({}),
    Festival.deleteMany({}),
    CalendarEvent.deleteMany({}),
    Rashifal.deleteMany({}),
    Panchang.deleteMany({}),
    UserPujaProgress.deleteMany({}),
    UserFavorite.deleteMany({}),
    Kundli.deleteMany({}),
  ]);
  console.log("[seed] content collections cleared");
}

async function seedUsers() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@pujaguide.app").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

  let admin = await User.findOne({ email: adminEmail }).select("+password");
  if (!admin) {
    admin = await User.create({
      name: process.env.ADMIN_NAME || "PujaGuide Admin",
      email: adminEmail,
      password: adminPassword,
      role: "admin",
      language: "en",
      location: { cityId: "varanasi", name: "Varanasi", lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata" },
    });
    console.log(`[seed] admin created: ${adminEmail}`);
  } else {
    admin.role = "admin";
    if (!admin.password) admin.password = adminPassword;
    await admin.save();
    console.log(`[seed] admin already present: ${adminEmail}`);
  }

  const demoEmail = "user@pujaguide.app";
  let demo = await User.findOne({ email: demoEmail });
  if (!demo) {
    demo = await User.create({
      name: "Ramlala Sharma",
      email: demoEmail,
      password: "User@12345",
      role: "user",
      language: "en",
      zodiacSign: "vrishabh",
      location: { cityId: "patna", name: "Patna", lat: 25.5941, lon: 85.1376, tz: "Asia/Kolkata" },
      reminders: [
        { label: "Evening diya and short prayer", time: "19:00", days: [0, 1, 2, 3, 4, 5, 6], enabled: true },
      ],
    });
    console.log(`[seed] demo user created: ${demoEmail} / User@12345`);
  }

  return { admin, demo };
}

async function seedSamagri() {
  const docs = await PujaSamagri.insertMany(
    Object.entries(samagriCatalog).map(([slug, item]) => ({
      slug,
      name: item,
      category: item.category,
      description: {
        en: item.en,
        hi: item.hi,
      },
    })),
  );

  const bySlug = new Map(docs.map((doc) => [doc.slug, doc._id]));
  console.log(`[seed] ${docs.length} samagri items`);
  return bySlug;
}

async function seedPujas(samagriBySlug, adminId) {
  let stepCount = 0;

  for (const puja of pujaSeed) {
    const samagriIds = puja.samagri
      .map((slug) => samagriBySlug.get(slug))
      .filter(Boolean);

    const missing = puja.samagri.filter((slug) => !samagriBySlug.has(slug));
    if (missing.length) {
      console.warn(`[seed] ${puja.slug}: unknown samagri ${missing.join(", ")}`);
    }

    const created = await Puja.create({
      slug: puja.slug,
      title: puja.title,
      festival: puja.festival,
      description: puja.description,
      significance: puja.significance,
      preparation: puja.preparation,
      duration: puja.duration,
      bestTime: puja.bestTime,
      image: puja.image,
      emoji: puja.emoji,
      color: puja.color,
      price: puja.price,
      category: puja.category,
      level: puja.level,
      tags: puja.tags,
      isFeatured: Boolean(puja.isFeatured),
      isPublished: true,
      order: puja.order,
      samagri: samagriIds,
      createdBy: adminId,
    });

    const steps = await PujaStep.insertMany(
      puja.steps.map((step, index) => ({
        puja: created._id,
        order: index + 1,
        title: step.title,
        instruction: step.instruction,
        material: step.material,
        mantra: step.mantra || {},
        image: step.image || "",
        durationMinutes: step.durationMinutes ?? 2,
      })),
    );

    created.steps = steps.map((step) => step._id);
    await created.save();

    await PujaSamagri.updateMany(
      { _id: { $in: samagriIds } },
      { $addToSet: { pujas: created._id } },
    );

    stepCount += steps.length;
  }

  console.log(`[seed] ${pujaSeed.length} pujas with ${stepCount} steps`);
}

async function seedFestivals() {
  const all = [...festivalRules, ...vratRules];

  await Festival.insertMany(
    all.map((rule) => ({
      slug: rule.slug,
      name: rule.name,
      type: rule.type,
      description: rule.description,
      emoji: rule.emoji,
      regions: rule.regions || [],
      rule: {
        month: rule.month,
        paksha: rule.paksha,
        tithi: rule.tithi,
        window: rule.window,
        solarSign: rule.solarSign,
        fixed: rule.fixed,
      },
      isActive: true,
      isFeatured: Boolean(rule.emoji && rule.type === "festival"),
      source: "classical-rule",
    })),
  );

  console.log(`[seed] ${all.length} festival / vrat definitions`);
}

async function seedRashifal() {
  await Rashifal.insertMany(rashifalSeed);
  console.log(`[seed] ${rashifalSeed.length} rashifal entries (illustrative content)`);
}

async function seedEvents(adminId) {
  const now = new Date();
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 8);

  await CalendarEvent.insertMany([
    {
      title: { en: "Community Sundarkand Path", hi: "सामूहिक सुंदरकांड पाठ" },
      description: {
        en: "A sample community event created by the seed script. Admins can edit or remove it.",
        hi: "सीड स्क्रिप्ट द्वारा बनाया गया उदाहरण सामुदायिक कार्यक्रम। एडमिन इसे बदल या हटा सकते हैं।",
      },
      date: nextMonth,
      type: "satsang",
      location: "Neighbourhood temple",
      isPublished: true,
      createdBy: adminId,
    },
    {
      title: { en: "Temple Annadan Seva", hi: "मंदिर अन्नदान सेवा" },
      description: {
        en: "Sample event: monthly annadan at the local temple.",
        hi: "उदाहरण कार्यक्रम: स्थानीय मंदिर में मासिक अन्नदान।",
      },
      date: new Date(now.getFullYear(), now.getMonth(), Math.min(28, now.getDate() + 7)),
      type: "temple",
      location: "Local temple",
      isPublished: true,
      createdBy: adminId,
    },
  ]);

  console.log("[seed] 2 sample calendar events");
}

async function seedDemoActivity(demoId) {
  if (!demoId) return;
  const lakshmi = await Puja.findOne({ slug: "lakshmi-puja" });
  const ganesh = await Puja.findOne({ slug: "ganesh-puja" });
  if (!lakshmi || !ganesh) return;

  await UserPujaProgress.create({
    user: demoId,
    puja: lakshmi._id,
    completedSteps: [0, 1, 2],
    currentStep: 3,
    totalSteps: lakshmi.steps.length,
    percent: Math.round((3 / lakshmi.steps.length) * 100),
  });

  await UserFavorite.insertMany([
    { user: demoId, puja: lakshmi._id },
    { user: demoId, puja: ganesh._id },
  ]);

  await User.findByIdAndUpdate(demoId, {
    $push: {
      activity: {
        $each: [
          { type: "puja_view", message: "Viewed Lakshmi Puja", at: new Date() },
          { type: "favorite", message: "Saved Ganesh Puja", at: new Date() },
        ],
        $position: 0,
        $slice: 100,
      },
    },
  });

  console.log("[seed] demo progress, favourites and activity");
}

async function main() {
  const destroy = process.argv.includes("--destroy");
  await connectDB();

  if (destroy) {
    await clearDatabase();
    console.log("[seed] done (content cleared, users kept)");
    await disconnectDB();
    return;
  }

  await clearDatabase();
  const { admin, demo } = await seedUsers();
  const samagriBySlug = await seedSamagri();
  await seedPujas(samagriBySlug, admin._id);
  await seedFestivals();
  await seedRashifal();
  await seedEvents(admin._id);
  await seedDemoActivity(demo?._id);

  console.log("[seed] complete");
  console.log(`[seed] admin login: ${admin.email}`);
  console.log("[seed] demo login:  user@pujaguide.app / User@12345");
  await disconnectDB();
}

main().catch(async (error) => {
  console.error("[seed] failed:", error);
  await mongoose.connection.close();
  process.exit(1);
});
