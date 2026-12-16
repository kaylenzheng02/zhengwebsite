import PageShell from '../components/PageShell'
import './Resume.css'

const RESUME_URL = '/Kaylen_Zheng_Resume.pdf'

// Hides the built-in viewer's toolbar and sidebar, which otherwise drop a
// slab of dark browser chrome into the middle of the page. Honoured by
// Chrome and Edge; harmlessly ignored elsewhere.
const EMBED_URL = `${RESUME_URL}#toolbar=0&navpanes=0&view=FitH`

export default function Resume() {
  return (
    <PageShell title="resume">
      <div className="resume">
        <div className="resume__actions">
          <a
            className="resume__link"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            open in new tab
          </a>
          <a className="resume__link" href={RESUME_URL} download>
            download pdf
          </a>
        </div>

        {/*
          <object> renders the PDF inline where the browser supports it and
          falls back to the child markup where it does not — notably iOS,
          which refuses to display PDFs in an embedded frame.
        */}
        <object
          className="resume__doc"
          data={EMBED_URL}
          type="application/pdf"
          aria-label="Kaylen Zheng resume"
        >
          <p className="resume__fallback">
            Your browser can&rsquo;t show PDFs inline.{' '}
            <a href={RESUME_URL} download>
              Download the resume
            </a>{' '}
            instead.
          </p>
        </object>
      </div>
    </PageShell>
  )
}
