import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const courses = [
  { slug: "python-kingdom", title: "Python Kingdom", kingdom: "Python", description: "Master Python fundamentals, functions, and object-oriented programming.", difficulty: "Beginner", lessons: ["Variables and Data Types", "Conditionals and Loops", "Functions and Scope", "Object-Oriented Python"] },
  { slug: "data-structures-forest", title: "Data Structures Forest", kingdom: "Data Structures", description: "Explore arrays, linked lists, stacks, queues, trees, and graphs.", difficulty: "Intermediate", lessons: ["Arrays and Strings", "Linked Lists", "Stacks and Queues", "Trees and Graphs"] },
  { slug: "dbms-city", title: "DBMS City", kingdom: "DBMS", description: "Learn relational databases, SQL, normalization, and transactions.", difficulty: "Intermediate", lessons: ["Relational Model", "SQL Fundamentals", "Joins and Subqueries", "Normalization"] },
  { slug: "java-kingdom", title: "Java Kingdom", kingdom: "Java", description: "Build a strong foundation in Java, OOP, collections, and exceptions.", difficulty: "Beginner", lessons: ["Java Basics", "Classes and Objects", "Inheritance and Polymorphism", "Collections and Exceptions"] }
];

async function main() {
  for (const item of courses) {
    const course = await prisma.course.upsert({
      where: { slug: item.slug },
      update: { title: item.title, kingdom: item.kingdom, description: item.description, difficulty: item.difficulty },
      create: { slug: item.slug, title: item.title, kingdom: item.kingdom, description: item.description, difficulty: item.difficulty }
    });
    for (const [index, title] of item.lessons.entries()) {
      await prisma.lesson.upsert({
        where: { courseId_order: { courseId: course.id, order: index + 1 } },
        update: { title },
        create: { courseId: course.id, title, description: `Learn ${title.toLowerCase()} with examples and a short practice challenge.`, type: "ARTICLE", order: index + 1, xpReward: 50 }
      });
    }
  }

  const quiz = await prisma.quiz.upsert({
    where: { id: "python-fundamentals-quiz" },
    update: {},
    create: { id: "python-fundamentals-quiz", title: "Python Fundamentals Boss Quiz", description: "Check your understanding of Python basics.", xpReward: 100 }
  });
  const questions = [
    { prompt: "Which keyword defines a function in Python?", choices: ["func", "def", "function", "lambda"], correctAnswer: 1, explanation: "Python uses the def keyword to define a named function." },
    { prompt: "What is the result of 3 // 2?", choices: ["1.5", "2", "1", "0"], correctAnswer: 2, explanation: "The // operator performs floor division." },
    { prompt: "Which collection stores unique values?", choices: ["list", "tuple", "set", "dict"], correctAnswer: 2, explanation: "A set stores unique elements." }
  ];
  for (const [index, question] of questions.entries()) {
    await prisma.question.upsert({
      where: { quizId_order: { quizId: quiz.id, order: index + 1 } },
      update: question,
      create: { quizId: quiz.id, order: index + 1, ...question }
    });
  }
  console.log("Seed complete: 4 courses, 16 lessons, 1 quiz.");
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
