import express from "express";
import cors from "cors";
import { userRouter } from "./routes/user.js";
import { articleRouter } from "./routes/article.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/user', userRouter);
app.use('/api/article', articleRouter);
app.listen(process.env.PORT, () => {
    console.log(`Your app is listening on ${process.env.PORT} `);
});
//# sourceMappingURL=index.js.map