import Furniture1 from './assets/Furniture.png'
import Furniture2 from './assets/Furniture2.png'
import Furniture3 from './assets/Furniture3.png'

function SecondsPage () {

    return(

          <section className='Second'>

         <div className="FURNITURES"> 
          <p>F</p>
          <p>U</p>
          <p>R</p>
          <p>N</p>
          <p>I</p>
          <p>T</p>
          <p>U</p>
          <p>R</p>
          <p>E</p>
          </div>


          <div className="Container__D_F">
            <p className='D-F'>A rustic wooden ladder bookshelf with open shelves, perfect for showcasing your favorite books and decor with warmth and charm.</p>
          </div>

            <div className="Furnitures">
                <img src={Furniture1} alt="Furniture1" />
            </div>

            
            <div className="Furniture2">
                <img src={Furniture2} alt="Furniture2" />
            </div>

            <div className="Furniture3">
                <img src={Furniture3} alt="Furniture3" />
            </div>

          

        </section>
    )

}
export default SecondsPage