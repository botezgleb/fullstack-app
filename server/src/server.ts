import app from "./app";
import sequelize from "./db";
import { initModels } from "./models/index.model";

const PORT = process.env.PORT || 3001;

const start = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected")

        initModels();
        await sequelize.sync();
        console.log(sequelize.models);
    
        app.listen(PORT, () => {
            console.log(`Server is started on http://localhost:${PORT}`);
        })
    } catch (error) {
        console.error(error);
    }
    
}

start();