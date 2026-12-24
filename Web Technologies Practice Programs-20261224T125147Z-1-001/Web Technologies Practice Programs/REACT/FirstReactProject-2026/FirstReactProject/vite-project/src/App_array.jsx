import Hello from './Components/Hello.jsx'

function App() {
  
const SeatNumbers=[1,3,5]
  return (
    <div className="App">
        <Hello name="Sindhu" Message="Hello" SeatNum={SeatNumbers}/>
    </div>
  )
}

export default App
