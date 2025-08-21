import IMG1 from './assets/Third.png';
import IMG2 from './assets/Third2.png'
import Cards1 from './assets/Card1.png'
import Cards2 from './assets/Card2.png'
import Cards3 from './assets/Card3.png'

function Thirdpages() {
  return (
    <div className="C_T_P">
      <div className="C_IMG">
        <img src={IMG1} alt="ThirdPage" />

        <p className='P1'>NATURAL</p>
        <p className='P2'>
          Made from real materials (wood, stone, etc.), free of
          <br />
          synthetic or artificial elements.
        </p>

        <div className="C_IMG2">

          <div className="Box_1">
           
           <img src={IMG2} alt="Modern House" />
          </div>




          <div className="Box_2">
          <div className="">
             <h1>Obsidian Manor</h1>
          </div>
           <p>A luxurious retreat in deep charcoal <br /> and gold, <br /> where shadows glow with warmth <br /> and every detail whispers <br /> sophistication.</p>
          </div>



          
        </div>

        <div className="C_C">
            <div className="H_C">
                <p>Why VillaHome Is the <br /> <span>Perfect Choice.</span></p>
            </div>

             <div className="B_C">
                <div className="Box1">
                  <div className="IMG_C">
                    <img src={Cards1} alt="Card1" />
                  </div>

                  <h1>Fast & Free Delivery</h1> 
                  <p>Your furniture, delivered <br /> safely and quickly —  <br />right to your doorstep.</p>

                  <div className="P_C">
                    <span>+</span>
                  </div>
                </div>



                <div className="Box1">
                            <div className="IMG_C">
                    <img src={Cards2} alt="Card2" />
                  </div>

                  <h1>Fully Turnkey</h1> 
                  <p>Our full-service process <br /> handles every detail of your be
                   build, from design and permits <br /> to move-in day.</p>

                  <div className="P_C">
                    <span>+</span>
                  </div>
                </div>


                 <div className="Box1">
                            <div className="IMG_C">
                    <img src={Cards3} alt="Card3" />
                  </div>

                  <h1>Cost Certainty</h1> 
                  <p>Get transparent, dependable <br /> pricing through our direct <br /> relationships with top <br /> manufacturers.</p>

                  <div className="P_C">
                    <span>+</span>
                  </div>
                 </div>
             </div>
        </div>




      </div>
    </div>
  );
}

export default Thirdpages;
