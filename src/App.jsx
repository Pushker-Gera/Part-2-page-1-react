import React from 'react'
import Container1 from './components/Container1'
import Container2 from './components/Container2'
import { ContainerData } from './components/ContainerData'
const App = () => {
  return (
    <div>
    <header>
        <Container1/>
    </header>
    <section>
        {ContainerData.map((card, i) => {
          return <div key={i}>
            <Container2 heading={card.heading} para_1={card.para_1} para_2={card.para_2} />
          </div>
        })}
    </section>
    </div>

  )
}

export default App