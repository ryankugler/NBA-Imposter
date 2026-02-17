import HomeScreen from "./screens/HomeScreen";
import LobbyScreen from "./screens/LobbyScreen";
import GameScreen from "./screens/GameScreen";
import VotingScreen from "./screens/VotingScreen";
import GuessScreen from "./screens/GuessScreen";
import ResultsScreen from "./screens/ResultsScreen";
import FallbackScreen from "./screens/FallbackScreen";
import useGameController from "./hooks/useGameController";

export default function App() {
  const {
    myId,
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
    createLobby,
    joinLobby,
    startGame,
    submitWord,
    submitVote,
    submitGuess,
    skipGuess,
    playAgain,
    isImposter,
    isHost,
    myTurn,
    imposterPlayer,
    votedOutPlayer,
    imposterIsVotedOut,
    amIActualImposter
  } = useGameController();

  if (screen === "home") {
    return (
      <HomeScreen
        error={error}
        nameInput={nameInput}
        setNameInput={setNameInput}
        joinInput={joinInput}
        setJoinInput={setJoinInput}
        createLobby={createLobby}
        joinLobby={joinLobby}
        loading={loading}
      />
    );
  }

  if (screen === "lobby" && lobby) {
    return (
      <LobbyScreen
        lobby={lobby}
        error={error}
        myId={myId}
        isHost={isHost}
        startGame={startGame}
        loading={loading}
      />
    );
  }

  if (screen === "game" && lobby) {
    return (
      <GameScreen
        lobby={lobby}
        error={error}
        isImposter={isImposter}
        myTurn={myTurn}
        submittedWord={submittedWord}
        wordInput={wordInput}
        setWordInput={setWordInput}
        submitWord={submitWord}
        loading={loading}
      />
    );
  }

  if (screen === "voting" && lobby) {
    return (
      <VotingScreen
        lobby={lobby}
        error={error}
        myId={myId}
        submittedVote={submittedVote}
        voteFor={voteFor}
        setVoteFor={setVoteFor}
        submitVote={submitVote}
        loading={loading}
      />
    );
  }

  if (screen === "guess" && lobby) {
    return (
      <GuessScreen
        lobby={lobby}
        error={error}
        votedOutPlayer={votedOutPlayer}
        amIActualImposter={amIActualImposter}
        guessInput={guessInput}
        setGuessInput={setGuessInput}
        submitGuess={submitGuess}
        loading={loading}
        submittedGuess={submittedGuess}
        skipGuess={skipGuess}
        isHost={isHost}
      />
    );
  }

  if (screen === "results" && lobby) {
    return (
      <ResultsScreen
        lobby={lobby}
        imposterPlayer={imposterPlayer}
        imposterIsVotedOut={imposterIsVotedOut}
        myId={myId}
        isHost={isHost}
        playAgain={playAgain}
        loading={loading}
      />
    );
  }

  return <FallbackScreen />;
}
