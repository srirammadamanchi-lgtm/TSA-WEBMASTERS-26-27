// Privacy policy and terms. Written to match what the site really does: no accounts, no backend, no tracking.
import { useState } from 'react'
import { SITE_NAME } from '../site'
import { resetProgress } from '../progress'
import { resetProfile } from '../profile'

export function Privacy() {
  const [asking, setAsking] = useState(false)
  const [erased, setErased] = useState(false)

  return (
    <>
      <title>{`Privacy policy · ${SITE_NAME}`}</title>
      <h1 className="text-3xl font-extrabold">Privacy policy</h1>
      <div className="prose-lesson mt-4">
        <h2>The short version</h2>
        <p>
          This site has no accounts, no sign-up and no ads. It does not ask for your real name, email or any contact
          details, and it does not use analytics or tracking tools.
        </p>

        <h2>What is saved on your device</h2>
        <p>
          To remember your progress, the site saves a few things in your browser’s local storage: the lessons you have
          completed, your nickname (letters, numbers and underscores only), your chosen avatar and favorite AI model,
          your credits, and which practice questions you have already earned credits for. Prompts you type in the
          Prompt Lab and text you type in the Next-word machine are not saved.
        </p>
        <p>
          This data stays on your device. The site has no server to send it to, and nobody on the team can see it.
          Clearing your browser data erases it, or you can erase it with the button below.
        </p>

        <h2>Servers and hosting</h2>
        <p>
          Like any website, the company that hosts these pages may keep standard server logs, such as which pages were
          requested. The site itself does not collect or use them.
        </p>

        <h2>Using AI tools safely</h2>
        <p>
          The lessons explain why you should not type personal details into AI tools. This site never sends anything
          you type to an AI service.
        </p>

        <h2>Erase your saved data</h2>
        {erased ? (
          <p role="status" className="font-semibold">
            Done. Your progress and profile were erased from this device.
          </p>
        ) : asking ? (
          <div className="card space-y-3">
            <p>Erase all progress, credits and your profile on this device? This cannot be undone.</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  resetProgress()
                  resetProfile()
                  setErased(true)
                }}
              >
                Yes, erase everything
              </button>
              <button type="button" className="btn" onClick={() => setAsking(false)}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => setAsking(true)}>
            Erase my saved data
          </button>
        )}
      </div>
    </>
  )
}

export function Terms() {
  return (
    <>
      <title>{`Terms and conditions · ${SITE_NAME}`}</title>
      <h1 className="text-3xl font-extrabold">Terms and conditions</h1>
      <div className="prose-lesson mt-4">
        <h2>What this site is</h2>
        <p>
          {SITE_NAME} is a free educational resource for high school students. It is a general introduction to AI and
          is not professional, legal or academic advice.
        </p>

        <h2>Your use of the site</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Use the site for learning, and follow your own school’s and teacher’s rules about AI at all times.</li>
          <li>Do not type private details about yourself or other people into the practice tools.</li>
          <li>Do not try to break, overload or copy the site in ways that harm others.</li>
        </ul>

        <h2>Accuracy</h2>
        <p>
          We cite our sources on the References page and aim to keep the lessons correct, but AI tools and rules change
          quickly. Check anything important against your teacher’s guidance and reliable sources.
        </p>

        <h2>Credits and badges</h2>
        <p>Credits, ranks, badges and models are for fun. They have no value outside this site.</p>

        <h2>Third-party material</h2>
        <p>
          Some art, fonts and code come from other creators under the licenses listed on the References page. Those
          licenses stay with their owners.
        </p>

        <h2>Changes</h2>
        <p>These terms may be updated. Using the site after a change means you accept the current version.</p>
      </div>
    </>
  )
}
