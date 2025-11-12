import React from "react";
import "./App.css";
import GreetingForm from "./components/Greeting_form";
import Counter from "./components/Counter";
import UserCard from "./components/user_card";

function App() {
  return (
    <div className="container">
      <h1>Introduction to React.js</h1>
      <p>Understanding props, state, and event handling in React</p>

      <section>
        <h2>Greeting Form (State & Forms)</h2>
        <GreetingForm />
      </section>

      <section>
        <h2>Counter (useState & Events)</h2>
        <Counter />
      </section>

      <section>
        <h2>User Card (Props)</h2>
        <UserCard name="Angel" course="Bsc IT" email="angela@gmail.com" address= "Entebbe" contact= "+25675149873"/>
        <UserCard name="Aisha" course="Diploma in CS" email="aisha@gmail.com" address= "Mukono" contact= "+25678495310"/>
      </section>
    </div>
  );
}

export default App;
