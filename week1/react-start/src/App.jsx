import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Message from './components/message'
import { Greet } from './components/propspass'
import { UserCard } from './components/userCard'
import { ParentCard } from './components/parentCard'
import { State } from './basicHooks/state'
function App() {
  const name="rijan shrestha";
  return (
    <>
      <h1>
        hello there {name}
      </h1>
        <Message />
        <Greet name1='rijan'/>
        <UserCard name={"Rijan Shrestha"} age={"20"}/>
        <UserCard name={"lional messi"} age={"22"}/>
        <ParentCard name={"parent1"} age={"45"} childName={"child1"}/>
        <ParentCard name={"parent2"} age={"50"} childName={"child2"}/>
        <State/>
    </>
  )
}

export default App
