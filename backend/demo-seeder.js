const mongoose = require("mongoose");
const connectToMongo = require("./Database/db");
const AdminDetail = require("./models/details/admin-details.model");
const Branch = require("./models/branch.model");
const FacultyDetail = require("./models/details/faculty-details.model");
const StudentDetail = require("./models/details/student-details.model");
const Subject = require("./models/subject.model");
const Exam = require("./models/exam.model");
const Marks = require("./models/marks.model");
const Attendance = require("./models/attendance.model");
const Notice = require("./models/notice.model");
const FeedbackForm = require("./models/feedback-form.model");

const seedDemoData = async () => {
  try {
    await connectToMongo();

    const cse = await Branch.findOneAndUpdate(
      { branchId: "CSE" },
      { $setOnInsert: { branchId: "CSE", name: "Computer Science and Engineering" } },
      { upsert: true, new: true }
    );

    const admin = await AdminDetail.findOne();

    // 1. Demo Faculty
    const facultySpecs = [
      {
        employeeId: 201001,
        firstName: "Anita",
        lastName: "Sharma",
        email: "anita.sharma@campus.edu",
        phone: "9848011122",
        designation: "Associate Professor",
        gender: "female",
        dob: new Date("1985-06-15"),
        joiningDate: new Date("2018-07-01"),
        salary: 75000,
        bloodGroup: "A+",
        address: "Banjara Hills",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500034",
        country: "India",
        branchId: cse._id,
        profile: "Faculty_Profile_123456.jpg",
        password: "faculty123",
      },
      {
        employeeId: 201002,
        firstName: "Rajesh",
        lastName: "Verma",
        email: "rajesh.verma@campus.edu",
        phone: "9848033344",
        designation: "Assistant Professor",
        gender: "male",
        dob: new Date("1988-11-20"),
        joiningDate: new Date("2020-08-10"),
        salary: 62000,
        bloodGroup: "B+",
        address: "Madhapur",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500081",
        country: "India",
        branchId: cse._id,
        profile: "Faculty_Profile_123456.jpg",
        password: "faculty123",
      },
    ];

    const faculties = [];
    for (const f of facultySpecs) {
      let doc = await FacultyDetail.findOne({ email: f.email });
      if (!doc) doc = await FacultyDetail.create(f);
      faculties.push(doc);
    }

    // 2. Govind's Student Profile (preserve existing password if already registered)
    const govindProfile = {
      firstName: "M Govind",
      lastName: "Mukhiya",
      email: "govindmukhiya9963@gmail.com",
      phone: "9121438662",
      semester: 2,
      branchId: cse._id,
      gender: "male",
      dob: new Date("2004-12-21"),
      bloodGroup: "O+",
      address: "Filmnagar",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500096",
      country: "India",
      profile: "Faculty_Profile_123456.jpg",
      status: "active",
      emergencyContact: {
        name: "Ramesh Mukhiya",
        relationship: "Father",
        phone: "9876543210",
      },
    };

    let govind = await StudentDetail.findOne({ email: govindProfile.email });
    if (govind) {
      govind = await StudentDetail.findByIdAndUpdate(
        govind._id,
        { $set: govindProfile },
        { new: true }
      );
    } else {
      govind = await StudentDetail.create({
        ...govindProfile,
        enrollmentNo: 240101,
        password: "student123",
      });
    }

    // Additional demo students in CSE Sem 2
    const extraStudents = [
      {
        enrollmentNo: 240102,
        firstName: "Priya",
        lastName: "Reddy",
        email: "priya.reddy@campus.edu",
        phone: "9849055566",
        semester: 2,
        branchId: cse._id,
        gender: "female",
        dob: new Date("2005-03-14"),
        bloodGroup: "A+",
        address: "Jubilee Hills",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500033",
        country: "India",
        profile: "Faculty_Profile_123456.jpg",
        password: "student123",
      },
      {
        enrollmentNo: 240103,
        firstName: "Arjun",
        lastName: "Kumar",
        email: "arjun.kumar@campus.edu",
        phone: "9849077788",
        semester: 2,
        branchId: cse._id,
        gender: "male",
        dob: new Date("2005-07-22"),
        bloodGroup: "B+",
        address: "Gachibowli",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500032",
        country: "India",
        profile: "Faculty_Profile_123456.jpg",
        password: "student123",
      },
    ];

    for (const st of extraStudents) {
      const exists = await StudentDetail.findOne({ email: st.email });
      if (!exists) await StudentDetail.create(st);
    }

    // 3. CSE Semester 2 Subjects
    const subjectSpecs = [
      { name: "Data Structures & Algorithms", code: "CS201", credits: 4 },
      { name: "Discrete Mathematics", code: "CS202", credits: 3 },
      { name: "Digital Logic Design", code: "CS203", credits: 3 },
      { name: "Object-Oriented Programming", code: "CS204", credits: 4 },
    ];

    const subjects = [];
    for (const sub of subjectSpecs) {
      const doc = await Subject.findOneAndUpdate(
        { code: sub.code },
        {
          $setOnInsert: {
            ...sub,
            branch: cse._id,
            semester: 2,
          },
        },
        { upsert: true, new: true }
      );
      subjects.push(doc);
    }

    // 4. Exams for Semester 2
    const examSpecs = [
      {
        name: "Mid-Term Examination",
        date: new Date("2026-10-15"),
        semester: 2,
        examType: "mid",
        timetableLink: "Faculty_Profile_123456.jpg",
        totalMarks: 50,
      },
      {
        name: "End-Term Examination",
        date: new Date("2026-12-10"),
        semester: 2,
        examType: "end",
        timetableLink: "Faculty_Profile_123456.jpg",
        totalMarks: 100,
      },
    ];

    const exams = [];
    for (const ex of examSpecs) {
      let doc = await Exam.findOne({ name: ex.name, semester: ex.semester });
      if (!doc) doc = await Exam.create(ex);
      exams.push(doc);
    }

    // 5. Marks for Govind
    const midScores = [44, 41, 38, 46];
    const endScores = [88, 82, 79, 91];
    for (let i = 0; i < subjects.length; i++) {
      await Marks.findOneAndUpdate(
        {
          studentId: govind._id,
          subjectId: subjects[i]._id,
          examId: exams[0]._id,
          semester: 2,
        },
        { $set: { marksObtained: midScores[i] } },
        { upsert: true }
      );
      await Marks.findOneAndUpdate(
        {
          studentId: govind._id,
          subjectId: subjects[i]._id,
          examId: exams[1]._id,
          semester: 2,
        },
        { $set: { marksObtained: endScores[i] } },
        { upsert: true }
      );
    }

    // 6. Attendance for Govind across subjects
    const statuses = ["present", "present", "present", "late", "absent"];
    for (let i = 0; i < subjects.length; i++) {
      for (let d = 1; d <= 5; d++) {
        const date = new Date(Date.UTC(2026, 11, 10 + d));
        await Attendance.findOneAndUpdate(
          {
            studentId: govind._id,
            subjectId: subjects[i]._id,
            date,
          },
          {
            $setOnInsert: {
              studentId: govind._id,
              subjectId: subjects[i]._id,
              branchId: cse._id,
              facultyId: faculties[i % faculties.length]._id,
              semester: 2,
              date,
              status: statuses[(i + d) % statuses.length],
              remarks: "",
              markedBy: faculties[i % faculties.length]._id,
            },
          },
          { upsert: true }
        );
      }
    }

    // 7. Notices
    const noticeSpecs = [
      {
        title: "Semester 2 End-Term Practical Schedule",
        description:
          "Lab assessments for CS201 and CS204 will be conducted in Block B labs from 10:00 AM.",
        type: "student",
      },
      {
        title: "Annual Tech Symposium Registrations Open",
        description:
          "Submit project abstracts to the CSE department coordinator by Friday.",
        type: "both",
      },
      {
        title: "Library Extended Hours During Exam Week",
        description:
          "Central Library remains open until 10:00 PM for all students and faculty.",
        type: "both",
      },
    ];

    for (const n of noticeSpecs) {
      const exists = await Notice.findOne({ title: n.title });
      if (!exists) await Notice.create(n);
    }

    // 8. Active Feedback Form for CSE Sem 2
    if (admin) {
      const existingForm = await FeedbackForm.findOne({
        facultyId: faculties[0]._id,
        subjectId: subjects[0]._id,
        semester: 2,
        isActive: true,
      });
      if (!existingForm) {
        await FeedbackForm.create({
          title: "CS201 Mid-Semester Course Feedback",
          description: "Share anonymous feedback on teaching quality and pace.",
          facultyId: faculties[0]._id,
          subjectId: subjects[0]._id,
          branchId: cse._id,
          semester: 2,
          startDate: new Date("2026-12-01"),
          endDate: new Date("2027-01-31"),
          isActive: true,
          allowAnonymous: true,
          createdBy: admin._id,
        });
      }
    }

    console.log("Demo data seeded successfully!");
    console.log("Govind Student Login:", govind.email, "(existing password preserved, or 'student123' if newly created)");
    console.log("Demo Faculty Login: anita.sharma@campus.edu / faculty123");
    console.log("Admin Login: admin@gmail.com / admin123");
  } catch (error) {
    console.error("Demo seed error:", error);
  } finally {
    await mongoose.connection.close();
    process.exit();
  }
};

seedDemoData();
