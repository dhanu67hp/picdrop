
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JoinRoom() {
  const [roomCode, setRoomCode] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const joinRoom = async () => {
    const code = roomCode.trim().toUpperCase();

    if (code.length !== 8) {
      setError("Please enter a valid 8-character room code.");
      return;
    }

    if (!username.trim()) {
      setError("Please enter your username.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://picdrop-sobo.onrender.com/api/rooms/${code}`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Room not found.");
        return;
      }

      navigate(
        `/room?roomCode=${encodeURIComponent(data.roomId)}&roomName=${encodeURIComponent("ORBIX Room")}&username=${encodeURIComponent(username.trim())}`
      );

    } catch (error) {
      setError("Cannot connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="join-room">

      <span className="section-label">
        YOUR PEOPLE ARE WAITING
      </span>

      <h1>Join ORBIX</h1>

      <p>Enter your room code and reconnect with your people.</p>

      <input
        type="text"
        placeholder="ENTER ROOM CODE"
        maxLength={8}
        value={roomCode}
        onChange={(e) =>
          setRoomCode(e.target.value.toUpperCase())
        }
      />

      <input
        type="text"
        placeholder="Enter your username"
        maxLength={25}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      {error && (
        <p className="form-error">{error}</p>
      )}

      <button onClick={joinRoom} disabled={loading}>
        {loading ? "Joining..." : "Enter Your Room →"}
      </button>

    </div>
  );
}

export default JoinRoom;
