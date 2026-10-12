import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessagesSquare, X, CircuitBoard } from "lucide-react";
import { toast } from "sonner";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";

const transport = new DefaultChatTransport({ api: "/api/chat" });

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const { messages, sendMessage, status, stop } = useChat({
    transport,
    onError: (e) => {
      const m = e.message || "";
      toast.error(m.includes("429") ? "Too many messages — please wait a moment." : m.includes("402") ? "Assistant is temporarily unavailable." : "Couldn't reach the assistant. Please try again.");
    },
  });
  const busy = status === "submitted" || status === "streaming";

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-3 md:bottom-6">
      {open && (
        <div className="flex h-[min(560px,72vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary"><CircuitBoard className="size-4" /></span>
              <div><p className="text-sm font-semibold">Madlab Assistant</p><p className="text-xs text-muted-foreground">Ask about products, prices & services</p></div>
            </div>
            <button aria-label="Close chat" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
          </div>
          <Conversation className="flex-1">
            <ConversationContent>
              {messages.length === 0 ? (
                <ConversationEmptyState title="Assalamu alaikum! 👋" description="Ask me anything about Madlab products, pricing, or how to reach us." />
              ) : (
                messages.map((m) => (
                  <Message key={m.id} from={m.role}>
                    <MessageContent>
                      {m.parts.map((p, i) => (p.type === "text" ? (m.role === "assistant" ? <MessageResponse key={i}>{p.text}</MessageResponse> : <span key={i}>{p.text}</span>) : null))}
                    </MessageContent>
                  </Message>
                ))
              )}
              {status === "submitted" && <p className="text-xs text-muted-foreground">Madlab is typing…</p>}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>
          <div className="border-t border-border p-3">
            <PromptInput
              onSubmit={(msg) => {
                const t = msg.text?.trim();
                if (!t || busy) return;
                sendMessage({ text: t });
                setText("");
              }}
            >
              <PromptInputTextarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question…" />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit status={status} onStop={stop} disabled={!busy && !text.trim()} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}
      <button
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        onClick={() => setOpen((v) => !v)}
        className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
      >
        {open ? <X className="size-5" /> : <MessagesSquare className="size-5" />}
      </button>
    </div>
  );
}
