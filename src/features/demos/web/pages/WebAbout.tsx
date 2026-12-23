import { numbers, team, values } from '../data'

function WebAbout() {
  return (
    <>
      <section className="demo-section" data-feature="about-intro">
        <h1>A small team <span>that shows up.</span></h1>
        <p className="demo-lead">
          Your Business started with one idea: do the job properly and keep people informed. This page is where
          that story goes, in your own words and with your own photos.
        </p>
      </section>

      <section className="demo-section" data-feature="about-values">
        <ul className="demo-grid">
          {values.map((value) => (
            <li key={value.title} className="demo-card">
              <h2>{value.title}</h2>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="demo-section" data-feature="about-team">
        <h2 className="demo-web-heading">The team</h2>
        <ul className="demo-grid demo-web-team">
          {team.map((initials) => (
            <li key={initials} className="demo-card">
              <span aria-hidden="true">{initials}</span>
              <p>Team Member</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="demo-section">
        <dl className="demo-grid demo-grid-4 demo-web-numbers" data-feature="about-numbers">
          {numbers.map((item) => (
            <div key={item.label} className="demo-card">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

export default WebAbout
