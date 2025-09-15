import React from "react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
    
      <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center shadow">
        <h2 className="text-xl font-bold">VideoCall App</h2>
        <div>
          <span className="text-sm"> Welcome, User</span>
        </div>
      </nav>

    
      <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
          <h3 className="text-lg font-semibold">Create Meeting</h3>
          <p className="text-gray-500 mt-2">
            Start a new video meeting and invite friends.
          </p>
          <button className="mt-4 px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
            Create
          </button>
        </div>

        
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
          <h3 className="text-lg font-semibold">Join Meeting</h3>
          <p className="text-gray-500 mt-2">
            Enter a meeting code shared by your friend.
          </p>
      <a
  href="/Join"
  className="mt-4 px-5 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition inline-block text-center"
>
  Join
</a>

        </div>

       
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
          <h3 className="text-lg font-semibold">Past Meetings</h3>
          <p className="text-gray-500 mt-2">
            View your previously attended meetings.
          </p>
          <button className="mt-4 px-5 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition">
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;