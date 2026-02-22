import { useState, useEffect, useRef } from 'react';
import { parseMeetingFromSpeech, getVoiceSuggestions } from '../utils/voiceParser.js';
import { MEETING_TEMPLATES } from '../data/constants.js';

function VoiceInput({ onMeetingCreated, onClose }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState('ready'); // ready, listening, processing, success, error
  const [parsedMeeting, setParsedMeeting] = useState(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setStatus('error');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setStatus('listening');
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPiece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptPiece;
        } else {
          interimTranscript += transcriptPiece;
        }
      }

      setTranscript(finalTranscript || interimTranscript);
    };

    recognition.onend = () => {
      setIsListening(false);
      // Process transcript after a short delay to ensure state is updated
      setTimeout(() => {
        setStatus('processing');
      }, 100);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setStatus('error');
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Ignore errors on cleanup
        }
      }
    };
  }, []);

  const processTranscript = (text) => {
    try {
      const meeting = parseMeetingFromSpeech(text);
      
      // Apply template if meeting type detected
      if (meeting.meetingType && MEETING_TEMPLATES[meeting.meetingType]) {
        const template = MEETING_TEMPLATES[meeting.meetingType];
        meeting.agenda = template.agenda;
        meeting.prepChecklist = template.prepChecklist;
      }

      setParsedMeeting(meeting);
      setStatus('success');
    } catch (error) {
      console.error('Error parsing meeting:', error);
      setStatus('error');
    }
  };

  // Process transcript when status changes to processing
  useEffect(() => {
    if (status === 'processing' && transcript) {
      processTranscript(transcript);
    }
  }, [status, transcript]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript('');
      setParsedMeeting(null);
      setStatus('ready');
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting recognition:', error);
        setStatus('error');
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.error('Error stopping recognition:', error);
        setIsListening(false);
      }
    }
  };

  const confirmMeeting = () => {
    if (parsedMeeting) {
      onMeetingCreated({
        ...parsedMeeting,
        id: Date.now(),
        rsvp: 'upcoming',
        color: 'blue',
        actionItems: []
      });
    }
  };

  const suggestions = getVoiceSuggestions();

  return (
    <div className="voice-input-container">
      <div className="voice-header">
        <h3 className="voice-title">🎤 Create Meeting with Voice</h3>
        <button className="d-mclose" onClick={onClose}>✕</button>
      </div>

      <div className="voice-body">
        {status === 'error' && (
          <div className="voice-error">
            <p>⚠️ Speech recognition is not supported in your browser.</p>
            <p style={{fontSize: '0.8rem', marginTop: 8}}>Try Chrome, Edge, or Safari.</p>
          </div>
        )}

        {status !== 'error' && (
          <>
            <div className="voice-status">
              {status === 'ready' && (
                <div className="status-ready">
                  <div className="voice-icon">🎙️</div>
                  <p>Click the button below and speak naturally</p>
                </div>
              )}

              {status === 'listening' && (
                <div className="status-listening">
                  <div className="voice-icon pulse">🎙️</div>
                  <p>Listening... Speak now!</p>
                  {transcript && <div className="live-transcript">{transcript}</div>}
                </div>
              )}

              {status === 'processing' && (
                <div className="status-processing">
                  <div className="voice-icon spin">🤖</div>
                  <p>Processing your request...</p>
                </div>
              )}

              {status === 'success' && parsedMeeting && (
                <div className="status-success">
                  <div className="voice-icon">✅</div>
                  <p>Meeting details extracted!</p>
                  
                  <div className="parsed-meeting">
                    <div className="parsed-field">
                      <strong>Title:</strong> {parsedMeeting.title || 'Not specified'}
                    </div>
                    <div className="parsed-field">
                      <strong>Date:</strong> {parsedMeeting.date ? new Date(parsedMeeting.date).toLocaleString() : 'Not specified'}
                    </div>
                    {parsedMeeting.location && (
                      <div className="parsed-field">
                        <strong>Location:</strong> {parsedMeeting.location}
                      </div>
                    )}
                    {parsedMeeting.meetingType && (
                      <div className="parsed-field">
                        <strong>Type:</strong> {parsedMeeting.meetingType}
                      </div>
                    )}
                    {parsedMeeting.invitees?.length > 0 && (
                      <div className="parsed-field">
                        <strong>Invitees:</strong> {parsedMeeting.invitees.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="voice-actions">
              {(status === 'ready' || status === 'success') && (
                <button
                  className="d-btn d-btn-primary"
                  onClick={startListening}
                  disabled={isListening}
                >
                  {status === 'success' ? '🔄 Try Again' : '🎤 Start Recording'}
                </button>
              )}

              {status === 'listening' && (
                <button
                  className="d-btn d-btn-danger"
                  onClick={stopListening}
                >
                  ⏹️ Stop Recording
                </button>
              )}

              {status === 'success' && parsedMeeting && (
                <button
                  className="d-btn d-btn-primary"
                  onClick={confirmMeeting}
                >
                  ✓ Create Meeting
                </button>
              )}
            </div>

            {status === 'ready' && (
              <div className="voice-suggestions">
                <div className="suggestions-label">Try saying:</div>
                {suggestions.map((suggestion, i) => (
                  <div key={i} className="suggestion-item">
                    💬 "{suggestion}"
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default VoiceInput;
