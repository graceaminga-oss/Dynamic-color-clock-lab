import './App.css'
import { format } from 'date-fns'

function App() {

  return (
    <div className="container">

      <div className="clock-card">

        <h1> Color Clock</h1>

        <p className="time">
          {format(new Date(), 'EEEE, MMMM dd yyyy HH:mm:ss')}
        </p>

      </div>

    </div>
  )
}

export default App