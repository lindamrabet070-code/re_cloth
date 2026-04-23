import {useState} from 'react'
import './App.css'

const nav=['SHOP','ABOUT US','PROCESS','IMPACT','FORUM']

// Icon Components
const LocationIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2C6.48 2 2 6.48 2 12c0 7 10 13 10 13s10-6 10-13c0-5.52-4.48-10-10-10zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>
const EmailIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
const PhoneIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M17.92 7.02C17.45 6.18 16.51 5.55 15.5 5.55c-1.02 0-1.96.63-2.43 1.47C12.96 5.77 12.57 5 11.89 5 11.01 5 10.3 5.74 10.3 6.63v3.68c0 .89.71 1.63 1.59 1.63.88 0 1.59-.74 1.59-1.63V7.1h1.79v2.21c0 .89.71 1.63 1.59 1.63.88 0 1.59-.74 1.59-1.63V7.02zM5.5 2C3.57 2 2 3.57 2 5.5v13C2 20.43 3.57 22 5.5 22h13c1.93 0 3.5-1.57 3.5-3.5v-13C22 3.57 20.43 2 18.5 2h-13z"/></svg>
const BuildingIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M19 13h-6v6h-2v-6H5v6H3v-6c0-1.1.9-2 2-2h4V7h2v4h6V7h2v4c1.1 0 2 .9 2 2v6h-2v-6zM7 19h2v2H7v-2zm4 0h2v2h-2v-2z"/></svg>
const InstagramIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7zm9 2a1 1 0 0 1 1 1 1 1 0 0 1-1 1 1 1 0 0 1-1-1 1 1 0 0 1 1-1zM12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>
const LinkedInIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
const TwitterIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 9-7 9-7z"/></svg>
const MessageIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 8H6v-2h8v2zm6-4H6v-2h14v2z"/></svg>
const UserIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
const CartIcon=()=><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>

const contacts=[
  {Icon:LocationIcon,t:'PARIS STUDIO',x:'10 Passage de l\'Innovation, 75011 Paris, FR'},
  {Icon:EmailIcon,t:'ELECTRONIC',x:'specifier@textura-materials.com'},
  {Icon:PhoneIcon,t:'DIRECT LINE',x:'+33 (0) 1 47 76 90 50'},
  {Icon:BuildingIcon,t:'',x:'Jan-Louis architectural firms currently specifying with circular materials.'}
]
const fLinks=[{t:'RESOURCES',i:['Materials','The Process','Impact Report','Sizing Guide']},{t:'COMPANY',i:['Our Story','Contact & Inquiry','Careers']}]
const socials=[
  {u:'https://instagram.com',Icon:InstagramIcon},
  {u:'https://linkedin.com',Icon:LinkedInIcon},
  {u:'https://twitter.com',Icon:TwitterIcon},
  {u:'mailto:hello@textura.com',Icon:MessageIcon}
]

export default function App(){
  const [f,setF]=useState({fullName:'',workEmail:'',organization:'',inquiryType:'General Inquiry',projectScale:'Commercial (>500m²)',projectBrief:'',circularSpec:false})
  const s=(e)=>setF({...f,[e.target.name]:e.target.type==='checkbox'?e.target.checked:e.target.value})
  const h=(e)=>{e.preventDefault();console.log('Form:',f)}

  return(
    <div className="app">
      <header>
        <div className="ctn">
          <div className="logo">RE-CLOTH</div>
          <nav>{nav.map(v=><a key={v} href={`#${v.toLowerCase()}`}>{v}</a>)}</nav>
          <div className="icons"><button><UserIcon/></button><button><CartIcon/></button></div>
        </div>
      </header>

      <main>
        <div className="ctn">
          <div className="grid">
            <section>
              <h3>PROFESSIONAL SPECIFIERS</h3>
              <h1>Request <em>Specification</em> Details.</h1>
              <p>Whether you're specifying for a BREEAM-certified development or searching for a bespoke texture for a premium interior, our team is ready to assist.</p>
              <div className="cards">
                {contacts.map((c,i)=>(
                  <div key={i} className="card">
                    <div className="icon"><c.Icon/></div>
                    <div>{c.t&&<strong>{c.t}</strong>}<p>{c.x}</p></div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <form onSubmit={h}>
                {['fullName','workEmail','organization'].map(k=>(
                  <div key={k} className="fg">
                    <label>{k.replace(/([A-Z])/g,' $1').toUpperCase()}</label>
                    <input type={k==='workEmail'?'email':'text'} name={k} value={f[k]} onChange={s}/>
                  </div>
                ))}

                <div className="row">
                  <div className="fg"><label>INQUIRY TYPE</label><select name="inquiryType" value={f.inquiryType} onChange={s}>{['General Inquiry','Technical Support','Specification','Other'].map(v=><option key={v}>{v}</option>)}</select></div>
                  <div className="fg"><label>PROJECT SCALE</label><select name="projectScale" value={f.projectScale} onChange={s}>{['Commercial (>500m²)','Residential','Small Scale (<500m²)'].map(v=><option key={v}>{v}</option>)}</select></div>
                </div>

                <div className="fg">
                  <label>PROJECT BRIEF</label>
                  <textarea name="projectBrief" value={f.projectBrief} onChange={s} rows="4"/>
                </div>

                <div className="chk">
                  <input type="checkbox" id="c" name="circularSpec" checked={f.circularSpec} onChange={s}/>
                  <label htmlFor="c">Join the <strong>Circular Specification List</strong> for exclusive materials releases.</label>
                </div>

                <button type="submit">SUBMIT SPECIFICATION INQUIRY →</button>
              </form>
            </section>
          </div>
        </div>
      </main>

      <footer>
        <div className="ctn">
          <div className="fcontent">
            <div>
              <h4>RE-CLOTH</h4>
              <p>Redefining construction with circular design. We transform what the world throws away into the foundations of tomorrow's sustainable spaces.</p>
              <div className="social">{socials.map(s=><a key={s.u} href={s.u} target="_blank" rel="noopener noreferrer"><s.Icon/></a>)}</div>
            </div>
            {fLinks.map(sec=>(
              <div key={sec.t}>
                <h5>{sec.t}</h5>
                <ul>{sec.i.map(item=><li key={item}><a href={`#${item.toLowerCase()}`}>{item}</a></li>)}</ul>
              </div>
            ))}
            <div>
              <h5>STAY INFORMED</h5>
              <div className="nl"><input type="email" placeholder="Email Address"/><button>Join</button></div>
            </div>
          </div>
          <div className="fbottom">
            <p>© 2025 RE-CLOTH MATERIALS. ALL RIGHTS RESERVED.</p>
            <div><a href="#privacy">PRIVACY POLICY</a><a href="#terms">TERMS OF SERVICE</a></div>
          </div>
        </div>
      </footer>
    </div>
  )
}
