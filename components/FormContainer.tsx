import { FeedbackForm } from "@/islands/FeedbackForm.tsx";

export function FormContainer() {
  return (
    <article className="w-[480px] p-4 rounded-md bg-white shadow-sm text-center">
      <div className="mb-4">
        <h1 className="font-semibold">Customer Feedback</h1>
        <p className="text-sm tracking-wide leading-6 text-gray-600">
          Please, give us your feedback about the services.
        </p>
      </div>
      <FeedbackForm />
    </article>
  );
}
