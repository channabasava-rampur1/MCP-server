import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { TelnetTool } from "./components/TelnetTool";
import { DNSLookupTool } from "./components/DNSLookupTool";
import { Terminal, Network } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="flex items-center justify-center space-x-3">
            <Terminal className="h-8 w-8" />
            <span>Network Utility MCP Server</span>
          </h1>
          <p className="text-muted-foreground">
            Classic network diagnostic tools for connectivity testing and DNS resolution
          </p>
        </div>

        <Tabs defaultValue="telnet" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="telnet" className="flex items-center space-x-2">
              <Network className="h-4 w-4" />
              <span>Telnet</span>
            </TabsTrigger>
            <TabsTrigger value="dns" className="flex items-center space-x-2">
              <Terminal className="h-4 w-4" />
              <span>DNS Lookup</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="telnet" className="mt-6">
            <TelnetTool />
          </TabsContent>

          <TabsContent value="dns" className="mt-6">
            <DNSLookupTool />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}