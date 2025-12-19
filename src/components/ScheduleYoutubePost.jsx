import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

const ScheduleYoutubePost = ({ connectedAccounts, serverbaseURL }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [caption, setCaption] = useState("");
  const [publishAt, setPublishAt] = useState("");
  const [recurrence, setRecurrence] = useState(null);
  const [isSubmit, setIsSubmit] = useState(false);

  const selectedAccountIds = connectedAccounts
    .filter((a) => a.selected)
    .map((a) => a.id);

  // 🔹 Schedule post
  const handleSchedulePost = async () => {
    if (!selectedAccountIds.length) {
      toast.error("Please select at least one channel");
      return;
    }

    try {
      setIsSubmit(true);

      const payload = {
        videoUrl: location.state.videoUrl,
        uid: location.state.uid,
        email: location.state.email,
        TemplateId: location.state.templateId,
        accountIds: selectedAccountIds,
        publishAt,
        content: description,
        videoTitle: caption,
        recurrence,
      };

      const response = await axios.post(
        `${serverbaseURL}schedule-video-post`,
        payload
      );

      if (response.status === 200) {
        toast.success("Post scheduled successfully!");
        navigate("/my-generations");
      }
    } catch (error) {
      toast.error("Failed to schedule the post");
      console.error(error);
    } finally {
      setIsSubmit(false);
    }
  };

  // 🔹 Post now
  const handlePostNow = async () => {
    if (!selectedAccountIds.length) {
      toast.error("Please select at least one channel");
      return;
    }

    try {
      setIsSubmit(true);

      const response = await axios.post(
        `${serverbaseURL}post-video-now`,
        {
          videoUrl: location.state.videoUrl,
          accountIds: selectedAccountIds,
          content: description,
          videoTitle: caption,
        }
      );

      if (response.status === 200) {
        toast.success("Post published immediately!");
        navigate("/my-generations");
      }
    } catch (error) {
      toast.error("Failed to publish post");
      console.error(error);
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="p-4 max-w-lg border rounded">
      <h2 className="text-lg font-semibold mb-3">
        Schedule YouTube Post
      </h2>

      <input
        type="text"
        placeholder="Video Title"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />

      <textarea
        placeholder="Video Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />

      <input
        type="datetime-local"
        value={publishAt}
        onChange={(e) => setPublishAt(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />

      <div className="flex gap-3">
        <button
          onClick={handlePostNow}
          disabled={isSubmit}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Post Now
        </button>

        <button
          onClick={handleSchedulePost}
          disabled={isSubmit}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Schedule Post
        </button>
      </div>
    </div>
  );
};

export default ScheduleYoutubePost;
