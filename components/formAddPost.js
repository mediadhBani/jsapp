"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const FormNewPost = ({ boardId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;
    setLoading(true);

    try {
      await axios.post(`/api/post?boardId=${boardId}`, { title, description });
      setTitle("");
      setDescription("");
      router.refresh();
      toast.success("Post added!");
    } catch (error) {
      const msg =
        error.response?.data?.error || error.message || "Something went wrong.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="bg-base-100 p-8 rounded-3xl space-y-8"
      onSubmit={handleSubmit}
    >
      <p className="font-bold text-lg">Suggest a feature</p>

      <div>
        <label className="label" htmlFor="board">
          Short, descriptive title
        </label>
        <input
          maxLength={100}
          required
          type="text"
          id="board"
          className="input input-bordered w-full"
          placeholder="Moar buttunz plz"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>

      <div>
        <label className="label" htmlFor="description">
          Description
        </label>
        <textarea
          className="textarea textarea-bordered h-24 w-full"
          id="description"
          maxLength={1000}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="I need more buttons so they are more easy to reach within the interface."
          value={description}
        ></textarea>
      </div>

      <button className="btn btn-primary btn-block" type="submit">
        Add Post
      </button>
    </form>
  );
};

export default FormNewPost;
