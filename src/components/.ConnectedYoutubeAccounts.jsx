import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ConnectedYoutubeAccounts = ({ user, serverbaseURL }) => {
  const [connectedAccounts, setConnectedAccounts] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [removingId, setRemovingId] = useState(null);
  const [showAccounts, setShowAccounts] = useState(false);

  const fetchConnectedAccounts = async () => {
    try {
      setIsFetching(true);

      const response = await axios.post(
        `${serverbaseURL}fetch-accounts`,
        {
          uid: user.uid,
          email: user.email,
        }
      );

      setConnectedAccounts(response.data.accounts || []);
      setShowAccounts(true);
    } catch (err) {
      toast.error("Failed to fetch connected accounts");
    } finally {
      setIsFetching(false);
    }
  };

  const handleRemoveAccount = async (accountId) => {
    try {
      setRemovingId(accountId);

      const response = await axios.delete(
        `${serverbaseURL}account/${accountId}`,
        {
          data: { uid: user.uid },
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status === 200) {
        setConnectedAccounts((prev) =>
          prev.filter((acc) => acc.id !== accountId)
        );
        toast.success("Account successfully removed!");
      }
    } catch (error) {
      toast.error("Failed to remove account");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="p-4 max-w-md border rounded">
      <button
        onClick={fetchConnectedAccounts}
        disabled={isFetching}
        className="px-4 py-2 bg-red-600 text-white rounded"
      >
        {isFetching ? "Loading..." : "Connected YouTube Accounts"}
      </button>

      {showAccounts && (
        <div className="mt-4 space-y-3">
          {connectedAccounts.length === 0 ? (
            <p>No connected accounts found.</p>
          ) : (
            connectedAccounts.map((account) => (
              <div
                key={account.id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div>
                  <p>{account.channelName || "Unnamed Channel"}</p>
                  <p className="text-sm text-gray-500">{account.email}</p>
                </div>

                <button
                  onClick={() => handleRemoveAccount(account.id)}
                  disabled={removingId === account.id}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  {removingId === account.id
                    ? "Removing..."
                    : "Remove Account"}
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ConnectedYoutubeAccounts;
