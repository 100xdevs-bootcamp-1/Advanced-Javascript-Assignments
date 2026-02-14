// Problem Description – promiseAny(promises)

// You are required to implement a function named promiseAny that accepts an array of Promises. 
// The function should return a new Promise that resolves immediately when any one of the input promises resolves successfully. 
// If all the promises reject, the returned Promise should reject with an error.



function promiseAny(promises) {
    return new Promise((resolve, reject) => {
        if (promises.length === 0) {
            const error = new AggregateError([], 'Empty iterable');
            reject(error);
            return;
        }
        
        const errors = [];
        let rejectedCount = 0;
        
        promises.forEach((promise, index) => {
            Promise.resolve(promise)
                .then(result => {
                    resolve(result);  // First success wins
                })
                .catch(error => {
                    errors[index] = error;
                    rejectedCount++;
                    
                    if (rejectedCount === promises.length) {
                        const aggErrors = errors.filter(Boolean);
                        reject(new AggregateError(aggErrors, 'All promises were rejected'));
                    }
                });
        });
    });
}

module.exports = promiseAny;

