"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Video, MessageSquare, RotateCcw, History } from "lucide-react";

interface ChatHistory {
  id: string;
  preview: string;
  timestamp: Date;
}

interface ChatHeaderProps {
  videoMode: boolean;
  onToggleVideoMode: () => void;
  onNewChat: () => void;
  chatHistory: ChatHistory[];
  onSelectChat: (id: string) => void;
}

export function ChatHeader({
  videoMode,
  onToggleVideoMode,
  onNewChat,
  chatHistory,
  onSelectChat,
}: ChatHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border bg-background">
      <h1 className="text-xl md:text-2xl font-bold text-primary">omegslop</h1>

      <div className="flex items-center gap-2">
        {/* Chat History Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1.5">
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            {chatHistory.length === 0 ? (
              <DropdownMenuItem disabled>No chat history</DropdownMenuItem>
            ) : (
              chatHistory.map((chat) => (
                <DropdownMenuItem
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className="flex flex-col items-start gap-1"
                >
                  <span className="text-sm truncate w-full">{chat.preview}</span>
                  <span className="text-xs text-muted-foreground">
                    {chat.timestamp.toLocaleTimeString()}
                  </span>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* New Chat Button */}
        <Button variant="outline" size="sm" onClick={onNewChat} className="gap-1.5">
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">New Chat</span>
        </Button>

        {/* Video Mode Toggle */}
        <Button
          variant={videoMode ? "default" : "outline"}
          size="sm"
          onClick={onToggleVideoMode}
          className="gap-1.5"
        >
          {videoMode ? (
            <Video className="w-4 h-4" />
          ) : (
            <MessageSquare className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {videoMode ? "Video Mode" : "Text Mode"}
          </span>
        </Button>
      </div>
    </header>
  );
}
