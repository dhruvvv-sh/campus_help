import { useState } from "react";
const requests = [
  {
    id: 1,
    pickup: "Gate 2",
    dropoff: "Hostel 15",
    reward: 30,
  },
  {
    id: 2,
    pickup: "Gate 1",
    dropoff: "Library",
    reward: 50,
  },
  {
    id:3,
    pickup: "Gate 4",
    dropoff: "home",
    reward: 10,
  }
];

function App() {
  const [appliedIds, setAppliedIds] = useState([]);

  function apply(requestId) {
    setAppliedIds([...appliedIds, requestId]);
  }
  return (
    <main>
      <h1>Parcel Pickup</h1>
      <p>Available requests</p>

      {requests.map((request) => (
        <article key={request.id}>
          <h2>{request.pickup} → {request.dropoff}</h2>
          <p>Reward: ₹{request.reward}</p>
          <button
              onClick={() => apply(request.id)}
              disabled={appliedIds.includes(request.id)}
            >
              {appliedIds.includes(request.id) ? "Applied" : "Apply to help"}
            </button>
        </article>
      ))}
    </main>
  );
}

export default App;