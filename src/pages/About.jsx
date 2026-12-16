import { Target, Eye, FlaskConical, ShieldCheck } from 'lucide-react'

export default function About() {
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-hero">
          <span className="eyebrow">ABOUT PHOENIX AGROVET · BANGLADESH</span>
          <h1>
            Veterinary Healthcare.
            <br />
            <em>Healthy Animals. Better Life.</em>
          </h1>
          <p>
            Phoenix Agrovet is a veterinary healthcare and animal nutrition
            company in Bangladesh, focused on veterinary medicines, premixes,
            feed supplements and poultry and livestock healthcare solutions.
          </p>
        </div>

        <div className="about-intro">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85"
              alt="Green agricultural landscape representing livestock and agricultural development"
            />
          </div>

          <div>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>Supporting animal health and farm productivity.</h2>

            <p>
              Phoenix Agrovet is a veterinary pharmaceutical and animal
              healthcare company in Bangladesh, dedicated to supporting
              animal health, nutrition and farm productivity through
              quality-focused products and solutions.
            </p>

            <p>
              Our business activities include veterinary medicine
              manufacturing and supply, veterinary premix manufacturing,
              nutritional supplements, feed additives and animal healthcare
              products for poultry and livestock.
            </p>

            <p>
              We focus on veterinary healthcare and animal nutrition solutions
              that support poultry farming, livestock management and
              sustainable agricultural development across Bangladesh.
            </p>
          </div>
        </div>

        <div className="purpose-grid">
          <article>
            <Target />
            <h3>Our Mission</h3>
            <p>
              To provide quality veterinary medicines, premixes and animal
              nutrition solutions with a commitment to safety, reliability
              and customer satisfaction.
            </p>
          </article>

          <article>
            <Eye />
            <h3>Our Vision</h3>
            <p>
              To become a trusted name in Bangladesh's veterinary
              pharmaceutical, animal healthcare and livestock nutrition
              industry.
            </p>
          </article>
        </div>

        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT WE DO</span>
            <h2>
              Our business <em>activities.</em>
            </h2>
          </div>
        </div>

        <div className="activity-grid">
          {[
            'Veterinary Medicine Manufacturing & Supply',
            'Veterinary Premix Manufacturing',
            'Poultry & Livestock Healthcare',
            'Animal Nutrition & Feed Supplements',
            'Feed Additives & Nutritional Products',
            'Veterinary Pharmaceutical Solutions'
          ].map((x, i) => (
            <div key={x}>
              <span>0{i + 1}</span>
              <b>{x}</b>
              <ShieldCheck size={19} />
            </div>
          ))}
        </div>

        <div className="about-note">
          <FlaskConical />
          <p>
            <b>Business category:</b> Veterinary pre-mix manufacturing,
            veterinary pharmaceutical products and animal healthcare solutions.
          </p>
        </div>
      </div>
    </main>
  )
}
