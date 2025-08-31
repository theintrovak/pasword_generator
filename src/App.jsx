import { useCallback, useEffect, useState, useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
  const [length, setLength] = useState(8)
  const [password, setPassword] = useState("")
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const passwordRef = useRef(null)
  const popup = () => {
    toast.success("Password copied to clipboard", {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",

    });
  }

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%&*"
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])
  const copyToClipboard = useCallback(() => {
    popup()
    passwordRef.current?.select();
    navigator.clipboard.writeText(password)
    //alert("Password copied to clipboard")
  }, [password])

  useEffect(() => {
    passwordGenerator()

  }, [length, numberAllowed, charAllowed, passwordGenerator]
  )



  return (
    <div className="bg-gray-500 h-screen flex flex-col justify-center items-center ">
      <h1 className='text-white text-2xl text-center my-3'>Password generator</h1>
      <div className='flex flex-col gap-4 rounded-2xl'>
        <div className=''>
          <input type="text"
            value={password}
            className='outline-none rounded-lg bg-amber-200 w-full px-4 py-2'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />

        </div>
        <div className='flex  items-center gap-2 rounded-lg bg-amber-200 px-4 py-2'>
          <div className='flex  items-center gap-1'>
            <label htmlFor="length">Length:
              <input type="range" min={6} max={50} value={length} onChange={(e) => setLength(e.target.value)} className="ml-2" name="length" id="length" /> {length}
            </label>
          </div>
          <div className='flex  items-center gap-1'>
            <label htmlFor="number">Number-
            </label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={(e) => setNumberAllowed(e.target.checked)}
              name="number"
              id="number"
              className='w-4 h-4 ml-2 mt-1 text-blue-600 bg-gray-100 rounded hover:bg-gray-400'

            />
            <label htmlFor="char">Character-
            </label>
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={(e) => setCharAllowed(e.target.checked)}
              name="char"
              id="char"
              className='w-4 h-4 ml-2 mt-1 text-blue-600 bg-gray-100 rounded hover:bg-gray-400'

            />

          </div>

        </div>
        <button
          onClick={copyToClipboard}
          className='outline-none rounded-lg bg-blue-500 text-white px-4 py-2 hover:bg-blue-600'>Copy</button>
        <ToastContainer />
      </div>
    </div>


  )
}

export default App
