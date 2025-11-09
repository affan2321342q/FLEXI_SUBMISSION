// SeedCourses.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";

// ✅ Force dotenv to load the .env file from current folder
dotenv.config({ path: "./.env" });

// Debug log to confirm .env loaded
console.log("🔍 Loaded MONGO_URI:", process.env.MONGO_URI);

const seedCourses = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("❌ MONGO_URI is missing from .env file");
    }

    // ✅ Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected successfully");

    const courses = [
      {
        title: "UI/UX Design Fundamentals",
        description: "Learn the principles of user interface and user experience design with hands-on projects and real-world examples.",
        category: "Design",
        level: "Beginner",
        price: 49,
        image:
          "https://img.freepik.com/free-vector/ux-ui-design-concept-illustration_114360-1096.jpg",
        lessons: [
          { title: "Introduction to UI/UX", description: "What is UI/UX design?", videoUrl: "https://www.youtube.com/embed/TG6XSFeOT3g" },
          { title: "User Research", description: "How to conduct user research.", videoUrl: "https://www.youtube.com/embed/68w2V8DeRbk" },
          { title: "Wireframing and Prototyping", description: "Learn how to create wireframes and prototypes.", videoUrl: "https://www.youtube.com/embed/pKx7N7xLL2A" },
        ],
      },
      {
        title: "Business Strategy Basics",
        description: "Master fundamental business strategy concepts including competitive analysis, market positioning, and strategic planning.",
        category: "Business",
        level: "Intermediate",
        price: 79,
        image:
          "https://img.freepik.com/free-vector/business-strategy-concept-illustration_114360-1203.jpg",
        lessons: [
          { title: "Introduction to Business Strategy", description: "What is business strategy?", videoUrl: "https://www.youtube.com/embed/2tJjKjtQKUs" },
          { title: "Competitive Analysis", description: "How to analyze your competitors.", videoUrl: "https://www.youtube.com/embed/NQ5i0w1i0jE" },
          { title: "Strategic Planning", description: "How to create a strategic plan.", videoUrl: "https://www.youtube.com/embed/8vCp6N9aN0Y" },
        ],
      },
      {
        title: "Digital Marketing Essentials",
        description: "Comprehensive guide to digital marketing including SEO, social media marketing, content marketing, and analytics.",
        category: "Marketing",
        level: "Beginner",
        price: 59,
        image:
          "https://img.freepik.com/free-vector/digital-marketing-concept-illustration_114360-1489.jpg",
        lessons: [
          { title: "Introduction to Digital Marketing", description: "What is digital marketing?", videoUrl: "https://www.youtube.com/embed/nJZMUq-7AbI" },
          { title: "SEO Fundamentals", description: "Learn the basics of SEO.", videoUrl: "https://www.youtube.com/embed/hF515-0Tduk" },
          { title: "Social Media Marketing", description: "How to market on social media.", videoUrl: "https://www.youtube.com/embed/32wR7y1q7i8" },
        ],
      },
      {
        title: "Data Science with Python",
        description: "Learn data science fundamentals using Python, including pandas, numpy, matplotlib, and machine learning basics.",
        category: "Data Science",
        level: "Intermediate",
        price: 99,
        image:
          "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-7961.jpg",
        lessons: [
          { title: "Introduction to Data Science", description: "What is data science?", videoUrl: "https://www.youtube.com/embed/r-uOLxNrNk8" },
          { title: "Data Analysis with Pandas", description: "Learn how to use pandas for data analysis.", videoUrl: "https://www.youtube.com/embed/KxQH5k8Nh4Q" },
          { title: "Machine Learning with Scikit-learn", description: "Learn how to use scikit-learn for machine learning.", videoUrl: "https://www.youtube.com/embed/0h0YfIVAgqA" },
        ],
      },
      {
        title: "Creative Thinking & Innovation",
        description: "Develop creative thinking skills and learn innovation techniques to solve problems and generate new ideas.",
        category: "Other",
        level: "Beginner",
        price: 39,
        image:
          "https://img.freepik.com/free-vector/creative-idea-concept-illustration_114360-632.jpg",
        lessons: [
          { title: "Introduction to Creative Thinking", description: "What is creative thinking?", videoUrl: "https://www.youtube.com/embed/8SOQduoLgRw" },
          { title: "Innovation Techniques", description: "Learn different innovation techniques.", videoUrl: "https://www.youtube.com/embed/2iM8F1e5NVE" },
          { title: "Problem Solving", description: "How to solve problems creatively.", videoUrl: "https://www.youtube.com/embed/6i7hE9xJg6U" },
        ],
      },
      // Additional Programming Courses
      {
        title: "React.js Masterclass",
        description: "Build modern web applications with React.js including hooks, context, routing, and state management.",
        category: "Programming",
        level: "Intermediate",
        price: 89,
        image:
          "https://img.freepik.com/free-vector/react-native-concept-illustration_114360-3022.jpg",
        lessons: [
          { title: "Introduction to React", description: "What is React?", videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8" },
          { title: "React Hooks", description: "Learn how to use React hooks.", videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0" },
          { title: "React Router", description: "Learn how to use React Router.", videoUrl: "https://www.youtube.com/embed/RGKi6l53HGI" },
        ],
      },
      {
        title: "Node.js Backend Development",
        description: "Build scalable backend applications with Node.js, Express, MongoDB, and RESTful API design.",
        category: "Programming",
        level: "Intermediate",
        price: 109,
        image:
          "https://img.freepik.com/free-vector/backend-concept-illustration_114360-2853.jpg",
        lessons: [
          { title: "Introduction to Node.js", description: "What is Node.js?", videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4" },
          { title: "Express.js", description: "Learn how to use Express.js.", videoUrl: "https://www.youtube.com/embed/Oe421EPjeBE" },
          { title: "MongoDB", description: "Learn how to use MongoDB.", videoUrl: "https://www.youtube.com/embed/L72fhGm1dEk" },
        ],
      },
      {
        title: "Python for Beginners",
        description: "Learn Python programming from scratch with practical examples and real-world projects.",
        category: "Programming",
        level: "Beginner",
        price: 69,
        image:
          "https://img.freepik.com/free-vector/python-programming-language-concept-illustration_114360-1728.jpg",
        lessons: [
          { title: "Introduction to Python", description: "What is Python?", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw" },
          { title: "Data Types and Variables", description: "Learn about data types and variables in Python.", videoUrl: "https://www.youtube.com/embed/7wnove7K-ZQ" },
          { title: "Control Flow", description: "Learn about control flow in Python.", videoUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc" },
        ],
      },
      {
        title: "Full Stack Web Development",
        description: "Complete full-stack development course covering frontend, backend, databases, and deployment.",
        category: "Programming",
        level: "Advanced",
        price: 149,
        image:
          "https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-application-design-cartoon-illustration_107791-6363.jpg",
        lessons: [
          { title: "HTML, CSS, and JavaScript", description: "Learn the basics of web development.", videoUrl: "https://www.youtube.com/embed/Q33KBiDriJY" },
          { title: "React and Node.js", description: "Learn how to build a full-stack application with React and Node.js.", videoUrl: "https://www.youtube.com/embed/1Rs2ND1ryYc" },
          { title: "Deployment", description: "Learn how to deploy a web application.", videoUrl: "https://www.youtube.com/embed/7Pq-S557XQU" },
        ],
      },
      {
        title: "Machine Learning Fundamentals",
        description: "Introduction to machine learning concepts, algorithms, and practical implementation with Python.",
        category: "Data Science",
        level: "Intermediate",
        price: 129,
        image:
          "https://img.freepik.com/free-vector/machine-learning-concept-illustration_114360-3505.jpg",
        lessons: [
          { title: "Introduction to Machine Learning", description: "What is machine learning?", videoUrl: "https://www.youtube.com/embed/ukzFI9rgwfU" },
          { title: "Supervised Learning", description: "Learn about supervised learning.", videoUrl: "https://www.youtube.com/embed/Pw6zJKCgJ7A" },
          { title: "Unsupervised Learning", description: "Learn about unsupervised learning.", videoUrl: "https://www.youtube.com/embed/OGxgnH_cyuY" },
        ],
      },
      {
        title: "Graphic Design Principles",
        description: "Master graphic design fundamentals including typography, color theory, layout, and design software.",
        category: "Design",
        level: "Beginner",
        price: 79,
        image:
          "https://img.freepik.com/free-vector/graphic-design-concept-illustration_114360-7085.jpg",
        lessons: [
          { title: "Introduction to Graphic Design", description: "What is graphic design?", videoUrl: "https://www.youtube.com/embed/3l1i7g6p2i4" },
          { title: "Typography", description: "Learn about typography.", videoUrl: "https://www.youtube.com/embed/W5Ztp_hx2mA" },
          { title: "Color Theory", description: "Learn about color theory.", videoUrl: "https://www.youtube.com/embed/g_j6VIKgKSk" },
        ],
      },
      {
        title: "Social Media Marketing Strategy",
        description: "Create effective social media marketing campaigns across platforms like Instagram, Facebook, and LinkedIn.",
        category: "Marketing",
        level: "Intermediate",
        price: 89,
        image:
          "https://img.freepik.com/free-vector/social-media-concept-illustration_114360-46.jpg",
        lessons: [
          { title: "Introduction to Social Media Marketing", description: "What is social media marketing?", videoUrl: "https://www.youtube.com/embed/6hM9z2cINsY" },
          { title: "Facebook Marketing", description: "Learn how to market on Facebook.", videoUrl: "https://www.youtube.com/embed/3bQ7jOQLg5Y" },
          { title: "Instagram Marketing", description: "Learn how to market on Instagram.", videoUrl: "https://www.youtube.com/embed/7zM6p2cT4rA" },
        ],
      },
      {
        title: "Entrepreneurship & Startup Basics",
        description: "Learn how to start and grow a successful business from idea validation to funding and scaling.",
        category: "Business",
        level: "Beginner",
        price: 119,
        image:
          "https://img.freepik.com/free-vector/startup-concept-illustration_114360-592.jpg",
        lessons: [
          { title: "Introduction to Entrepreneurship", description: "What is entrepreneurship?", videoUrl: "https://www.youtube.com/embed/bNpx7gpSqbY" },
          { title: "Idea Validation", description: "How to validate your business idea.", videoUrl: "https://www.youtube.com/embed/zxQyKP8T9Y8" },
          { title: "Funding", description: "How to get funding for your startup.", videoUrl: "https://www.youtube.com/embed/3nS5pKj6jPA" },
        ],
      },
    ];

    // ✅ Clear old data and insert new
    await Course.deleteMany();
    await Course.insertMany(courses);

    console.log("🌱 Courses seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding courses:", error);
    process.exit(1);
  }
};

// Run the function
seedCourses();
