import React, { createContext, useContext, useState } from "react";

interface TabsContextValue {
  active: string;
  setActive: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function Tabs({ defaultValue, children }: { defaultValue: string; children: React.ReactNode }) {
  const [active, setActive] = useState<string>(defaultValue);
  return <TabsContext.Provider value={{ active, setActive }}>{children}</TabsContext.Provider>;
}

function TabList({ children }: { children: React.ReactNode }) {
  return (
    <div role="tablist" style={{ display: "flex", gap: 8, borderBottom: "1px solid #ddd", paddingBottom: 8 }}>
      {children}
    </div>
  );
}

function Tab({ value, children }: { value: string; children: React.ReactNode }) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("Tab must be used within Tabs");
  const selected = ctx.active === value;
  return (
    <button
      role="tab"
      aria-selected={selected}
      onClick={() => ctx.setActive(value)}
      style={{
        padding: "8px 16px",
        fontWeight: selected ? 700 : 400,
        background: selected ? "#111" : "#f3f4f6",
        color: selected ? "#fff" : "#111",
        border: "none",
        borderRadius: 6,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function TabPanel({ value, children }: { value: string; children: React.ReactNode }) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error("TabPanel must be used within Tabs");
  return ctx.active === value ? <div role="tabpanel" style={{ padding: "16px 0" }}>{children}</div> : null;
}

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 700, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>React Compound UI Component Kit</h1>
      <Tabs defaultValue="architecture">
        <TabList>
          <Tab value="architecture">Architecture</Tab>
          <Tab value="performance">Performance</Tab>
          <Tab value="accessibility">Accessibility</Tab>
        </TabList>
        <TabPanel value="architecture">Shares state implicitly via typed React Context without prop drilling.</TabPanel>
        <TabPanel value="performance">Renders only the active panel while keeping component APIs declarative.</TabPanel>
        <TabPanel value="accessibility">Includes semantic ARIA tablist, tab, and tabpanel roles out of the box.</TabPanel>
      </Tabs>
    </div>
  );
}
