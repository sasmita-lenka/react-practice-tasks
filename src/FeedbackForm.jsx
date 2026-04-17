import { useActionState, useOptimistic } from "react";
import SubmitButton from "./Components/common-component/SubmitButton";
import StarRating from "./Components/common-component/SubmitButton";
import FormCard from "./Components/layouts/FormCard";

async function submitFeedback(prevState, formData) {
  const name = formData.get("name");
  const message = formData.get("message");
  const rating = formData.get("rating");

  if (!name || !message || rating === "0") {
    return { ...prevState, error: "Please fill all fields and pick a rating." };
  }

  await new Promise((res) => setTimeout(res, 1500));

  const newEntry = {
    id: Date.now(),
    name,
    message,
    rating: Number(rating),
  };

  return {
    error: null,
    feedbacks: [...prevState.feedbacks, newEntry],
  };
}

export default function FeedbackForm() {
  const [state, formAction] = useActionState(submitFeedback, {
    error: null,
    feedbacks: [],
  });

  const [optimisticFeedbacks, addOptimistic] = useOptimistic(
    state.feedbacks,
    (current, newItem) => [...current, newItem]
  );

  function handleAction(formData) {
    const name = formData.get("name");
    const message = formData.get("message");
    const rating = formData.get("rating");

    if (name && message && rating !== "0") {
      addOptimistic({
        id: "pending",
        name,
        message,
        rating: Number(rating),
        isPending: true,
      });
    }

    return formAction(formData);
  }

  return (
    <div className="page">
      <h1>Leave Feedback</h1>

      <FormCard>
        <form action={handleAction}>
          <div className="field">
            <label>Name</label>
            <input type="text" name="name" placeholder="Your name" />
          </div>

          <div className="field">
            <label>Message</label>
            <textarea name="message" placeholder="Your feedback..." rows={3} />
          </div>

          <div className="field">
            <label>Rating</label>
            <StarRating />
          </div>

          {state.error && <p className="error">{state.error}</p>}

          <SubmitButton />
        </form>
      </FormCard>

      {optimisticFeedbacks.length > 0 && (
        <div className="feedback-list">
          <h2>Submitted Feedback</h2>
          {optimisticFeedbacks.map((fb) => (
            <div key={fb.id} className={`feedback-item ${fb.isPending ? "pending" : ""}`}>
              <strong>{fb.name}</strong>
              <span>{"★".repeat(fb.rating)}{"☆".repeat(5 - fb.rating)}</span>
              <p>{fb.message}</p>
              {fb.isPending && <small>Saving...</small>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
