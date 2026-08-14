import Card from "./components/Card";
import { useState } from "react";
import "./App.css";
import Context from "./components/Context";

const App = () => {
  const [count, setcount] = useState(0);
  return (
    <>
      <Context.Provider value={{count , setcount}}>
        <h1 className="state-content">{count}</h1>
        <div className="container">
          <Card name="Dhiva" email="dhiva123@gmail.com" />
          <Card name="Alex" email="alex@gmail.com" />
          <Card name="David" email="david@gmail.com" />
        </div>
      </Context.Provider>
    </>
  );
};

export default App;
