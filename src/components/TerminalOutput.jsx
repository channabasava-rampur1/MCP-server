import { ScrollArea } from "./ui/scroll-area";

export function TerminalOutput({ output, isLoading }) {
  return (
    <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm min-h-[300px]">
      <ScrollArea className="h-[280px]">
        <div className="space-y-1">
          {output.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center space-x-1">
              <span>Running...</span>
              <div className="animate-pulse">_</div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}