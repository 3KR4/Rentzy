const cron   = require("node-cron");
const prisma = require("./lib/prisma");

function startCronJobs() {
  // ── Mark overdue CONFIRMED bookings as COMPLETED ──────────────────────────
  // Runs every hour
  cron.schedule("0 * * * *", async () => {
    try {
      const result = await prisma.booking.updateMany({
        where: {
          status:   "CONFIRMED",
          end_date: { lt: new Date() },
        },
        data: { status: "COMPLETED" },
      });
      if (result.count > 0) {
        console.log(`[Cron] Marked ${result.count} booking(s) as COMPLETED`);
      }
    } catch (err) {
      console.error("[Cron] bookings completion error:", err.message);
    }
  });

  // ── Delete expired refresh tokens ─────────────────────────────────────────
  // Runs every day at midnight
  cron.schedule("0 0 * * *", async () => {
    try {
      const result = await prisma.refreshToken.deleteMany({
        where: { expiresAt: { lt: new Date() } },
      });
      if (result.count > 0) {
        console.log(`[Cron] Deleted ${result.count} expired refresh token(s)`);
      }
    } catch (err) {
      console.error("[Cron] token cleanup error:", err.message);
    }
  });

  // ── Expire ads past their available_to date ───────────────────────────────
  // Runs daily at 1AM
  cron.schedule("0 1 * * *", async () => {
    try {
      const result = await prisma.ads.updateMany({
        where: {
          status:       "ACTIVE",
          available_to: { lt: new Date() },
        },
        data: { status: "REJECTED", reject_reason: "Ad listing period has expired." },
      });
      if (result.count > 0) {
        // Decrement active_ads_count for affected users
        // We can't batch this easily, so we just log for now
        console.log(`[Cron] Expired ${result.count} ad(s) past available_to date`);
      }
    } catch (err) {
      console.error("[Cron] ads expiry error:", err.message);
    }
  });

  console.log("[Cron] Jobs scheduled");
}

module.exports = { startCronJobs };