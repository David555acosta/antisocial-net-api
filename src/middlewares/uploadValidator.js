const validatorImageFile = (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({
            errores: [
                {
                    atributo: 'image',
                    error: 'Es obligatorio adjuntar un archivo de imagen'
                }
            ]
        });
    }
    next();
};

module.exports = { validatorImageFile };