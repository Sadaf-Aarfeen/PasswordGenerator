import React, { useContext, useState } from 'react'
import { ThemeContext } from '../ThemeToggle'
import { Sun, Moon } from 'lucide-react';


const Handler = () => {

  const [theme, toggleTheme, setTheme] = useContext(ThemeContext)

  const [length, setLength] = useState('6')
  const [numAllowed, setNumAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')
  const [copy, setCopy] = useState(false)

  const passGenerator = () => {

    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if(numAllowed) str += '123456789'
    if(charAllowed) str += '~!@#$%^&*'

    for(let i=1;i<=length;i++) {
        let n = Math.floor(Math.random()*str.length)
        pass += str.charAt(n)
    }
    setPassword(pass);
    
  }

  const copyTxt = () => {
    window.navigator.clipboard.writeText(password)
    setCopy(true)
    setTimeout(() => {
      setCopy(false)
    },3000)
  }


  return (
    <div className={`h-screen items-center flex justify-center ${theme === "Dark" ? "bg-gray-900" : "bg-white"}`}>

      <div className={`min-h-90 w-full mx-15 rounded-2xl lg:w-1/2 max-[450px]:mx-5 ${theme === "Dark" ? "bg-black text-white" : "bg-orange-50 font-semibold"}`}>

        <div className={`h-20 rounded-t-2xl flex gap-5 justify-center items-center tracking-wider text-3xl font-semibold max-[600px]:text-2xl ${theme === "Dark" ? "bg-gray-800 text-white" : "bg-green-200 font-bold"} `}>
            <h1>Password Generator</h1>
            <div>
              <button className={`p-2  active:scale-95  rounded cursor-pointer relative top-1 ${theme === "Dark" ? "bg-gray-900 text-white" : "bg-orange-50 font-bold"}`}
              onClick={toggleTheme}>
              {theme == 'Dark' ? <Sun /> : <Moon />}
              </button>
            </div>
            
        </div>

        <div className='flex justify-center my-8'>
            <input type='text' placeholder='Password' readOnly  value={password} 
            className={`outline-none border-y-2 border-l-2 rounded-l w-2/3 h-14 p-3 ${theme === "Dark" ? "border-white" : "border-gray-700"} `}
            ></input>
            <button className={`h-14 px-3 border-2 rounded-r ${copy ? "bg-blue-600":"bg-blue-500"} ${theme === "Dark" ? "border-white" : "border-black"}`}
            onClick={copyTxt}
            >{copy ? 'Copied!' : 'Copy'}</button>
        </div>

        <div className={`w-full flex justify-center gap-4 max-[650px]:flex-col items-center ${theme === "Dark" ? "bg-black" : "bg-orange-50"}`}>

          <div>
            <input type='range' min={6} max={50} value={length} className='cursor-pointer'
            onChange={(e)=> {
              setLength(e.target.value)
            }}></input>
          </div>

          <div>
            <label>Length : {length}</label>
          </div>
          
          <div className='flex gap-1'>
            <input type='checkbox' className='cursor-pointer' onChange={()=> {
              setNumAllowed((prev => !prev))
            }}></input>
            <label>Numbers</label>
          </div>
          
          <div className='flex gap-1'>
            <input type='checkbox' className='cursor-pointer' onChange={()=> {
              setCharAllowed((prev => !prev))
            }}></input>
            <label>Characters</label>
          </div>
          

        </div>

        <div className='flex justify-center my-12'>
          <button 
          onClick={passGenerator}
          className='bg-green-600 px-6 py-2 tracking-wider rounded active:scale-95'>Generate</button>
        </div>

      </div>

    </div>
  )
}

export default Handler
