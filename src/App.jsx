import { useState, useRef, useEffect } from 'react'
import logo from './assets/images/logo.svg'
import darkModeIcon from './assets/images/icon-moon.svg'
import searchIcon from './assets/images/icon-search.svg'
import dropDownIcon from './assets/images/icon-arrow-down.svg'

function App() {

  const [word , setWord] = useState("keyword")
  const [wordInfo , setWordInfo] = useState(null)
  const [fontFace, setFontFace] = useState("font-sans")
  const [isDropDownOpen, setIsDropDownOpen] = useState(false)


  useEffect(()=>{
    try {
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
        .then(res=>res.json())
        .then(data => setWordInfo(data))
    } catch (error) {
      alert("Error occured during fetching", error)
    }
    }, [word])
  
  function handleFontChange(font){
    setFontFace(font)
    console.log(isDropDownOpen)
    setIsDropDownOpen(false)
  }
    
  function getMeaning(formData){
    const newWord = formData.get("word")
    setWord(newWord)
  }
  

  return (
    <div className={`flex flex-col gap-6 ${fontFace}`}>
  
      <header className='text-black flex justify-between'>
        <img className='w-8 h-8' src={logo} alt="Dictionary logo" />

        <div className='flex items-center gap-4'> 
          <div
            className='font-selector relative flex gap-4 font-bold text-sm'
            onMouseEnter={()=>setIsDropDownOpen(true)}
            onMouseLeave={()=>setIsDropDownOpen(false)}>
            {fontFace === "font-sans" ? "Sans Serif" : 
            fontFace === "font-serif" ? "Serif" : 
            "Mono"}
          <img src={dropDownIcon} alt="" />
          {isDropDownOpen ? 
            <ul className='flex flex-col gap-4 w-45 rounded-2xl absolute z-1 bg-white p-6 shadow-[0_5px_30px_rgb(0_0_0/0.1)] top-5 right-0'>
              <li 
                className='hover:text-purple-500 cursor-pointer'
                onClick={()=>handleFontChange("font-sans")}>Sans Serif</li>
              <li 
                className='hover:text-purple-500 cursor-pointer'
                onClick={()=>handleFontChange("font-serif")}>Serif</li>
              <li 
                className='hover:text-purple-500 cursor-pointer'
                onClick={()=>handleFontChange("font-mono")}>Mono</li>
            </ul> : null}
          </div>

        </div>

      </header>

      <main>
        <form className='relative' action={getMeaning}>
          <input
          className='input px-6 bg-neutral-100 text-neutral-800 w-full h-12 rounded-2xl hover:border-purple-500' 
          placeholder="enter a word" 
          type="text" 
          name="word"
          required 
          id="word" />
          <button className='cursor-pointer'><img className='absolute right-6 top-1/3' type="submit" src={searchIcon} alt="" /></button>
        </form>
      </main>

      { Array.isArray(wordInfo) && wordInfo.length>0 ?
        <section className='text-black flex flex-col gap-6'>
          <div>
            <h1 className='text-[2rem] font-bold'>{wordInfo[0].word}</h1>
            <span className='text-purple-500 text-[1.125rem]'>{wordInfo[0].phonetic}</span>
          </div>
          {wordInfo[0].meanings.map((meaning, mIndex)=> (
            <div key={mIndex} className='flex flex-col gap-8'>
              <div className='flex items-center justify-center gap-5'>
                <h2 className='font-bold italic text-lg text-center'>{meaning.partOfSpeech}</h2>
                <span className='h-px bg-neutral-200 w-full'></span>
              </div>
              <div className='flex flex-col gap-6'>
                <span className='text-neutral-500'>Meaning</span>
                <ul className='text-neutral-800 flex flex-col gap-3  list-inside ml-5.5'>
                  {meaning.definitions.map((definition, dIndex) => (
                    <li key={dIndex} className='flex gap-5'>
                      <span>•</span>
                      <div>
                        <p key={dIndex}>{definition.definition}</p>{definition.example ?
                        <p className='text-neutral-500 mt-2'>"{definition.example}"</p> :
                        null}
                      </div>
                    </li>
                  ))}
                </ul>
                {meaning.synonyms.length>0 ? 
                <div className='flex gap-6'>
                  <span className='text-neutral-500'>synonyms</span>
                  <div className='flex gap-3 flex-wrap'>
                    {meaning.synonyms.map((synonym, sIndex) => (
                      <span className='text-purple-500 font-bold' key={sIndex}>{synonym}</span>
                    ))}
                  </div>
                </div> : 
                null}
              </div>
            </div>
          ))}
          {wordInfo[0].sourceUrls.length>0 ? 
            <span className='underline text-neutral-500'>Source<a className='ml-5 text-neutral-800' href={wordInfo[0].sourceUrls[0]}>{wordInfo[0].sourceUrls[0]}</a></span> : 
            null}
        </section> :
        typeof wordInfo === 'object' && wordInfo != null ?
        <section className='text-black flex flex-col gap-6 text-center mt-32'>
          <span className='text-6xl'>😕</span>
          <h1 className='text-xl font-bold'>The word not found</h1>
          <p>Sorry pal, we couldn't find definitions for the word you were looking for. You can try the search again at later time or head to the web instead.</p>
        </section> : null
      }
    </div>
  )
}

export default App
