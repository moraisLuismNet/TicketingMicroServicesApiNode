import { AppDataSource } from "./data-source";
import { User } from "../../domain/entities/User";
import { UserRole } from "../../domain/enums";
import bcrypt from "bcryptjs";

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log("Database initialized for seeding.");

    const userRepository = AppDataSource.getRepository(User);

    const seedUsers = [
      {
        username: "luism.desarrollo",
        email: "luism.desarrollo@gmail.com",
        fullName: "luism.desarrollo",
        passwordHash: await bcrypt.hash("123456", 10),
        role: UserRole.Admin,
        isActive: true,
      },
      {
        username: "LuismDev",
        email: "morais.luism.dev@gmail.com",
        fullName: "LuismDev",
        passwordHash: await bcrypt.hash("123456", 10),
        role: UserRole.Agent,
        isActive: true,
      },
      {
        username: "LuisM",
        email: "morais.luism.net@gmail.com",
        fullName: "LuisM",
        passwordHash: await bcrypt.hash("12345678", 10),
        role: UserRole.Customer,
        isActive: true,
      },
    ];

    for (const data of seedUsers) {
      const existingUser = await userRepository.findOneBy({ username: data.username });
      if (existingUser) {
        console.log(`User ${data.username} already exists. Updating...`);
        userRepository.merge(existingUser, data);
        await userRepository.save(existingUser);
      } else {
        console.log(`Creating user ${data.username}...`);
        const user = userRepository.create(data);
        await userRepository.save(user);
      }
    }

    console.log("Seeding completed successfully.");
    await AppDataSource.destroy();
  } catch (error) {
    console.error("Error during seeding:", error);
    process.exit(1);
  }
}

seed();
