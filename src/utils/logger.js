const logger = {
    info: (message) => {
        if (process.env.NODE_ENV !== 'test') {
            console.log(`[INFO] ${new Date().toISOString()}: ${message}`);
        }
    },
    error: (message, error) => {
        if (process.env.NODE_ENV !== 'test') {
            console.error(`[ERROR] ${new Date().toISOString()}: ${message}`, error ? error : '');
        }
    },
    debug: (message) => {
        if (process.env.NODE_ENV === 'development') {
            console.log(`[DEBUG] ${new Date().toISOString()}: ${message}`);
        }
    }
};

module.exports = logger;
