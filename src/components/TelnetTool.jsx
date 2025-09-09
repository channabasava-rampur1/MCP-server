import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { TerminalOutput } from "./TerminalOutput";
import { Wifi, WifiOff } from "lucide-react";

export function TelnetTool() {
  const [host, setHost] = useState("");
  const [port, setPort] = useState("");
  const [output, setOutput] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const simulateConnection = async () => {
    if (!host || !port) return;

    setIsLoading(true);
    setOutput([]);

    const lines = [
      `Trying ${host}...`,
      `Connected to ${host}.`,
      `Escape character is '^]'.`,
    ];

    // Simulate network delay and output
    for (let i = 0; i < lines.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));
      setOutput(prev => [...prev, lines[i]]);
    }

    // Simulate connection result based on common ports
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const commonPorts = [22, 23, 25, 53, 80, 110, 143, 443, 993, 995];
    const portNum = parseInt(port);
    const isOpen = commonPorts.includes(portNum) || Math.random() > 0.3;

    if (isOpen) {
      setOutput(prev => [...prev, `Connection to ${host} ${port} port [tcp/*] succeeded!`]);
    } else {
      setOutput(prev => [...prev, `telnet: Unable to connect to remote host: Connection refused`]);
    }

    setIsLoading(false);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Wifi className="h-5 w-5" />
          <span>Telnet - Port Connectivity Test</span>
        </CardTitle>
        <CardDescription>
          Test if a specific port is open on a remote host
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="host">Host / IP Address</Label>
            <Input
              id="host"
              placeholder="example.com or 192.168.1.1"
              value={host}
              onChange={(e) => setHost(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="port">Port</Label>
            <Input
              id="port"
              placeholder="80"
              value={port}
              onChange={(e) => setPort(e.target.value)}
              type="number"
              min="1"
              max="65535"
            />
          </div>
        </div>

        <div className="flex space-x-2">
          <Button 
            onClick={simulateConnection} 
            disabled={!host || !port || isLoading}
            className="flex items-center space-x-2"
          >
            {isLoading ? <WifiOff className="h-4 w-4" /> : <Wifi className="h-4 w-4" />}
            <span>Test Connection</span>
          </Button>
          <Button variant="outline" onClick={clearOutput}>
            Clear Output
          </Button>
        </div>

        <TerminalOutput output={output} isLoading={isLoading} />

        <div className="text-sm text-muted-foreground">
          <p>Common ports: 22 (SSH), 23 (Telnet), 25 (SMTP), 53 (DNS), 80 (HTTP), 443 (HTTPS)</p>
        </div>
      </CardContent>
    </Card>
  );
}