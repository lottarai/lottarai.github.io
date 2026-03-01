import hiking from '../assets/hiking.jpg'

function Aktiviteetit() {
    return (
      <div className="aktiviteetit">
        <h1>Aktiviteetit</h1>
        <div className='sisalto'>

          <div className="vasen">
            <p>
            Alueella voi harrastaa melontaa, hiihtoa ja pyöräilyä eri vuodenaikoina. Luonnon monipuoliset 
            maastot tarjoavat reittejä niin rauhallisille päiväretkille kuin vaativammillekin ulkoiluhetkille, 
            ja vuodenaikojen vaihtelu tuo tekemiseen aina uuden sävyn. Kesällä järvet ja joet kutsuvat vesille, 
            syksyllä vaaramaisemat hehkuvat ruskan väreissä ja talvella hyvin hoidetut ladut sekä lumikenkäreitit 
            vievät lumisiin maisemiin. Ulkoilun vastapainoksi alueelta löytyy myös rentouttavia sisäaktiviteetteja: 
            esimerkiksi Nurmeksen Kylpylä Bomba tarjoaa lämpimiä altaita, saunoja ja hemmotteluhoitoja, jotka 
            täydentävät aktiivisen päivän täydellisesti. Näin Pohjois‑Karjala yhdistää luontevasti luonnon elämykset 
            ja hyvän olon palvelut.
            </p>
            <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
            dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
            </p>
            <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
            dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
            dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
            </p>
            <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
            dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
            </p>
          </div>

          <div className='oikea'>

            <div className="kuva">
              <img src={hiking} alt="Patikointi luonnossa" />
            </div>

            <div className='video'>
              <iframe width="560" height="315"
              src="https://www.youtube.com/embed/AFvMlCl8hrw?si=UgnMEOoy6UTBxMYd"
              title="YouTube video player" frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>

          </div>
        </div>
      </div>
    )
  }
  
  export default Aktiviteetit