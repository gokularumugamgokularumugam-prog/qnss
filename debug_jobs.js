const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });

const CompletedJob = require('./models/admin/CompletedJob');

async function checkJobs() {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log('Connected to DB');

        const jobs = await CompletedJob.find({}).sort({ createdAt: -1 }).limit(5);
        console.log('Recent 5 completed jobs:');
        jobs.forEach(job => {
            console.log(`- Job: ${job.objectName}, Images: ${JSON.stringify(job.images)}`);
        });

        const total = await CompletedJob.countDocuments({});
        console.log(`Total completed jobs: ${total}`);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkJobs();
