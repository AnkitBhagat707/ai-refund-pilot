interface MessageBubbleProps {
  role: "user" | "assistant";
  message: string;
}

export default function MessageBubble({
  role,
  message,
}: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] rounded-xl px-4 py-3 shadow ${
          isUser
            ? "bg-blue-600 text-white"
            : "border bg-gray-100 text-black"
        }`}
      >
        <p className="whitespace-pre-wrap text-base leading-7">
          {message}
        </p>
      </div>
    </div>
  );
}