import { useState, useEffect, useRef, useCallback } from "react";
import { NBA_PLAYERS } from "../data/nbaPlayers";
import { getLobby, saveLobby } from "../lib/storage";
import { genId, genCode, pick, countVotes } from "../lib/utils";

export default function useGameController() {
  const [myId] = useState(genId);
  const [nameInput, setNameInput] = useState("");
  const [joinInput, setJoinInput] = useState("");
  const [myName, setMyName] = useState("");
  const [lobbyCode, setLobbyCode] = useState("");
  const [lobby, setLobby] = useState(null);
  const [screen, setScreen] = useState("home");
  const [wordInput, setWordInput] = useState("");
  const [voteFor, setVoteFor] = useState(null);
  const [guessInput, setGuessInput] = useState("");
  const [error, setError] = useState("");
  const [submittedWord, setSubmittedWord] = useState(false);
  const [submittedVote, setSubmittedVote] = useState(false);
  const [submittedGuess, setSubmittedGuess] = useState(false);
  const [loading, setLoading] = useState(false);

  const pollRef = useRef(null);
  const prevStatus = useRef(null);

  const startPoll = useCallback((code) => {
    if (pollRef.current) clearInterval(pollRef.current);
    pollRef.current = setInterval(async () => {
      const l = await getLobby(code);
      if (l) {
        setLobby((prev) => {
          if (JSON.stringify(prev) === JSON.stringify(l)) return prev;
          return l;
        });
      }
    }, 1800);
  }, []);

  useEffect(() => () => clearInterval(pollRef.current), []);

  useEffect(() => {
    if (!lobby) return;
    const s = lobby.status;
    if (s !== prevStatus.current) {
      prevStatus.current = s;
      if (s === "waiting") {
        setScreen("lobby");
        setSubmittedWord(false);
        setSubmittedVote(false);
        setSubmittedGuess(false);
        setVoteFor(null);
        setGuessInput("");
        setWordInput("");
      }
      if (s === "playing") {
        setScreen("game");
        setSubmittedWord(false);
      }
      if (s === "voting") {
        setScreen("voting");
        setSubmittedVote(false);
      }
      if (s === "guess") setScreen("guess");
      if (s === "results") setScreen("results");
    }
  }, [lobby?.status]);

  const withLoad = async (fn) => {
    setLoading(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e.message || "Something went wrong.");
    }
    setLoading(false);
  };

  const createLobby = () => withLoad(async () => {
    if (!nameInput.trim()) throw new Error("Enter your name first.");
    const name = nameInput.trim();
    const code = genCode();
    const lobbyData = {
      code,
      status: "waiting",
      hostId: myId,
      players: [{ id: myId, name, score: 0 }],
      nbaPlayer: "",
      imposterIndex: -1,
      words: [],
      currentTurnIndex: 0,
      votes: {},
      imposterGuess: "",
      votedOut: "",
      round: 1
    };

    await saveLobby(code, lobbyData);
    setMyName(name);
    setLobbyCode(code);
    setLobby(lobbyData);
    setScreen("lobby");
    startPoll(code);
  });

  const joinLobby = () => withLoad(async () => {
    if (!nameInput.trim()) throw new Error("Enter your name first.");
    if (!joinInput.trim()) throw new Error("Enter the lobby code.");

    const name = nameInput.trim();
    const code = joinInput.trim().toUpperCase();
    const existing = await getLobby(code);

    if (!existing) throw new Error("Lobby not found. Double-check the code.");
    if (existing.status !== "waiting") throw new Error("Game already in progress.");
    if (existing.players.length >= 8) throw new Error("Lobby is full (max 8 players).");

    const alreadyIn = existing.players.find((p) => p.id === myId);
    if (!alreadyIn) {
      const updated = { ...existing, players: [...existing.players, { id: myId, name, score: 0 }] };
      await saveLobby(code, updated);
      setLobby(updated);
    } else {
      setLobby(existing);
    }

    setMyName(name);
    setLobbyCode(code);
    setScreen("lobby");
    startPoll(code);
  });

  const startGame = () => withLoad(async () => {
    const current = await getLobby(lobbyCode);
    if (!current) throw new Error("Lobby not found.");
    if (current.players.length < 2) throw new Error("Need at least 2 players to start.");

    const nbaPlayer = pick(NBA_PLAYERS);
    const imposterIndex = Math.floor(Math.random() * current.players.length);
    const updated = {
      ...current,
      status: "playing",
      nbaPlayer,
      imposterIndex,
      words: [],
      currentTurnIndex: 0,
      votes: {},
      imposterGuess: "",
      votedOut: ""
    };

    await saveLobby(lobbyCode, updated);
    setLobby(updated);
  });

  const submitWord = () => withLoad(async () => {
    const word = wordInput.trim().split(/\s+/)[0];
    if (!word) throw new Error("Type a word first.");
    if (submittedWord) return;

    const current = await getLobby(lobbyCode);
    if (!current) throw new Error("Lobby error.");

    const myIndex = current.players.findIndex((p) => p.id === myId);
    if (myIndex !== current.currentTurnIndex) throw new Error("Not your turn yet.");

    const newWords = [...current.words, { playerId: myId, playerName: current.players[myIndex].name, word }];
    const nextTurn = current.currentTurnIndex + 1;
    const allDone = nextTurn >= current.players.length;
    const updated = {
      ...current,
      words: newWords,
      currentTurnIndex: nextTurn,
      status: allDone ? "voting" : "playing"
    };

    await saveLobby(lobbyCode, updated);
    setLobby(updated);
    setSubmittedWord(true);
    setWordInput("");
  });

  const submitVote = () => withLoad(async () => {
    if (!voteFor) throw new Error("Select a player to vote for.");
    if (submittedVote) return;

    const current = await getLobby(lobbyCode);
    if (!current) throw new Error("Lobby error.");
    if (current.votes[myId]) {
      setSubmittedVote(true);
      return;
    }

    const newVotes = { ...current.votes, [myId]: voteFor };
    const allVoted = Object.keys(newVotes).length >= current.players.length;
    let status = "voting";
    let votedOut = current.votedOut;

    if (allVoted) {
      const counts = countVotes(newVotes);
      const max = Math.max(...Object.values(counts));
      const top = Object.keys(counts).filter((id) => counts[id] === max);
      votedOut = top[Math.floor(Math.random() * top.length)];
      status = "guess";
    }

    const updated = { ...current, votes: newVotes, status, votedOut };
    await saveLobby(lobbyCode, updated);
    setLobby(updated);
    setSubmittedVote(true);
  });

  const submitGuess = () => withLoad(async () => {
    if (!guessInput.trim()) throw new Error("Type your guess.");
    if (submittedGuess) return;

    const current = await getLobby(lobbyCode);
    if (!current) throw new Error("Lobby error.");

    const imposter = current.players[current.imposterIndex];
    const correct = guessInput.trim().toLowerCase() === current.nbaPlayer.toLowerCase();
    const players = current.players.map((p) => {
      let score = p.score;
      if (p.id === imposter.id && correct) score += 5;
      if (p.id !== imposter.id && current.votes[p.id] === imposter.id) score += 1;
      return { ...p, score };
    });

    const updated = { ...current, status: "results", imposterGuess: guessInput.trim(), players };
    await saveLobby(lobbyCode, updated);
    setLobby(updated);
    setSubmittedGuess(true);
  });

  const skipGuess = () => withLoad(async () => {
    const current = await getLobby(lobbyCode);
    if (!current) throw new Error("Lobby error.");

    const imposter = current.players[current.imposterIndex];
    const players = current.players.map((p) => {
      let score = p.score;
      if (p.id !== imposter.id && current.votes[p.id] === imposter.id) score += 1;
      return { ...p, score };
    });

    const updated = { ...current, status: "results", imposterGuess: "—", players };
    await saveLobby(lobbyCode, updated);
    setLobby(updated);
  });

  const playAgain = () => withLoad(async () => {
    const current = await getLobby(lobbyCode);
    if (!current) throw new Error("Lobby error.");

    const updated = {
      ...current,
      status: "waiting",
      words: [],
      votes: {},
      imposterGuess: "",
      votedOut: "",
      currentTurnIndex: 0,
      nbaPlayer: "",
      imposterIndex: -1,
      round: (current.round || 1) + 1
    };

    await saveLobby(lobbyCode, updated);
    setLobby(updated);
  });

  const isImposter = lobby && lobby.imposterIndex >= 0 && lobby.players[lobby.imposterIndex]?.id === myId;
  const isHost = lobby && lobby.hostId === myId;
  const myTurn = lobby && lobby.players[lobby.currentTurnIndex]?.id === myId;
  const imposterPlayer = lobby && lobby.imposterIndex >= 0 ? lobby.players[lobby.imposterIndex] : null;
  const votedOutPlayer = lobby ? lobby.players.find((p) => p.id === lobby.votedOut) : null;
  const imposterIsVotedOut = lobby && votedOutPlayer?.id === imposterPlayer?.id;
  const amIActualImposter = lobby && lobby.imposterIndex >= 0 && lobby.players[lobby.imposterIndex]?.id === myId;

  return {
    // state
    myId,
    myName,
    lobby,
    screen,
    error,
    loading,
    nameInput,
    setNameInput,
    joinInput,
    setJoinInput,
    wordInput,
    setWordInput,
    voteFor,
    setVoteFor,
    guessInput,
    setGuessInput,
    submittedWord,
    submittedVote,
    submittedGuess,
    // actions
    createLobby,
    joinLobby,
    startGame,
    submitWord,
    submitVote,
    submitGuess,
    skipGuess,
    playAgain,
    // derived
    isImposter,
    isHost,
    myTurn,
    imposterPlayer,
    votedOutPlayer,
    imposterIsVotedOut,
    amIActualImposter
  };
}
