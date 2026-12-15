import './PrivacyPolicyPage.css'

function PrivacyPolicyPage() {
  return (
    <main className="privacy-page">
      <div className="container">
        <header className="privacy-header">
          <span className="privacy-eyebrow">ARCHIVED — BUSINESS INFORMATION</span>
          <h1>Privacy <span>Policy.</span></h1>
          <p>
            How Archived Digital Solutions handles information shared
            through this website.
          </p>
          <span className="privacy-updated">LAST UPDATED: 15 DECEMBER 2026</span>
        </header>

        <div className="privacy-content">
          <section>
            <h2>01. Introduction</h2>
            <p>
              Archived Digital Solutions (“ARCHIVED”, “we”, “our” or “us”)
              respects your privacy. This policy explains what information
              may be collected when you visit our website or contact us
              through its project inquiry form.
            </p>
          </section>

          <section>
            <h2>02. Information We Collect</h2>
            <p>
              When you submit a project inquiry, we ask for information
              including:
            </p>
            <ul>
              <li>Your name and email address.</li>
              <li>Your company or business name, if provided.</li>
              <li>The service you are interested in.</li>
              <li>Your estimated budget and expected timeline.</li>
              <li>Your project description and any details you choose to share.</li>
            </ul>
            <p>
              We may also receive information you voluntarily provide when
              contacting us through email or our social media accounts.
            </p>
          </section>

          <section>
            <h2>03. How We Use Information</h2>
            <p>Information you provide may be used to:</p>
            <ul>
              <li>Review and respond to project inquiries.</li>
              <li>Understand your requirements and prepare project proposals.</li>
              <li>Communicate with you about a requested service.</li>
              <li>Operate, maintain and improve our website and services.</li>
            </ul>
          </section>

          <section>
            <h2>04. Service Providers</h2>
            <p>
              Our inquiry form uses Supabase to store submitted project
              inquiries. It also uses a server-side email notification
              function that sends inquiry details to our business inbox
              through Resend. Supabase and Resend may process information
              submitted through the form to provide these services.
              Their respective privacy policies and terms may also apply.
            </p>
            <p>
              We do not publish or sell submitted inquiry details as a
              commercial mailing list.
            </p>
          </section>

          <section>
            <h2>05. Storage and Retention</h2>
            <p>
              Inquiry information may be stored by the services used to
              operate our contact process. We retain information only as
              needed for legitimate business communication, project
              administration and applicable legal obligations. The exact
              retention period may depend on the nature of the inquiry
              and any resulting business relationship.
            </p>
          </section>

          <section>
            <h2>06. Cookies and Local Preferences</h2>
            <p>
              This website stores your selected display theme in your
              browser's local storage so your light or dark mode preference
              can be maintained between visits. Your browser settings allow
              you to manage or clear local storage.
            </p>
          </section>

          <section>
            <h2>07. Your Choices</h2>
            <p>
              You may contact us to ask about information you have submitted
              or request correction or deletion where applicable. We may
              need to retain certain information where required for
              legitimate business or legal purposes.
            </p>
          </section>

          <section>
            <h2>08. External Websites</h2>
            <p>
              Our website may link to third-party platforms, including
              WhatsApp, Facebook, Instagram, X and LinkedIn. When you visit
              those platforms, their respective privacy policies and
              practices apply. We do not control their services.
            </p>
          </section>

          <section>
            <h2>09. Policy Updates</h2>
            <p>
              We may update this policy when our website, services or
              information-handling practices change. The latest revision
              date will be shown at the top of this page.
            </p>
          </section>

          <section>
            <h2>10. Contact</h2>
            <p>
              For questions about this policy or information you have
              submitted, contact Archived Digital Solutions:
            </p>
            <p>
              Email: <a href="mailto:archived.digital@gmail.com">
                archived.digital@gmail.com
              </a>
              <br />
              WhatsApp: <a href="https://wa.me/8801619375433"
                target="_blank" rel="noopener noreferrer">
                +880 1619-375433
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default PrivacyPolicyPage
