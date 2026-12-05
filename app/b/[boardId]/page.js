import FormAddPost from "@/components/formAddPost";
import connectMongo from "@/libs/mongoose";
import Board from "@/models/Board";
import { redirect } from "next/navigation";

const getBoard = async (id) => {
  await connectMongo();
  const board = await Board.findById(id);
  if (!board) redirect("/");
  return board;
};

export default async function PublicFeedbackBoard({ params }) {
  const { boardId } = params;
  const board = await getBoard(boardId);
  return (
    <main className="min-h-screen bg-base-200">
      {board.name} (public)
      <FormAddPost boardId={boardId} />
    </main>
  );
}
