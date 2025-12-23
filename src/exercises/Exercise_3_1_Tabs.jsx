import { createContext, useContext, useState } from "react";
import "../styles/pinkTheme.css";

const TabsContext = createContext();

export default function Exercise_3_1_Tabs() {
  return (
    <Tabs defaultIndex={0}>
      <Tabs.Tab index={0}>React</Tabs.Tab>
      <Tabs.Tab index={1}>Redux</Tabs.Tab>
      <Tabs.Panel index={0}>React is a library</Tabs.Panel>
      <Tabs.Panel index={1}>Redux is a store</Tabs.Panel>
    </Tabs>
  );
}

function Tabs({ children, defaultIndex }) {
  const [active, setActive] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      <div className="card">{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.Tab = function Tab({ index, children }) {
  const { setActive } = useContext(TabsContext);
  return <button onClick={() => setActive(index)}>{children}</button>;
};

Tabs.Panel = function Panel({ index, children }) {
  const { active } = useContext(TabsContext);
  return active === index ? <p>{children}</p> : null;
};
