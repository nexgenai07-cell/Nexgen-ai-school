/**
 * Typing indicator view.
 */

import { DotLottieReact } from '@lottiefiles/dotlottie-react';

// Same palette as ChatCompact / ChatArea / PromptCards / MessageBubble — keep these in sync.

export default function TypingIndicator() {
  return (
    <div
      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl w-fit border bg-[#ffffff]! [border-color:rgba(15,_23,_42,_0.08)]! [box-shadow:0_2px_8px_-4px_rgba(15,23,42,0.08)]!"
      
    >
      <div
        className="rounded-full flex items-center justify-center shrink-0 [background:linear-gradient(135deg,_#6366f11f,_#06b6d41f)]!"
        
      >
        <DotLottieReact
          src="/animations/Live chatbot.lottie"
          loop
          autoplay
          
          className="sm:w-[48px] sm:h-[48px] md:w-[56px] md:h-[56px] [width:40px]! [height:40px]!"
        />
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <DotLottieReact
          src="/animations/Chatbot typing.lottie"
          loop
          autoplay
          
          className="sm:w-[40px] sm:h-[40px] md:w-[48px] md:h-[48px] [width:32px]! [height:32px]!"
        />
        <span className="text-[10px] sm:text-[11px] tracking-wide text-gray-500 whitespace-nowrap">
          Scholar is typing…
        </span>
      </div>
    </div>
  );
}