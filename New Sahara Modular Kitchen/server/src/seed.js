// Replaces all projects with the list below. Enquiries are not touched.
import 'dotenv/config';
import mongoose from 'mongoose';
import Project from './models/Project.js';
import { PROJECTS } from '../../client/src/data/projects.js';

await mongoose.connect(process.env.MONGODB_URI);
await Project.deleteMany({});
await Project.insertMany(PROJECTS.map((p, order) => ({ ...p, order })));
console.log(`Seeded ${PROJECTS.length} projects`);
await mongoose.disconnect();
