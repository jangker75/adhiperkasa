import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  
  const admin = await prisma.user.upsert({
    where: { email: "admin@adhiperkasa.com" },
    update: {},
    create: {
      email: "admin@adhiperkasa.com",
      password: adminPassword,
      name: "Administrator",
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create default categories
  const categories = [
    {
      name: "Garage Door",
      slug: "garage-door",
      description: "Berbagai jenis pintu garasi berkualitas tinggi",
      order: 1,
    },
    {
      name: "Sun Louvre",
      slug: "sun-louvre",
      description: "Sistem sun louvre untuk kontrol cahaya dan ventilasi",
      order: 2,
    },
    {
      name: "Folding Door",
      slug: "folding-door",
      description: "Pintu lipat dengan desain modern dan fungsional",
      order: 3,
    },
    {
      name: "Aluminium Doors & Windows",
      slug: "aluminium-doors-windows",
      description: "Pintu dan jendela aluminium premium",
      order: 4,
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log("✅ Categories created");

  // Create default pages
  const pages = [
    {
      title: "Home",
      slug: "home",
      description: "Halaman utama website",
      isPublished: true,
    },
    {
      title: "About Us",
      slug: "about",
      description: "Tentang CV. Adhi Perkasa Alumindo",
      isPublished: true,
    },
    {
      title: "Products",
      slug: "products",
      description: "Katalog produk kami",
      isPublished: true,
    },
    {
      title: "Contact",
      slug: "contact",
      description: "Hubungi kami",
      isPublished: true,
    },
  ];

  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {},
      create: page,
    });
  }
  console.log("✅ Pages created");

  // Create default settings
  const defaultSettings = [
    {
      key: "site_name",
      value: "CV. Adhi Perkasa Alumindo",
    },
    {
      key: "tagline",
      value: "Spesialis Aluminium & Interior-Eksterior Rumah",
    },
    {
      key: "description",
      value:
        "Perusahaan spesialis desain perumahan dan produk interior-eksterior rumah seperti garage door, sun louvre, folding door, aluminium doors & windows.",
    },
    {
      key: "contact",
      value: {
        email: "info@adhiperkasa.com",
        phone: "+62 31 xxxx xxxx",
        whatsapp: "6281xxxxxxxxx",
        address: "Surabaya, Jawa Timur, Indonesia",
      },
    },
    {
      key: "social",
      value: {
        facebook: "",
        instagram: "",
        twitter: "",
        linkedin: "",
        youtube: "",
      },
    },
  ];

  for (const setting of defaultSettings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: {
        key: setting.key,
        value: setting.value,
      },
    });
  }
  console.log("✅ Settings created");

  console.log("\n🎉 Database seed completed!");
  console.log("\n📝 Admin Login Credentials:");
  console.log("   Email: admin@adhiperkasa.com");
  console.log("   Password: admin123");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
