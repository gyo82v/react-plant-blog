import { useState } from "react"
import { data } from "./data"
import logo from "./images/logo.png"

import Card from "./components/Card"


function App() {
  const [formData, setFormData] = useState({email : ""})
  const [cardsData, setCardsData] = useState(data)
  //tailwind
  const flex = `flex `
  const flexcol = `flex-col items-center`
  const slateBg = `bg-slate-700 text-neutral-50`
  const transition = `transition-transform transition-colors duration-300 ease-in-out`
  const input = `bg-neutral-50 rounded-l-md p-2 text-slate-600 flex-4
                 focus:outline-none focus:bg-slate-200 focus:ring-2 focus-ring-slate-100 focus:scale-110 `
  const btn = `bg-slate-400 rounded-r-md p-2 text-slate-700 font-semibold flex-1
               hover:scale-110 active:scale-95 hover:bg-slate-500 hover:text-neutral-50 `
  //

  const handleLike = id => (
    setCardsData(a => a.map(c => (
      c.id === id ? {...c, liked : !c.liked, likes : c.liked ? c.likes -1 : c.likes + 1} : c) 
    ))
  )

  const cardsArray =  cardsData.map(c => <Card data={c} key={c.id} set={handleLike} />)

  const handleChange = e => {
    const {name, value} = e.target
    setFormData(f => ({...f, [name] : value}))
  }
  const handleSubmit = e => {
    e.preventDefault()
    console.log(`form submitted! email:${formData.email}`)
  }

  return (
    <div className={`${flex} flex-col min-h-screen`}>
      <header className={`${flex} ${slateBg} items-center font-bold text-2xl p-5 gap-2`}>
        <img src={logo} alt="logo" className="w-10 h-10" />
        <h1>Plant blog</h1>
      </header>
      <main className={`${flex} ${flexcol} flex-1`}>
        <section className={`${flex} gap-8 py-10 justify-center flex-wrap w-11/12 xl:w-10/12`}>
          {cardsArray}
        </section>
      </main>
      <footer className={`${flex} ${flexcol} ${slateBg} py-5`}>
        <section className={`${flex} ${flexcol} w-10/12 sm:w-6/12 lg:w-3/12`}>
          <h3 className="font-bold text-sm mb-4">SUBSCRIBE</h3>
          <p className="text-center font-semibold">
            Want to get notified when a new blog post is up?
            Sign up for the newsletter and never miss out!
          </p>
          <form className={`${flex} my-4 w-full`} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Example@email.com"
              name="email"
              aria-label="Enter your email."
              className={`${transition} ${input}`}
              value={formData.email}
              onChange={handleChange}
              required
            />
            <button className={`${transition} ${btn}`} type="submit">Sign up</button>
          </form>
          <p className="text-small font-semibold">© Plant blog</p>
        </section>
      </footer>
    </div>
  )
}
export default App
