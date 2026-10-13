const validatorQuery = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.query, {
            abortEarly: false
        });

        if (error) {
            return res.status(400).json({
                errores: error.details.map(e => ({
                    atributo: e.path[0] || "query",
                    error: e.message
                }))
            });
        }

        req.validatedQuery = value;
        next();
    };
};


module.exports = { validatorQuery }