const {User} = require('../db/models')

const createUser = async(req, res) => {
        const { nickName } = req.body
        const user = await User.create({ nickName})
        return res.status(201).json(user)
  
}

const getUsers = async(req, res) => {
    const users = await User.findAll({})
    return res.status(200).json(users)
}

const getUserById = async(req, res) => {
    const user = await User.findByPk(req.params.id)
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' })
    }
    return res.status(200).json(user)
}
const deleteUserById = async(req, res) => {
    const user = await User.findByPk(req.params.id)
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' })
    }
    await user.destroy()
    return res.status(200).json({ message: 'Usuario eliminado correctamente' })
}
const updateUserById = async(req, res) => {
    const user = await User.findByPk(req.params.id)
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' })
    }
    const { nickName } = req.body
    await user.update({ nickName })
    return res.status(200).json(user)
}

module.exports = { createUser, getUsers, getUserById, deleteUserById, updateUserById }
