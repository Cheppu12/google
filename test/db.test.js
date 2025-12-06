const mongoose = require('mongoose');
const connectDB = require('../src/config/db');

jest.mock('mongoose'); // Mock mongoose

describe('Database Connection', () => {
    let processExitSpy;

    beforeEach(() => {
        jest.clearAllMocks();
        processExitSpy = jest.spyOn(process, 'exit').mockImplementation(() => { });
    });

    afterEach(() => {
        processExitSpy.mockRestore();
    });

    it('should connect to MongoDB successfully', async () => {
        mongoose.connect.mockResolvedValue({ connection: { host: 'localhost' } });
        await connectDB();
        expect(mongoose.connect).toHaveBeenCalled();
    });

    it('should handle connection errors and exit process', async () => {
        mongoose.connect.mockRejectedValue(new Error('Connection failed'));
        await connectDB();
        expect(mongoose.connect).toHaveBeenCalled();
        expect(processExitSpy).toHaveBeenCalledWith(1);
    });
});
