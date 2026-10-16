const validatorQuery = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, {
      abortEarly: false, //recopila todos los errores del joi , asi no se detiene en el primero
    });

    if (error) {
      return res.status(400).json({
        errores: error.details.map((e) => ({
          atributo: e.path[0] || "query",
          error: e.message,
        })),
      });
    }

    req.validatedQuery = value;
    next();
  };
};

module.exports = { validatorQuery };
