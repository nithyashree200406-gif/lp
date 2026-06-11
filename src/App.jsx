import { useState, useEffect } from "react";
import "./App.css";

import img1 from "./assets/images/1.jpeg";
import img2 from "./assets/images/2.jpeg";
import img3 from "./assets/images/3.jpeg";
import img4 from "./assets/images/4.jpeg";
import img5 from "./assets/images/5.jpeg";

function App() {
  const [started, setStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [yesPulse, setYesPulse] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [showNoPopup, setShowNoPopup] = useState(false);

  const images = [img1, img2, img3, img4, img5];
  const [currentImage, setCurrentImage] = useState(0);

 const [noPosition, setNoPosition] = useState({
  top: "0px",
  left: "120px",
});

  /* IMAGE SLIDER */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  /* MOVE NO BUTTON + COUNTER LOGIC */
 const moveNoButton = () => {
  const container = document.querySelector(".btn-group");

  if (!container) return;

  const rect = container.getBoundingClientRect();

  const btnWidth = 80;
  const btnHeight = 40;

  const maxLeft = rect.width - btnWidth;
  const maxTop = rect.height - btnHeight;

  const top = Math.random() * maxTop;
  const left = Math.random() * maxLeft;

  setNoPosition({
    top,
    left,
  });

  setNoCount((prev) => {
    const newCount = prev + 1;

    if (newCount === 8) {
      setShowNoPopup(true);
      return 0;
    }

    return newCount;
  });
};

useEffect(() => {
  if (noCount >= 1 && noCount < 5) {
    setYesPulse(true);
  } else {
    setYesPulse(false);
  }
}, [noCount]);

  /* OPENING SCREEN */
  if (!started) {
    return (
      <div className="welcome-screen">
        <div className="welcome-card">
          <h1>❤️ A Special Surprise ❤️</h1>
          <p>I have something beautiful waiting for you...</p>

          <h2>Are You Ready To Open It? 😉</h2>

          <button className="open-btn" onClick={() => setStarted(true)}>
            Open 🎁
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">

      <div className="card">

        {/* IMAGE */}
        <div className="heart-frame">
          <img
            src={images[currentImage]}
            alt="Our Memory"
            className="couple-img"
          />
        </div>

        {!accepted ? (
          <>
            <h1 className="title">
              My Dearest <br /> Love ❤️
            </h1>

            <p className="message">
              Every moment with you feels magical.
              <br />
              You are the reason behind my smile,
              <br />
              my happiness and my dreams.
            </p>

            {/* REASONS */}
            <div className="reasons">
              <h3>Why I Love You ❤️</h3>
              <div className="reason-item">😊 Your Beautiful Smile</div>
              <div className="reason-item">🌹 Your Eyes</div>
              <div className="reason-item">💖 Your Endless Care Towards Me</div>
              <div className="reason-item">🤗 Your Endless Love</div>
            </div>

            {/* LOVE LETTER */}
            <button
              className="letter-btn"
              onClick={() => setShowLetter(true)}
            >
              💌 Love Letter
            </button>

            {/* QUESTION */}
            <h2 className="proposal">
              Will You Be Mine <br />
              Forever? 💍
            </h2>

            {/* BUTTONS */}
            <div className="btn-group">

             <button
  className={`yes-btn ${yesPulse ? "pulse" : ""}`}
  onClick={() => setAccepted(true)}
>
  YES ❤️
</button>
               

              <button
  className="no-btn"
  onMouseEnter={moveNoButton}
  onTouchStart={moveNoButton}
  style={{
    top: noPosition.top,
    left: noPosition.left,
  }}
>
  NO 😜
</button>

            </div>
          </>
        ) : (
          <div className="success">
            <h1 className="success-title">
              🎉 You Said YES! 🎉
            </h1>

            <div className="big-heart">❤️</div>

            <p className="success-message">
              Thank you for making my life beautiful and complete.
            </p>

            <h2 className="forever-text">
              💖 So Your Mine Forever 💖
            </h2>

            <p className="love-note">
              This is just the beginning of our beautiful journey.
            </p>
          </div>
        )}
      </div>

      {/* 💌 LOVE LETTER POPUP */}
      {showLetter && (
        <div className="overlay">
          <div className="modal">
            <h2>💌 My Love Letter</h2>
            <p>
              i love u papa😘😘... na yeppaiyumey iruppen unkudatha😘.....
              aprm yarum illanu sollatha yellarum irukanga🥰🥰...... 
              ne waste lam kidaiyathu unnoda worth unnaku
              theriyala🥰😘🥰..........
              unnoda kannu ennaku romba pudiku
              unnoda kanna pathutey irukkalam atha patha kovo 
              poidu❤️🥰.....
              cute uhh da neeee😘😘
            </p>

            <button
              className="close-btn"
              onClick={() => setShowLetter(false)}
            >
              Close ❌
            </button>
          </div>
        </div>
      )}

      {/* 💔 NO POPUP */}
      {showNoPopup && (
        <div className="overlay">
          <div className="modal">
            <h2>💔 Wait...</h2>
            <p>
              Yenda ippadi pandra na pavum 😢  
              Please think again ❤️
            </p>

            <button
              className="close-btn"
              onClick={() => setShowNoPopup(false)}
            >
              Okay 😳
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;