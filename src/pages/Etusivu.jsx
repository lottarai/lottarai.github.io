import './Etusivu.css'

function Etusivu() {
  return (
    <div className="etusivu">
      <h1>Tutustu Pohjois-Karjalaan</h1>
      <div className="teksti">
        <p>Pohjois-Karjala kutsuu matkailijaa kokemaan luonnon rauhan, monipuoliset aktiviteetit ja aidot 
          makuelämykset. Järvien, vaarojen ja metsien ympäröimä maakunta tarjoaa tilaa hengittää ja seikkailla 
          – patikoinnista melontaan ja talvisista elämyksistä kesäisiin retkiin. Päivän päätteeksi pöytään katetaan 
          paikallisia herkkuja, joissa maistuvat puhtaat raaka-aineet ja karjalainen vieraanvaraisuus. 
          Pohjois-Karjala on paikka, jossa luonto, tekeminen ja ruoka muodostavat unohtumattoman kokonaisuuden.
        </p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut 
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
         velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, 
         sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>

        <h2>Kartta</h2>

        <div className="kartta">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1868938.0225125728!2d27.272648936843627!3d62.77744010388584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469c7b746f371949%3A0x4e97e0bffc1482a9!2sPohjois-Karjala!5e0!3m2!1sfi!2sfi!4v1772377441370!5m2!1sfi!2sfi"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Pohjois-Karjala kartta"
          />
        </div>

        <h2>Yhteystiedot:</h2>
        <h3>
          Maija Mehiläinen
        </h3>
        <h3>
        maija.mehilainen@example.com
        </h3>
        <h3>
        050 211 5432
        </h3>
  
      </div>
    </div>

  )
}

export default Etusivu
