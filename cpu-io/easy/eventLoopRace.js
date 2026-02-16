// Problem Description – Event Loop Execution Order
//
// You are given a script that mixes synchronous code, Promises (microtasks),
// and timers (macrotasks).
//
// Your task is to understand and predict the order in which the logs
// are printed to the console.
//


function eventLoopRace() {
    console.log("1: Synchronous");
    
    // Synchronous code continues
    console.log("4: Synchronous");
    
    // Microtask (Promise) - runs after sync but before timers
    Promise.resolve().then(() => {
        console.log("3: Microtask (Promise)");
    });
    
    // Macrotask (I/O callback or timer)
    setImmediate(() => {
        console.log("2: Macrotask (I/O)");
    });
    // OR setTimeout(() => {
    //     console.log("2: Macrotask (I/O)");
    // }, 0);
}

module.exports = eventLoopRace;

