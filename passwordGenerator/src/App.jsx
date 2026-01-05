import { useCallback, useEffect, useState , useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [isChar, setChar] = useState(false)
  const [isNum, setNum] = useState(false)
  const [password, setPassword] = useState("")
  
  const passwordRef = useRef(null)
  
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])
  
  const passwordGenerator = useCallback(() =>
  {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (isNum) str += "0123456789"
    if (isChar) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)
  },[length, isNum, isChar, setPassword])

 useEffect(() => {
    passwordGenerator()
  }, [length, isNum, isChar])


  return (
    <>
      <div className='h-screen w-screen flex justify-center items-center bg-black'>
      <div className='border-white w-fit h-fit bg-gray-900 shadow-lg border-6 rounded-2xl p-8 '>
        <h1 className="text-4xl text-center text-white m-10">password generator</h1>
        <input className='text-black bg-white p-4 m-2 rounded-lg text-2xl w-200' type='text' value={password} readOnly placeholder='password' ref={passwordRef}></input>
        <button className='text-white text-2xl bg-blue-500 rounded-lg p-4 hover:cursor-pointer hover:bg-blue-600' onClick={copyPasswordToClipboard} >Copy</button>
        <br></br>
        <input className='cursor-pointer w-60 m-2' type='range' min='1' max='100' onChange={(e) => {setLength(e.target.value)}} ></input>
        <p className='text-white text-2xl inline-block m-2' >Length {length}</p>
        <input className='h-4 w-4 m-2'type='checkbox' defaultValue={isNum} onChange={() => {
              setNum((prev) => !prev);
          }}></input>
        <p className='text-white text-2xl inline-block m-2' >Numbers</p>

        <input className='h-4 w-4 m-2' type='checkbox' defaultValue={isChar} onChange={() => {
              setChar((prev) => !prev);
          }}></input>
        <p className='text-white text-2xl inline-block m-2'>Characters</p>
        </div>
      </div>
    </>
  )
}

export default App
