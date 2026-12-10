import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import {
    ArrowUp,
    Check,
    Code2,
    Copy,
    FileCode2,
    Lightbulb,
    MessageSquare,
    Plus,
    RefreshCw,
    Send,
    Sparkles,
    ThumbsDown,
    ThumbsUp,
    Wifi,
    WifiOff,
} from 'lucide-react';
import {
    FormEvent,
    KeyboardEvent,
    useEffect,
    useRef,
    useState,
} from 'react';

type MessageRole = 'user' | 'assistant';

type Message = {
    id: number;
    role: MessageRole;
    content: string;
};

type Suggestion = {
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
};

type OllamaResponse = {
    message?: {
        role?: string;
        content?: string;
    };
    content?: string;
    response?: string;
};

const OLLAMA_API =
    'http://127.0.0.1:11434/api/chat';

const OLLAMA_MODEL = 'qwen3:0.6b';

const suggestions: Suggestion[] = [
    {
        title: 'Laravel',
        description:
            'Explain Laravel Service Container with a practical example.',
        icon: Code2,
    },
    {
        title: 'Interview Prep',
        description:
            'Give me a difficult Laravel backend interview question.',
        icon: MessageSquare,
    },
    {
        title: 'SQL Optimization',
        description:
            'Help me optimize a slow MySQL query.',
        icon: FileCode2,
    },
    {
        title: 'Learn AI',
        description:
            'Explain LLMs to a backend developer.',
        icon: Lightbulb,
    },
];

/* ============================================================
   CODE BLOCK
============================================================ */

function CodeBlock({
    language,
    code,
}: {
    language: string;
    code: string;
}) {
    const [copied, setCopied] = useState(false);

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(code);

            setCopied(true);

            window.setTimeout(() => {
                setCopied(false);
            }, 1500);
        } catch (error) {
            console.error('Code copy failed:', error);
        }
    };

    return (
        <div className="my-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-sm">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                <div className="flex items-center gap-2">
                    <Code2 className="h-3.5 w-3.5 text-slate-400" />

                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {language || 'code'}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={copyCode}
                    className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] font-medium text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                    {copied ? (
                        <>
                            <Check className="h-3 w-3" />
                            Copied
                        </>
                    ) : (
                        <>
                            <Copy className="h-3 w-3" />
                            Copy
                        </>
                    )}
                </button>
            </div>

            <pre className="max-h-[500px] overflow-auto p-4 text-[12px] leading-6 text-slate-200">
                <code>{code}</code>
            </pre>
        </div>
    );
}

/* ============================================================
   INLINE MARKDOWN
============================================================ */

function renderInlineText(text: string) {
    const tokens = text.split(
        /(\*\*[^*]+\*\*|`[^`]+`)/g,
    );

    return tokens.map((token, index) => {
        if (
            token.startsWith('**') &&
            token.endsWith('**')
        ) {
            return (
                <strong
                    key={index}
                    className="font-semibold text-foreground"
                >
                    {token.slice(2, -2)}
                </strong>
            );
        }

        if (
            token.startsWith('`') &&
            token.endsWith('`')
        ) {
            return (
                <code
                    key={index}
                    className="rounded bg-muted px-1.5 py-0.5 font-mono text-[12px] text-primary"
                >
                    {token.slice(1, -1)}
                </code>
            );
        }

        return <span key={index}>{token}</span>;
    });
}

/* ============================================================
   ASSISTANT MARKDOWN CONTENT
============================================================ */

function AssistantContent({
    content,
}: {
    content: string;
}) {
    const parts = content.split(
        /(```[\s\S]*?```)/g,
    );

    return (
        <div className="text-[13px] leading-6 text-slate-700">
            {parts.map((part, index) => {
                /* -----------------------------
                   CODE BLOCK
                ----------------------------- */

                if (part.startsWith('```')) {
                    const cleaned = part
                        .replace(/^```/, '')
                        .replace(/```$/, '');

                    const lines = cleaned.split('\n');

                    const firstLine =
                        lines[0]?.trim() ?? '';

                    const isLanguage =
                        lines.length > 1 &&
                        /^[a-zA-Z0-9+#.-]+$/.test(
                            firstLine,
                        );

                    const language = isLanguage
                        ? firstLine
                        : 'code';

                    const code = isLanguage
                        ? lines.slice(1).join('\n')
                        : lines.join('\n');

                    return (
                        <CodeBlock
                            key={index}
                            language={language}
                            code={code.trimEnd()}
                        />
                    );
                }

                /* -----------------------------
                   NORMAL MARKDOWN
                ----------------------------- */

                const lines = part.split('\n');

                return (
                    <div key={index}>
                        {lines.map((line, lineIndex) => {
                            const trimmed =
                                line.trim();

                            /* Empty line */

                            if (!trimmed) {
                                return (
                                    <div
                                        key={lineIndex}
                                        className="h-2"
                                    />
                                );
                            }

                            /* Horizontal rule */

                            if (
                                /^---+$/.test(
                                    trimmed,
                                )
                            ) {
                                return (
                                    <hr
                                        key={lineIndex}
                                        className="my-4 border-slate-200"
                                    />
                                );
                            }

                            /* H2 */

                            if (
                                trimmed.startsWith(
                                    '## ',
                                )
                            ) {
                                return (
                                    <h2
                                        key={lineIndex}
                                        className="mb-2 mt-5 text-[15px] font-bold leading-6 text-foreground first:mt-0"
                                    >
                                        {renderInlineText(
                                            trimmed.slice(
                                                3,
                                            ),
                                        )}
                                    </h2>
                                );
                            }

                            /* H3 */

                            if (
                                trimmed.startsWith(
                                    '### ',
                                )
                            ) {
                                return (
                                    <h3
                                        key={lineIndex}
                                        className="mb-1.5 mt-4 text-[14px] font-bold leading-6 text-foreground"
                                    >
                                        {renderInlineText(
                                            trimmed.slice(
                                                4,
                                            ),
                                        )}
                                    </h3>
                                );
                            }

                            /* H4 */

                            if (
                                trimmed.startsWith(
                                    '#### ',
                                )
                            ) {
                                return (
                                    <h4
                                        key={lineIndex}
                                        className="mb-1 mt-3 text-[13px] font-bold text-foreground"
                                    >
                                        {renderInlineText(
                                            trimmed.slice(
                                                5,
                                            ),
                                        )}
                                    </h4>
                                );
                            }

                            /* Bullet */

                            if (
                                /^[-*]\s+/.test(
                                    trimmed,
                                )
                            ) {
                                return (
                                    <div
                                        key={lineIndex}
                                        className="flex gap-2 pl-1"
                                    >
                                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />

                                        <div className="min-w-0 flex-1">
                                            {renderInlineText(
                                                trimmed.replace(
                                                    /^[-*]\s+/,
                                                    '',
                                                ),
                                            )}
                                        </div>
                                    </div>
                                );
                            }

                            /* Numbered list */

                            const numbered =
                                trimmed.match(
                                    /^(\d+)\.\s+(.+)/,
                                );

                            if (numbered) {
                                return (
                                    <div
                                        key={lineIndex}
                                        className="flex gap-2 pl-1"
                                    >
                                        <span className="min-w-[20px] font-semibold text-primary">
                                            {
                                                numbered[1]
                                            }
                                            .
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            {renderInlineText(
                                                numbered[2],
                                            )}
                                        </div>
                                    </div>
                                );
                            }

                            /* Normal paragraph */

                            return (
                                <p
                                    key={lineIndex}
                                    className="min-h-[24px]"
                                >
                                    {renderInlineText(
                                        line,
                                    )}
                                </p>
                            );
                        })}
                    </div>
                );
            })}
        </div>
    );
}

/* ============================================================
   MAIN PAGE
============================================================ */

export default function AiChat() {
    const [messages, setMessages] =
        useState<Message[]>([]);

    const [input, setInput] = useState('');

    const [loading, setLoading] =
        useState(false);

    const [connected, setConnected] =
        useState(true);

    const [error, setError] =
        useState<string | null>(null);

    /*
     * ID of assistant message currently being animated.
     */
    const [animatingId, setAnimatingId] =
        useState<number | null>(null);

    const textareaRef =
        useRef<HTMLTextAreaElement>(null);

    const messagesEndRef =
        useRef<HTMLDivElement>(null);

    /* ========================================================
       AUTO SCROLL
    ======================================================== */

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth',
        });
    }, [messages, loading]);

    /* ========================================================
       TEXTAREA RESIZE
    ======================================================== */

    const resizeTextarea = () => {
        const textarea =
            textareaRef.current;

        if (!textarea) {
            return;
        }

        textarea.style.height = 'auto';

        textarea.style.height = `${Math.min(
            textarea.scrollHeight,
            160,
        )}px`;
    };

    /* ========================================================
       OLLAMA REQUEST
    ======================================================== */

    const callOllama = async (
        conversation: Message[],
    ): Promise<string> => {
        const controller =
            new AbortController();

        const timeout = window.setTimeout(() => {
            controller.abort();
        }, 120000);

        try {
            const response = await fetch(
                OLLAMA_API,
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json',

                        Accept:
                            'application/json',
                    },

                    signal:
                        controller.signal,

                    body: JSON.stringify({
                        model:
                            OLLAMA_MODEL,

                        messages:
                            conversation.map(
                                (message) => ({
                                    role:
                                        message.role,

                                    content:
                                        message.content,
                                }),
                            ),

                        /*
                         * Complete response comes first.
                         * UI then reveals it progressively.
                         */
                        stream: false,

                        /*
                         * Disable Qwen thinking
                         * for faster UI response.
                         */
                        think: false,

                        options: {
                            temperature: 0.4,
                        },
                    }),
                },
            );

            if (!response.ok) {
                throw new Error(
                    `Ollama returned ${response.status}`,
                );
            }

            const data =
                (await response.json()) as OllamaResponse;

            const content =
                data.message?.content ??
                data.content ??
                data.response ??
                '';

            if (!content.trim()) {
                throw new Error(
                    'Ollama returned an empty response.',
                );
            }

            setConnected(true);

            return content;
        } finally {
            window.clearTimeout(timeout);
        }
    };

    /* ========================================================
       STREAM RESPONSE IN UI
       
       ChatGPT-like visual effect:
       - paragraph/line appears progressively
       - not the whole response at once
    ======================================================== */

    const animateResponse = async (
        messageId: number,
        fullContent: string,
    ) => {
        setAnimatingId(messageId);

        /*
         * Split response into small visual chunks.
         * This gives a natural streaming effect.
         */
        const chunks =
            fullContent.match(
                /.*?(?:\n|$)/g,
            )?.filter(Boolean) ?? [
                fullContent,
            ];

        let visible = '';

        for (const chunk of chunks) {
            /*
             * Reveal each line character by character.
             */
            for (
                let i = 0;
                i < chunk.length;
                i++
            ) {
                visible += chunk[i];

                setMessages(
                    (previous) =>
                        previous.map(
                            (message) =>
                                message.id ===
                                    messageId
                                    ? {
                                        ...message,
                                        content:
                                            visible,
                                    }
                                    : message,
                        ),
                );

                /*
                 * Speed:
                 * normal chars = 7ms
                 * punctuation = slightly slower
                 */
                const character =
                    chunk[i];

                const delay =
                    '.!?'.includes(
                        character,
                    )
                        ? 35
                        : character === ' '
                            ? 2
                            : 7;

                await new Promise(
                    (resolve) =>
                        window.setTimeout(
                            resolve,
                            delay,
                        ),
                );
            }

            /*
             * Small pause between lines.
             * This creates the "one by one" feel.
             */
            await new Promise(
                (resolve) =>
                    window.setTimeout(
                        resolve,
                        45,
                    ),
            );
        }

        setAnimatingId(null);
    };

    /* ========================================================
       SEND MESSAGE
    ======================================================== */

    const sendMessage = async (
        suggestion?: string,
    ) => {
        const text = (
            suggestion ?? input
        ).trim();

        if (!text || loading) {
            return;
        }

        setInput('');

        setError(null);

        if (textareaRef.current) {
            textareaRef.current.style.height =
                'auto';
        }

        const userMessage: Message = {
            id: Date.now(),
            role: 'user',
            content: text,
        };

        const conversation = [
            ...messages,
            userMessage,
        ];

        setMessages(conversation);

        setLoading(true);

        try {
            /*
             * Get complete response from Ollama.
             */
            const content =
                await callOllama(
                    conversation,
                );

            const assistantId =
                Date.now() + 1;

            /*
             * Insert empty assistant message.
             * Animation fills it progressively.
             */
            setMessages((previous) => [
                ...previous,
                {
                    id: assistantId,
                    role: 'assistant',
                    content: '',
                },
            ]);

            setLoading(false);

            /*
             * Animate response.
             */
            await animateResponse(
                assistantId,
                content,
            );
        } catch (requestError) {
            console.error(
                'Ollama error:',
                requestError,
            );

            setConnected(false);

            let message =
                'Unable to connect to Ollama.';

            if (
                requestError instanceof
                DOMException &&
                requestError.name ===
                'AbortError'
            ) {
                message =
                    'Ollama took too long to respond. Please try again.';
            } else if (
                requestError instanceof
                TypeError
            ) {
                message =
                    'Browser could not connect to Ollama. Check that Ollama is running and allows browser requests.';
            }

            setError(message);

            setLoading(false);
        }
    };

    /* ========================================================
       SUBMIT
    ======================================================== */

    const handleSubmit = (
        event: FormEvent,
    ) => {
        event.preventDefault();

        void sendMessage();
    };

    /* ========================================================
       KEYBOARD
    ======================================================== */

    const handleKeyDown = (
        event: KeyboardEvent<HTMLTextAreaElement>,
    ) => {
        if (
            event.key === 'Enter' &&
            !event.shiftKey
        ) {
            event.preventDefault();

            void sendMessage();
        }
    };

    /* ========================================================
       NEW CHAT
    ======================================================== */

    const newChat = () => {
        if (loading) {
            return;
        }

        setMessages([]);

        setInput('');

        setError(null);

        setAnimatingId(null);

        if (textareaRef.current) {
            textareaRef.current.style.height =
                'auto';
        }
    };

    /* ========================================================
       REGENERATE
    ======================================================== */

    const regenerate = async (
        assistantId: number,
    ) => {
        if (loading) {
            return;
        }

        const assistantIndex =
            messages.findIndex(
                (message) =>
                    message.id ===
                    assistantId,
            );

        if (assistantIndex <= 0) {
            return;
        }

        const previousConversation =
            messages.slice(
                0,
                assistantIndex,
            );

        setMessages(
            previousConversation,
        );

        setError(null);

        setLoading(true);

        try {
            const content =
                await callOllama(
                    previousConversation,
                );

            const newAssistantId =
                Date.now();

            setMessages([
                ...previousConversation,
                {
                    id: newAssistantId,
                    role: 'assistant',
                    content: '',
                },
            ]);

            setLoading(false);

            await animateResponse(
                newAssistantId,
                content,
            );
        } catch (requestError) {
            console.error(
                'Regenerate error:',
                requestError,
            );

            setConnected(false);

            setError(
                'Unable to regenerate the response.',
            );

            setLoading(false);
        }
    };

    /* ========================================================
       COPY RESPONSE
    ======================================================== */

    const copyResponse = async (
        content: string,
    ) => {
        try {
            await navigator.clipboard.writeText(
                content,
            );
        } catch (error) {
            console.error(
                'Copy failed:',
                error,
            );
        }
    };

    /* ========================================================
       RENDER
    ======================================================== */

    return (
        <AppLayout>
            <Head title="AI Chat" />

            <div className="flex h-[calc(100vh-7rem)] min-h-[620px] flex-col overflow-hidden rounded-2xl border border-sidebar-border/70 bg-background shadow-sm">

                {/* =================================================
                    HEADER
                ================================================== */}

                <div className="flex shrink-0 items-center justify-between border-b border-sidebar-border/70 bg-background px-5 py-3.5">

                    <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Sparkles className="h-[18px] w-[18px]" />
                        </div>

                        <div>
                            <div className="flex items-center gap-2">

                                <h1 className="text-sm font-semibold text-foreground">
                                    AI Assistant
                                </h1>

                                <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-primary">
                                    QWEN 3 · 0.6B
                                </span>

                            </div>

                            <div className="mt-0.5 flex items-center gap-1.5">

                                {connected ? (
                                    <Wifi className="h-3 w-3 text-emerald-500" />
                                ) : (
                                    <WifiOff className="h-3 w-3 text-red-500" />
                                )}

                                <span className="text-[11px] text-muted-foreground">
                                    {connected
                                        ? 'Ollama connected · Local AI'
                                        : 'Ollama disconnected'}
                                </span>

                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={newChat}
                        disabled={
                            messages.length === 0 ||
                            loading
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sidebar-border/70 bg-background px-3 py-1.5 text-xs font-medium text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <Plus className="h-3.5 w-3.5" />
                        New chat
                    </button>
                </div>

                {/* =================================================
                    CHAT BODY
                ================================================== */}

                <div className="min-h-0 flex-1 overflow-y-auto bg-background">

                    {messages.length === 0 ? (

                        /* ===============================
                           EMPTY STATE
                        =============================== */

                        <div className="flex min-h-full items-center justify-center px-5 py-8">

                            <div className="w-full max-w-3xl">

                                <div className="mb-8 text-center">

                                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <Sparkles className="h-6 w-6" />
                                    </div>

                                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                                        How can I help?
                                    </h2>

                                    <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                                        Ask questions, write
                                        code, debug problems
                                        or learn something
                                        new with your local
                                        AI assistant.
                                    </p>

                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">

                                    {suggestions.map(
                                        (
                                            suggestion,
                                        ) => {
                                            const Icon =
                                                suggestion.icon;

                                            return (
                                                <button
                                                    key={
                                                        suggestion.title
                                                    }
                                                    type="button"
                                                    onClick={() =>
                                                        void sendMessage(
                                                            suggestion.description,
                                                        )
                                                    }
                                                    disabled={
                                                        loading
                                                    }
                                                    className="group rounded-xl border border-sidebar-border/70 bg-card p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                        <Icon className="h-4 w-4" />
                                                    </div>

                                                    <div className="text-sm font-semibold text-foreground">
                                                        {
                                                            suggestion.title
                                                        }
                                                    </div>

                                                    <div className="mt-1 text-xs leading-5 text-muted-foreground">
                                                        {
                                                            suggestion.description
                                                        }
                                                    </div>

                                                    <div className="mt-3 flex items-center gap-1 text-[11px] font-medium text-primary opacity-0 transition group-hover:opacity-100">
                                                        Try it
                                                        <ArrowUp className="h-3 w-3 rotate-45" />
                                                    </div>
                                                </button>
                                            );
                                        },
                                    )}

                                </div>

                                <div className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    Your conversations stay local through Ollama
                                </div>

                            </div>
                        </div>

                    ) : (

                        /* ===============================
                           MESSAGES
                        =============================== */

                        <div className="mx-auto w-full max-w-4xl px-5 py-6">

                            <div className="space-y-7">

                                {messages.map(
                                    (message) => {
                                        const isUser =
                                            message.role ===
                                            'user';

                                        return (
                                            <div
                                                key={
                                                    message.id
                                                }
                                                className={
                                                    isUser
                                                        ? 'flex justify-end'
                                                        : 'flex justify-start'
                                                }
                                            >

                                                {isUser ? (

                                                    /* USER */

                                                    <div className="max-w-[78%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground shadow-sm">
                                                        {
                                                            message.content
                                                        }
                                                    </div>

                                                ) : (

                                                    /* ASSISTANT */

                                                    <div className="flex w-full gap-3">

                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                            <Sparkles className="h-4 w-4" />
                                                        </div>

                                                        <div className="min-w-0 max-w-[88%] pt-0.5">

                                                            <div className="mb-1.5 text-[11px] font-semibold text-foreground">
                                                                Qwen AI
                                                            </div>

                                                            {message.content ? (
                                                                <AssistantContent
                                                                    content={
                                                                        message.content
                                                                    }
                                                                />
                                                            ) : animatingId ===
                                                                message.id ? (
                                                                <div className="flex items-center gap-1.5 py-1">
                                                                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:-300ms]" />
                                                                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:-150ms]" />
                                                                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60" />
                                                                </div>
                                                            ) : null}

                                                            {/* ACTIONS */}

                                                            {message.content &&
                                                                animatingId !==
                                                                message.id && (
                                                                    <div className="mt-3 flex items-center gap-0.5">

                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                void copyResponse(
                                                                                    message.content,
                                                                                )
                                                                            }
                                                                            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] text-muted-foreground transition hover:bg-muted hover:text-foreground"
                                                                        >
                                                                            <Copy className="h-3.5 w-3.5" />
                                                                            Copy
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            onClick={() =>
                                                                                void regenerate(
                                                                                    message.id,
                                                                                )
                                                                            }
                                                                            disabled={
                                                                                loading
                                                                            }
                                                                            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-40"
                                                                        >
                                                                            <RefreshCw className="h-3.5 w-3.5" />
                                                                            Regenerate
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                                                                            title="Good response"
                                                                        >
                                                                            <ThumbsUp className="h-3.5 w-3.5" />
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                                                                            title="Bad response"
                                                                        >
                                                                            <ThumbsDown className="h-3.5 w-3.5" />
                                                                        </button>

                                                                    </div>
                                                                )}

                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    },
                                )}

                                {/* =================================================
                                    THINKING
                                ================================================== */}

                                {loading && (
                                    <div className="flex gap-3">

                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Sparkles className="h-4 w-4" />
                                        </div>

                                        <div className="pt-0.5">

                                            <div className="mb-2 text-[11px] font-semibold text-foreground">
                                                Qwen AI
                                            </div>

                                            <div className="flex items-center gap-1.5">

                                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:-300ms]" />

                                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60 [animation-delay:-150ms]" />

                                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary/60" />

                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* ERROR */}

                                {error && (
                                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">

                                        <div className="text-xs font-semibold text-red-600">
                                            Ollama connection error
                                        </div>

                                        <div className="mt-1 text-xs leading-5 text-red-500">
                                            {error}
                                        </div>

                                        <div className="mt-2 text-[10px] text-red-400">
                                            Endpoint:
                                            {' '}
                                            {OLLAMA_API}
                                        </div>

                                    </div>
                                )}

                                <div ref={messagesEndRef} />

                            </div>
                        </div>
                    )}
                </div>

                {/* =================================================
                    INPUT
                ================================================== */}

                <div className="shrink-0 border-t border-sidebar-border/70 bg-background px-5 py-3.5">

                    <form
                        onSubmit={
                            handleSubmit
                        }
                        className="mx-auto max-w-4xl"
                    >

                        <div className="relative rounded-xl border border-sidebar-border/70 bg-card shadow-sm transition focus-within:border-primary/40 focus-within:ring-2 focus-within:ring-primary/10">

                            <textarea
                                ref={
                                    textareaRef
                                }
                                value={input}
                                onChange={(
                                    event,
                                ) => {
                                    setInput(
                                        event
                                            .target
                                            .value,
                                    );

                                    resizeTextarea();
                                }}
                                onKeyDown={
                                    handleKeyDown
                                }
                                disabled={
                                    loading
                                }
                                rows={1}
                                placeholder="Ask your local AI anything..."
                                className="block min-h-[50px] max-h-[160px] w-full resize-none bg-transparent px-4 py-3.5 pr-14 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
                            />

                            <button
                                type="submit"
                                disabled={
                                    !input.trim() ||
                                    loading
                                }
                                className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
                                aria-label="Send message"
                            >
                                {loading ? (
                                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                ) : (
                                    <Send className="h-3.5 w-3.5" />
                                )}
                            </button>

                        </div>

                        <div className="mt-1.5 flex items-center justify-between px-1">

                            <span className="text-[10px] text-muted-foreground">
                                Enter to send · Shift + Enter for new line
                            </span>

                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Local · Private
                            </div>

                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
