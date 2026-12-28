import React,{useState} from 'react'

// Fixed in 2026: a real <button> opens the menu (mouse, Enter or Space), Esc closes it,
// and the demo items close the menu instead of reloading the page.
const items = ["HTML", "CSS", "Javascript"];

const Dropdown = () => {
  const [open, setOpen] = useState(false);
  const close = (e) => { e.preventDefault(); setOpen(false); };
  return (
    <section className="min-h-screen pt-5 flex items-center justify-center  text-white">
      <div className='relative h-[250px] w-[250px] '>
        <div
          className={`dropdown relative w-full h-[60px] bg-indigo-500 text-[22px] rounded-[5px] shadow-lg shadow-indigo-500/50 ${open ? 'active' : ''}`}
          onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
        >
            <button type="button" aria-expanded={open} aria-controls="dropdown-items" onClick={() => setOpen(!open)} className='w-full h-full flex items-center justify-center cursor-pointer rounded-[5px]'>Button
              <span className='left-icon' aria-hidden="true"></span>
              <span className='right-icon' aria-hidden="true"></span>
            </button>
            <div className='items' id="dropdown-items">
              {items.map((name, i) => (
                <a key={name} href="#" onClick={close} style={{'--i': i + 1}}><span></span>{name}</a>
              ))}
            </div>
        </div>
      </div>
    </section>
  )
}

export default Dropdown
