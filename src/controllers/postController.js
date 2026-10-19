const { Post, Tag, Comment, PostImage} = require("../db/models");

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

const getPostById = async (req, res) => {
  try {
    const idX = req.params.id;

    // Incluimos tanto Tags como Comments
    const include = [
      { model: Tag, as: "tags", through: { attributes: [] } },
      { model: PostImage, as: "images", attributes: ["id", "urlimage"] },
    ];
    if (Comment) {
      include.push({ model: Comment, as: "comments" });
    }

    const post = await Post.findByPk(idX, { include });

    if (!post) {
      return res.status(404).json({ message: `No existe un post con el id ${idX}` });
    }

    const data = post.toJSON();

    // Filtrar comentarios por el atributo virtual isVisible si existen
    if (data.comments) {
      data.comments = data.comments.filter((c) => c.isVisible);
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addPost = async (req, res) => {
  try {
    const post = req.body;
    const postCreado = await Post.create(post);

    res.status(201).json(postCreado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deletePostById = async (req, res) => {
  try {
    const postDeleted = await Post.findByPk(req.params.id);
    await postDeleted.destroy();
    res.status(200).json(postDeleted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePostById = async (req, res) => {
  try {
    const id = req.params.id;
    const act = req.body;
    const post = await Post.findByPk(id);
    await post.update(act);
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updatePostTagById = async (req, res) => {
  try {
    const postId = req.params.id;
    const oldTagId = req.params.idTag;
    const { description } = req.body;

    const post = await Post.findByPk(postId);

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


//// afines a post y comentarios


const getCommentsByPost = async (req, res) => {
  try {
    const { id } = req.params;


    const comments = await Comment.findAll({
      where: { id },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'nickName']
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return res.status(200).json(comments);
  } catch (error) {
    return res.status(500).json({ error: error.message });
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
module.exports = {
  getAllPost,
  getPostById,
  addPost,
  deletePostById,
  updatePostById,
  updatePostTagById,
  addImageFromPost
};
