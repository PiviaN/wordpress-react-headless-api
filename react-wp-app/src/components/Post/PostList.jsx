import AddPostModal from "./Modal/AddPostModal";
import EditPostModal from "./Modal/EditPostModal";
import { useState, useEffect } from "react";

const PostList = () => {
  const [addPostModalFlag, setAddPostModalFlag] = useState(false);
  const [editPostModalFlag, setEditPostModalFlag] = useState(false);
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState({});

  const toggleAddPostModal = () => {
    setAddPostModalFlag(!addPostModalFlag);
  };

  const toggleEditPostModal = () => {
    setEditPostModalFlag(!editPostModalFlag);
  };

  //List of WordPress posts
  const fetchWordPressPosts = async () => {
    try {
      const apiResponse = await fetch(
        "http://localhost/spa-app/wp-app/wp-json/wp/v2/posts?status=publish,draft,trash",
        {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Authorization: "Basic " + btoa("admin:admin"),
          },
        },
      );

      const listPosts = await apiResponse.json();
      setPosts(listPosts);
      console.log(listPosts);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchWordPressPosts();

    fetchWordPressPostsCategories();
  }, []);

  // Post Status
  const getPostStatusButton = (status) => {
    if (status == "draft") {
      return (
        <button className="border px-4 py-2 bg-orange-500 text-white">
          {status}
        </button>
      );
    }
    if (status == "trash") {
      return (
        <button className="border px-4 py-2 bg-red-500 text-white">
          {status}
        </button>
      );
    }
    if (status == "publish") {
      return (
        <button className="border px-4 py-2 bg-green-500 text-white">
          {status}
        </button>
      );
    }
  };

  // Fetch Categories
  const fetchWordPressPostsCategories = async () => {
    try {
      const apiResponse = await fetch(
        "http://localhost/spa-app/wp-app/wp-json/wp/v2/categories",
        {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Authorization: "Basic " + btoa("admin:admin"),
          },
        },
      );

      const apiData = await apiResponse.json();

      const categoryObjectData = apiData.reduce(
        (categoryObject, singleCategory) => {
          categoryObject[singleCategory.id] = singleCategory.name;
          return categoryObject;
        },
        {},
      );

      setCategories(categoryObjectData);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="loader"></div>

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Posts</h1>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={toggleAddPostModal}
        >
          Add Post
        </button>
      </div>

      <table className="table-auto w-full">
        <thead>
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Category</th>
            <th className="px-4 py-2">Featured Image</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((singlePost) => (
            <tr className="text-center" key={singlePost.id}>
              <td className="border px-4 py-2">{singlePost.id}</td>
              <td className="border px-4 py-2">{singlePost.title.rendered}</td>
              <td className="border px-4 py-2">
                {getPostStatusButton(singlePost.status)}
              </td>
              <td className="border px-4 py-2">
                {categories[singlePost?.categories[0]] || "No Category"}
              </td>
              <td className="border px-4 py-2">
                <img
                  src="http://localhost/learrn/cms/wp-content/uploads/2024/10/No-Image-Placeholder.png"
                  alt={singlePost.featured_media}
                  className="w-16 h-16 object-cover"
                />
              </td>
              <td className="border px-4 py-2">
                <button
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded mr-2"
                  onClick={toggleEditPostModal}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded"
                  disabled
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {addPostModalFlag && <AddPostModal handleClose={toggleAddPostModal} />}
      {editPostModalFlag && <EditPostModal handleClose={toggleEditPostModal} />}
    </div>
  );
};

export default PostList;
