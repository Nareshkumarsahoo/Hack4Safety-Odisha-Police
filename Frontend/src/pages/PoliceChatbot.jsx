import React, { useState, useRef, useEffect } from 'react';
import { Shield, Send, Trash2, Scale, AlertCircle, Mic, Square, Volume2, VolumeX } from 'lucide-react';

const PoliceChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Welcome to Odisha Police AI Assistant. Please describe your case details and I'll suggest relevant IPC sections.",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(true);
  const [recognition, setRecognition] = useState(null);
  const messagesEndRef = useRef(null);

  const GEMINI_API_KEY = "AIzaSyA5pnvrnzybH4-01UYK5PUYqOelNWiBj0o";
  const TEST_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`;

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-IN';

      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(prev => prev + ' ' + transcript);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognitionInstance.onend = () => {
        setIsRecording(false);
      };

      setRecognition(recognitionInstance);
    }
  }, []);

  const startRecording = () => {
    if (recognition) {
      recognition.start();
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (recognition) {
      recognition.stop();
      setIsRecording(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const analyzeCaseWithGemini = async (caseDescription) => {
    try {
      const prompt = `
You are an AI Legal Assistant for Odisha Police.
Analyze the case description and suggest the most relevant IPC (Indian Penal Code) sections.
Provide output ONLY as valid JSON with no markdown formatting, no backticks, no code blocks.
Just the raw JSON object in this exact format:
{
  "sections": ["IPC 420 - Cheating and dishonestly inducing delivery of property", "IPC 415 - Cheating"],
  "description": "Brief description of the crime",
  "punishment": "Punishment details as per IPC",
  "bailable": "Yes/No",
  "cognizable": "Yes/No"
}

Case Description:
"${caseDescription}"
`;

      const response = await fetch(TEST_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      });

      const data = await response.json();
      let aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";

      aiText = aiText.trim();
      aiText = aiText.replace(/```json\n?/g, '');
      aiText = aiText.replace(/```\n?/g, '');
      aiText = aiText.replace(/^json\n/g, '');

      let result;
      try {
        result = JSON.parse(aiText);
      } catch {
        result = {
          sections: ["Could not determine exact IPC sections."],
          description: aiText,
          punishment: "Please consult legal experts for official reference.",
          bailable: "To be determined",
          cognizable: "To be determined"
        };
      }

      return result;

    } catch (error) {
      console.error("Gemini API error:", error);
      return {
        sections: ["Error fetching data"],
        description: "AI model could not analyze the case at this time.",
        punishment: "N/A",
        bailable: "N/A",
        cognizable: "N/A"
      };
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const analysis = await analyzeCaseWithGemini(inputMessage);

      const botResponse = {
        id: messages.length + 2,
        sender: 'bot',
        timestamp: new Date(),
        isIPCSuggestion: true,
        sections: analysis.sections || [],
        description: analysis.description || "No description available.",
        punishment: analysis.punishment || "Not specified.",
        bailable: analysis.bailable || "Not specified",
        cognizable: analysis.cognizable || "Not specified"
      };

      setMessages(prev => [...prev, botResponse]);
      
      // Auto-speak the response if speech is enabled
      if (isSpeechEnabled) {
        const speechText = `${analysis.sections?.join(', ') || ''}. ${analysis.description || ''}`;
        speakText(speechText);
      }
    } catch (error) {
      const errorMessage = {
        id: messages.length + 2,
        text: "Sorry, I'm unable to analyze the case right now. Please try again later.",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Welcome to Odisha Police AI Assistant. Please describe your case details and I'll suggest relevant IPC sections.",
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window && isSpeechEnabled) {
      window.speechSynthesis.cancel(); // Stop any ongoing speech
      const speech = new SpeechSynthesisUtterance(text);
      speech.rate = 0.9;
      speech.pitch = 1;
      speech.volume = 0.8;
      window.speechSynthesis.speak(speech);
    }
  };

  const toggleSpeech = () => {
    if (isSpeechEnabled) {
      window.speechSynthesis.cancel();
    }
    setIsSpeechEnabled(!isSpeechEnabled);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-4 px-3 sm:py-6 sm:px-4 lg:px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-blue-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-800 via-blue-700 to-blue-600 text-white py-3 sm:py-4 px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 backdrop-blur-sm p-2 sm:p-2.5 rounded-xl border border-white/30 shadow-md">
                {/* Odisha Police Logo Placeholder */}
                <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white rounded-lg overflow-hidden">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/en/9/91/Odisha_Police_Logo.png"
                    alt="Odisha Police Logo"
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    onError={(e) => {
                      if (e?.target) e.target.style.display = "none";
                    }}
                  />
                </div>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                  Odisha Police AI Assistant
                </h1>
                <p className="text-blue-200 text-xs font-medium mt-0.5 flex items-center gap-1">
                  <Scale className="w-3 h-3" />
                  IPC Section Analyzer
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={toggleSpeech}
                className={`p-2 rounded-lg border transition-all ${
                  isSpeechEnabled
                    ? "bg-green-500 border-green-600 text-white"
                    : "bg-gray-300 border-gray-400 text-gray-600"
                }`}
                title={isSpeechEnabled ? "Disable Speech" : "Enable Speech"}
              >
                {isSpeechEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={clearChat}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 border border-white/30 hover:border-white/50 text-xs"
              >
                <Trash2 className="w-3 h-3" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* IPC Info Banner */}
        <div className="bg-gradient-to-r from-blue-100 to-blue-50 border-b border-blue-300 py-2 px-4">
          <div className="flex items-center justify-center gap-2 text-xs text-blue-900">
            <AlertCircle className="w-3 h-3 text-blue-600 flex-shrink-0" />
            <span className="text-center font-semibold">
              Indian Penal Code (IPC) 1860 - Legal Reference Tool for
              Preliminary Analysis
            </span>
          </div>
        </div>

        {/* Chat Container */}
        <div className="h-[350px] sm:h-[450px] lg:h-[500px] overflow-y-auto p-3 sm:p-4 bg-gradient-to-b from-blue-50/30 via-white to-blue-50/20">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`mb-3 sm:mb-4 ${
                message.sender === "user" ? "text-right" : "text-left"
              }`}
            >
              <div
                className={`inline-block max-w-[90%] sm:max-w-2xl ${
                  message.sender === "user"
                    ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl rounded-br-sm shadow-md px-3 py-2"
                    : message.isIPCSuggestion
                    ? "bg-white border border-blue-300 text-gray-800 rounded-xl rounded-bl-sm shadow-md"
                    : "bg-white border border-blue-200 text-gray-800 rounded-xl rounded-bl-sm shadow-sm px-3 py-2"
                }`}
              >
                {message.isIPCSuggestion ? (
                  <div className="space-y-2 p-2 sm:p-3">
                    <div className="flex items-center gap-2 border-b border-blue-300 pb-2">
                      <Scale className="w-4 h-4 text-blue-600" />
                      <h3 className="font-bold text-sm text-blue-700">
                        IPC Analysis Result
                      </h3>
                      <button
                        onClick={() =>
                          speakText(
                            `${message.sections.join(", ")}. ${
                              message.description
                            }. Punishment: ${message.punishment}`
                          )
                        }
                        className="ml-auto text-blue-600 hover:text-blue-700 bg-blue-50 p-1.5 rounded hover:bg-blue-100 transition-all"
                      >
                        <Volume2 className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
                      <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wide mb-2 flex items-center gap-1">
                        <div className="w-1 h-3 bg-blue-600 rounded-full"></div>
                        Applicable Sections
                      </h4>
                      <ul className="space-y-1">
                        {message.sections?.map((sec, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-blue-900 font-medium text-xs bg-white/70 p-2 rounded border border-blue-200"
                          >
                            <span className="text-blue-600 text-sm font-bold">
                              •
                            </span>
                            <span>{sec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-2 border border-green-300">
                        <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          Bailable
                        </p>
                        <p className="text-sm text-green-900 font-bold">
                          {message.bailable}
                        </p>
                      </div>
                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-2 border border-purple-300">
                        <p className="text-xs font-bold text-purple-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                          <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                          Cognizable
                        </p>
                        <p className="text-sm text-purple-900 font-bold">
                          {message.cognizable}
                        </p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-lg p-3 space-y-2 border border-gray-300">
                      <div>
                        <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1 flex items-center gap-1">
                          <div className="w-1 h-3 bg-gray-600 rounded-full"></div>
                          Crime Description
                        </p>
                        <p className="text-xs text-gray-800 leading-relaxed">
                          {message.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-gray-300">
                        <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1 flex items-center gap-1">
                          <div className="w-1 h-3 bg-gray-600 rounded-full"></div>
                          Punishment
                        </p>
                        <p className="text-xs text-gray-800 leading-relaxed">
                          {message.punishment}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-2 border border-yellow-400">
                      <AlertCircle className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-yellow-800 font-medium italic">
                        AI-generated preliminary analysis. Verify with legal
                        experts for official documentation.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                      {message.text}
                    </p>
                    {message.sender === "bot" && (
                      <button
                        onClick={() => speakText(message.text)}
                        className="mt-2 text-gray-500 hover:text-blue-600 bg-gray-100 hover:bg-blue-50 p-1.5 rounded transition-all"
                      >
                        <Volume2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}
                <span className="text-xs opacity-70 block mt-2 font-medium">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-left mb-4">
              <div className="inline-block bg-white border border-blue-200 px-4 py-3 rounded-xl rounded-bl-sm shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
                  <span className="text-xs text-blue-700 font-bold">
                    Analyzing case details...
                  </span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-blue-200 p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <div className="flex gap-2 flex-1">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe the case details or use voice input..."
                className="flex-1 border border-blue-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 resize-none bg-white shadow-sm transition-all duration-200 text-xs sm:text-sm font-medium"
                rows="2"
              />
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`p-2.5 rounded-lg border transition-all ${
                  isRecording
                    ? "bg-red-500 border-red-600 text-white hover:bg-red-600 animate-pulse"
                    : "bg-white border-blue-300 text-blue-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                {isRecording ? (
                  <Square className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            </div>
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputMessage.trim()}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white px-4 sm:px-6 py-2.5 rounded-lg font-bold transition-all duration-200 flex items-center justify-center shadow hover:shadow-md disabled:shadow-none text-xs sm:text-sm"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <div className="flex items-center gap-1">
                  <span>Analyze</span>
                  <Send className="w-3 h-3" />
                </div>
              )}
            </button>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center mt-2 gap-2">
            <p className="text-xs text-blue-700 text-center sm:text-left font-medium">
              💡 Describe incident clearly for accurate IPC analysis
            </p>
            {isRecording && (
              <div className="flex items-center gap-1 bg-red-100 text-red-700 px-2 py-1 rounded-full border border-red-300 animate-pulse">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                <span className="text-xs font-bold">Recording...</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gradient-to-r from-blue-100 to-blue-50 py-2 px-4 border-t border-blue-300">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-blue-900 font-medium">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              Secure & Encrypted
            </span>
            <span className="text-center">Powered by AI Legal Analysis</span>
            <span className="flex items-center gap-1 text-blue-800">
              <Shield className="w-3 h-3" />
              Odisha Police
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoliceChatbot;