import logger from "../middleware/winstone.js";

const errorHandling = (err, req, res, next) => {
    const message = err.message.split(" - ")[1];
    logger.error(err.message);
    res.status(500).json({
        errors: [message],
        status: false,
        message: "Internal Server Error"
    });
};

export { errorHandling };