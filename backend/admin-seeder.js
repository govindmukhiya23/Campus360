const adminDetails = require("./models/details/admin-details.model");
const Branch = require("./models/branch.model");
const connectToMongo = require("./Database/db");
const mongoose = require("mongoose");

const seedData = async () => {
  try {
    await connectToMongo();

    // Clear existing admin data
    await adminDetails.deleteMany({});

    const password = "admin123";
    const employeeId = 123456;

    const adminDetail = {
      employeeId: employeeId,
      firstName: "Sundar",
      middleName: "R",
      lastName: "Pichai",
      email: "admin@gmail.com",
      phone: "1234567890",
      profile: "Faculty_Profile_123456.jpg",
      address: "123 College Street",
      city: "College City",
      state: "State",
      pincode: "123456",
      country: "India",
      gender: "male",
      dob: new Date("1990-01-01"),
      designation: "System Administrator",
      joiningDate: new Date(),
      salary: 50000,
      status: "active",
      isSuperAdmin: true,
      emergencyContact: {
        name: "Emergency Contact",
        relationship: "Spouse",
        phone: "9876543210",
      },
      bloodGroup: "O+",
      password: password,
    };

    await adminDetails.create(adminDetail);

    const defaultBranches = [
      { branchId: "CSE", name: "Computer Science and Engineering" },
      { branchId: "IT", name: "Information Technology" },
      { branchId: "ECE", name: "Electronics and Communication Engineering" },
      { branchId: "ME", name: "Mechanical Engineering" },
      { branchId: "CE", name: "Civil Engineering" },
    ];

    for (const b of defaultBranches) {
      await Branch.updateOne({ branchId: b.branchId }, { $setOnInsert: b }, { upsert: true });
    }

    console.log("\n=== Admin Credentials ===");
    console.log("Employee ID:", employeeId);
    console.log("Password:", password);
    console.log("Email:", adminDetail.email);
    console.log("=======================\n");
    console.log("Seeding completed successfully!");
  } catch (error) {
    console.error("Error while seeding:", error);
  } finally {
    await mongoose.connection.close();
    process.exit();
  }
};

seedData();
