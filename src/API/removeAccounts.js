const handleRemoveAccount = async (accountId) => {
    console.log("Attempting to remove account with ID:", accountId);

    try {
      const url = ${serverbaseURL}account/${accountId};
      console.log("API URL:", url);

      const requestData = { uid: user.uid };
      console.log("Request Data:", requestData);

      const response = await axios.delete(url, {
        data: requestData,
        headers: { 'Content-Type': 'application/json' },
      });

      console.log("Response:", response);

      if (response.status === 200) {
        setConnectedAccounts(connectedAccounts.filter((account) => account.id !== accountId));
        toast.success('Account successfully removed!');
      } else {
        console.error("Unexpected response status:", response.status);
      }
    } catch (error) {
      console.error("Error during deletion request:", error);

      if (error.response) {
        console.error("Response Data:", error.response.data);
        console.error("Response Status:", error.response.status);
        console.error("Response Headers:", error.response.headers);
      } else if (error.request) {
        console.error("No response received. Request Details:", error.request);
      } else {
        console.error("Error setting up the request:", error.message);
      }

      toast.error('Failed to remove account. Please try again.');
    }
  };