import logoDark from './assets/cid-logo.svg'
import logoLight from './assets/cid-logo-light.svg'

export default function CidWordmark() {
  return <span className="cid-lockup" aria-hidden="true">
    <img className="cid-logo-dark" src={logoDark} alt="" />
    <img className="cid-logo-light" src={logoLight} alt="" />
  </span>
}
