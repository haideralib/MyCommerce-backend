import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./src/models/user.model.js";
import { passwordEncode } from "./src/utils/passwordEncoder.util.js";


dotenv.config();

const seedDatabase = async () => {
    try {
        const DB_URL = process.env.DB_URL;
        
        if (!DB_URL) {
            throw new Error("DB_URL is not defined in environment variables");
        }

        // Connect to database
        await mongoose.connect(DB_URL);
        console.log("✅ Connected to MongoDB");

        // Clear existing users
        await User.deleteMany({});
        console.log("🗑️  Cleared existing users");

        // Create test users
        const testUsers = [
            // Admin users
            {
                name: "Admin User",
                email: "admin@ecommerce.com",
                password: "Admin@123",
                role: "ADMIN"
            },
            {
                name: "John Admin",
                email: "john.admin@ecommerce.com",
                password: "Admin@123",
                role: "ADMIN"
            },
            // Regular users
            {
                name: "Alice Johnson",
                email: "alice@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "Bob Smith",
                email: "bob@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "Carol Davis",
                email: "carol@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "David Wilson",
                email: "david@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "Emma Martinez",
                email: "emma@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "Frank Brown",
                email: "frank@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "Grace Lee",
                email: "grace@example.com",
                password: "Password@123",
                role: "USER"
            },
            {
                name: "Henry Taylor",
                email: "henry@example.com",
                password: "Password@123",
                role: "USER"
            },
        ];

        // Hash passwords and create users
        const usersToInsert = await Promise.all(
            testUsers.map(async (user) => {
                const hashedPassword = await passwordEncode(user.password);
                return {
                    name: user.name,
                    email: user.email,
                    password: hashedPassword,
                    role: user.role,
                    refreshToken: ""
                };
            })
        );

        // Insert users
        const createdUsers = await User.insertMany(usersToInsert);
        console.log(`✅ Created ${createdUsers.length} users`);

        // Display created users
        console.log("\n📊 Seeded Users:");
        console.log("─".repeat(80));
        createdUsers.forEach((user, index) => {
            console.log(`${index + 1}. ${user.name} (${user.email}) - Role: ${user.role}`);
        });
        console.log("─".repeat(80));

        // Summary
        const adminCount = createdUsers.filter(u => u.role === "ADMIN").length;
        const userCount = createdUsers.filter(u => u.role === "USER").length;
        console.log(`\n📈 Summary:`);
        console.log(`   Total Users: ${createdUsers.length}`);
        console.log(`   Admin Users: ${adminCount}`);
        console.log(`   Regular Users: ${userCount}`);
        console.log(`\n💡 Test Credentials:`);
        console.log(`   Admin Email: admin@ecommerce.com`);
        console.log(`   Admin Password: Admin@123`);
        console.log(`   User Email: alice@example.com`);
        console.log(`   User Password: Password@123`);

        await mongoose.connection.close();
        console.log("\n✅ Database seeding completed successfully!");
        process.exit(0);

    } catch (error) {
        console.error("❌ Error seeding database:", error);
        await mongoose.connection.close();
        process.exit(1);
    }
};

// Run seed
seedDatabase();
