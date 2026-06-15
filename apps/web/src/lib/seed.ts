import "dotenv/config";
import mongoose from "mongoose";
import { Path } from "./models/Path";
import { Course } from "./models/Course";
import { Module } from "./models/Module";

const MONGODB_URI = process.env.MONGODB_URI!;

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  // Clear existing seed data
  await Promise.all([
    Path.deleteMany({}),
    Course.deleteMany({}),
    Module.deleteMany({}),
  ]);

  // --- Modules ---
  const [introModule, labModule, quizModule] = await Module.insertMany([
    {
      name: "What is Generative AI?",
      slug: "what-is-generative-ai",
      type: "content",
      order: 1,
      course: new mongoose.Types.ObjectId(), // placeholder, updated below
      content: `## What is Generative AI?

Generative AI refers to artificial intelligence systems that can create new content — text, images, audio, video, and code — by learning patterns from existing data.

### Key Concepts

**Large Language Models (LLMs)** are trained on vast amounts of text and learn to predict the next word in a sequence. This simple task, done at massive scale, produces models capable of reasoning, summarizing, translating, and generating human-like text.

**Prompts** are the inputs you give to a generative AI model. The quality and specificity of your prompt directly affects the quality of the output.

### Why It Matters

Generative AI is changing how teams work:
- Drafting content in seconds
- Summarizing long documents
- Answering questions from internal knowledge bases
- Writing and reviewing code

### What's Next

In the next module, you'll get hands-on experience writing your first prompts in a live AI tool.`,
    },
    {
      name: "Your First Prompts",
      slug: "your-first-prompts",
      type: "lab",
      order: 2,
      course: new mongoose.Types.ObjectId(),
      content: `## Lab: Your First Prompts

In this lab you'll practice writing prompts and observing how small changes affect the output.

### Setup

Open [Claude](https://claude.ai) or any chat-based AI tool your team has access to.

### Exercise 1 — Basic Prompt

Type the following and observe the response:

> Explain what a supply chain is in two sentences.

### Exercise 2 — Add a Role

Now try adding a role to the prompt:

> You are a logistics expert. Explain what a supply chain is in two sentences for a new hire.

Notice how the tone and specificity changes.

### Exercise 3 — Constrain the Output

> In bullet points, list 5 ways AI can help a warehouse operations team. Keep each bullet under 15 words.

### Reflection

- Which prompt gave you the most useful response?
- What happened when you added constraints?

Record your observations — you'll reference them in the competency check.`,
    },
    {
      name: "AI Fundamentals Check",
      slug: "ai-fundamentals-check",
      type: "competency-check",
      order: 3,
      course: new mongoose.Types.ObjectId(),
      content: "",
      questions: [
        {
          prompt: "What does a Large Language Model (LLM) primarily learn to do during training?",
          options: [
            "Classify images into categories",
            "Predict the next word in a sequence",
            "Execute SQL queries against a database",
            "Compress files to reduce storage size",
          ],
          correctIndex: 1,
        },
        {
          prompt: "Which of these is the best description of a 'prompt'?",
          options: [
            "A server-side function that runs AI inference",
            "The hardware chip that powers AI models",
            "The input you provide to an AI model to guide its output",
            "A type of neural network layer",
          ],
          correctIndex: 2,
        },
        {
          prompt: "Adding a role (e.g., 'You are a logistics expert') to a prompt typically:",
          options: [
            "Has no effect on the output",
            "Makes the model slower to respond",
            "Shifts the tone and perspective of the response",
            "Causes the model to refuse the request",
          ],
          correctIndex: 2,
        },
      ],
    },
  ]);

  // --- Course ---
  const course = await Course.create({
    name: "AI Fundamentals",
    slug: "ai-fundamentals",
    description:
      "Learn what generative AI is, how it works, and practice writing your first prompts.",
    path: new mongoose.Types.ObjectId(), // placeholder, updated below
    modules: [introModule._id, labModule._id, quizModule._id],
  });

  // Patch course reference onto modules
  await Module.updateMany(
    { _id: { $in: [introModule._id, labModule._id, quizModule._id] } },
    { course: course._id }
  );

  // --- Path ---
  const path = await Path.create({
    name: "Introduction to Generative AI",
    slug: "intro-to-generative-ai",
    description:
      "A foundational path covering what generative AI is, how to use it effectively, and how it applies to your role.",
    courses: [course._id],
  });

  // Patch path reference onto course
  await Course.updateOne({ _id: course._id }, { path: path._id });

  console.log(`Seeded: 1 path, 1 course, 3 modules`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
