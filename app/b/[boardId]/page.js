import CardPost from "@/components/cardPost";
import FormAddPost from "@/components/formAddPost";
import connectMongo from "@/libs/mongoose";
import Board from "@/models/Board";
import Post from "@/models/Post";
import { redirect } from "next/navigation";

const getData = async (boardId) => {
  await connectMongo();

  const board = await Board.findById(boardId);
  if (!board) redirect("/");

  const posts = await Post.find({ boardId }).sort({ createdAt: -1 });

  return { board, posts };
};

export default async function PublicFeedbackBoard({ params }) {
  const { boardId } = params;
  const { board, posts } = await getData(boardId);

  return (
    <main className="min-h-screen bg-base-200">
      {board.name} (public)
      <FormAddPost boardId={boardId} />
      <ul>
        {posts.map((post) => (
          <CardPost key={post._id} post={post} />
        ))}
      </ul>
    </main>
  );
}
