const fetchConnectedAccounts = async () => {
    try {
      setIsFetchingAccounts(true);
      const response = await axios.post(${serverbaseURL}fetch-accounts, {
        uid: user.uid,
        email: user.email,
      });
      setConnectedAccounts(response.data.accounts);
    } catch (error) {
      console.error('Error fetching connected accounts:', error);
    } finally {
      setIsFetchingAccounts(false);
    }
  };