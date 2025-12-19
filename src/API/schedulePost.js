const scheduledPostResponse = await axios.post(${serverbaseURL}schedule-video-post, payload);
const payload = {
        videoUrl: location.state.videoUrl,
        uid: location.state.uid,
        email: location.state.email,
        TemplateId: location.state.templateId,
        accountIds,
        publishAt,
        content,
        videoTitle,
        recurrence
      }; payload
      