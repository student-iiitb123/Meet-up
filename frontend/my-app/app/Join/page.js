"use client";
import React, { useState, useRef, useEffect } from "react";
import socket from "../lib/page";

const JoinPage = () => {
  const [roomId, setRoomId] = useState("");
  const [localStream, setLocalStream] = useState(null);
  const [pc, setPc] = useState(null);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const pendingCandidatesRef = useRef([]);

  // JOIN ROOM 
  const handleJoin = () => {
    if (roomId && socket) {
      socket.emit("join", roomId);
      console.log("Joined room:", roomId);
    }
  };

  //  GET CAMERA + MIC 
  const handleGetMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      setLocalStream(stream);
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;

      const newPc = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      });

      stream.getTracks().forEach((track) => newPc.addTrack(track, stream));

      newPc.ontrack = (event) => {
        if (remoteVideoRef.current) remoteVideoRef.current.srcObject = event.streams[0];
      };

      newPc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("candidate", { roomId, candidate: event.candidate });
        }
      };

      setPc(newPc);
      console.log("PeerConnection created:", newPc);
    } catch (err) {
      console.error("Error getting user media:", err);
    }
  };

  //  MAKE A CALL
  const handleCall = async () => {
    if (!pc) return;
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit("offer", { roomId, offer });
    console.log("Offer sent:", offer);
  };

  //  SOCKET LISTENERS 
  useEffect(() => {
    if (!socket) return;

    // Offer received (callee)
    socket.on("offer", async (data) => {
      console.log("Raw offer data:", data);
      const offer = data?.offer;

      if (!offer || !offer.type || !offer.sdp) {
        console.error("Invalid offer received:", offer);
        return;
      }

      if (!pc) return;
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(offer));

        // Apply any queued ICE candidates
        for (const c of pendingCandidatesRef.current) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(c));
          } catch (err) {
            console.warn("Queued candidate failed:", err);
          }
        }
        pendingCandidatesRef.current = [];

        // Create and send answer
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit("answer", { roomId, answer });
        console.log("Answer sent:", answer);
      } catch (err) {
        console.error("Error handling offer:", err);
      }
    });

    // Answer received (caller)
    socket.on("answer", async (data) => {
      console.log("Raw answer data:", data);
      const answer = data?.answer;

      if (!answer || !answer.type || !answer.sdp) {
        console.error("Invalid answer received:", answer);
        return;
      }

      if (!pc) return;
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(answer));

        // Apply queued ICE candidates
        for (const c of pendingCandidatesRef.current) {
          try {
            await pc.addIceCandidate(new RTCIceCandidate(c));
          } catch (err) {
            console.warn("Queued candidate failed:", err);
          }
        }
        pendingCandidatesRef.current = [];
      } catch (err) {
        console.error("Error handling answer:", err);
      }
    });

    // ICE candidate received
    socket.on("candidate", async (data) => {
      const candidate = data?.candidate;
      if (!candidate) return;
      if (!pc) return;

      try {
        if (!pc.remoteDescription || !pc.remoteDescription.type) {
          // remote SDP not ready, queue candidate
          pendingCandidatesRef.current.push(candidate);
          console.log("Candidate queued:", candidate);
        } else {
          await pc.addIceCandidate(new RTCIceCandidate(candidate));
          console.log("Candidate added:", candidate);
        }
      } catch (err) {
        console.error("Error adding ICE candidate:", err);
      }
    });

    return () => {
      socket.off("offer");
      socket.off("answer");
      socket.off("candidate");
    };
  }, [pc, roomId]);

  // UI 
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-purple-900 to-indigo-800 flex items-center justify-center p-6">
      <div className="relative bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden">
        {/* Control Panel */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex gap-4 bg-gray-100 bg-opacity-70 p-4 rounded-xl shadow-md z-10">
          <input
            type="text"
            placeholder="Room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleJoin}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Join
          </button>
          <button
            onClick={handleGetMedia}
            className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition"
          >
            Start Camera
          </button>
          <button
            onClick={handleCall}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
          >
            Call
          </button>
        </div>

        {/* Video Area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-[80vh] p-6">
          <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg border-2 border-gray-300">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 bg-purple-600 text-white px-2 py-1 text-sm rounded">
              You
            </span>
          </div>
          <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg border-2 border-gray-300">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 bg-blue-500 text-white px-2 py-1 text-sm rounded">
              Remote
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinPage;
