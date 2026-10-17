const { Post, Tag, PostImage} = require("../db/models");

const getAllPost = async (req, res) => {
  try {
    const posts = await Post.findAll({
      order: [["created_at", req.validatedQuery.order]],
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

///
const getPostById = async (req, res) => {
  try {
    const idX = req.params.id;
    const post = await Post.findByPk(idX, {
      include: [{ model: Tag, as: "tags", through: { attributes: [] } }, { model: PostImage, as : "images",  attributes: ["urlimage"] }],
    });

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const addPost = async (req, res) => {
  try {
    const post = req.body;
    const postCreado = await Post.create(post);

    res.status(201).json(postCreado);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deletePostById = async (req, res) => {
  try {
    const postDeleted = await Post.findByPk(req.params.id);
    await postDeleted.destroy();
    res.status(201).json(postDeleted);
  } catch (error) {}
};

const updatePostById = async (req, res) => {
  try {
    const id = req.params.id;
    const act = req.body;
    const post = await Post.findByPk(id);
    await post.update(act);
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json(error.message);
  }
};


// lo que se busca con esta logica es que al actualizar un tag desde un post solo se actualize para ese post
// sino todos los post que tengan vinculado un tag x se les va a actualizar en cadena
const updatePostTagById = async (req, res) => {
  try {
    // no me parecio correcto anidar toda esta logica en un middleware ya que si nos enfocamos en un post
    // y quisieramos de ese post actualizar un tag , no se podria desde otra entidad


    //si llego hasta aqui el id del post y el tag son validos
    // se verifico que el post exista en la db 
    // se verifico que el post tiene vinculado el id que deseamos actualizar
    // se valido lo que llego en el body {"descripcion": seaValido}




    const postId = req.params.id;
    const oldTagId = req.params.idTag;
    const { description } = req.body;

    const post = await Post.findByPk(postId);


    // si existe no los trae y sino , crea uno con esa descripcion
    const [newTag] = await Tag.findOrCreate({ where: { description } });


    await post.removeTag(oldTagId);
    await post.addTag(newTag);


    const postActualizado = await Post.findByPk(postId, {
      include: [{ model: Tag, as: "tags", through: { attributes: [] } }],
    });

    res.status(200).json(postActualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const addImageFromPost = async (req, res) => {
  try {
    const { id: idPost, idImage } = req.params;

    const post = await Post.findByPk(idPost);
    const image = await PostImage.findByPk(idImage);

    await post.addImage(image);

    res.status(200).json({ message: "Imagen agregada con éxito al post", post: post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



const deleteImageFromPost = async (req, res) => {
  try {
    const { id: idPost, idImage } = req.params;

    const post = await Post.findByPk(idPost);
    const image = await PostImage.findByPk(idImage);

    await post.removeImage(image);

    res.status(200).json({ message: "Imagen eliminada con éxito al post", post: post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  getAllPost,
  getPostById,
  addPost,
  deletePostById,
  updatePostById,
  updatePostTagById,
  addImageFromPost,
  deleteImageFromPost
};
