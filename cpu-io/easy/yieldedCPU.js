// Problem Description – Yielding a CPU-Intensive Task
//
// You are given a CPU-heavy computation that runs inside a loop.
// Instead of blocking the event loop completely, your task is to
// periodically yield control back to the event loop.
//
// By using setTimeout inside an async function, the computation
// should pause every fixed number of iterations, allowing other
// asynchronous tasks (like timers or I/O callbacks) to run.

async function yieldedCPU(iterations) {
    return new Promise((resolve) => {
        let i = 0;
        let result = 0;
        const CHUNK_SIZE = 100; // Balanced: yields ~50x for 5000 iterations
        
        function processChunk() {
            const end = Math.min(i + CHUNK_SIZE, iterations);
            
            for (; i < end; i++) {
                result += 2; // Matches heavyCPU: 5 iterations = 10
            }
            
            if (i >= iterations) {
                resolve(result);
                return;
            }
            
            // Yield to event loop
            setTimeout(processChunk, 0);
        }
        
        processChunk();
    });
}

module.exports = yieldedCPU;

