import express from "express";
import router from "./routes/support.routes.js";
import { errorHandler} from "./middleware/errorHandler.js";

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use('/tickets',router);

app.use(errorHandler)

app.listen(port, () => console.log(`Server is running on ${port} port`));