import React from 'react';
import ConnectedYoutubeAccounts from './components/.ConnectedYoutubeAccounts';

const App = () => {
   // 🌐 Backend base URL from Vite env
  const serverbaseURL = import.meta.env.VITE_API_BASE_URL;

   const user = {
    uid: "123456",
    email: "user@example.com",
  };
  return (
    <div>
      <h1>Connected Accounts and Post Scheduling</h1>
      <ConnectedYoutubeAccounts user={user} serverbaseURL={import.meta.env.VITE_API_BASE_URL} />
    </div>
  )
}

export default App
