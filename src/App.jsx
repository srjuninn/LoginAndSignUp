import '@styles/App.scss'
import axios from 'axios'
import { useState } from 'react'

function App() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(null)

  const login = async() =>{
    try {
      // batendo na url do back e esperando uma resposta antes de continuar o codigo
      const answer = await axios.post('http://localhost:3000/login', {
        email, password
      })

      const token = answer.data.token
      localStorage.setItem('token', token)
      alert('Conseguimos entrar em você!!!!')

    } catch (error) {
      alert('não conseguimos entrar em você')
    }
  }

  const searchUser = async() => {
    const token = localStorage.getItem('token')
    try {
      const answer = await axios.get('http://localhost:3000/perfil',{
        headers:{
          Authorization: `Bearer ${token}`
        }
      })
      setUser(answer.data.user)
      alert('peguei legal')
    } catch (error) {
      alert('não peguei legal')
    }
  }

  const logout = async () => {
    try {
      localStorage.removeItem('token')
      setUser(null)
      alert('nu, pegui sem querer')
    } catch (error) {
      alert('você não pode sair, sua mãe não deixa')
    }
  }

  return (
    <>
      <h1>Oh Neymar!</h1>
      <h1>Login</h1>
      <form action="">
        <label>
          <legend>Email</legend>
          <input 
            type="text" 
            placeholder='informe seu email' 
            required 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
          
          />
        </label>
        <label>
          <legend>Password</legend>
          <input 
            type="password" 
            placeholder='informe sua senha' 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="button" onClick={login}>Entrar</button>
        <button id='buscar' type="button" onClick={searchUser}>Buscar</button>
        <button id='logout' type="button" onClick={logout}>Sair</button>
      </form>
      <h3>© made by <a href="https://github.com/srjuninn">srjuninn</a></h3>
    </>
  )
}

export default App
