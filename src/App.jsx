function App() {
  return (
    <>  
    <div className="cards">

      <Card 
        p="Такси, трансфер, перевозка по городу и межгороду" 
        h4="6 000 KGS" 
        img="https://img5.lalafo.com/i/posters/original_webp/ba/44/55/taksi-transfer-perevozka-id-40217030-828799833.webp"
        avatar="https://img5.lalafo.com/i/business-profile/4c/b0/5b/ff250a0ccbe295cd7afefb2193.jpeg"
      />
      <Card 
      img="https://img5.lalafo.com/i/posters/original_webp/02/1b/cd/833e2e9755ef5c6a19466a9185.webp" 
      avatar="https://img5.lalafo.com/i/business-profile/4c/b0/5b/ff250a0ccbe295cd7afefb2193.jpeg" 
      h4="10 000 KGS"
      p="Бишкек - Каракол - Бишкек Трансфер в любое время суток. "
      
      />

      
    </div>
    </>
  )
}

export default App

const Card = (props) => {
  return(
  <div className="card">
    <img src={props.img} alt="" />
    <h4>{props.h4}</h4>
    <p>{props.p}</p>
    <div className="ava-container">
     <img className="ava" src={props.avatar} alt="" />
    </div>
    <div className="pro">
      PRO
    </div>
    <div className="icons">
      <div className="icon-mail">
        <img src="https://cdn-icons-png.flaticon.com/512/8056/8056414.png" alt="" />
      </div>
      <div className="icon-heart">♥</div>
    </div>
  </div>
)
}
