const errorHandling = (err, req, res, next) => {
    res.status(500).json({
        errors: [err.message],
        status: false,
        message: "Internal Server Error"
    });
};

export { errorHandling };