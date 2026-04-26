import { useForm } from "react-hook-form";
import {
  feedbackShema,
  feedbackSchemaType,
} from "@/validations/feedback.schema.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { Toaster, toast } from "sonner";

export function FeedbackForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<feedbackSchemaType>({
    resolver: zodResolver(feedbackShema),
  });

  const onSubmit = async (data: feedbackSchemaType) => {
    try {
      const response = await fetch("/api/send-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        toast.success(result.status);
      } else {
        toast.error("Ocurrió un error!");
      }
    } catch (error) {
      console.error("Error de conexión", error);
    }
  };

  return (
    <form
      className="flex flex-col items-start"
      onSubmit={handleSubmit(onSubmit)}
    >
      <label htmlFor="feedback" className="font-semibold">
        Feedback
      </label>
      <div className="flex flex-col items-start w-full">
        <textarea
          className="outline-none resize-none border-2 border-gray-600 w-full p-2 text-sm rounded-md active:border-gray-600 h-28 text-gray-700"
          placeholder="Write your feedback..."
          {...register("feedback")}
        ></textarea>
        {errors.feedback && (
          <span className="text-xs font-semibold text-red-400 mt-1">
            {errors.feedback.message}
          </span>
        )}
      </div>
      <button
        type="submit"
        className="w-full px-2 py-2 bg-blue-500 text-white outline-none rounded-md mt-2 cursor-pointer font-semibold hover:bg-blue-600 transition-colors duration-300"
      >
        Enviar
      </button>
      <Toaster />
    </form>
  );
}
