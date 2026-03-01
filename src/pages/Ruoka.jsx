import karjalanpiirakka from '../assets/karjalanpiirakka.png'

function Ruoka() {
  return (
    <div className="ruoka">
      <h1>Ruoka</h1>
      <div className="teksti">
        <p>
          Pohjois‑Karjalan ruoka hurmaa perinteillä, puhtailla raaka‑aineilla ja vahvoilla mauilla. 
          Alueen keittiö tunnetaan erityisesti karjalanpiirakoista, vatruskoista ja pitkään haudutetuista 
          pataruoista, joissa hyödynnetään paikallista viljaa, juureksia ja riistaa. Järvien runsaus näkyy 
          myös ruokapöydässä: tuore kala, kuten muikku ja ahven, on olennainen osa maakunnan makumaailmaa. 
          Monissa ravintoloissa ja tilapuodeissa pääsee maistamaan lähituottajien antimia, ja ruokamatkailija 
          voi tutustua karjalaiseen vieraanvaraisuuteen niin perinteisissä pitopöydissä kuin moderneissa 
          makuelämyksissä. Pohjois‑Karjalan ruoka on kokonaisuus, jossa historia, luonto ja käsityöperinne 
          maistuvat jokaisessa suupalassa.
        </p>

        <div className="ruoka-kuva-lohko">
          <a 
            href="https://www.martat.fi/pohjois-karjala/marttakahvio/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="ruoka-linkki"
          >
            <img src={karjalanpiirakka} alt="Karjalanpiirakka" />
          </a>
          <p className="ruoka-linkki-teksti">
            ← Klikkaa karjalanpiirakan kuvasta, niin pääset Joensuun marttakahvion sivuille!
          </p>
        </div>
        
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
        </p>
      </div>
    </div>
  )
}

export default Ruoka