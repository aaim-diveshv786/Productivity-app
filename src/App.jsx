import './App.css'
import Header from './components/Header'
import Input from './components/Input'
import Todo from './components/Todo'
import ThemeWrapper from './components/theme/ThemeWrapper'

function App() {

  return (
  <>
    <ThemeWrapper>
    <Header/>
    <Input/>
    <Todo/>

    </ThemeWrapper>
  </>
    
  )
}

export default App
