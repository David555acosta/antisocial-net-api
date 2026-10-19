const validatorExist = (modelo) => {
    return async (req, res, next) => {
        const id = req.params.id
        const instance = await modelo.findByPk(id)
        if (!instance)
            return res.status(404).json({
                message: `El id ${id} no existe en el modelo ${modelo.name}`
            })
        next()
    }
}


const validadorId = (req, res, next) => {
    const { id } = req.params;




    if (!/^\d+$/.test(id) || Number(id) <= 0) {
        return res.status(400).json({
            message: `El id ${id} debe ser un número entero mayor a 0`
        });
    }

    next();
};


const validatorSchema = (schema) => {
    return (req, res, next) => {
        const dataAValidar = req.body
        const result = schema.required().validate(dataAValidar, { abortEarly: false })
        if (result.error) {
            return res.status(400).json({
                errores: result.error.details.map(e => {
                    return { atributo: e.path[0], error: e.message }
                })
            })
        }

        req.body = result.value
        next()
    }
}


const validatorExistInBody = (modelo, campo) => {
    return async (req, res, next) => {
        const id = req.body[campo]
        const instance = await modelo.findByPk(id)
        if (!instance)
            return res.status(404).json({
                message: `El ${campo} ${id} no existe en el modelo ${modelo.name}`
            })
        next()
    }
}

module.exports = { validatorExist, validadorId, validatorSchema, validatorExistInBody }
