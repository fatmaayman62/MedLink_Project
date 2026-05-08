import React, { useState } from "react";
import { MdKeyboardVoice } from "react-icons/md";
import { RiVoiceprintLine } from "react-icons/ri";

function VoiceSearch({ setText }) {
  const [listening, setListening] = useState(false);

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support voice search");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();
    setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      console.log("voice:", transcript);

      setText(transcript);   // يكتب في input
      setListening(false);
    };

    recognition.onerror = (event) => {
      console.log(event.error);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  return (
    <button type="button" onClick={startListening}>
      {listening ? <RiVoiceprintLine /> : <MdKeyboardVoice />}
    </button>
  );
}

export default VoiceSearch;