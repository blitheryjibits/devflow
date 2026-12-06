"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteAnswer } from "@/lib/actions/answer.action";
import { deleteQuestion } from "@/lib/actions/question.action";

interface Props {
  type: string;
  itemId: string;
}

export const EditDeleteAction = ({ type, itemId }: Props) => {
  const router = useRouter();

  const handleEdit = async () => {
    router.push(`questions/${itemId}/edit`);
  };

  const handleDelete = async () => {
    if (type === "question") {
      // call API to delete question
      const { success, error } = await deleteQuestion({ questionId: itemId });
      if (!success) {
        toast.error(
          `${error ? error.message : "Something went wrong while deleting the question"}`,
        );
        return;
      }
      toast.success("Your question has been deleted successfully");
    } else if (type === "answer") {
      // call API to delete answer
      const { success, error } = await deleteAnswer({ answerId: itemId });
      if (!success) {
        toast.error(
          `${error ? error.message : "Something went wrong while deleting the answer"}`,
        );
        return;
      }
      toast.success("Your answer has been deleted successfully");
    }
  };

  return (
    <div
      className={`flex items-center justify-end gap-3 max-sm:w-full
      ${type === "answer" && "gap-0 justify-center"}`}
    >
      {type === "question" && (
        <Image
          src="/icons/edit.svg"
          alt="edit"
          width={14}
          height={14}
          className="cursor-pointer object-contain"
          onClick={handleEdit}
        />
      )}
      <AlertDialog>
        <AlertDialogTrigger className="cursor-pointer">
          {/*<Button variant="outline"></Button>*/}
          <Image src="/icons/trash.svg" alt="trash" width={14} height={14} />
        </AlertDialogTrigger>
        <AlertDialogContent className="background-light800_dark300">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              {type === "question" ? "question" : "answer"} and remove it from
              or servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="border-primary-100! text-light-800! bg-primary-500!"
              onClick={handleDelete}
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
