require("dotenv").config();
const pool = require("./config/database");
const { initializeDatabase } = require("./database/schema");
const ETLOrchestrator = require("./etl/etl.orchestrator");

(async () => {
  try {
    await initializeDatabase(pool);
    const orchestrator = new ETLOrchestrator();

    const etlMode = process.env.ETL_MODE || "once";
    const interval = parseInt(process.env.ETL_SYNC_INTERVAL_MS, 10) || 300000;

    if (etlMode === "once") {
      console.log("🚀 Running ETL in ONCE mode...");
      await orchestrator.runFullSync();
      console.log("✅ ETL completed in ONCE mode. Exiting...");
      process.exit(0);
    } else if (etlMode === "interval") {
      console.log(
        `🚀 Running ETL in INTERVAL mode (every ${interval / 1000}s)...`
      );
      await orchestrator.runFullSync(); // initial run
      setInterval(() => {
        orchestrator.runFullSync();
      }, interval);
    }
  } catch (err) {
    console.error("Fatal startup error:", err);
    process.exit(1);
  }
})();
