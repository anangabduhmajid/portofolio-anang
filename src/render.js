import { navbar } from './components/navbar.js'
import { hero } from './components/hero.js'
import { marquee } from './components/marquee.js'
import { about } from './components/about.js'
import { skills } from './components/skills.js'
import { lab } from './components/lab.js'
import { projectsSection } from './components/projects.js'
import { design } from './components/design.js'
import { experienceSection } from './components/experience.js'
import { additionalSection } from './components/additional.js'
import { certificatesSection } from './components/certificates.js'
import { journeySection } from './components/journey.js'
import { writingSection } from './components/writing.js'
import { contact } from './components/contact.js'
import { footer } from './components/footer.js'
import { galleryModal } from './components/gallery-modal.js'
import { virtualCat } from './components/virtual-cat.js'

export function renderPortfolio() {
  return `<div class="scroll-progress" aria-hidden="true"></div>${navbar()}<main>${hero()}${marquee()}${about()}${skills()}${lab()}${certificatesSection()}${writingSection()}${projectsSection()}${design()}${experienceSection()}${additionalSection()}${journeySection()}${contact()}</main>${footer()}${virtualCat()}${galleryModal()}`
}
