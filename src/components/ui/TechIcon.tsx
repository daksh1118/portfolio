import React from 'react';
import {
  BarChart3,
  Binary,
  Blocks,
  Braces,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Layout,
  MonitorSmartphone,
  ScanText,
  Server,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

export function TechIcon({
  iconKey,
  className = 'w-5 h-5'
}: {
  iconKey: string;
  className?: string;
}) {
  const map: Record<string, React.ReactElement> = {
    java: <Code2 className={className} />,
    python: <Terminal className={className} />,
    javascript: <Braces className={className} />,
    typescript: <FileCode2 className={className} />,
    c: <Binary className={className} />,
    html5: <Globe className={className} />,
    css3: <Layout className={className} />,
    react: <Blocks className={className} />,
    responsive: <MonitorSmartphone className={className} />,
    vite: <Zap className={className} />,
    fastapi: <Server className={className} />,
    api: <Layers className={className} />,
    firebase: <Flame className={className} />,
    sql: <Database className={className} />,
    mongodb: <Database className={className} />,
    firestore: <Flame className={className} />,
    ml: <Brain className={className} />,
    genai: <Sparkles className={className} />,
    rl: <Cpu className={className} />,
    ocr: <ScanText className={className} />,
    powerbi: <BarChart3 className={className} />,
    tableau: <BarChart3 className={className} />,
    chart: <BarChart3 className={className} />,
    cloud: <Cloud className={className} />,
    git: <GitBranch className={className} />,
    github: <GitBranch className={className} />,
    terminal: <Terminal className={className} />,
    sparkles: <Sparkles className={className} />
  };

  return map[iconKey] || <Code2 className={className} />;
}
