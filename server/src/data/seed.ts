import mongoose from 'mongoose';
import { Playback } from '../models/Playback';
import 'dotenv/config';

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI required');
  
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('🌱 Seeding database...');

  await Playback.deleteMany({ slug: 'hello-world-tutorial' });

  const playback = await Playback.create({
    slug: 'hello-world-tutorial',
    title: 'Building a Hello World Function',
    language: 'javascript',
    totalSteps: 4,
    snapshots: [
      {
        stepNumber: 1, timestampMs: 1000, fileName: 'app.js',
        content: '// Step 1: Start with an empty file\n',
        annotations: [{ id: '1', text: 'Every journey begins with a blank file!' }],
      },
      {
        stepNumber: 2, timestampMs: 2000, fileName: 'app.js',
        content: '// Step 2: Add a basic function\nfunction greet() {\n  console.log("Hello");\n}\n',
        diff: `@@ -0,0 +1,4 @@\n+// Step 2: Add a basic function\n+function greet() {\n+  console.log("Hello");\n+}`,
        annotations: [{ id: '2', text: 'Functions keep code organized.' }],
      },
      {
        stepNumber: 3, timestampMs: 3000, fileName: 'app.js',
        content: '// Step 3: Make it dynamic with parameters\nfunction greet(name) {\n  console.log(`Hello, ${name}!`);\n}\n',
        diff: `@@ -1,3 +1,3 @@\n // Step 2: Add a basic function\n-function greet() {\n-  console.log("Hello");\n+function greet(name) {\n+  console.log(\`Hello, \${name}!\`);\n }`,
        annotations: [
          { id: '3a', text: 'Adding `name` parameter makes it reusable.' },
          { id: '3b', text: 'Template literals (``) are cleaner than string concatenation.', lineStart: 2 }
        ],
      },
      {
        stepNumber: 4, timestampMs: 4000, fileName: 'app.js',
        content: '// Step 4: Call the function\ngreet("World");\n',
        diff: `@@ -2,0 +5,2 @@\n \n+// Step 4: Call the function\n+greet("World");`,
        annotations: [{ id: '4', text: 'Execute the function with an argument!' }],
      }
    ]
  });

  console.log(`✅ Created playback: "${playback.title}" (${playback.snapshots.length} steps)`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(console.error);