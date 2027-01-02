import 'dotenv/config';
import connectDB from './db/index.js';
import { app } from './app.js';

app.listen(process.env.PORT || 3000, () => {
    console.log('MyManager HTTP server started');
    void connectDB();
});
