import { Link } from 'react-scroll'

function Navigator () {

return (
    <nav>
      <div class="Logo">
          <h1>VillaHome</h1>
      </div>


        <ul>
            <li>ABOUT</li>
            <li>SERVICE</li>
            <li>PORTFOLD</li>
            <li>BLOG</li>
        </ul>

       <div class="Contact">
         <Link to='FooterWarp' smooth={true} duration={3000}>Contact</Link>
       </div>
    </nav>
    

);

}

export default Navigator