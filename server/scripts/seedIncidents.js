const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const Incident = require('../models/Incident');
const User = require('../models/User');

const sampleIncidents = [
  {
    title: "PostgreSQL Connection Timeout",
    errorText: "Error: connect ECONNREFUSED 127.0.0.1:5432\n    at TCPConnectWrap.afterConnect [as oncomplete] (net.js:1148:16)\nConnection timeout after 30000ms",
    errorType: "log",
    resolvedFix: {
      steps: [
        "Check PostgreSQL service status: systemctl status postgresql",
        "Restart PostgreSQL: systemctl restart postgresql",
        "Increase connection pool size in database config",
        "Add connection retry logic with exponential backoff"
      ]
    },
    analysis: {
      rootCauses: [{
        cause: "PostgreSQL service not running or connection pool exhausted",
        confidence: 0.92,
        reasoning: "ECONNREFUSED on port 5432 indicates service down or port blocked"
      }],
      suggestedFixes: [{
        steps: ["Check service status", "Restart if needed", "Check pool settings"],
        codeSnippet: "systemctl restart postgresql"
      }],
      confidenceScore: 92,
      analyzedAt: new Date()
    }
  },
  {
    title: "Node.js Out of Memory",
    errorText: "FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory\n --max-old-space-size=512\n  1: 0xb7c6c0 node::Abort() [node]\n  2: 0xa8e8c5",
    errorType: "stack_trace",
    resolvedFix: {
      steps: [
        "Increase Node.js memory: NODE_OPTIONS='--max-old-space-size=4096'",
        "Find memory leak using node --inspect and Chrome DevTools",
        "Add memory monitoring with process.memoryUsage()",
        "Implement proper cleanup in event listeners"
      ]
    },
    analysis: {
      rootCauses: [{
        cause: "Memory leak or insufficient heap size configuration",
        confidence: 0.88,
        reasoning: "Heap limit reached suggests either memory leak or underprovisioned memory"
      }],
      suggestedFixes: [{
        steps: ["Increase heap size", "Profile memory usage", "Fix memory leak"],
        codeSnippet: "NODE_OPTIONS='--max-old-space-size=4096' node app.js"
      }],
      confidenceScore: 88,
      analyzedAt: new Date()
    }
  },
  {
    title: "Redis Connection Failed",
    errorText: "Error: Redis connection to localhost:6379 failed - connect ECONNREFUSED 127.0.0.1:6379\nRedisError: Connection is closed.",
    errorType: "log",
    resolvedFix: {
      steps: [
        "Start Redis server: redis-server",
        "Check Redis status: redis-cli ping",
        "Verify Redis port 6379 is not blocked by firewall",
        "Add Redis connection retry in application config"
      ]
    },
    analysis: {
      rootCauses: [{
        cause: "Redis server not running or port blocked",
        confidence: 0.95,
        reasoning: "ECONNREFUSED on 6379 is the standard Redis port"
      }],
      suggestedFixes: [{
        steps: ["Start Redis", "Test connection", "Configure retry"],
        codeSnippet: "redis-server --daemonize yes"
      }],
      confidenceScore: 95,
      analyzedAt: new Date()
    }
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/rootcrush');
    console.log('✅ Connected to MongoDB');

    // Find or create a default user for seeding
    let user = await User.findOne({});
    if (!user) {
      console.log('❌ No user found. Please register first, then run seed.');
      process.exit(1);
    }

    // Add userId and tenantId to each incident
    const incidentsToInsert = sampleIncidents.map(inc => ({
      ...inc,
      userId: user._id,
      tenantId: user.tenantId,
      status: 'resolved'
    }));

    await Incident.insertMany(incidentsToInsert);
    console.log(`✅ Seeded ${incidentsToInsert.length} sample incidents`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();