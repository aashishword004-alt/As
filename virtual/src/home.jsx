
import { useState, useRef } from 'react';
import axios from 'axios';
import './home.css';
import { Link } from 'react-router-dom';

export default function Home() {

    const [status, setStatus] = useState('idle');
    const recognitionRef = useRef(null);

    // Speak Gemini answer
    const speakAnswer = (text) => {

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(text);

        speech.lang = 'en-IN';
        speech.rate = 1;
        speech.pitch = 1;

        speech.onstart = () => setStatus('speaking');
        speech.onend = () => setStatus('idle');
        speech.onerror = () => setStatus('idle');

        window.speechSynthesis.speak(speech);
    };

    // Handle Gemini response
    const handleAssistantResponse = (result) => {

        // YouTube Search
        if (result.action === 'youtube_search') {

            const videos = result.data;

            if (!videos || videos.length === 0) {
                speakAnswer('Sorry, I could not find any music videos.');
                return;
            }

            const video = videos[0];

            speakAnswer(`Playing ${video.title}`);

            window.open(
                `https://www.youtube.com/watch?v=${video.videoId}`,
                '_blank'
            );

            return;
        }

        // Open YouTube
        if (result.action === 'open_youtube') {

            speakAnswer('Opening YouTube');

            window.open(
                'https://www.youtube.com',
                '_blank'
            );

            return;
        }

        // Open Google
        if (result.action === 'open_google') {

            speakAnswer('Opening Google');

            window.open(
                'https://www.google.com',
                '_blank'
            );

            return;
        }

        // Normal Gemini Answer
        speakAnswer(result.answer || result.reply || 'Sorry, I could not understand.');
    };

    // Send voice command to Gemini
    const sendMessage = async (message) => {

        try {

            setStatus('thinking');

            const response = await axios.post(
                'http://localhost:5000/api/chat',
                { message }
            );

            handleAssistantResponse(response.data);

        } catch (error) {

            console.error('Gemini API Error:', error);

            setStatus('idle');

            speakAnswer(
                'Sorry, I cannot connect to Gemini right now.'
            );
        }
    };

    // Start microphone
    const startListening = () => {

        if (status !== 'idle') return;

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert('Please use Google Chrome.');
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setStatus('listening');
        };

        recognition.onresult = (event) => {

            const message =
                event.results[0][0].transcript;

            sendMessage(message);
        };

        recognition.onerror = (event) => {

            console.log('Microphone Error:', event.error);

            setStatus('idle');
        };

        recognition.onend = () => {

            setStatus((current) =>
                current === 'listening' ? 'idle' : current
            );
        };

        recognitionRef.current = recognition;

        recognition.start();
    };

    return (
        <>
            <div className="actions">
                <Link to="/">
                    <button id="logoutBtn">
                        Log Out
                    </button>
                </Link>
            </div>

            <div className="avatar">
                <img
                    src="/assistant.png"
                    alt="Jarvis Assistant"
                />
            </div>

            <div
                className={`ring ${status}`}
                onClick={startListening}
                title="Click to speak"
            ></div>
        </>
    );
}
