import React, { Suspense, useState } from "react";

import demos from "./data/demos";
import importDemos from "./utils/importDemo";
const App = () => {
  const [selectedDemo, setSelectedDemo] = useState(null);

  const loadData = async (file) => {
    const Demo = await importDemos(file);
    return <Demo />;
  };
  const selectDemo = async (file) => {
    const DemoComponent = await loadData(file);
    setSelectedDemo(DemoComponent);
  };
  return (
    <div>
      <div>
        <h1>React Lazy load explained</h1>

        <div>
          {demos.map((demo) => (
            <button onClick={() => selectDemo(demo.file)} key={demo.id}>
              {demo.name}
            </button>
          ))}

          <button
            onClick={() => setSelectedDemo(null)}
            style={{
              backgroundColor: "red",
              color: "white",
              marginLeft: "5px",
              border: "0px",
              padding: "4px",
            }}
          >
            Clear Page
          </button>
        </div>

        <div>
          <Suspense fallback={<h1>Loading Components</h1>}>
            {selectedDemo}
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default App;
