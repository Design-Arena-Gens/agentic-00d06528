import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Quem ? Freddie Mercury?</title>
        <meta name="description" content="Biografia concisa de Freddie Mercury, vocalista do Queen." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Quem ? Freddie Mercury?" />
        <meta property="og:description" content="Biografia concisa de Freddie Mercury, vocalista do Queen." />
      </Head>
      <main className="container">
        <header className="header">
          <h1 className="title">Quem ? Freddie Mercury?</h1>
          <p className="subtitle">Uma resposta direta e precisa</p>
        </header>
        <section className="card">
          <div className="grid">
            <div>
              <p>
                Freddie Mercury (1946?1991) foi um cantor, compositor e pianista brit?nico, nascido em Zanzibar como Farrokh Bulsara. 
                Tornou-se mundialmente conhecido como o carism?tico vocalista da banda de rock Queen, 
                famosa por sucessos como "Bohemian Rhapsody", "We Will Rock You", "We Are the Champions" e "Somebody to Love".
              </p>
              <p>
                Reconhecido por sua impressionante extens?o vocal, presen?a de palco teatral e habilidade de compor hits, 
                Mercury deixou uma marca profunda na m?sica popular. Al?m do trabalho com o Queen, lan?ou ?lbuns solo, 
                explorando estilos que iam do pop ao ?pera-rock.
              </p>
              <p>
                Em 1991, anunciou publicamente que vivia com HIV e faleceu um dia depois, em Londres, de complica??es relacionadas ? AIDS. 
                Seu legado permanece influente, e ele ? frequentemente citado como um dos maiores frontmen e vocalistas da hist?ria do rock.
              </p>
            </div>
            <aside>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/6/6d/Freddie_Mercury_performing_in_New_Haven%2C_Connecticut%2C_November_1977.jpg"
                alt="Freddie Mercury em 1977"
                style={{ width: '100%', borderRadius: 12, border: '1px solid #eee' }}
              />
              <div style={{ fontSize: 12, color: '#777', marginTop: 8 }}>
                Foto: Carl Lender, CC BY-SA 3.0, via Wikimedia Commons
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  )
}
