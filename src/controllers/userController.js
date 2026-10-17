const {User} = require('../db/models')

const createUser = async(req, res) => {
    try {
        const { nickName } = req.body
        const user = await User.create({ nickName})
        return res.status(201).json(user)
    } catch(error){
        res.status(500).json({error: error.message})
    }
  
}

const getUsers = async(req, res) => {
    try {
        const users = await User.findAll({})
        return res.status(200).json(users)
    } catch(error) {
        res.status(500).json({error: error.message})
    }
}

const getUserById = async(req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        return res.status(200).json(user)
    } catch(error){
        res.status(500).json({error: error.message})
    }
}
const deleteUserById = async(req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        await user.destroy()
        return res.status(200).json({ message: 'Usuario eliminado correctamente' })
    } catch(error) {
        res.status(500).json({error: error.message})
    }
}
const updateUserById = async(req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        const { nickName } = req.body
        await user.update({ nickName })
        return res.status(200).json(user)
    } catch(error) {
        res.status(500).json({error: error.message})
    }
}

module.exports = { createUser, getUsers, getUserById, deleteUserById, updateUserById }
