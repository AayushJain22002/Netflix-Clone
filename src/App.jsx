import { useState } from 'react'
import "./index.css"
import { Plus } from 'lucide-react'

function App() {
  const [count, setCount] = useState(0)
  const imgs = [{ imgurl: "/img1.webp" }, { imgurl: "/img2.webp" }, { imgurl: "/img3.webp" }, { imgurl: "/img4.webp" }, { imgurl: "/img5.webp" }]
  return (
    <>
      <header>
        <nav className='navbar'>
          <div className="netlogo">
            <a href=""><img src="logo.svg" alt="Netflix Logo" /></a>
          </div>
          <div className="buttons">
            <button className='tp' >English</button>
            <button className='hover-red-btn' >Sign In</button>
          </div>
        </nav>
        <div className="mainarea">
          <div className="maincontent">
            <h1>Unlimited movies, shows, and more</h1>
            <h4>Starts at ₹149. Cancel at any time.</h4>
            <p>Ready to watch? Enter your email to create or restart your membership.</p>
          </div>
          <div className="mainbuttons">
            <input className='tp' type="email" placeholder='Email address' />
            <button type='submit' className='hover-red-btn' >Get started <div>&gt;</div> </button>
          </div>
        </div>
        <div className="bg"></div>
      </header>
      <div className="divider"></div>
      <main>
        <section className="trending">
          <h3>Trending Now</h3>
          <div className="trendingcards">
            {/* <img src="/img1.webp" alt="" />
            <img src="/img2.webp" alt="" />
            <img src="/img3.webp" alt="" />
            <img src="/img4.webp" alt="" />
            <img src="/img5.webp" alt="" /> */}
            {imgs.map((e, i) => (
              <img src={e.imgurl} alt="" />
            ))}
          </div>
        </section>
        <section className="more">
          <h3>More reasons to join</h3>
          <div className="reasoncards">
            <div className="card">
              <div className="cardtext">
                <h2>Enjoy on your TV</h2>
                <p>Watch on smart TVs, PlayStations, Xbox, Chromecase, Apple TV, Blu-ray player and more.</p>
              </div>
              <div className="cardimg">
                <img src="rename (1).png" alt="img" />
              </div>
            </div>
            <div className="card">
              <div className="cardtext">
                <h2>Download your shows to watch offline</h2>
                <p>Save your favourites easily and always have something to watch.</p>
              </div>
              <div className="cardimg">
                <img src="rename (2).png" alt="img" />
              </div>
            </div>
            <div className='card'>
              <div className="cardtext">
                <h2>Watch everywhere</h2>
                <p>Stream unlimited movies and Tv shows on your phone, tablet, laptop, and TV.</p>
              </div>
              <div className="cardimg">
                <img src="rename (3).png" alt="img" />
              </div>
            </div>
            <div className="card">
              <div className='cardtext'>
                <h2>Create profiles for kids</h2>
                <p>Send kids on adventures with their favourite characters in a space make just for them - free with your membership.</p>
              </div>
              <div className='cardimg'>
                <img src="rename (4).png" alt="img" />
              </div>
            </div>
          </div>
        </section>
        <section className="faq">
          <h3>Frequently Asked Questions</h3>
          <div className="faqcard">
            <p>What is Netflix?</p>
            <Plus />
          </div>
          <div className="faqcard">
            <p>How much does Netflix cost?</p>
            <Plus />
          </div>
          <div className="faqcard">
            <p>Where can I watch?</p>
            <Plus />
          </div>
          <div className="faqcard">
            <p>How do I cancel?</p>
            <Plus />
          </div>
          <div className="faqcard">
            <p>What can I watch on Netflix?</p>
            <Plus />
          </div>
          <div className="faqcard">
            <p>Is Netflix good for kids?</p>
            <Plus />
          </div>
        </section>
      </main>
      <footer>
        <div className="ready-to-watch-footer">
          <p>Ready to watch? Enter you email to create or restart your membership.</p>
          <div className="mainbuttons">
            <input className='tp email-input' type="email" placeholder='Email address' />
            <button type='submit' className='hover-red-btn'>Get started <div>&gt;</div> </button>
          </div>
        </div>
        <div className="main-footer">
          <div className="contactnum">
            <p>Question? Call <span>000-800-919-1743</span></p>
          </div>
          <div className="links">
            <ul>
              <li>FAQ</li>
              <li>Help Center</li>
              <li>Account</li>
              <li>Media Center</li>
            </ul>
            <ul>
              <li>Investor Relation</li>
              <li>Jobs</li>
              <li>Ways to Watch</li>
              <li>Terms of Use</li>
            </ul>
            <ul>
              <li>Privacy</li>
              <li>Cookie Preference</li>
              <li>Corporate Information</li>
              <li>Contact</li>
            </ul>
            <ul>
            <li>Speed Test</li>
            <li>Legal Notices</li>
            <li>Only on Netflix</li>
            </ul>
          </div>
          <div className="outro">
            <div className="buttons">
              <button className='tp' >English</button>
            </div>
            <p>Netflix India</p>
            <p className='last-line'>This page is protected by Google reCAPTCHA to ensure you're not a bot. <a href=""> Learn more.</a></p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
