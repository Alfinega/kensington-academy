import Link from 'next/link'
export default function NotFound() {
  return <section className="phead sky"><div className="wrap"><h1>That one went over the bar</h1><p className="lead">This page does not exist. Start again from the home page.</p><p><Link href="/" className="btn navy">Go to the home page</Link></p></div></section>
}
