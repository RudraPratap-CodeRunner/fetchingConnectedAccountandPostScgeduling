const handleSubmitnow = async () => {
    try {
      setIsSumbit(true);
      const accountIds = connectedAccounts.filter((a) => a.selected).map((a) => a.id);
      const content = description;
      const videoTitle = caption;

      const scheduledPostResponse = await axios.post(${serverbaseURL}post-video-now, {
        videoUrl: location.state.videoUrl,
        accountIds,
        content,
        videoTitle,
      });

      if (scheduledPostResponse.status === 200) {
        toast.success('Post published immediately!');
        navigate('/my-generations');
      }
    } catch (error) {
      toast.error('Failed to schedule the post. Please try again.');
      console.error('Error scheduling post:', error);
    } finally {
      setIsSumbit(false);
    }
  };