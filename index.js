// --- THE SIMULATION ---
let db_points = 100; // Mocking the database value

// ❌ THE OLD WAY (Fetch -> Math -> Save)
async function oldWay() {
    let current = db_points; // Read from "DB"
    await new Promise(r => setTimeout(r, 50)); // Simulate 50ms network lag
    db_points = current + 10; // Save back to "DB"
}

// ✅ THE NEW WAY (Atomic Instruction)
async function newWay() {
    // In real Sequelize: await user.increment('points', { by: 10 })
    await new Promise(r => setTimeout(r, 50)); // Simulate lag
    db_points += 10; // The DB handles this "internally" safely
}

async function runDemo() {
    console.log("Starting with 100 points...");

    // Test 1: Fire 2 requests at the same time using the OLD way
    db_points = 100;
    await Promise.all([oldWay(), oldWay()]);
    console.log(`Old Way Result: ${db_points} (Expected 120, but we LOST 10 points!)`);

    // Test 2: Fire 2 requests at the same time using the NEW way
    db_points = 100;
    await Promise.all([newWay(), newWay()]);
    console.log(`New Way Result: ${db_points} (Correct! 120 points)`);
}

runDemo();