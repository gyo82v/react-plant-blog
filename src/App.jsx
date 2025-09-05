import { useState } from "react"
import { data } from "./data"
import logo from "./images/logo.png"

import Card from "./components/Card"


function App() {
  const [formData, setFormData] = useState({email : ""})
  const [cardsData, setCardsData] = useState(data)
  //tailwind
  const container = `flex flex-col min-h-screen`

  const header = `flex items-center bg-slate-700 text-neutral-50 font-bold text-2xl 
                  p-5 gap-2`
  const main = `flex-1 flex flex-col items-center`
  const footer = `flex flex-col bg-slate-700 text-neutral-50 py-5 items-center`

  const logoImg = `w-10 h-10`
  const cardsContainer = `flex gap-8 py-10 justify-center flex-wrap w-11/12 xl:w-10/12`

  const footerSection = `flex flex-col items-center w-10/12 sm:w-6/12 lg:w-3/12`
  const footerTitle = `font-bold text-sm mb-4`
  const p1 = `text-center font-semibold`
  const p2 = `text-small font-semibold`
  const form = `my-4 w-full flex`
  const input = `bg-neutral-50 rounded-l-md p-2 text-slate-600 flex-4
                 transition-transform transition-colors duration-300 ease-in-out
                 focus:outline-none focus:bg-slate-200 focus:ring-2 focus-ring-slate-100 focus:scale-110 `
  const btn = `bg-slate-400 rounded-r-md p-2 text-slate-700 font-semibold flex-1
               transition-transform transition-colors duration-300 ease-in-out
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
    <div className={container}>
      <header className={header}>
        <img src={logo} alt="logo" className={logoImg} />
        <h1>Plant blog</h1>
      </header>
      <main className={main}>
        <section className={cardsContainer}>
          {cardsArray}
        </section>
      </main>
      <footer className={footer}>
        <section className={footerSection}>
          <h3 className={footerTitle}>SUBSCRIBE</h3>
          <p className={p1}>
            Want to get notified when a new blog post is up?
            Sign up for the newsletter and never miss out!
          </p>
          <form className={form} onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Example@email.com"
              name="email"
              className={input}
              value={formData.email}
              onChange={handleChange}
              required
            />
            <button className={btn} type="submit">Sign up</button>
          </form>
          <p className={p2}>© Plant blog</p>
        </section>
      </footer>
    </div>
  )
}

export default App
