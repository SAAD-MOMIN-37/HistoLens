const REPO = 'https://github.com/SAAD-MOMIN-37/HistoLens'
const Issue = () => <a href={`${REPO}/issues`} target="_blank" rel="noreferrer">open an issue on GitHub<span className="sr"> (opens in a new tab)</span></a>

/** What HistoLens does with a visitor's data. Keep in step with privacy.html. */
export function Privacy() {
  return (
    <article className="legal">
      <h1>Privacy</h1>
      <p className="legal-lede">Your slide never leaves your device. HistoLens has no accounts, no cookies, no adverts and no visitor tracking.</p>
      <h2>Your images</h2>
      <p>
        The model is downloaded to your browser and runs there. The picture you choose is read, cut up and scored on your own device.
        It is not uploaded, and it is gone when you close or reload the page. Pictures can still hold a name or a record number in the
        image itself, so remove those before you share a screenshot.
      </p>
      <h2>Your measurements</h2>
      <p>The 30 numbers on the measurements page are worked out in your browser too. They are not sent or saved.</p>
      <h2>What the host sees</h2>
      <p>
        The site is served by Cloudflare. Like any web host, it receives your IP address, your browser type and the files you ask for,
        so that it can deliver the page and stop attacks. Its{' '}
        <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">privacy policy<span className="sr"> (opens in a new tab)</span></a> covers that.
        Fonts, the model and the sample slides all come from this same address, so no other company is contacted while you use it.
      </p>
      <h2>Links to other sites</h2>
      <p>Links to GitHub and to the image dataset open those sites, which have their own rules.</p>
      <h2>Questions</h2>
      <p>HistoLens is made by Saad Momin in India. To ask about privacy, <Issue />. Issues are public, so do not post medical details there.</p>
    </article>
  )
}

/** The rules for using HistoLens. Keep in step with terms.html. */
export function Terms() {
  return (
    <article className="legal">
      <h1>Terms of use</h1>
      <p className="legal-lede">HistoLens is a free learning project. It is not a medical device, and it must not be used to diagnose or treat anyone.</p>
      <h2>Not medical advice</h2>
      <p>
        A result here is the output of a computer model, and it can be wrong. On test images it told cancer from not cancer correctly
        about 95 times in 100, which means it was wrong about 5 times in 100. Only a pathologist can diagnose a biopsy. If you notice a
        lump or any change, see a doctor, whatever this site says.
      </p>
      <h2>What you may use it for</h2>
      <p>Learning, teaching and trying out the model. Use only images that you have the right to use, with names and record numbers removed.</p>
      <h2>No warranty</h2>
      <p>The site is provided as it is. It may change, be wrong or be unavailable, and as far as the law allows, no one is liable for loss that comes from using it.</p>
      <h2>Code, images and data</h2>
      <p>
        The <a href={REPO} target="_blank" rel="noreferrer">code<span className="sr"> (opens in a new tab)</span></a> is under the MIT licence. The sample slides are resized from the BreakHis
        dataset by Spanhol and others, licensed under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0<span className="sr"> (opens in a new tab)</span></a>.
      </p>
      <h2>Questions</h2>
      <p>HistoLens is made by Saad Momin in India, and Indian law applies. For anything else, <Issue />.</p>
    </article>
  )
}
