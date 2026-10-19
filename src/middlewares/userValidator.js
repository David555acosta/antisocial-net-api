const { Op } = require('sequelize')

const validatorUnique = (modelo, campo) => {
    return async (req, res, next) => {
        try {
            const where = { [campo]: req.body[campo] }

            // En un PUT, ignoramos al propio usuario para poder guardar sin cambiar el nick
            if (req.params.id) where.id = { [Op.ne]: req.params.id }

            const existe = await modelo.findOne({ where })
            if (existe) {
                return res.status(409).json({
                    errores: [{ atributo: campo, error: `${campo} ya está en uso` }]
                })
            }
            next()
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
}

module.exports = { validatorUnique }