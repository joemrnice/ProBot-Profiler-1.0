import { useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";

export default function ChatBotEditor({ code, setCode, handleRunCode, loading, className="text-sm sm:text-base" }) {
    const editorRef = useRef(null);
    const containerRef = useRef(null);

    const handleEditorDidMount = (editor) => {
        editorRef.current = editor;
    };

    // Update editor layout when container resizes
    useEffect(() => {
        const resizeObserver = new ResizeObserver(() => {
            if (editorRef.current) {
                editorRef.current.layout();
            }
        });

        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => resizeObserver.disconnect();
    }, []);

    return (
        <div ref={containerRef} className={`relative h-full p-3 ${className}`}>
            <Editor
                height="100%"
                defaultLanguage="text"
                theme="light"
                value={code}
                onChange={setCode}
                onMount={handleEditorDidMount}
                options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    wordWrap: "on",
                    automaticLayout: true,
                    lineNumbers: "off",
                    glyphMargin: false,
                    folding: false,
                    lineDecorationsWidth: 0,
                    lineNumbersMinChars: 0,
                    scrollbar: {
                        vertical: "auto",
                        horizontal: "auto"
                    },
                    padding: { top: 10, bottom: 5 },
                    renderLineHighlight: "none",
                    overviewRulerLanes: 0,
                    overviewRulerBorder: false,
                    contextmenu: false,
                    cursorBlinking: "smooth",
                    cursorStyle: "line",
                    cursorSmoothCaretAnimation: true,
                    fontFamily: "Inter, sans-serif",
                    fontWeight: "400",
                    fontLigatures: true,
                    tabSize: 2,
                    insertSpaces: true,
                    formatOnPaste: true,
                    formatOnType: true,
                    acceptSuggestionOnEnter: "smart",
                    suggestOnTriggerCharacters: true,
                    quickSuggestions: {
                        other: true,
                        comments: false,
                        strings: true
                    },
                    suggestSelection: "first",
                    parameterHints: {
                        enabled: true,
                        cycle: true
                    },
                    autoClosingBrackets: "always",
                    autoClosingQuotes: "always",
                    autoIndent: "advanced",
                    renderWhitespace: "none",
                    renderControlCharacters: false,
                    renderLineHighlightOnlyWhenFocus: true,
                    foldingStrategy: "auto",
                }}
            />
            <button
                onClick={handleRunCode}
                disabled={loading}
                className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition duration-300 ${
                    loading
                        ? "bg-purple-700 cursor-not-allowed text-purple-100"
                        : "bg-gradient-to-r from-purple-300 to-purple-500 hover:from-purple-500 hover:to-cyan-500 text-white"
                }`}
            >
                {loading ? (
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                )}
            </button>
        </div>
    );
}