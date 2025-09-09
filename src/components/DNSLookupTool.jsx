import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { TerminalOutput } from "./TerminalOutput";
import { Search, Globe } from "lucide-react";

const recordTypes = [
  { value: "A", label: "A - IPv4 Address" },
  { value: "AAAA", label: "AAAA - IPv6 Address" },
  { value: "CNAME", label: "CNAME - Canonical Name" },
  { value: "MX", label: "MX - Mail Exchange" },
  { value: "NS", label: "NS - Name Server" },
  { value: "TXT", label: "TXT - Text Record" },
  { value: "SOA", label: "SOA - Start of Authority" },
  { value: "PTR", label: "PTR - Pointer Record" },
];

export function DNSLookupTool() {
  const [domain, setDomain] = useState("");
  const [recordType, setRecordType] = useState("A");
  const [output, setOutput] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateMockDNSResponse = (domain, type) => {
    const responses = {
      A: [
        `${domain}.		300	IN	A	93.184.216.34`,
        `${domain}.		300	IN	A	93.184.216.35`,
      ],
      AAAA: [
        `${domain}.		300	IN	AAAA	2606:2800:220:1:248:1893:25c8:1946`,
      ],
      CNAME: [
        `${domain}.		300	IN	CNAME	${domain}.edgekey.net.`,
      ],
      MX: [
        `${domain}.		3600	IN	MX	10 mail.${domain}.`,
        `${domain}.		3600	IN	MX	20 mail2.${domain}.`,
      ],
      NS: [
        `${domain}.		86400	IN	NS	ns1.${domain}.`,
        `${domain}.		86400	IN	NS	ns2.${domain}.`,
      ],
      TXT: [
        `${domain}.		300	IN	TXT	"v=spf1 include:_spf.${domain} ~all"`,
        `${domain}.		300	IN	TXT	"google-site-verification=abcdef123456"`,
      ],
      SOA: [
        `${domain}.		86400	IN	SOA	ns1.${domain}. admin.${domain}. 2023090901 3600 1800 1209600 86400`,
      ],
      PTR: [
        `34.216.184.93.in-addr.arpa. 300 IN PTR ${domain}.`,
      ],
    };

    return responses[type] || [`No ${type} records found for ${domain}.`];
  };

  const performLookup = async () => {
    if (!domain) return;

    setIsLoading(true);
    setOutput([]);

    const lines = [
      `Server:		8.8.8.8`,
      `Address:	8.8.8.8#53`,
      ``,
      `Non-authoritative answer:`,
    ];

    // Simulate DNS query delay
    for (let i = 0; i < lines.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setOutput(prev => [...prev, lines[i]]);
    }

    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate mock DNS response
    const dnsRecords = generateMockDNSResponse(domain, recordType);
    for (const record of dnsRecords) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setOutput(prev => [...prev, record]);
    }

    await new Promise(resolve => setTimeout(resolve, 200));
    setOutput(prev => [...prev, "", `Authoritative answers can be found from:`]);

    setIsLoading(false);
  };

  const clearOutput = () => {
    setOutput([]);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Globe className="h-5 w-5" />
          <span>DNS Lookup - Domain Name Resolution</span>
        </CardTitle>
        <CardDescription>
          Query DNS records for domain names and IP addresses
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="domain">Domain Name</Label>
            <Input
              id="domain"
              placeholder="example.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="record-type">Record Type</Label>
            <Select value={recordType} onValueChange={setRecordType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {recordTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex space-x-2">
          <Button 
            onClick={performLookup} 
            disabled={!domain || isLoading}
            className="flex items-center space-x-2"
          >
            <Search className="h-4 w-4" />
            <span>Lookup DNS</span>
          </Button>
          <Button variant="outline" onClick={clearOutput}>
            Clear Output
          </Button>
        </div>

        <TerminalOutput output={output} isLoading={isLoading} />

        <div className="text-sm text-muted-foreground">
          <p>Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), NS (nameserver), TXT (text)</p>
        </div>
      </CardContent>
    </Card>
  );
}