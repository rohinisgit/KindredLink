import React, { useState, useEffect } from "react";

// --- Mock Database & Constants ---

const INITIAL_MOCK_VOLUNTEERS = [
  {
    id: "v1",
    name: "Aisha Khan",
    skills: ["companionship", "tamil", "tech_help"],
    location: "Adyar",
    description:
      "Retired teacher, enjoys conversation and is excellent with new technology.",
  },
  {
    id: "v2",
    name: "Rohan Sharma",
    skills: ["groceries", "hindi", "physical_help"],
    location: "T. Nagar",
    description:
      "IT professional, available weekends for physical tasks or grocery runs.",
  },
  {
    id: "v3",
    name: "Priya Rajan",
    skills: ["reading", "english", "companionship"],
    location: "Adyar",
    description:
      "University student, loves reading aloud and is fluent in English.",
  },
  {
    id: "v4",
    name: "David Lee",
    skills: ["tech_help", "english", "garden"],
    location: "Besant Nagar",
    description:
      "Gardener and tech enthusiast, great for minor repairs and setting up devices.",
  },
];

const MOCK_REQUESTS = [
  {
    id: "r1",
    caregiverId: "c1-mock",
    seniorName: "Mr. Gopal",
    rawRequest:
      "My father needs help setting up his new smartphone. He only speaks English.",
    status: "Pending",
    aiAnalysis: { task: "tech_help", language: "english" },
    matchedVolunteerId: null,
    caregiverContact: {
      email: "mock.gopal@example.com",
      phone: "+91 99999 11111",
    }, // Hardcoded mock contact for initial state
    caregiverNotified: false,
  },
  {
    id: "r2",
    caregiverId: "c1-mock",
    seniorName: "Mrs. Devi",
    rawRequest:
      "My mother is lonely and just wants someone to read the newspaper to her.",
    status: "Matched",
    aiAnalysis: { task: "companionship", activity: "reading" },
    matchedVolunteerId: "v3",
    caregiverContact: {
      email: "mock.devi@example.com",
      phone: "+91 98765 43210",
    }, // Hardcoded mock contact for initial state
    caregiverNotified: true,
  },
];
// --- End Mock Database ---

// --- Simulated AI Function ---
const simulateAiAnalysis = (rawRequest) => {
  return new Promise((resolve) => {
    const lowerReq = rawRequest.toLowerCase();
    let analysis = {
      task: "companionship",
      language: "english",
      activity: null,
    };

    if (lowerReq.includes("tamil")) analysis.language = "tamil";
    if (lowerReq.includes("hindi")) analysis.language = "hindi";
    if (
      lowerReq.includes("phone") ||
      lowerReq.includes("tech") ||
      lowerReq.includes("smartphone")
    ) {
      analysis.task = "tech_help";
    }
    if (lowerReq.includes("groceries") || lowerReq.includes("shopping")) {
      analysis.task = "groceries";
    }
    if (lowerReq.includes("read") || lowerReq.includes("newspaper")) {
      analysis.activity = "reading";
    }
    if (lowerReq.includes("lonely") || lowerReq.includes("talk")) {
      analysis.task = "companionship";
    }

    // Simulate API delay
    setTimeout(() => {
      resolve(analysis);
    }, 1500);
  });
};

// --- Main App Component ---
export default function App() {
  const [user, setUser] = useState(null); // Full user object: { id, name, type, contact: { email, phone } }
  const [requests, setRequests] = useState(MOCK_REQUESTS);
  // VOLUNTEER STATE: Lifted the mock data into state for NGO management
  const [volunteers, setVolunteers] = useState(INITIAL_MOCK_VOLUNTEERS);

  // Function to handle dynamic login with user-provided data
  const handleLogin = (userData) => {
    setUser(userData);
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header userType={user.type} onLogout={() => setUser(null)} />
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        {user.type === "caregiver" && (
          <CaregiverDashboard
            user={user}
            requests={requests.filter((r) => r.caregiverId === user.id)}
            setRequests={setRequests}
          />
        )}
        {user.type === "ngo_admin" && (
          <NgoDashboard
            user={user}
            allRequests={requests}
            setRequests={setRequests}
            volunteers={volunteers} // Passing state
            setVolunteers={setVolunteers} // Passing setter
          />
        )}
      </main>
    </div>
  );
}

// --- Components ---

function LoginScreen({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleDemoLogin = (type) => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your Name, Email, and Phone number.");
      return;
    }
    setError("");

    onLogin({
      id: type === "caregiver" ? "c" + Date.now() : "n" + Date.now(),
      name: name,
      type: type,
      contact: { email: email.trim(), phone: phone.trim() },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-500 to-blue-600">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          KindredLink Login / Sign-up
        </h2>
        <p className="text-center text-gray-600">
          Enter your contact details to demo the platform.
        </p>

        {/* Input Fields */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="loginName"
              className="block text-sm font-medium text-gray-700"
            >
              Name
            </label>
            <input
              type="text"
              id="loginName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Your Full Name"
            />
          </div>
          <div>
            <label
              htmlFor="loginEmail"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="loginEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="loginPhone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone
            </label>
            <input
              type="tel"
              id="loginPhone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 font-medium text-center">
            {error}
          </p>
        )}

        {/* Role Selection Buttons */}
        <div className="flex flex-col space-y-3 pt-4">
          <button
            onClick={() => handleDemoLogin("caregiver")}
            className="w-full px-4 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
          >
            Log in as Caregiver ({name || "..."})
          </button>
          <button
            onClick={() => handleDemoLogin("ngo_admin")}
            className="w-full px-4 py-3 font-semibold text-white bg-teal-600 rounded-lg shadow-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition duration-200"
          >
            Log in as NGO Admin ({name || "..."})
          </button>
        </div>
      </div>
    </div>
  );
}

function Header({ userType, onLogout }) {
  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-teal-600">
              KindredLink
            </span>
            <span className="ml-4 px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
              {userType === "caregiver" ? "Caregiver Portal" : "NGO Portal"}
            </span>
          </div>
          <div className="flex items-center">
            <button
              onClick={onLogout}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
            >
              Log Out
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

// --- Caregiver Components ---

function CaregiverDashboard({ user, requests, setRequests }) {
  const [newRequestText, setNewRequestText] = useState("");
  const [seniorName, setSeniorName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // --- Function to delete a request ---
  const handleDeleteRequest = (requestId) => {
    // In a real app, this would be an API call to delete the request from the database.
    setRequests((prevRequests) =>
      prevRequests.filter((req) => req.id !== requestId)
    );

    // Provide user feedback (since we cannot use window.alert/confirm)
    setMessage(
      `Request for ${
        requests.find((r) => r.id === requestId)?.seniorName || "senior"
      } marked as complete and successfully deleted!`
    );
    setTimeout(() => setMessage(""), 3000);
  };
  // --- END Delete Function ---

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newRequestText.trim() === "" || seniorName.trim() === "") {
      setMessage("Please fill in both fields.");
      return;
    }

    setIsSubmitting(true);
    setMessage("Analyzing request with AI...");

    // --- THIS IS THE SIMULATED AI CALL ---
    const aiAnalysis = await simulateAiAnalysis(newRequestText);

    const newRequest = {
      id: `r${Date.now()}`,
      caregiverId: user.id,
      seniorName: seniorName,
      rawRequest: newRequestText,
      status: "Pending",
      aiAnalysis: aiAnalysis,
      matchedVolunteerId: null,
      caregiverContact: user.contact, // NOW USING DYNAMIC USER CONTACT
      caregiverNotified: false,
    };

    // Add new request to the list
    setRequests((prevRequests) => [newRequest, ...prevRequests]);

    setIsSubmitting(false);
    setMessage("Request submitted successfully! NGOs are being notified.");
    setNewRequestText("");
    setSeniorName("");

    // Clear message after 3 seconds
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Your Requests
        </h2>
        <div className="space-y-4">
          {requests.length === 0 && (
            <p className="text-gray-500">You haven't made any requests yet.</p>
          )}
          {requests.map((req) => (
            <RequestCard
              key={req.id}
              request={req}
              handleDelete={handleDeleteRequest}
            />
          ))}
        </div>
      </div>

      <div className="md:col-span-1">
        <div className="p-6 bg-white rounded-lg shadow-lg space-y-4 mb-8">
          <h3 className="text-xl font-semibold text-gray-900">
            Your Contact Info
          </h3>
          <p className="text-sm text-gray-700">
            This contact information will be shared with the NGO upon a
            successful match.
          </p>
          <div className="p-3 bg-gray-50 rounded-md border border-gray-200">
            <p className="text-gray-900">
              <span className="font-semibold">Name:</span> {user.name}
            </p>
            <p className="text-gray-700 text-sm">
              <span className="font-semibold">Email:</span> {user.contact.email}
            </p>
            <p className="text-gray-700 text-sm">
              <span className="font-semibold">Phone:</span> {user.contact.phone}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 bg-white rounded-lg shadow-lg space-y-4"
        >
          <h3 className="text-xl font-semibold text-gray-900">
            Make a New Request
          </h3>
          <div>
            <label
              htmlFor="seniorName"
              className="block text-sm font-medium text-gray-700"
            >
              Senior's Name
            </label>
            <input
              type="text"
              id="seniorName"
              value={seniorName}
              onChange={(e) => setSeniorName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., Mr. Gopal"
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label
              htmlFor="requestText"
              className="block text-sm font-medium text-gray-700"
            >
              What do they need help with?
            </label>
            <textarea
              id="requestText"
              rows="4"
              value={newRequestText}
              onChange={(e) => setNewRequestText(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
              placeholder="e.g., My father is 80, speaks Tamil, and is lonely. He just wants to talk..."
              disabled={isSubmitting}
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-4 py-2 font-semibold text-white bg-teal-600 rounded-lg shadow-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </button>
          {message && (
            <p
              className={`text-sm ${
                isSubmitting ? "text-blue-600" : "text-green-600"
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

function RequestCard({ request, handleDelete }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Matched":
        return "bg-green-100 text-green-800";
      case "Contacted":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // The request can be deleted once it is past the initial 'Pending' stage
  const isDeletable =
    request.status === "Matched" || request.status === "Contacted";

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-semibold text-gray-800">
            {request.seniorName}
          </h4>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
              request.status
            )}`}
          >
            {request.status}
          </span>
        </div>
        <p className="mt-2 text-gray-600">{request.rawRequest}</p>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h5 className="text-xs font-semibold text-gray-500 uppercase">
            AI Analysis
          </h5>
          <div className="flex flex-wrap gap-2 mt-2">
            {Object.entries(request.aiAnalysis).map(
              ([key, value]) =>
                value && (
                  <span
                    key={key}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                  >
                    <span className="font-medium">{key}:</span> {value}
                  </span>
                )
            )}
          </div>
        </div>
        {request.matchedVolunteerId && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h5 className="text-xs font-semibold text-gray-500 uppercase">
              Matched Volunteer
            </h5>
            <p className="text-green-700 font-medium">
              {INITIAL_MOCK_VOLUNTEERS.find(
                (v) => v.id === request.matchedVolunteerId
              )?.name || "Unknown"}
            </p>
            {/* Caregiver Notification on Match Acceptance */}
            {request.status === "Matched" && request.caregiverNotified && (
              <p className="text-base font-semibold text-purple-600 mt-3 p-3 bg-purple-50 rounded-lg shadow-inner">
                🎉 Good News! Your request has been **matched** by the NGO. They
                will contact you shortly to coordinate the service.
              </p>
            )}

            {request.status === "Contacted" && (
              <p className="text-sm text-blue-600 mt-1">
                NGO has initiated contact. Check your email/phone.
              </p>
            )}

            {/* Delete Option for Caregiver */}
            {isDeletable && (
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => handleDelete(request.id)}
                  className="px-3 py-1 text-sm font-medium text-red-700 bg-red-100 rounded-lg hover:bg-red-200 transition duration-150 shadow-sm"
                >
                  Mark as Complete & Delete Request
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// --- NGO Admin Components ---

function NgoDashboard({ allRequests, setRequests, volunteers, setVolunteers }) {
  const pendingRequests = allRequests.filter((r) => r.status === "Pending");
  const matchedAwaitingContact = allRequests.filter(
    (r) => r.status === "Matched"
  );
  const contactedRequests = allRequests.filter((r) => r.status === "Contacted");

  // --- SIMULATED MATCHING ALGORITHM ---
  const findBestMatch = (request) => {
    const { aiAnalysis } = request;

    // Find volunteers who have *all* the required skills/tags from the AI analysis
    const bestMatches = volunteers.filter((v) => {
      let hasAllSkills = true;

      if (aiAnalysis.task && !v.skills.includes(aiAnalysis.task)) {
        hasAllSkills = false;
      }
      if (aiAnalysis.language && !v.skills.includes(aiAnalysis.language)) {
        hasAllSkills = false;
      }
      if (
        aiAnalysis.activity &&
        aiAnalysis.activity !== "companionship" &&
        !v.skills.includes(aiAnalysis.activity)
      ) {
        // Companion is a default task, but if they ask for 'reading' specifically, look for 'reading' skill
        hasAllSkills = false;
      }
      return hasAllSkills;
    });

    // For the demo, just return the first best match
    return bestMatches[0] || null;
  };

  const handleAcceptMatch = (requestId) => {
    const request = allRequests.find((r) => r.id === requestId);
    const bestMatch = findBestMatch(request);

    if (bestMatch) {
      // Update the request status, matched volunteer, and set notified flag.
      setRequests((prevRequests) =>
        prevRequests.map((r) =>
          r.id === requestId
            ? {
                ...r,
                status: "Matched",
                matchedVolunteerId: bestMatch.id,
                caregiverNotified: true, // SET NOTIFIED FLAG HERE
              }
            : r
        )
      );
    } else {
      console.error(
        "No suitable volunteer found for this request's specific needs."
      );
    }
  };

  const handleContacted = (requestId) => {
    setRequests((prevRequests) =>
      prevRequests.map((r) =>
        r.id === requestId ? { ...r, status: "Contacted" } : r
      )
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Requests Column */}
      <div className="md:col-span-2">
        {/* PENDING REQUESTS */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          1. Pending Requests ({pendingRequests.length})
        </h2>
        <div className="space-y-4 mb-8">
          {pendingRequests.length === 0 && (
            <p className="text-gray-500">No pending requests at this time.</p>
          )}
          {pendingRequests.map((req) => {
            const bestMatch = findBestMatch(req);
            return (
              <NgoPendingRequestCard
                key={req.id}
                req={req}
                bestMatch={bestMatch}
                handleAcceptMatch={handleAcceptMatch}
              />
            );
          })}
        </div>

        {/* MATCHED (AWAITING CONTACT) REQUESTS */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-t pt-4">
          2. Matched & Awaiting Contact ({matchedAwaitingContact.length})
        </h2>
        <div className="space-y-4 mb-8">
          {matchedAwaitingContact.length === 0 && (
            <p className="text-gray-500">
              No matched requests awaiting initial outreach.
            </p>
          )}
          {matchedAwaitingContact.map((req) => (
            <NgoMatchedRequestCard
              key={req.id}
              req={req}
              handleContacted={handleContacted}
            />
          ))}
        </div>

        {/* CONTACTED REQUESTS */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-t pt-4">
          3. Contacted / In Progress ({contactedRequests.length})
        </h2>
        <div className="space-y-4">
          {contactedRequests.length === 0 && (
            <p className="text-gray-500">
              No requests marked as contacted yet.
            </p>
          )}
          {contactedRequests.map((req) => (
            <RequestCard key={req.id} request={req} /> // Reuse simple card for contacted list
          ))}
        </div>
      </div>

      {/* Volunteers Column & Management Form */}
      <div className="md:col-span-1">
        {/* Volunteer Management Form (NEW) */}
        <VolunteerManagementForm setVolunteers={setVolunteers} />

        {/* Volunteer List */}
        <div className="p-6 bg-white rounded-lg shadow-lg mt-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Your Active Volunteers ({volunteers.length})
          </h3>
          <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {volunteers.map((v) => (
              <li
                key={v.id}
                className="p-3 bg-gray-50 rounded-md border border-gray-200"
              >
                <p className="font-bold text-gray-800">{v.name}</p>
                <p className="text-xs text-gray-500">Location: {v.location}</p>
                <p className="text-sm text-blue-600 mt-1">
                  Skills: {v.skills.join(", ")}
                </p>
                <p className="text-xs italic text-gray-600 mt-1">
                  {v.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function VolunteerManagementForm({ setVolunteers }) {
  const [name, setName] = useState("");
  const [skills, setSkills] = useState(""); // Comma-separated string
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !skills || !location || !description) {
      setMessage("Please fill all fields to add a new volunteer.");
      return;
    }

    const newVolunteer = {
      id: "v" + Date.now(),
      name: name.trim(),
      skills: skills
        .toLowerCase()
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0),
      location: location.trim(),
      description: description.trim(),
    };

    setVolunteers((prev) => [newVolunteer, ...prev]);

    // Reset form
    setName("");
    setSkills("");
    setLocation("");
    setDescription("");
    setMessage(`Successfully added ${newVolunteer.name}!`);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 bg-white rounded-lg shadow-lg space-y-4"
    >
      <h3 className="text-xl font-semibold text-gray-900">Add New Volunteer</h3>

      <div>
        <label
          htmlFor="vName"
          className="block text-sm font-medium text-gray-700"
        >
          Name
        </label>
        <input
          type="text"
          id="vName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
          placeholder="Volunteer Full Name"
        />
      </div>

      <div>
        <label
          htmlFor="vLocation"
          className="block text-sm font-medium text-gray-700"
        >
          Location
        </label>
        <input
          type="text"
          id="vLocation"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
          placeholder="e.g., T. Nagar, Adyar"
        />
      </div>

      <div>
        <label
          htmlFor="vSkills"
          className="block text-sm font-medium text-gray-700"
        >
          Skills (comma-separated)
        </label>
        <input
          type="text"
          id="vSkills"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
          placeholder="e.g., companionship, hindi, groceries"
        />
      </div>

      <div>
        <label
          htmlFor="vDescription"
          className="block text-sm font-medium text-gray-700"
        >
          Description / Availability
        </label>
        <textarea
          id="vDescription"
          rows="2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
          placeholder="Brief bio and helpful notes for matching."
        />
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
      >
        Add Volunteer
      </button>
      {message && <p className="text-sm text-green-600">{message}</p>}
    </form>
  );
}

function NgoPendingRequestCard({ req, bestMatch, handleAcceptMatch }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-yellow-200">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-semibold text-gray-800">
            {req.seniorName}
          </h4>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            Pending Review
          </span>
        </div>
        <p className="mt-2 text-gray-600 italic">"{req.rawRequest}"</p>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h5 className="text-xs font-semibold text-gray-500 uppercase">
            AI Analysis & Match
          </h5>
          <div className="flex flex-wrap gap-2 mt-2">
            {Object.entries(req.aiAnalysis).map(
              ([key, value]) =>
                value && (
                  <span
                    key={key}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                  >
                    <span className="font-medium">{key}:</span> {value}
                  </span>
                )
            )}
          </div>

          <div className="mt-4 flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
            {bestMatch ? (
              <>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-700">
                    Recommended: {bestMatch.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    Skills: {bestMatch.skills.join(", ")}
                  </span>
                </div>
                <button
                  onClick={() => handleAcceptMatch(req.id)}
                  className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition duration-150"
                >
                  Accept Match
                </button>
              </>
            ) : (
              <p className="text-red-600 text-sm">
                No automatic match found. Manual assignment needed.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function NgoMatchedRequestCard({ req, handleContacted }) {
  const volunteer = INITIAL_MOCK_VOLUNTEERS.find(
    (v) => v.id === req.matchedVolunteerId
  );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-green-300">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-bold text-gray-800">{req.seniorName}</h4>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Matched
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          Matched with:{" "}
          <span className="font-semibold">{volunteer?.name || "Unknown"}</span>
        </p>

        {/* --- CONTACT DETAILS SECTION (Uses dynamically saved data) --- */}
        <div className="mt-4 pt-4 border-t border-gray-200 bg-blue-50 p-3 rounded-lg">
          <h5 className="text-xs font-semibold text-blue-800 uppercase mb-2">
            Caregiver Contact Information
          </h5>
          {req.caregiverContact ? (
            <>
              <p className="text-sm text-gray-800 font-mono">
                <span className="font-medium">Email:</span>{" "}
                {req.caregiverContact.email}
              </p>
              <p className="text-sm text-gray-800 font-mono">
                <span className="font-medium">Phone:</span>{" "}
                {req.caregiverContact.phone}
              </p>
            </>
          ) : (
            <p className="text-sm text-red-500">Contact information missing.</p>
          )}
        </div>
        {/* --- END CONTACT DETAILS SECTION --- */}

        <div className="mt-4 flex justify-end">
          <button
            onClick={() => handleContacted(req.id)}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition duration-150 shadow-md"
          >
            Mark as Contacted
          </button>
        </div>
      </div>
    </div>
  );
}
