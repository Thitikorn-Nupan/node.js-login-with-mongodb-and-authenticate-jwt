import mongoose from "mongoose"
import logging from "../log/logging.js";
import dotenv from "dotenv";
import path from "path";

dotenv.config({path: path.resolve('env/.env'),debug:true});
const config = async () => {
    try {
        // good way. It'll log message if connected
        logging.debug("process.env.mongodb_url = "+process.env.mongodb_url)
        mongoose.connect(process.env.mongodb_url, {useNewUrlParser: true, useUnifiedTopology: true})
            .then(() => {
                logging.info('connected mongo database')
            })
            .catch((err) => {
                logging.debug('failed to connect cause is ' + err.toString())
                throw err
            });
    } catch (e) {
        logging.debug(e.toString())
        process.exit()
    }
}
export default config()