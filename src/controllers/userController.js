const { User, Post, Comment } = require('../db/models')

const createUser = async (req, res) => {
    try {
        const { nickName } = req.body
        const user = await User.create({ nickName })
        return res.status(201).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }

}

const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({})
        return res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        return res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
const deleteUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        await user.destroy()
        return res.status(200).json({ message: 'Usuario eliminado correctamente' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
const updateUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        const { nickName } = req.body
        await user.update({ nickName })
        return res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}




///////////////////////// Afines a post

// POST /redSocial/users/:id/posts
const createPostByUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { created_at, descripcion } = req.body;

        const newPost = await Post.create({
            created_at,
            descripcion,
            userId
        });

        return res.status(201).json(newPost);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};



const getUserPosts = async (req, res) => {
    try {
        const userId = req.params.id;

        // Buscamos las publicaciones asociadas al usuario recibido
        const posts = await Post.findAll({
            where: { userId }
        });

        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};




const updatePostByUser = async (req, res) => {
    try {
        const { idPost } = req.params;
        const { created_at, descripcion } = req.body;

        const post = await Post.findByPk(idPost);
        await post.update({ created_at, descripcion });

        return res.status(200).json(post);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};


const deletePostByUser = async (req, res) => {
    try {
        const { idPost } = req.params;

        const post = await Post.findByPk(idPost);
        await post.destroy();

        return res.status(200).json({ message: 'Post eliminado correctamente' });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};




//////////// afines a comentarios 


const addCommentByUserAndPost = async (req, res) => {
    try {
        const { id: idUser, idPost } = req.params;
        const { content } = req.body;

        const newComment = await Comment.create({
            content,
            idUser: Number(idUser),
            idPost: Number(idPost)
        });

        return res.status(201).json(newComment);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};


const updateCommentByUser = async (req, res) => {
    try {

        const { comment } = req;
        const { content } = req.body;

        await comment.update({ content });

        return res.status(200).json({
            message: 'Comentario actualizado correctamente',
            comment
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};


const deleteCommentByUser = async (req, res) => {
    try {
        const { comment } = req;

        await comment.destroy();

        return res.status(200).json({
            message: 'Comentario eliminado correctamente'
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};






module.exports = {
    createUser,
    getUsers, getUserById, deleteUserById, updateUserById,
    createPostByUser, getUserPosts, updatePostByUser,
    deletePostByUser, addCommentByUserAndPost, updateCommentByUser, deleteCommentByUser
}
